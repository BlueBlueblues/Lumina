export const SCHEMA_SQL = `
CREATE TABLE IF NOT EXISTS sync_vaults (
  id uuid PRIMARY KEY,
  recovery_hash text NOT NULL UNIQUE,
  e2ee_enabled boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE sync_vaults ADD COLUMN IF NOT EXISTS e2ee_enabled boolean NOT NULL DEFAULT false;
ALTER TABLE sync_vaults ADD COLUMN IF NOT EXISTS mcp_readonly_enabled boolean NOT NULL DEFAULT true;
ALTER TABLE sync_vaults ADD COLUMN IF NOT EXISTS mcp_scope text NOT NULL DEFAULT '30d' CHECK (mcp_scope IN ('all', '30d', '7d'));
ALTER TABLE sync_vaults ADD COLUMN IF NOT EXISTS mcp_exclude_demo boolean NOT NULL DEFAULT true;

CREATE TABLE IF NOT EXISTS sync_devices (
  id uuid PRIMARY KEY,
  vault_id uuid NOT NULL REFERENCES sync_vaults(id) ON DELETE CASCADE,
  name text NOT NULL,
  token_hash text NOT NULL UNIQUE,
  created_at timestamptz NOT NULL DEFAULT now(),
  last_seen_at timestamptz,
  revoked_at timestamptz
);

CREATE INDEX IF NOT EXISTS idx_sync_devices_vault ON sync_devices (vault_id);

CREATE TABLE IF NOT EXISTS pairing_codes (
  code_hash text PRIMARY KEY,
  vault_id uuid NOT NULL REFERENCES sync_vaults(id) ON DELETE CASCADE,
  created_by_device uuid REFERENCES sync_devices(id) ON DELETE SET NULL,
  expires_at timestamptz NOT NULL,
  used_at timestamptz,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_pairing_codes_vault ON pairing_codes (vault_id);

CREATE TABLE IF NOT EXISTS memories (
  vault_id uuid NOT NULL REFERENCES sync_vaults(id) ON DELETE CASCADE,
  id text NOT NULL,
  title text NOT NULL DEFAULT '',
  content text NOT NULL DEFAULT '',
  record_date text CHECK (record_date IS NULL OR record_date ~ '^\\d{4}-\\d{2}-\\d{2}$'),
  mood text,
  tags text[] NOT NULL DEFAULT '{}',
  ai_facts jsonb NOT NULL DEFAULT '[]'::jsonb CHECK (jsonb_typeof(ai_facts) = 'array'),
  supplement text,
  has_photo boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL,
  updated_at timestamptz NOT NULL,
  revision integer NOT NULL CHECK (revision >= 1),
  device_id uuid NOT NULL,
  deleted_at timestamptz,
  PRIMARY KEY (vault_id, id)
);

CREATE INDEX IF NOT EXISTS idx_memories_vault_updated ON memories (vault_id, updated_at DESC);

ALTER TABLE memories ADD COLUMN IF NOT EXISTS original jsonb;

CREATE TABLE IF NOT EXISTS sync_events (
  id bigserial PRIMARY KEY,
  vault_id uuid NOT NULL REFERENCES sync_vaults(id) ON DELETE CASCADE,
  memory_id text NOT NULL,
  revision integer NOT NULL CHECK (revision >= 0),
  device_id uuid NOT NULL,
  operation text NOT NULL CHECK (operation IN ('upsert', 'delete', 'conflict')),
  payload jsonb NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_sync_events_vault_id ON sync_events (vault_id, id);

ALTER TABLE sync_vaults ADD COLUMN IF NOT EXISTS passport_username text;
ALTER TABLE sync_vaults ADD COLUMN IF NOT EXISTS passport_auth_hash text;
ALTER TABLE sync_vaults ADD COLUMN IF NOT EXISTS passport_kdf_salt text;
ALTER TABLE sync_vaults ADD COLUMN IF NOT EXISTS shiguang_cipher text;
ALTER TABLE sync_vaults ADD COLUMN IF NOT EXISTS shiguang_updated_at timestamptz;
CREATE UNIQUE INDEX IF NOT EXISTS idx_sync_vaults_passport_username
  ON sync_vaults (lower(passport_username))
  WHERE passport_username IS NOT NULL;

ALTER TABLE sync_vaults ADD COLUMN IF NOT EXISTS email_hash text;
ALTER TABLE sync_vaults ADD COLUMN IF NOT EXISTS email_masked text;
CREATE UNIQUE INDEX IF NOT EXISTS idx_sync_vaults_email_hash
  ON sync_vaults (email_hash)
  WHERE email_hash IS NOT NULL;

CREATE TABLE IF NOT EXISTS email_otp_codes (
  id uuid PRIMARY KEY,
  email_hash text NOT NULL,
  code_hash text NOT NULL,
  purpose text NOT NULL CHECK (purpose IN ('register', 'login')),
  expires_at timestamptz NOT NULL,
  used_at timestamptz,
  attempts integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_email_otp_lookup
  ON email_otp_codes (email_hash, created_at DESC);
`;
