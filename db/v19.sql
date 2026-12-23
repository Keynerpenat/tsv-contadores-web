BEGIN;
CREATE TABLE IF NOT EXISTS financial_reports (
 id uuid PRIMARY KEY, org_id uuid NOT NULL REFERENCES organizations(id), org_name text NOT NULL,
 kind text NOT NULL CHECK(kind IN ('cartera','situacion','resultados')), cutoff date NOT NULL,
 payload text NOT NULL, status text NOT NULL DEFAULT 'Borrador' CHECK(status IN ('Borrador','Aprobado')),
 created_by uuid NOT NULL REFERENCES panel_users(id), approved_by uuid REFERENCES panel_users(id),
 approved_at timestamptz, archived_at timestamptz, version int NOT NULL DEFAULT 1,
 created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS financial_reports_org_idx ON financial_reports(org_id, archived_at, created_at DESC);
CREATE TABLE IF NOT EXISTS candidates (
 id uuid PRIMARY KEY, payload text NOT NULL, cv_encrypted text NOT NULL,
 status text NOT NULL DEFAULT 'Nuevo' CHECK(status IN ('Nuevo','En revisión','Entrevista','Seleccionado','No seleccionado')),
 consent_at timestamptz NOT NULL DEFAULT now(), archived_at timestamptz,
 version int NOT NULL DEFAULT 1, created_at timestamptz NOT NULL DEFAULT now()
);
COMMIT;
