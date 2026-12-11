-- KM Technologies admin panel schema. Runs on every start; everything is idempotent.
-- Tables use the km_ prefix so they never clash with the training-platform tables in the same database.

CREATE TABLE IF NOT EXISTS km_leads (
  id          uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name        text NOT NULL,
  phone       text NOT NULL DEFAULT '',
  email       text NOT NULL DEFAULT '',
  source      text NOT NULL DEFAULT 'Website',
  service     text NOT NULL DEFAULT '',
  message     text NOT NULL DEFAULT '',
  status      text NOT NULL DEFAULT 'New',
  value       numeric(12,2),
  follow_up   date,
  notes       text NOT NULL DEFAULT '',
  created_at  timestamptz NOT NULL DEFAULT now(),
  updated_at  timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS km_clients (
  id          uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name        text NOT NULL,
  company     text NOT NULL DEFAULT '',
  email       text NOT NULL DEFAULT '',
  phone       text NOT NULL DEFAULT '',
  city        text NOT NULL DEFAULT '',
  gstin       text NOT NULL DEFAULT '',
  address     text NOT NULL DEFAULT '',
  notes       text NOT NULL DEFAULT '',
  created_at  timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS km_projects (
  id          uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  client_id   uuid REFERENCES km_clients(id) ON DELETE SET NULL,
  title       text NOT NULL,
  kind        text NOT NULL DEFAULT 'Website',
  status      text NOT NULL DEFAULT 'Planned',
  start_date  date,
  due_date    date,
  quoted      numeric(12,2),
  description text NOT NULL DEFAULT '',
  notes       text NOT NULL DEFAULT '',
  created_at  timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS km_milestones (
  id          uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  project_id  uuid NOT NULL REFERENCES km_projects(id) ON DELETE CASCADE,
  title       text NOT NULL DEFAULT '',
  due_date    date,
  amount      numeric(12,2),
  done        boolean NOT NULL DEFAULT false,
  position    int NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS km_students (
  id            uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name          text NOT NULL,
  phone         text NOT NULL DEFAULT '',
  email         text NOT NULL DEFAULT '',
  college       text NOT NULL DEFAULT '',
  degree        text NOT NULL DEFAULT '',
  branch        text NOT NULL DEFAULT '',
  year          text NOT NULL DEFAULT '',
  program       text NOT NULL DEFAULT 'Final Year Project',
  project_title text NOT NULL DEFAULT '',
  batch         text NOT NULL DEFAULT '',
  status        text NOT NULL DEFAULT 'Enquiry',
  fee           numeric(12,2),
  progress      int NOT NULL DEFAULT 0 CHECK (progress BETWEEN 0 AND 100),
  start_date    date,
  notes         text NOT NULL DEFAULT '',
  created_at    timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS km_invoices (
  id           uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  number       text NOT NULL UNIQUE,
  client_id    uuid REFERENCES km_clients(id)  ON DELETE SET NULL,
  student_id   uuid REFERENCES km_students(id) ON DELETE SET NULL,
  project_id   uuid REFERENCES km_projects(id) ON DELETE SET NULL,
  bill_name    text NOT NULL,
  bill_email   text NOT NULL DEFAULT '',
  bill_phone   text NOT NULL DEFAULT '',
  bill_address text NOT NULL DEFAULT '',
  bill_gstin   text NOT NULL DEFAULT '',
  issue_date   date NOT NULL DEFAULT current_date,
  due_date     date,
  gst_rate     numeric(5,2) NOT NULL DEFAULT 0,
  inter_state  boolean NOT NULL DEFAULT false,
  status       text NOT NULL DEFAULT 'Draft',
  notes        text NOT NULL DEFAULT '',
  created_at   timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS km_invoice_items (
  id          uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  invoice_id  uuid NOT NULL REFERENCES km_invoices(id) ON DELETE CASCADE,
  description text NOT NULL DEFAULT '',
  qty         numeric(12,2) NOT NULL DEFAULT 1,
  rate        numeric(12,2) NOT NULL DEFAULT 0,
  position    int NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS km_payments (
  id          uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  date        date NOT NULL DEFAULT current_date,
  amount      numeric(12,2) NOT NULL,
  method      text NOT NULL DEFAULT 'UPI',
  payer       text NOT NULL DEFAULT '',
  invoice_id  uuid REFERENCES km_invoices(id) ON DELETE SET NULL,
  project_id  uuid REFERENCES km_projects(id) ON DELETE SET NULL,
  student_id  uuid REFERENCES km_students(id) ON DELETE SET NULL,
  reference   text NOT NULL DEFAULT '',
  notes       text NOT NULL DEFAULT '',
  created_at  timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS km_expenses (
  id          uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  date        date NOT NULL DEFAULT current_date,
  amount      numeric(12,2) NOT NULL,
  category    text NOT NULL DEFAULT 'Other',
  description text NOT NULL DEFAULT '',
  created_at  timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS km_settings (
  key   text PRIMARY KEY,
  value text NOT NULL DEFAULT ''
);

CREATE INDEX IF NOT EXISTS km_milestones_project_idx ON km_milestones(project_id);
CREATE INDEX IF NOT EXISTS km_invoice_items_invoice_idx ON km_invoice_items(invoice_id);
CREATE INDEX IF NOT EXISTS km_payments_invoice_idx ON km_payments(invoice_id);
CREATE INDEX IF NOT EXISTS km_payments_project_idx ON km_payments(project_id);
CREATE INDEX IF NOT EXISTS km_payments_student_idx ON km_payments(student_id);

-- Views are rebuilt on every start so they always match the code.
DROP VIEW IF EXISTS km_payments_v;
DROP VIEW IF EXISTS km_invoices_v;
DROP VIEW IF EXISTS km_students_v;
DROP VIEW IF EXISTS km_projects_v;

CREATE VIEW km_projects_v AS
SELECT p.*,
       c.name AS client_name,
       ms.milestones,
       coalesce(pay.received, 0) AS received
FROM km_projects p
LEFT JOIN km_clients c ON c.id = p.client_id
CROSS JOIN LATERAL (
  SELECT coalesce(json_agg(json_build_object(
           'id', m.id, 'title', m.title, 'due_date', m.due_date,
           'amount', m.amount, 'done', m.done) ORDER BY m.position), '[]'::json) AS milestones
  FROM km_milestones m WHERE m.project_id = p.id
) ms
LEFT JOIN LATERAL (
  SELECT sum(amount) AS received FROM km_payments WHERE project_id = p.id
) pay ON true;

CREATE VIEW km_students_v AS
SELECT s.*,
       coalesce(pay.paid, 0) AS paid,
       coalesce(s.fee, 0) - coalesce(pay.paid, 0) AS balance
FROM km_students s
LEFT JOIN LATERAL (
  SELECT sum(amount) AS paid FROM km_payments WHERE student_id = s.id
) pay ON true;

CREATE VIEW km_invoices_v AS
SELECT b.*,
       b.total - b.paid AS balance,
       CASE
         WHEN b.status IN ('Draft', 'Cancelled')  THEN b.status
         WHEN b.total > 0 AND b.paid >= b.total   THEN 'Paid'
         WHEN b.due_date < current_date           THEN 'Overdue'
         WHEN b.paid > 0                          THEN 'Partial'
         ELSE 'Sent'
       END AS state
FROM (
  SELECT i.*,
         c.name AS client_name,
         it.items,
         it.subtotal,
         round(it.subtotal * i.gst_rate / 100, 2)              AS tax,
         it.subtotal + round(it.subtotal * i.gst_rate / 100, 2) AS total,
         coalesce(pay.paid, 0)                                  AS paid
  FROM km_invoices i
  LEFT JOIN km_clients c ON c.id = i.client_id
  CROSS JOIN LATERAL (
    SELECT coalesce(json_agg(json_build_object(
             'id', x.id, 'description', x.description, 'qty', x.qty, 'rate', x.rate)
             ORDER BY x.position), '[]'::json) AS items,
           coalesce(sum(round(x.qty * x.rate, 2)), 0) AS subtotal
    FROM km_invoice_items x WHERE x.invoice_id = i.id
  ) it
  LEFT JOIN LATERAL (
    SELECT sum(amount) AS paid FROM km_payments WHERE invoice_id = i.id
  ) pay ON true
) b;

CREATE VIEW km_payments_v AS
SELECT p.*,
       i.number        AS invoice_number,
       pr.title        AS project_title,
       s.name          AS student_name
FROM km_payments p
LEFT JOIN km_invoices i  ON i.id  = p.invoice_id
LEFT JOIN km_projects pr ON pr.id = p.project_id
LEFT JOIN km_students s  ON s.id  = p.student_id;
