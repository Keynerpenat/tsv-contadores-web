CREATE TABLE IF NOT EXISTS organizations (
 id uuid PRIMARY KEY, name text NOT NULL, type text NOT NULL CHECK(type IN ('individual','company')),
 email text NOT NULL DEFAULT '', phone text NOT NULL DEFAULT '', city text NOT NULL DEFAULT 'Otra',
 tax_id text NOT NULL DEFAULT '', notes text NOT NULL DEFAULT '', version integer NOT NULL DEFAULT 1,
 archived_at timestamptz, created_at timestamptz NOT NULL DEFAULT now(), updated_at timestamptz NOT NULL DEFAULT now()
);
CREATE TABLE IF NOT EXISTS panel_users (
 id uuid PRIMARY KEY, name text NOT NULL, email text UNIQUE NOT NULL, role text NOT NULL CHECK(role IN ('superadmin','admin','contador','comercial','tecnologia','cliente','empresa')),
 org_id uuid REFERENCES organizations(id), active boolean NOT NULL DEFAULT true, password_hash text NOT NULL,
 must_change boolean NOT NULL DEFAULT false, permissions jsonb NOT NULL DEFAULT '{}'::jsonb,
 mfa_secret text, mfa_pending text, last_totp_step bigint NOT NULL DEFAULT -1,
 version integer NOT NULL DEFAULT 1, created_at timestamptz NOT NULL DEFAULT now(), updated_at timestamptz NOT NULL DEFAULT now(),
 CHECK ((role IN ('cliente','empresa') AND org_id IS NOT NULL) OR (role NOT IN ('cliente','empresa') AND org_id IS NULL))
);
CREATE TABLE IF NOT EXISTS sessions (
 token_hash text PRIMARY KEY, csrf_token text NOT NULL, user_id uuid NOT NULL REFERENCES panel_users(id) ON DELETE CASCADE,
 expires_at timestamptz NOT NULL, created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS sessions_user_idx ON sessions(user_id);
CREATE INDEX IF NOT EXISTS sessions_exp_idx ON sessions(expires_at);
CREATE TABLE IF NOT EXISTS rate_limits ( key text PRIMARY KEY, count integer NOT NULL, window_start timestamptz NOT NULL);
CREATE TABLE IF NOT EXISTS records (
 id uuid PRIMARY KEY, module text NOT NULL CHECK(module IN ('agenda','oportunidades','cotizaciones','proyectos','tareas','documentos','solicitudes','ingresos','canales')),
 org_id uuid REFERENCES organizations(id), assignee_id uuid REFERENCES panel_users(id),
 area text NOT NULL CHECK(area IN ('Contable','Digital','Administrativa')), visibility text NOT NULL CHECK(visibility IN ('Interno','Cliente')),
 data jsonb NOT NULL, created_by uuid REFERENCES panel_users(id), version int NOT NULL DEFAULT 1,
 archived_at timestamptz, created_at timestamptz NOT NULL DEFAULT now(), updated_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS records_module_idx ON records(module, archived_at, created_at DESC);
CREATE INDEX IF NOT EXISTS records_scope_idx ON records(org_id, module, archived_at);
CREATE TABLE IF NOT EXISTS files (
 record_id uuid PRIMARY KEY REFERENCES records(id), file_name text NOT NULL, mime text NOT NULL, size integer NOT NULL CHECK(size <= 2500000), encrypted text NOT NULL, created_at timestamptz NOT NULL DEFAULT now()
);
CREATE TABLE IF NOT EXISTS audit_events (
 id uuid PRIMARY KEY, actor_id uuid REFERENCES panel_users(id), actor_name text NOT NULL, action text NOT NULL, module text NOT NULL,
 target_id uuid, summary text NOT NULL, created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS audit_date_idx ON audit_events(created_at DESC);
CREATE TABLE IF NOT EXISTS outbox (
 id uuid PRIMARY KEY, recipient text NOT NULL, subject text NOT NULL, body text NOT NULL, status text NOT NULL DEFAULT 'Pendiente' CHECK(status IN ('Pendiente','En proceso','Enviado','Error')),
 attempts integer NOT NULL DEFAULT 0, last_error text, created_at timestamptz NOT NULL DEFAULT now(), updated_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS outbox_status_idx ON outbox(status, created_at);
CREATE TABLE IF NOT EXISTS inbound_dedupe ( request_key text PRIMARY KEY, record_id uuid NOT NULL, created_at timestamptz NOT NULL DEFAULT now());
