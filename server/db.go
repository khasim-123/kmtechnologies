package main

import (
	"context"
	_ "embed"
	"errors"
	"net/http"

	"github.com/jackc/pgx/v5"
	"github.com/jackc/pgx/v5/pgconn"
	"github.com/jackc/pgx/v5/pgxpool"
)

//go:embed schema.sql
var schemaSQL string

func openDB(ctx context.Context, url string) (*pgxpool.Pool, error) {
	cfg, err := pgxpool.ParseConfig(url)
	if err != nil {
		return nil, err
	}
	// Neon's connection strings add channel_binding=require; this pgx version doesn't support it and
	// would send it to the server as an unknown setting. The connection is still TLS (sslmode=require).
	delete(cfg.ConnConfig.RuntimeParams, "channel_binding")
	// Dates like "today" and "this month" follow Indian time.
	cfg.ConnConfig.RuntimeParams["timezone"] = "Asia/Kolkata"
	// No server-side prepared statements, so it also works through Supabase's transaction pooler.
	cfg.ConnConfig.DefaultQueryExecMode = pgx.QueryExecModeExec
	cfg.MaxConns = 5
	pool, err := pgxpool.NewWithConfig(ctx, cfg)
	if err != nil {
		return nil, err
	}
	if err := pool.Ping(ctx); err != nil {
		pool.Close()
		return nil, err
	}
	return pool, nil
}

// migrate runs schema.sql as one multi-statement script inside a transaction.
func migrate(ctx context.Context, pool *pgxpool.Pool) error {
	conn, err := pool.Acquire(ctx)
	if err != nil {
		return err
	}
	defer conn.Release()
	_, err = conn.Conn().PgConn().Exec(ctx, "BEGIN;\n"+schemaSQL+"\nCOMMIT;").ReadAll()
	if err != nil {
		_, _ = conn.Conn().PgConn().Exec(ctx, "ROLLBACK").ReadAll()
	}
	return err
}

// dbError turns a database error into an HTTP status and a message that is safe to show.
func dbError(err error) (int, string) {
	if errors.Is(err, pgx.ErrNoRows) {
		return http.StatusNotFound, "Not found."
	}
	var pg *pgconn.PgError
	if errors.As(err, &pg) {
		switch pg.Code {
		case "23503":
			return http.StatusBadRequest, "A linked record does not exist."
		case "23505":
			return http.StatusConflict, "That value is already used by another record."
		case "23514", "23502":
			return http.StatusBadRequest, "A value is missing or out of range."
		case "22P02", "22007", "22008", "22003":
			return http.StatusBadRequest, "A value has the wrong format."
		}
	}
	return http.StatusInternalServerError, "Something went wrong on the server."
}
