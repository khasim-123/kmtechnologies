package main

import (
	"net/http"
	"net/mail"
	"strings"
	"unicode/utf8"
)

const dashboardSQL = `
SELECT json_build_object(
  'leads_open',      (SELECT count(*) FROM km_leads WHERE status NOT IN ('Won', 'Lost')),
  'leads_new_week',  (SELECT count(*) FROM km_leads WHERE created_at >= now() - interval '7 days'),
  'leads_by_status', (SELECT coalesce(json_object_agg(status, c), '{}'::json)
                        FROM (SELECT status, count(*) AS c FROM km_leads GROUP BY status) s),
  'followups',       (SELECT coalesce(json_agg(t), '[]'::json) FROM (
                        SELECT id, name, phone, service, status, follow_up FROM km_leads
                        WHERE follow_up <= current_date + 1 AND status NOT IN ('Won', 'Lost')
                        ORDER BY follow_up LIMIT 10) t),
  'projects_active', (SELECT count(*) FROM km_projects WHERE status IN ('Planned', 'In Progress')),
  'projects_due',    (SELECT coalesce(json_agg(t), '[]'::json) FROM (
                        SELECT id, title, client_name, due_date, status FROM km_projects_v
                        WHERE status IN ('Planned', 'In Progress', 'On Hold')
                          AND due_date IS NOT NULL AND due_date <= current_date + 14
                        ORDER BY due_date LIMIT 10) t),
  'students_active', (SELECT count(*) FROM km_students WHERE status = 'Active'),
  'student_fees_due',(SELECT coalesce(sum(balance), 0) FROM km_students_v
                        WHERE status IN ('Active', 'Completed') AND balance > 0),
  'outstanding',     (SELECT coalesce(sum(balance), 0) FROM km_invoices_v WHERE state IN ('Sent', 'Partial', 'Overdue')),
  'overdue_invoices',(SELECT count(*) FROM km_invoices_v WHERE state = 'Overdue'),
  'income_total',    (SELECT coalesce(sum(amount), 0) FROM km_payments),
  'expense_total',   (SELECT coalesce(sum(amount), 0) FROM km_expenses),
  'payments_count',  (SELECT count(*) FROM km_payments),
  -- Indian financial year: 1 April to 31 March.
  'income_fy',       (SELECT coalesce(sum(amount), 0) FROM km_payments
                        WHERE date >= make_date(extract(year FROM current_date - interval '3 months')::int, 4, 1)),
  'income_month',    (SELECT coalesce(sum(amount), 0) FROM km_payments WHERE date >= date_trunc('month', current_date)),
  'expense_month',   (SELECT coalesce(sum(amount), 0) FROM km_expenses WHERE date >= date_trunc('month', current_date)),
  'monthly',         (SELECT json_agg(json_build_object(
                          'month',   to_char(m, 'YYYY-MM'),
                          'income',  (SELECT coalesce(sum(amount), 0) FROM km_payments WHERE date_trunc('month', date) = m),
                          'expense', (SELECT coalesce(sum(amount), 0) FROM km_expenses WHERE date_trunc('month', date) = m))
                        ORDER BY m)
                      FROM generate_series(date_trunc('month', current_date) - interval '11 months',
                                           date_trunc('month', current_date), interval '1 month') AS m)
)`

func (a *App) dashboard(w http.ResponseWriter, r *http.Request) {
	var out []byte
	if err := a.db.QueryRow(r.Context(), dashboardSQL).Scan(&out); err != nil {
		writeDBError(w, r, err)
		return
	}
	writeRaw(w, http.StatusOK, out)
}

// settingKeys are the company details printed on invoices.
var settingKeys = []string{
	"company_name", "address", "phone", "email", "website", "gstin", "pan", "state",
	"bank_name", "account_name", "account_no", "ifsc", "upi_id", "invoice_prefix", "invoice_terms",
}

func (a *App) getSettings(w http.ResponseWriter, r *http.Request) {
	var out []byte
	err := a.db.QueryRow(r.Context(), "SELECT coalesce(json_object_agg(key, value), '{}'::json) FROM km_settings").Scan(&out)
	if err != nil {
		writeDBError(w, r, err)
		return
	}
	writeRaw(w, http.StatusOK, out)
}

func (a *App) putSettings(w http.ResponseWriter, r *http.Request) {
	var data map[string]any
	if err := readJSON(r, &data); err != nil {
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
	for _, k := range settingKeys {
		v, ok := data[k]
		if !ok {
			continue
		}
		s, ok := v.(string)
		if !ok || len(s) > 2000 {
			writeError(w, http.StatusBadRequest, k+" has the wrong format")
			return
		}
		_, err := tx.Exec(ctx, `INSERT INTO km_settings (key, value) VALUES ($1::text, $2::text)
			ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value`, k, strings.TrimSpace(s))
		if err != nil {
			writeDBError(w, r, err)
			return
		}
	}
	if err := tx.Commit(ctx); err != nil {
		writeDBError(w, r, err)
		return
	}
	a.getSettings(w, r)
}

// publicLead stores an enquiry from the website's contact or booking form. No sign-in needed.
func (a *App) publicLead(w http.ResponseWriter, r *http.Request) {
	var req struct {
		Name    string `json:"name"`
		Phone   string `json:"phone"`
		Email   string `json:"email"`
		Service string `json:"service"`
		Message string `json:"message"`
		Trap    string `json:"company_website"` // hidden field; only bots fill it
	}
	if err := readJSON(r, &req); err != nil {
		writeError(w, http.StatusBadRequest, "Invalid request.")
		return
	}
	if req.Trap != "" {
		writeJSON(w, http.StatusOK, map[string]bool{"ok": true})
		return
	}
	req.Name = strings.TrimSpace(req.Name)
	req.Phone = strings.TrimSpace(req.Phone)
	req.Email = strings.TrimSpace(req.Email)
	req.Service = strings.TrimSpace(req.Service)
	req.Message = strings.TrimSpace(req.Message)

	switch {
	case req.Name == "":
		writeError(w, http.StatusBadRequest, "Please enter your name.")
		return
	case req.Phone == "" && req.Email == "":
		writeError(w, http.StatusBadRequest, "Please enter a phone number or email.")
		return
	case req.Email != "" && !validEmail(req.Email):
		writeError(w, http.StatusBadRequest, "Please enter a valid email.")
		return
	case utf8.RuneCountInString(req.Name) > 100, len(req.Phone) > 30, len(req.Email) > 150,
		utf8.RuneCountInString(req.Service) > 150, utf8.RuneCountInString(req.Message) > 3000:
		writeError(w, http.StatusBadRequest, "Some fields are too long.")
		return
	}
	if !a.leadLimiter.allow(clientIP(r)) {
		writeError(w, http.StatusTooManyRequests, "Too many requests. Please message us on WhatsApp instead.")
		return
	}
	_, err := a.db.Exec(r.Context(), `INSERT INTO km_leads (name, phone, email, service, message, source)
		VALUES ($1::text, $2::text, $3::text, $4::text, $5::text, 'Website')`,
		req.Name, req.Phone, req.Email, req.Service, req.Message)
	if err != nil {
		writeDBError(w, r, err)
		return
	}
	writeJSON(w, http.StatusCreated, map[string]bool{"ok": true})
}

func validEmail(s string) bool {
	addr, err := mail.ParseAddress(s)
	return err == nil && addr.Address == s && strings.Contains(s, ".")
}
