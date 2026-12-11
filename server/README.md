# KM Technologies admin API (Go)

Backend for the admin panel at `/admin-portal`: leads, clients, projects, students, invoices, payments and expenses.
It uses the existing Supabase PostgreSQL database. Its tables start with `km_`, so they never touch the training-platform tables, and they are created automatically on first start.

## Run locally

```sh
cd server
cp .env.example .env        # then fill it in
go run . gen-secret         # → JWT_SECRET
go run . hash-password      # → ADMIN_PASSWORD_HASH
go run .                    # API on http://localhost:8080
```

In the site folder, create `.env.local` with `VITE_ADMIN_API_URL=http://localhost:8080` and run `npm run dev`, then open `/admin-portal`.

## Deploy on Render (free)

1. render.com → New → Web Service → connect `khasim-123/kmtechnologies`.
2. Root directory `server`, runtime **Docker**, instance type **Free**.
3. Add the environment variables from `.env.example` (real values).
4. Deploy, then open `https://<service>.onrender.com/api/health`. It should say `"status":"ok"`.
5. In Vercel → Project → Settings → Environment Variables, add `VITE_ADMIN_API_URL=https://<service>.onrender.com` and redeploy the site.

On the free plan the API sleeps after 15 minutes without traffic, and the first request after that takes about 30–60 seconds.

## API

| Method | Path | Auth |
|---|---|---|
| GET | `/api/health` | none |
| POST | `/api/auth/login` | none, limited to 10 failed tries per 15 min per IP |
| POST | `/api/public/leads` | none: the website's contact form, limited to 5 per hour per IP |
| GET | `/api/admin/dashboard` | Bearer token |
| GET, PUT | `/api/admin/settings` | Bearer token |
| GET, POST | `/api/admin/{leads,clients,projects,students,invoices,payments,expenses}` | Bearer token |
| GET, PUT, DELETE | `/api/admin/{resource}/{id}` | Bearer token |

List endpoints take `?q=` for search plus filters such as `?status=`. Invoices get the next number in the Indian financial year (`KMT/2026-27/001`) when the number is left empty.
