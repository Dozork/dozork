PRAGMA foreign_keys = ON;

-- =====================================================
-- PROJECTS
-- =====================================================

CREATE TABLE projects (
  id TEXT PRIMARY KEY,
  owner_id TEXT NOT NULL,
  name TEXT NOT NULL,
  slug TEXT NOT NULL,
  description TEXT,
  created_at INTEGER NOT NULL,
  updated_at INTEGER NOT NULL,

  UNIQUE(owner_id, slug),
  UNIQUE(id, owner_id)
);

CREATE INDEX idx_projects_owner
ON projects(owner_id);


-- =====================================================
-- PRODUCTS
-- =====================================================

CREATE TABLE products (
  id TEXT PRIMARY KEY,
  project_id TEXT NOT NULL,
  name TEXT NOT NULL,
  identifier TEXT NOT NULL,
  description TEXT,
  status TEXT NOT NULL DEFAULT 'active'
    CHECK(status IN ('active', 'archived')),
  created_at INTEGER NOT NULL,
  updated_at INTEGER NOT NULL,

  UNIQUE(project_id, identifier),
  UNIQUE(id, project_id),

  FOREIGN KEY(project_id)
    REFERENCES projects(id)
    ON DELETE RESTRICT
);

CREATE INDEX idx_products_project
ON products(project_id);


-- =====================================================
-- CUSTOMERS
-- =====================================================

CREATE TABLE customers (
  id TEXT PRIMARY KEY,
  project_id TEXT NOT NULL,
  name TEXT NOT NULL,
  email TEXT,
  external_reference TEXT,
  metadata TEXT,
  created_at INTEGER NOT NULL,
  updated_at INTEGER NOT NULL,

  UNIQUE(id, project_id),

  FOREIGN KEY(project_id)
    REFERENCES projects(id)
    ON DELETE RESTRICT
);

CREATE INDEX idx_customers_project
ON customers(project_id);

CREATE INDEX idx_customers_email
ON customers(project_id, email);


-- =====================================================
-- ENTITLEMENTS
-- =====================================================

CREATE TABLE entitlements (
  id TEXT PRIMARY KEY,
  product_id TEXT NOT NULL,
  key TEXT NOT NULL,
  name TEXT NOT NULL,
  description TEXT,
  value_type TEXT NOT NULL
    CHECK(value_type IN ('boolean', 'number', 'string', 'json')),
  default_value TEXT,
  created_at INTEGER NOT NULL,
  updated_at INTEGER NOT NULL,

  UNIQUE(product_id, key),
  UNIQUE(id, product_id),

  FOREIGN KEY(product_id)
    REFERENCES products(id)
    ON DELETE RESTRICT
);

CREATE INDEX idx_entitlements_product
ON entitlements(product_id);


-- =====================================================
-- LICENSES
-- =====================================================

CREATE TABLE licenses (
  id TEXT PRIMARY KEY,
  project_id TEXT NOT NULL,
  product_id TEXT NOT NULL,
  customer_id TEXT,
  key_hash TEXT NOT NULL UNIQUE,
  key_prefix TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'active'
    CHECK(status IN ('active', 'suspended', 'revoked')),
  expires_at INTEGER,
  max_activations INTEGER NOT NULL DEFAULT 1
    CHECK(max_activations >= 1),
  issued_at INTEGER NOT NULL,
  revoked_at INTEGER,
  created_at INTEGER NOT NULL,
  updated_at INTEGER NOT NULL,

  UNIQUE(id, product_id),

  FOREIGN KEY(product_id, project_id)
    REFERENCES products(id, project_id)
    ON DELETE RESTRICT,

  FOREIGN KEY(customer_id, project_id)
    REFERENCES customers(id, project_id)
    ON DELETE RESTRICT
);

CREATE INDEX idx_licenses_project
ON licenses(project_id);

CREATE INDEX idx_licenses_product
ON licenses(product_id);

CREATE INDEX idx_licenses_customer
ON licenses(customer_id);

CREATE INDEX idx_licenses_status
ON licenses(project_id, status);

CREATE INDEX idx_licenses_expiry
ON licenses(expires_at);


-- =====================================================
-- LICENSE ENTITLEMENTS
-- =====================================================

CREATE TABLE license_entitlements (
  license_id TEXT NOT NULL,
  product_id TEXT NOT NULL,
  entitlement_id TEXT NOT NULL,
  value TEXT NOT NULL,
  created_at INTEGER NOT NULL,
  updated_at INTEGER NOT NULL,

  PRIMARY KEY(license_id, entitlement_id),

  FOREIGN KEY(license_id, product_id)
    REFERENCES licenses(id, product_id)
    ON DELETE RESTRICT,

  FOREIGN KEY(entitlement_id, product_id)
    REFERENCES entitlements(id, product_id)
    ON DELETE RESTRICT
);


-- =====================================================
-- DEVICE ACTIVATIONS
-- =====================================================

CREATE TABLE activations (
  id TEXT PRIMARY KEY,
  license_id TEXT NOT NULL,
  device_fingerprint_hash TEXT NOT NULL,
  device_name TEXT,
  status TEXT NOT NULL DEFAULT 'active'
    CHECK(status IN ('active', 'deactivated')),
  activated_at INTEGER NOT NULL,
  deactivated_at INTEGER,
  last_verified_at INTEGER,

  FOREIGN KEY(license_id)
    REFERENCES licenses(id)
    ON DELETE RESTRICT
);

CREATE INDEX idx_activations_license
ON activations(license_id);

CREATE INDEX idx_activations_status
ON activations(license_id, status);

CREATE UNIQUE INDEX idx_activations_active_device
ON activations(license_id, device_fingerprint_hash)
WHERE status = 'active';


-- =====================================================
-- DEVELOPER API KEYS
-- =====================================================

CREATE TABLE api_keys (
  id TEXT PRIMARY KEY,
  project_id TEXT NOT NULL,
  name TEXT NOT NULL,
  key_hash TEXT NOT NULL UNIQUE,
  key_prefix TEXT NOT NULL,
  permissions TEXT NOT NULL DEFAULT '[]'
    CHECK(json_valid(permissions)),
  last_used_at INTEGER,
  expires_at INTEGER,
  revoked_at INTEGER,
  created_at INTEGER NOT NULL,

  FOREIGN KEY(project_id)
    REFERENCES projects(id)
    ON DELETE RESTRICT
);

CREATE INDEX idx_api_keys_project
ON api_keys(project_id);


-- =====================================================
-- AUDIT LOGS
-- =====================================================

CREATE TABLE audit_logs (
  id TEXT PRIMARY KEY,
  project_id TEXT NOT NULL,
  actor_id TEXT,
  action TEXT NOT NULL,
  resource_type TEXT NOT NULL,
  resource_id TEXT,
  metadata TEXT
    CHECK(metadata IS NULL OR json_valid(metadata)),
  created_at INTEGER NOT NULL,

  FOREIGN KEY(project_id)
    REFERENCES projects(id)
    ON DELETE RESTRICT
);

CREATE INDEX idx_audit_project_created
ON audit_logs(project_id, created_at);

CREATE INDEX idx_audit_resource
ON audit_logs(resource_type, resource_id); the 
