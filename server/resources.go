package main

import (
	"context"
	"encoding/json"
	"fmt"
	"net/http"
	"regexp"
	"strconv"
	"strings"
	"time"

	"github.com/go-chi/chi/v5"
	"github.com/jackc/pgx/v5"
)

type kind int

const (
	kText kind = iota
	kNum
	kInt
	kDate
	kBool
	kUUID
)

var castOf = map[kind]string{kText: "text", kNum: "numeric", kInt: "int", kDate: "date", kBool: "boolean", kUUID: "uuid"}

type field struct {
	name string
	k    kind
	max  int // max length for text, 0 = default
}

type childSpec struct {
	key    string // JSON key on the parent, e.g. "items"
	table  string
	fk     string
	fields []field
}

// resource describes one table the admin panel can list, read, create, update and delete.
type resource struct {
	path     string
	table    string
	view     string
	fields   []field
	required []string
	search   []string
	filters  []string
	order    string
	touch    bool // has updated_at
	children *childSpec
	// prepare runs inside the create transaction before the insert.
	prepare func(ctx context.Context, tx pgx.Tx, data map[string]any) error
}

func t(name string) field          { return field{name: name, k: kText} }
func ft(name string, k kind) field { return field{name: name, k: k} }

var resources = []*resource{
	{
		path: "leads", table: "km_leads", view: "km_leads",
		fields: []field{t("name"), t("phone"), t("email"), t("source"), t("service"), {name: "message", k: kText, max: 5000},
			t("status"), ft("value", kNum), ft("follow_up", kDate), {name: "notes", k: kText, max: 10000}},
		required: []string{"name"},
		search:   []string{"name", "phone", "email", "service", "message", "notes"},
		filters:  []string{"status", "source"},
		order:    "created_at DESC",
		touch:    true,
	},
	{
		path: "clients", table: "km_clients", view: "km_clients",
		fields: []field{t("name"), t("company"), t("email"), t("phone"), t("city"), t("gstin"),
			{name: "address", k: kText, max: 2000}, {name: "notes", k: kText, max: 10000}},
		required: []string{"name"},
		search:   []string{"name", "company", "email", "phone", "city"},
		order:    "name ASC",
	},
	{
		path: "projects", table: "km_projects", view: "km_projects_v",
		fields: []field{ft("client_id", kUUID), t("title"), t("kind"), t("status"), ft("start_date", kDate), ft("due_date", kDate),
			ft("quoted", kNum), {name: "description", k: kText, max: 10000}, {name: "notes", k: kText, max: 10000}},
		required: []string{"title"},
		search:   []string{"title", "client_name", "description"},
		filters:  []string{"status", "kind", "client_id"},
		order:    "CASE status WHEN 'In Progress' THEN 0 WHEN 'Planned' THEN 1 WHEN 'On Hold' THEN 2 ELSE 3 END, due_date NULLS LAST, created_at DESC",
		children: &childSpec{key: "milestones", table: "km_milestones", fk: "project_id",
			fields: []field{t("title"), ft("due_date", kDate), ft("amount", kNum), ft("done", kBool)}},
	},
	{
		path: "students", table: "km_students", view: "km_students_v",
		fields: []field{t("name"), t("phone"), t("email"), t("college"), t("degree"), t("branch"), t("year"), t("program"),
			t("project_title"), t("batch"), t("status"), ft("fee", kNum), ft("progress", kInt), ft("start_date", kDate),
			{name: "notes", k: kText, max: 10000}},
		required: []string{"name"},
		search:   []string{"name", "phone", "email", "college", "project_title", "batch"},
		filters:  []string{"status", "program", "batch"},
		order:    "created_at DESC",
	},
	{
		path: "invoices", table: "km_invoices", view: "km_invoices_v",
		fields: []field{t("number"), ft("client_id", kUUID), ft("student_id", kUUID), ft("project_id", kUUID),
			t("bill_name"), t("bill_email"), t("bill_phone"), {name: "bill_address", k: kText, max: 2000}, t("bill_gstin"),
			ft("issue_date", kDate), ft("due_date", kDate), ft("gst_rate", kNum), ft("inter_state", kBool), t("status"),
			{name: "notes", k: kText, max: 5000}},
		required: []string{"bill_name", "number"},
		search:   []string{"number", "bill_name", "client_name"},
		filters:  []string{"state", "client_id", "student_id", "project_id"},
		order:    "issue_date DESC, number DESC",
		children: &childSpec{key: "items", table: "km_invoice_items", fk: "invoice_id",
			fields: []field{{name: "description", k: kText, max: 1000}, ft("qty", kNum), ft("rate", kNum)}},
		prepare: prepareInvoice,
	},
	{
		path: "payments", table: "km_payments", view: "km_payments_v",
		fields: []field{ft("date", kDate), ft("amount", kNum), t("method"), t("payer"), ft("invoice_id", kUUID),
			ft("project_id", kUUID), ft("student_id", kUUID), t("reference"), {name: "notes", k: kText, max: 5000}},
		required: []string{"amount"},
		search:   []string{"payer", "reference", "invoice_number", "project_title", "student_name", "notes"},
		filters:  []string{"method", "invoice_id", "project_id", "student_id"},
		order:    "date DESC, created_at DESC",
	},
	{
		path: "expenses", table: "km_expenses", view: "km_expenses",
		fields:   []field{ft("date", kDate), ft("amount", kNum), t("category"), {name: "description", k: kText, max: 2000}},
		required: []string{"amount"},
		search:   []string{"category", "description"},
		filters:  []string{"category"},
		order:    "date DESC, created_at DESC",
	},
}

var uuidRe = regexp.MustCompile(`^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$`)

// param converts a JSON value into the text form Postgres casts to the column type. nil means NULL.
func param(f field, v any) (any, error) {
	if v == nil {
		if f.k == kText {
			return "", nil
		}
		return nil, nil
	}
	bad := fmt.Errorf("%s has the wrong format", f.name)
	switch f.k {
	case kText:
		s, ok := v.(string)
		if !ok {
			return nil, bad
		}
		limit := f.max
		if limit == 0 {
			limit = 500
		}
		if len(s) > limit {
			return nil, fmt.Errorf("%s is too long (max %d characters)", f.name, limit)
		}
		return strings.TrimSpace(s), nil
	case kNum, kInt:
		var s string
		switch x := v.(type) {
		case json.Number:
			s = x.String()
		case string:
			s = strings.TrimSpace(x)
		default:
			return nil, bad
		}
		if s == "" {
			return nil, nil
		}
		n, err := strconv.ParseFloat(s, 64)
		if err != nil || n < -1e10 || n > 1e10 {
			return nil, bad
		}
		if f.k == kInt {
			return strconv.FormatInt(int64(n), 10), nil
		}
		return s, nil
	case kDate:
		s, ok := v.(string)
		if !ok {
			return nil, bad
		}
		if s = strings.TrimSpace(s); s == "" {
			return nil, nil
		}
		if _, err := time.Parse("2006-01-02", s); err != nil {
			return nil, bad
		}
		return s, nil
	case kBool:
		b, ok := v.(bool)
		if !ok {
			return nil, bad
		}
		return strconv.FormatBool(b), nil
	case kUUID:
		s, ok := v.(string)
		if !ok {
			return nil, bad
		}
		if s = strings.TrimSpace(s); s == "" {
			return nil, nil
		}
		if !uuidRe.MatchString(s) {
			return nil, bad
		}
		return s, nil
	}
	return nil, bad
}

func ph(n int, k kind) string { return fmt.Sprintf("$%d::text::%s", n, castOf[k]) }

// columns returns the present fields of data as column names, placeholders and arguments.
func columns(fields []field, data map[string]any, args []any) ([]string, []string, []any, error) {
	var cols, vals []string
	for _, f := range fields {
		v, ok := data[f.name]
		if !ok {
			continue
		}
		p, err := param(f, v)
		if err != nil {
			return nil, nil, nil, err
		}
		args = append(args, p)
		cols = append(cols, f.name)
		vals = append(vals, ph(len(args), f.k))
	}
	return cols, vals, args, nil
}

func checkRequired(res *resource, data map[string]any, creating bool) error {
	for _, name := range res.required {
		v, ok := data[name]
		if !ok && !creating {
			continue
		}
		s := ""
		switch x := v.(type) {
		case string:
			s = strings.TrimSpace(x)
		case json.Number:
			s = x.String()
		}
		if s == "" {
			return fmt.Errorf("%s is required", strings.ReplaceAll(name, "_", " "))
		}
	}
	return nil
}

func validID(w http.ResponseWriter, r *http.Request) (string, bool) {
	id := chi.URLParam(r, "id")
	if !uuidRe.MatchString(id) {
		writeError(w, http.StatusNotFound, "Not found.")
		return "", false
	}
	return id, true
}

func escapeLike(s string) string {
	return strings.NewReplacer(`\`, `\\`, `%`, `\%`, `_`, `\_`).Replace(s)
}

func (a *App) list(res *resource) http.HandlerFunc {
	return func(w http.ResponseWriter, r *http.Request) {
		var where []string
		var args []any
		q := r.URL.Query()
		if s := strings.TrimSpace(q.Get("q")); s != "" && len(res.search) > 0 {
			args = append(args, "%"+escapeLike(s)+"%")
			var parts []string
			for _, c := range res.search {
				parts = append(parts, fmt.Sprintf("%s ILIKE $%d::text", c, len(args)))
			}
			where = append(where, "("+strings.Join(parts, " OR ")+")")
		}
		for _, f := range res.filters {
			if v := q.Get(f); v != "" {
				args = append(args, v)
				where = append(where, fmt.Sprintf("%s::text = $%d::text", f, len(args)))
			}
		}
		sql := "SELECT * FROM " + res.view
		if len(where) > 0 {
			sql += " WHERE " + strings.Join(where, " AND ")
		}
		sql = "SELECT coalesce(json_agg(t), '[]'::json) FROM (" + sql + " ORDER BY " + res.order + " LIMIT 2000) t"
		var out []byte
		if err := a.db.QueryRow(r.Context(), sql, args...).Scan(&out); err != nil {
			writeDBError(w, r, err)
			return
		}
		writeRaw(w, http.StatusOK, out)
	}
}

func (a *App) fetch(ctx context.Context, q interface {
	QueryRow(context.Context, string, ...any) pgx.Row
}, res *resource, id string) ([]byte, error) {
	var out []byte
	err := q.QueryRow(ctx, "SELECT row_to_json(t) FROM (SELECT * FROM "+res.view+" WHERE id = $1::text::uuid) t", id).Scan(&out)
	return out, err
}

func (a *App) get(res *resource) http.HandlerFunc {
	return func(w http.ResponseWriter, r *http.Request) {
		id, ok := validID(w, r)
		if !ok {
			return
		}
		out, err := a.fetch(r.Context(), a.db, res, id)
		if err != nil {
			writeDBError(w, r, err)
			return
		}
		writeRaw(w, http.StatusOK, out)
	}
}

func (a *App) create(res *resource) http.HandlerFunc {
	return func(w http.ResponseWriter, r *http.Request) {
		var data map[string]any
		if err := readJSON(r, &data); err != nil || data == nil {
			writeError(w, http.StatusBadRequest, "Invalid request.")
			return
		}
		ctx := r.Context()
		tx, err := a.db.Begin(ctx)
		if err != nil {
			writeDBError(w, r, err)
			return
		}
		defer tx.Rollback(ctx)

		if res.prepare != nil {
			if err := res.prepare(ctx, tx, data); err != nil {
				writeDBError(w, r, err)
				return
			}
		}
		if err := checkRequired(res, data, true); err != nil {
			writeError(w, http.StatusBadRequest, err.Error())
			return
		}
		cols, vals, args, err := columns(res.fields, data, nil)
		if err != nil {
			writeError(w, http.StatusBadRequest, err.Error())
			return
		}
		var id string
		err = tx.QueryRow(ctx, fmt.Sprintf("INSERT INTO %s (%s) VALUES (%s) RETURNING id::text",
			res.table, strings.Join(cols, ", "), strings.Join(vals, ", ")), args...).Scan(&id)
		if err != nil {
			writeDBError(w, r, err)
			return
		}
		if err := a.saveChildren(ctx, tx, res, id, data); err != nil {
			a.childError(w, r, err)
			return
		}
		out, err := a.fetch(ctx, tx, res, id)
		if err == nil {
			err = tx.Commit(ctx)
		}
		if err != nil {
			writeDBError(w, r, err)
			return
		}
		writeRaw(w, http.StatusCreated, out)
	}
}

func (a *App) update(res *resource) http.HandlerFunc {
	return func(w http.ResponseWriter, r *http.Request) {
		id, ok := validID(w, r)
		if !ok {
			return
		}
		var data map[string]any
		if err := readJSON(r, &data); err != nil || data == nil {
			writeError(w, http.StatusBadRequest, "Invalid request.")
			return
		}
		if err := checkRequired(res, data, false); err != nil {
			writeError(w, http.StatusBadRequest, err.Error())
			return
		}
		cols, vals, args, err := columns(res.fields, data, nil)
		if err != nil {
			writeError(w, http.StatusBadRequest, err.Error())
			return
		}
		ctx := r.Context()
		tx, err := a.db.Begin(ctx)
		if err != nil {
			writeDBError(w, r, err)
			return
		}
		defer tx.Rollback(ctx)

		sets := make([]string, len(cols))
		for i := range cols {
			sets[i] = cols[i] + " = " + vals[i]
		}
		if res.touch {
			sets = append(sets, "updated_at = now()")
		}
		args = append(args, id)
		sql := fmt.Sprintf("UPDATE %s SET %s WHERE id = $%d::text::uuid", res.table, strings.Join(sets, ", "), len(args))
		if len(sets) == 0 {
			sql = fmt.Sprintf("SELECT 1 FROM %s WHERE id = $1::text::uuid", res.table)
			args = []any{id}
		}
		tag, err := tx.Exec(ctx, sql, args...)
		if err != nil {
			writeDBError(w, r, err)
			return
		}
		if tag.RowsAffected() == 0 {
			writeError(w, http.StatusNotFound, "Not found.")
			return
		}
		if err := a.saveChildren(ctx, tx, res, id, data); err != nil {
			a.childError(w, r, err)
			return
		}
		out, err := a.fetch(ctx, tx, res, id)
		if err == nil {
			err = tx.Commit(ctx)
		}
		if err != nil {
			writeDBError(w, r, err)
			return
		}
		writeRaw(w, http.StatusOK, out)
	}
}

func (a *App) remove(res *resource) http.HandlerFunc {
	return func(w http.ResponseWriter, r *http.Request) {
		id, ok := validID(w, r)
		if !ok {
			return
		}
		tag, err := a.db.Exec(r.Context(), "DELETE FROM "+res.table+" WHERE id = $1::text::uuid", id)
		if err != nil {
			writeDBError(w, r, err)
			return
		}
		if tag.RowsAffected() == 0 {
			writeError(w, http.StatusNotFound, "Not found.")
			return
		}
		w.WriteHeader(http.StatusNoContent)
	}
}

type badInput struct{ error }

// saveChildren replaces all child rows (milestones, invoice items) when the key is present.
func (a *App) saveChildren(ctx context.Context, tx pgx.Tx, res *resource, id string, data map[string]any) error {
	c := res.children
	if c == nil {
		return nil
	}
	raw, ok := data[c.key]
	if !ok {
		return nil
	}
	items, ok := raw.([]any)
	if !ok || len(items) > 200 {
		return badInput{fmt.Errorf("%s must be a list of at most 200 entries", c.key)}
	}
	if _, err := tx.Exec(ctx, "DELETE FROM "+c.table+" WHERE "+c.fk+" = $1::text::uuid", id); err != nil {
		return err
	}
	for i, it := range items {
		m, ok := it.(map[string]any)
		if !ok {
			return badInput{fmt.Errorf("%s entry %d is invalid", c.key, i+1)}
		}
		cols, vals, args, err := columns(c.fields, m, []any{id, strconv.Itoa(i)})
		if err != nil {
			return badInput{err}
		}
		cols = append([]string{c.fk, "position"}, cols...)
		vals = append([]string{ph(1, kUUID), ph(2, kInt)}, vals...)
		if _, err := tx.Exec(ctx, fmt.Sprintf("INSERT INTO %s (%s) VALUES (%s)",
			c.table, strings.Join(cols, ", "), strings.Join(vals, ", ")), args...); err != nil {
			return err
		}
	}
	return nil
}

func (a *App) childError(w http.ResponseWriter, r *http.Request, err error) {
	if b, ok := err.(badInput); ok {
		writeError(w, http.StatusBadRequest, b.Error())
		return
	}
	writeDBError(w, r, err)
}

var ist = time.FixedZone("IST", 5*3600+1800)

// prepareInvoice gives a new invoice the next number in the Indian financial year, e.g. KMT/2026-27/004.
func prepareInvoice(ctx context.Context, tx pgx.Tx, data map[string]any) error {
	if s, _ := data["number"].(string); strings.TrimSpace(s) != "" {
		return nil
	}
	prefix := "KMT"
	var p string
	if err := tx.QueryRow(ctx, "SELECT value FROM km_settings WHERE key = 'invoice_prefix'").Scan(&p); err == nil && strings.TrimSpace(p) != "" {
		prefix = strings.TrimSpace(p)
	}
	now := time.Now().In(ist)
	y := now.Year()
	if now.Month() < time.April {
		y--
	}
	base := fmt.Sprintf("%s/%d-%02d/", prefix, y, (y+1)%100)
	// Serialise numbering so two invoices created at once can't get the same number.
	if _, err := tx.Exec(ctx, "LOCK TABLE km_invoices IN SHARE ROW EXCLUSIVE MODE"); err != nil {
		return err
	}
	var n int
	err := tx.QueryRow(ctx, `SELECT coalesce(max(nullif(regexp_replace(substr(number, length($1::text) + 1), '\D', '', 'g'), '')::int), 0)
		FROM km_invoices WHERE starts_with(number, $1::text)`, base).Scan(&n)
	if err != nil {
		return err
	}
	data["number"] = fmt.Sprintf("%s%03d", base, n+1)
	return nil
}
