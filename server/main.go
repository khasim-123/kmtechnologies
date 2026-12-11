// Command server is the KM Technologies admin panel API.
//
//	server                  start the API (needs the environment variables in .env.example)
//	server hash-password    read a password on stdin and print its bcrypt hash for ADMIN_PASSWORD_HASH
//	server gen-secret       print a random value for JWT_SECRET
package main

import (
	"bufio"
	"context"
	"crypto/rand"
	"encoding/base64"
	"errors"
	"fmt"
	"log"
	"net/http"
	"os"
	"os/signal"
	"strings"
	"syscall"
	"time"

	"github.com/jackc/pgx/v5/pgxpool"
	"golang.org/x/crypto/bcrypt"
)

type config struct {
	DatabaseURL string
	JWTSecret   []byte
	AdminEmail  string
	AdminHash   []byte
	Origins     []string
	Port        string
}

type App struct {
	db           *pgxpool.Pool
	cfg          config
	loginLimiter *limiter
	leadLimiter  *limiter
}

func main() {
	loadDotEnv(".env")

	if len(os.Args) > 1 {
		switch os.Args[1] {
		case "hash-password":
			hashPasswordCmd()
			return
		case "gen-secret":
			fmt.Println(randomSecret())
			return
		default:
			log.Fatalf("unknown command %q (use hash-password or gen-secret)", os.Args[1])
		}
	}

	cfg, err := loadConfig()
	if err != nil {
		log.Fatal(err)
	}

	ctx, stop := signal.NotifyContext(context.Background(), os.Interrupt, syscall.SIGTERM)
	defer stop()

	pool, err := openDB(ctx, cfg.DatabaseURL)
	if err != nil {
		log.Fatalf("database: %v", err)
	}
	defer pool.Close()

	if err := migrate(ctx, pool); err != nil {
		log.Fatalf("migrate: %v", err)
	}

	app := &App{
		db:           pool,
		cfg:          cfg,
		loginLimiter: newLimiter(10, 15*time.Minute),
		leadLimiter:  newLimiter(5, time.Hour),
	}

	srv := &http.Server{
		Addr:              ":" + cfg.Port,
		Handler:           app.routes(),
		ReadHeaderTimeout: 10 * time.Second,
		ReadTimeout:       30 * time.Second,
		WriteTimeout:      30 * time.Second,
		IdleTimeout:       120 * time.Second,
	}

	go func() {
		<-ctx.Done()
		shutdownCtx, cancel := context.WithTimeout(context.Background(), 10*time.Second)
		defer cancel()
		_ = srv.Shutdown(shutdownCtx)
	}()

	log.Printf("KM admin API listening on :%s", cfg.Port)
	if err := srv.ListenAndServe(); err != nil && !errors.Is(err, http.ErrServerClosed) {
		log.Fatal(err)
	}
}

func loadConfig() (config, error) {
	c := config{
		DatabaseURL: os.Getenv("DATABASE_URL"),
		JWTSecret:   []byte(os.Getenv("JWT_SECRET")),
		AdminEmail:  strings.ToLower(strings.TrimSpace(os.Getenv("ADMIN_EMAIL"))),
		AdminHash:   []byte(strings.TrimSpace(os.Getenv("ADMIN_PASSWORD_HASH"))),
		Port:        os.Getenv("PORT"),
	}
	for _, o := range strings.Split(os.Getenv("ALLOWED_ORIGINS"), ",") {
		if o = strings.TrimRight(strings.TrimSpace(o), "/"); o != "" {
			c.Origins = append(c.Origins, o)
		}
	}
	if c.Port == "" {
		c.Port = "8080"
	}

	var missing []string
	if c.DatabaseURL == "" {
		missing = append(missing, "DATABASE_URL")
	}
	if c.AdminEmail == "" {
		missing = append(missing, "ADMIN_EMAIL")
	}
	if len(c.AdminHash) == 0 {
		missing = append(missing, "ADMIN_PASSWORD_HASH")
	}
	if len(missing) > 0 {
		return c, fmt.Errorf("missing environment variables: %s (see .env.example)", strings.Join(missing, ", "))
	}
	if len(c.JWTSecret) < 32 {
		return c, errors.New("JWT_SECRET must be at least 32 characters (run: server gen-secret)")
	}
	if _, err := bcrypt.Cost(c.AdminHash); err != nil {
		return c, errors.New("ADMIN_PASSWORD_HASH is not a bcrypt hash (run: server hash-password)")
	}
	return c, nil
}

// loadDotEnv reads KEY=VALUE lines from path into the environment, without
// overriding variables that are already set. A missing file is ignored.
func loadDotEnv(path string) {
	f, err := os.Open(path)
	if err != nil {
		return
	}
	defer f.Close()
	sc := bufio.NewScanner(f)
	for sc.Scan() {
		line := strings.TrimSpace(sc.Text())
		if line == "" || strings.HasPrefix(line, "#") {
			continue
		}
		k, v, ok := strings.Cut(line, "=")
		if !ok {
			continue
		}
		k = strings.TrimSpace(k)
		v = strings.TrimSpace(v)
		if len(v) >= 2 && (v[0] == '"' || v[0] == '\'') && v[len(v)-1] == v[0] {
			v = v[1 : len(v)-1]
		}
		if _, exists := os.LookupEnv(k); !exists {
			os.Setenv(k, v)
		}
	}
}

func hashPasswordCmd() {
	fmt.Fprint(os.Stderr, "Password (at least 10 characters): ")
	line, err := bufio.NewReader(os.Stdin).ReadString('\n')
	if err != nil && line == "" {
		log.Fatal("no password given")
	}
	pw := strings.TrimRight(line, "\r\n")
	if len(pw) < 10 {
		log.Fatal("password must be at least 10 characters")
	}
	hash, err := bcrypt.GenerateFromPassword([]byte(pw), 12)
	if err != nil {
		log.Fatal(err)
	}
	fmt.Println(string(hash))
}

func randomSecret() string {
	b := make([]byte, 48)
	if _, err := rand.Read(b); err != nil {
		log.Fatal(err)
	}
	return base64.RawURLEncoding.EncodeToString(b)
}
