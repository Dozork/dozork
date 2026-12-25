
import { useMemo, useState } from "react";
import "./documentation.css";

type DocItem = {
  id: string;
  title: string;
  group: string;
};

const docItems: DocItem[] = [
  { id: "introduction", title: "Introduction", group: "START HERE" },
  { id: "quickstart", title: "Quickstart", group: "START HERE" },
  { id: "architecture", title: "Architecture", group: "FOUNDATIONS" },
  { id: "projects-products", title: "Projects and products", group: "FOUNDATIONS" },
  { id: "licenses", title: "Licenses", group: "FOUNDATIONS" },
  { id: "entitlements", title: "Entitlements", group: "FOUNDATIONS" },
  { id: "activations", title: "Activations and devices", group: "FOUNDATIONS" },
  { id: "lifecycle", title: "License lifecycle", group: "FOUNDATIONS" },
  { id: "integration", title: "Integration guide", group: "DEVELOPMENT" },
  { id: "verification", title: "License verification", group: "DEVELOPMENT" },
  { id: "api-overview", title: "API overview", group: "API REFERENCE" },
  { id: "api-auth", title: "Authentication", group: "API REFERENCE" },
  { id: "api-errors", title: "Errors and responses", group: "API REFERENCE" },
  { id: "sdk", title: "SDK strategy", group: "DEVELOPMENT" },
  { id: "security", title: "Security", group: "OPERATIONS" },
  { id: "production", title: "Production checklist", group: "OPERATIONS" },
  { id: "troubleshooting", title: "Troubleshooting", group: "OPERATIONS" },
  { id: "glossary", title: "Glossary", group: "REFERENCE" },
];

function CodeSample({
  title,
  language,
  code,
}: {
  title: string;
  language: string;
  code: string;
}) {
  const [copied, setCopied] = useState(false);

  async function copyCode() {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="docs-code">
      <div className="docs-code-top">
        <div>
          <span className="docs-code-dot" />
          <span>{title}</span>
        </div>
        <div className="docs-code-actions">
          <span>{language}</span>
          <button type="button" onClick={copyCode}>
            {copied ? "Copied" : "Copy"}
          </button>
        </div>
      </div>
      <pre>
        <code>{code}</code>
      </pre>
    </div>
  );
}

function Status({ children }: { children: React.ReactNode }) {
  return <span className="docs-status">{children}</span>;
}

function InfoNote({
  title,
  children,
  type = "info",
}: {
  title: string;
  children: React.ReactNode;
  type?: "info" | "warning";
}) {
  return (
    <aside className={`docs-note docs-note-${type}`}>
      <span className="docs-note-mark">{type === "warning" ? "!" : "i"}</span>
      <div>
        <strong>{title}</strong>
        <p>{children}</p>
      </div>
    </aside>
  );
}

export default function Documentation() {
  const [search, setSearch] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [active, setActive] = useState("introduction");

  const filteredItems = useMemo(() => {
    const query = search.trim().toLowerCase();

    if (!query) return docItems;

    return docItems.filter((item) =>
      `${item.title} ${item.group} ${item.id}`.toLowerCase().includes(query)
    );
  }, [search]);

  const groups = [...new Set(filteredItems.map((item) => item.group))];

  function navigateTo(id: string) {
    setActive(id);
    setMobileOpen(false);
    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }

  return (
    <main className="docs-page">
      <header className="docs-heading">
        <div className="docs-heading-inner">
          <div className="docs-breadcrumb">
            <span>DOZORK</span>
            <span>/</span>
            <span>DOCUMENTATION</span>
          </div>

          <div className="docs-heading-main">
            <div>
              <span className="docs-kicker">DEVELOPER DOCUMENTATION</span>
              <h1>Build with Dozork.</h1>
              <p>
                Understand the licensing model, follow integration
                principles and prepare your software for license-based access
                management.
              </p>
            </div>

            <div className="docs-version">
              <span className="docs-version-dot" />
              <div>
                <strong>Pre-release documentation</strong>
                <span>Capabilities are labelled by availability.</span>
              </div>
            </div>
          </div>

          <div className="docs-heading-meta">
            <span>GUIDES &amp; REFERENCE</span>
            <span>DEVELOPER RESOURCE</span>
            <span>DOZORK / V1 DIRECTION</span>
          </div>
        </div>
      </header>

      <div className="docs-layout">
        <button
          className="docs-mobile-toggle"
          type="button"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-expanded={mobileOpen}
        >
          <span>{mobileOpen ? "Close documentation menu" : "Browse documentation"}</span>
          <span>{mobileOpen ? "−" : "+"}</span>
        </button>

        <aside className={`docs-sidebar ${mobileOpen ? "is-open" : ""}`}>
          <div className="docs-search">
            <span>⌕</span>
            <input
              type="search"
              placeholder="Search documentation..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              aria-label="Search documentation"
            />
            <kbd>/</kbd>
          </div>

          <div className="docs-nav">
            {groups.length === 0 && (
              <p className="docs-no-results">No matching documentation.</p>
            )}

            {groups.map((group) => (
              <div className="docs-nav-group" key={group}>
                <span className="docs-nav-label">{group}</span>
                {filteredItems
                  .filter((item) => item.group === group)
                  .map((item) => (
                    <button
                      type="button"
                      key={item.id}
                      className={`docs-nav-item ${active === item.id ? "active" : ""}`}
                      onClick={() => navigateTo(item.id)}
                    >
                      <span>{item.title}</span>
                      {active === item.id && <span className="docs-nav-active">—</span>}
                    </button>
                  ))}
              </div>
            ))}
          </div>

          <div className="docs-sidebar-bottom">
            <span>DOZORK DOCUMENTATION</span>
            <span>Built for developers.</span>
          </div>
        </aside>

        <article className="docs-content">
          <section id="introduction" className="docs-section docs-intro">
            <div className="docs-section-meta">
              <span>01 / START HERE</span>
              <Status>Documentation</Status>
            </div>
            <h2>Introduction</h2>
            <p className="docs-lead">
              Dozork is being developed as licensing infrastructure for
              independent software products and the developers who build
              them.
            </p>
            <p>
              It is designed to provide a central place to create products,
              issue licenses, define access rules and manage activations.
              Applications can then use a verification layer to determine
              whether a license should grant access.
            </p>

            <div className="docs-callout-grid">
              <div>
                <span>01</span>
                <strong>Issue</strong>
                <p>Create and manage software licenses for your products.</p>
              </div>
              <div>
                <span>02</span>
                <strong>Verify</strong>
                <p>Allow an application to check a license's validity.</p>
              </div>
              <div>
                <span>03</span>
                <strong>Control</strong>
                <p>Manage status, entitlements and device activations.</p>
              </div>
            </div>

            <h3>Who is Dozork for?</h3>
            <p>
              The intended users include independent developers, software
              businesses, desktop and mobile application developers,
              maintainers of commercial open-source projects and small SaaS
              teams that need a licensing layer.
            </p>

            <h3>What you will find here</h3>
            <ul>
              <li>Conceptual explanations of the licensing model.</li>
              <li>Guides for designing an application integration.</li>
              <li>Reference material for the planned management and
                verification APIs.</li>
              <li>Security and operational guidance for production systems.</li>
            </ul>

            <InfoNote title="Pre-release status" type="warning">
              Dozork is under active development. The documentation explains
              the intended V1 architecture as well as general integration
              principles. It does not mean that every described capability,
              API or SDK is currently available.
            </InfoNote>
          </section>

          <section id="quickstart" className="docs-section">
            <div className="docs-section-meta">
              <span>02 / START HERE</span>
              <Status>Guide</Status>
            </div>
            <h2>Quickstart</h2>
            <p className="docs-lead">
              Understand the intended setup flow before connecting a
              licensing system to your application.
            </p>
            <p>
              A typical Dozork integration begins with a software project.
              Within that project, you define a product and its licensing
              rules. A license can then be issued to a customer, and your
              application can verify that license before granting protected
              access.
            </p>

            <div className="docs-steps">
              {[
                ["Create a project", "A project represents the software or software business you manage."],
                ["Define a product", "A product represents an application or offering that uses licensing."],
                ["Configure licensing", "Choose the rules your product needs, such as expiry and activation limits."],
                ["Issue a license", "Associate a license with a customer and the relevant product."],
                ["Integrate verification", "Connect your application to the verification flow when the API and SDK are released."],
              ].map(([title, description], index) => (
                <div className="docs-step" key={title}>
                  <span className="docs-step-number">0{index + 1}</span>
                  <div>
                    <h4>{title}</h4>
                    <p>{description}</p>
                  </div>
                </div>
              ))}
            </div>

            <InfoNote title="Before you begin" type="warning">
              The hosted account, project creation, issuance and verification
              flows are not represented here as currently available
              production services. This is the intended product journey.
            </InfoNote>
          </section>

          <section id="architecture" className="docs-section">
            <div className="docs-section-meta">
              <span>03 / FOUNDATIONS</span>
              <Status>Concept</Status>
            </div>
            <h2>Architecture</h2>
            <p className="docs-lead">
              Separate the system that manages licenses from the system that
              checks them.
            </p>
            <p>
              The planned architecture has two principal surfaces. The
              management surface is used by developers and authorized
              services to create and administer licensing data. The
              verification surface is used by an application or its backend
              to check whether a license permits a requested operation.
            </p>

            <div className="docs-architecture">
              <div className="docs-architecture-node">
                <span>01 / MANAGEMENT</span>
                <strong>Developer dashboard</strong>
                <p>Projects, products, customers and license administration.</p>
              </div>
              <div className="docs-architecture-arrow">↓</div>
              <div className="docs-architecture-node docs-architecture-core">
                <span>02 / CORE</span>
                <strong>Licensing service</strong>
                <p>License records, rules, status and activation state.</p>
              </div>
              <div className="docs-architecture-arrow">↓</div>
              <div className="docs-architecture-node">
                <span>03 / VERIFICATION</span>
                <strong>Application integration</strong>
                <p>Checks license validity and receives an authorization result.</p>
              </div>
            </div>

            <h3>Why separate management and verification?</h3>
            <p>
              Administrative operations and application verification have
              different security requirements. A developer's management
              credential should not be embedded in a distributed application.
              A verification design can use narrower credentials and a
              smaller set of permitted operations.
            </p>
            <p>
              This separation also makes it easier to apply different rate
              limits, monitoring rules and access policies to each surface.
            </p>
          </section>

          <section id="projects-products" className="docs-section">
            <div className="docs-section-meta">
              <span>04 / FOUNDATIONS</span>
              <Status>Concept</Status>
            </div>
            <h2>Projects and products</h2>
            <p className="docs-lead">
              Projects organize your work. Products represent the software
              that uses licensing.
            </p>

            <h3>Projects</h3>
            <p>
              A project is the top-level organizational boundary for a
              software offering or related set of products. It provides a
              place to group licensing configuration and associated
              resources.
            </p>

            <h3>Products</h3>
            <p>
              A product represents a particular application or software
              offering that needs license-based access. A product can have
              its own licensing rules, such as activation limits and
              entitlement definitions.
            </p>

            <div className="docs-definition">
              <div>
                <span>PROJECT</span>
                <strong>My software business</strong>
                <p>Groups related software products.</p>
              </div>
              <div className="docs-definition-connector">→</div>
              <div>
                <span>PRODUCT</span>
                <strong>Desktop application</strong>
                <p>Defines the software that uses licensing.</p>
              </div>
            </div>

            <InfoNote title="Important distinction">
              A project is an organizational concept. A product is the
              software offering to which a license belongs. They should not
              be treated as interchangeable records.
            </InfoNote>
          </section>

          <section id="licenses" className="docs-section">
            <div className="docs-section-meta">
              <span>05 / FOUNDATIONS</span>
              <Status>Concept</Status>
            </div>
            <h2>Licenses</h2>
            <p className="docs-lead">
              A license represents permission to use a particular software
              product under defined conditions.
            </p>
            <p>
              A license record is intended to connect a product, a customer
              and a set of rules. Those rules may determine whether the
              license is time-limited, how many devices may be activated and
              which product capabilities are included.
            </p>

            <h3>Common license properties</h3>
            <div className="docs-table-wrap">
              <table className="docs-table">
                <thead>
                  <tr><th>Property</th><th>Purpose</th></tr>
                </thead>
                <tbody>
                  <tr><td>License identifier</td><td>Identifies a license record.</td></tr>
                  <tr><td>Product</td><td>Connects the license to a software product.</td></tr>
                  <tr><td>Customer</td><td>Identifies the intended license holder.</td></tr>
                  <tr><td>Status</td><td>Represents the current administrative state.</td></tr>
                  <tr><td>Expiry</td><td>Defines when a time-limited license ends.</td></tr>
                  <tr><td>Activation limit</td><td>Defines the permitted number of active devices.</td></tr>
                  <tr><td>Entitlements</td><td>Describes the access or features granted.</td></tr>
                </tbody>
              </table>
            </div>

            <h3>License types</h3>
            <p>
              Different products may need different licensing policies.
              Examples include perpetual licenses, time-limited licenses,
              subscription-period licenses and evaluation licenses. These
              are policy models, not a claim that all are already supported
              by the current Dozork implementation.
            </p>
          </section>

          <section id="entitlements" className="docs-section">
            <div className="docs-section-meta">
              <span>06 / FOUNDATIONS</span>
              <Status>Concept</Status>
            </div>
            <h2>Entitlements</h2>
            <p className="docs-lead">
              Entitlements describe what a valid license allows a customer
              to access.
            </p>
            <p>
              A license answers whether a customer has permission to use a
              product. Entitlements provide a more detailed description of
              the capabilities associated with that permission.
            </p>

            <h3>Example</h3>
            <p>
              Imagine a desktop application with a basic and a professional
              edition. Both customers may have valid licenses, but their
              entitlements can differ.
            </p>
            <div className="docs-table-wrap">
              <table className="docs-table">
                <thead>
                  <tr><th>Capability</th><th>Basic</th><th>Professional</th></tr>
                </thead>
                <tbody>
                  <tr><td>Core application</td><td>Included</td><td>Included</td></tr>
                  <tr><td>Export tools</td><td>Not included</td><td>Included</td></tr>
                  <tr><td>Advanced reporting</td><td>Not included</td><td>Included</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              The application can use the entitlement information to decide
              which features to make available. It should still enforce
              important permissions on a trusted server where possible.
            </p>
          </section>

          <section id="activations" className="docs-section">
            <div className="docs-section-meta">
              <span>07 / FOUNDATIONS</span>
              <Status>Concept</Status>
            </div>
            <h2>Activations and devices</h2>
            <p className="docs-lead">
                            A device activation represents an application installation
              that has been associated with a license. Activation rules
              help control how many devices can use the same license.
            </p>
            <p>
              This is particularly useful for desktop applications,
              development tools and other software that customers install
              across multiple machines.
            </p>

            <h3>How activations work</h3>
            <ol className="docs-ordered-list">
              <li>The customer enters or supplies a valid license.</li>
              <li>The application requests an activation through the licensing service.</li>
              <li>The service checks the license status and its activation policy.</li>
              <li>If the request is permitted, the device is associated with the license.</li>
              <li>The application can subsequently verify the license and activation state.</li>
            </ol>

            <h3>Activation limits</h3>
            <p>
              An activation limit defines the maximum number of devices
              permitted to use a license at the same time. For example,
              a limit of three would allow a customer to activate up to
              three devices, subject to the product's licensing policy.
            </p>

            <h3>Deactivation and device replacement</h3>
            <p>
              Customers may need to replace a computer, reinstall an
              operating system or move their software to another device.
              A licensing system should provide a controlled way to
              release an existing activation before a new one is created.
            </p>
            <p>
              Device identifiers should be designed carefully. Applications
              should avoid collecting unnecessary hardware information or
              relying on invasive fingerprinting techniques. Use a
              deliberate application-generated device identifier where
              appropriate, and protect it as part of the activation flow.
            </p>

            <InfoNote title="Implementation status" type="warning">
              Device activation, deactivation and activation-limit
              enforcement are part of the intended Dozork licensing model.
              The final API contract and device-management behaviour will
              be documented when implemented.
            </InfoNote>
          </section>

          <section id="lifecycle" className="docs-section">
            <div className="docs-section-meta">
              <span>08 / FOUNDATIONS</span>
              <Status>Concept</Status>
            </div>
            <h2>License lifecycle</h2>
            <p className="docs-lead">
              A license moves through different states as it is issued,
              used, updated and eventually withdrawn.
            </p>
            <p>
              A lifecycle model gives developers a consistent way to
              understand whether a license should continue granting access.
              The exact state transitions and administrative rules must be
              defined by the licensing service.
            </p>

            <div className="docs-lifecycle">
              <div className="docs-lifecycle-step">
                <span>01 / CREATION</span>
                <strong>Created</strong>
                <i>→</i>
              </div>
              <div className="docs-lifecycle-step">
                <span>02 / DELIVERY</span>
                <strong>Issued</strong>
                <i>→</i>
              </div>
              <div className="docs-lifecycle-step">
                <span>03 / USAGE</span>
                <strong>Active</strong>
                <i>→</i>
              </div>
              <div className="docs-lifecycle-step">
                <span>04 / END STATE</span>
                <strong>Expired or revoked</strong>
              </div>
            </div>

            <h3>Common lifecycle states</h3>
            <div className="docs-table-wrap">
              <table className="docs-table">
                <thead>
                  <tr>
                    <th>State</th>
                    <th>Meaning</th>
                    <th>Access expectation</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Created</td>
                    <td>A license record has been created.</td>
                    <td>Depends on issuance and activation rules.</td>
                  </tr>
                  <tr>
                    <td>Active</td>
                    <td>The license is currently valid under its rules.</td>
                    <td>Access may be granted.</td>
                  </tr>
                  <tr>
                    <td>Expired</td>
                    <td>The license has passed its expiry condition.</td>
                    <td>Access should not be granted.</td>
                  </tr>
                  <tr>
                    <td>Revoked</td>
                    <td>An authorized action has withdrawn the license.</td>
                    <td>Access should not be granted.</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <h3>Expiry versus revocation</h3>
            <p>
              Expiry is generally time-based. A license reaches its expiry
              condition when its permitted validity period ends. Revocation
              is an administrative action that withdraws permission before
              or independently of the scheduled expiry.
            </p>
            <p>
              Applications should not treat an expired license and a
              revoked license as interchangeable for administrative
              reporting, even though both normally mean that protected
              access should be denied.
            </p>

            <InfoNote title="State transitions" type="warning">
              The lifecycle above describes the intended conceptual model.
              Exact transition rules, reactivation behaviour and available
              administrative actions will be confirmed by the implemented
              service.
            </InfoNote>
          </section>

          <section id="integration" className="docs-section">
            <div className="docs-section-meta">
              <span>09 / DEVELOPMENT</span>
              <Status>Guide</Status>
            </div>
            <h2>Integration guide</h2>
            <p className="docs-lead">
              Integrate licensing at the boundary where your application
              decides whether a customer can access protected functionality.
            </p>
            <p>
              A good integration separates license management from
              application behaviour. Your software should have a clear
              authorization boundary, a defined response to verification
              failures and a secure way to handle credentials.
            </p>

            <h3>Choose the right integration boundary</h3>
            <p>
              For applications with a trusted backend, perform sensitive
              license verification from that backend whenever possible.
              The backend can protect credentials and make authorization
              decisions without exposing management secrets to customers.
            </p>
            <p>
              Desktop and mobile applications have different constraints.
              They may need to communicate with a backend service or use
              a narrowly scoped verification mechanism. A secret embedded
              in a distributed application should never be treated as
              confidential.
            </p>

            <h3>Recommended integration sequence</h3>
            <ol className="docs-ordered-list">
              <li>Identify the features and operations that require a valid license.</li>
              <li>Define the product's license rules and entitlement model.</li>
              <li>Choose a trusted location for verification and credential handling.</li>
              <li>Connect the application to the verification interface once available.</li>
              <li>Map verification results to application permissions.</li>
              <li>Handle network failures, invalid credentials and expired licenses deliberately.</li>
              <li>Test activation, device replacement and revocation scenarios.</li>
            </ol>

            <h3>Example: application-side authorization</h3>
            <p>
              The following example illustrates the separation between a
              verification result and a feature decision. It is generic
              application logic, not a released Dozork SDK.
            </p>

            <CodeSample
              title="license-access.ts"
              language="typescript"
              code={`type LicenseResult = {
  valid: boolean;
  entitlements: string[];
};

function canUseFeature(
  license: LicenseResult,
  feature: string
): boolean {
  if (!license.valid) {
    return false;
  }

  return license.entitlements.includes(feature);
}

// Example application decision:
const canExport = canUseFeature(
  licenseResult,
  "advanced-export"
);

if (canExport) {
  enableAdvancedExport();
} else {
  showUpgradeMessage();
}`}
            />

            <InfoNote title="Do not trust client-side checks alone">
              A user can inspect and modify software running on their own
              device. For valuable operations and protected server-side
              resources, enforce authorization on a trusted backend rather
              than relying exclusively on a local boolean or UI state.
            </InfoNote>
          </section>

          <section id="verification" className="docs-section">
            <div className="docs-section-meta">
              <span>10 / DEVELOPMENT</span>
              <Status>Concept</Status>
            </div>
            <h2>License verification</h2>
            <p className="docs-lead">
              Verification determines whether a license currently satisfies
              the conditions required by your application.
            </p>
            <p>
              A verification operation should evaluate more than whether
              a license identifier exists. It should consider the relevant
              product, license state, expiry conditions and any applicable
              activation or entitlement rules.
            </p>

            <h3>What should be evaluated?</h3>
            <div className="docs-table-wrap">
              <table className="docs-table">
                <thead>
                  <tr>
                    <th>Check</th>
                    <th>Question</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Existence</td>
                    <td>Does the license record exist?</td>
                  </tr>
                  <tr>
                    <td>Product association</td>
                    <td>Does the license belong to the expected product?</td>
                  </tr>
                  <tr>
                    <td>Status</td>
                    <td>Has the license been revoked or otherwise disabled?</td>
                  </tr>
                  <tr>
                    <td>Validity period</td>
                    <td>Is the license within its permitted validity period?</td>
                  </tr>
                  <tr>
                    <td>Activation</td>
                    <td>Does the device satisfy the activation policy?</td>
                  </tr>
                  <tr>
                    <td>Entitlements</td>
                    <td>Does the license grant the requested capability?</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <h3>Verification should be explicit</h3>
            <p>
              Applications should make authorization decisions based on
              structured verification results rather than guessing from
              an HTTP status alone. A successful network request does not
              necessarily mean that the license is valid.
            </p>
            <p>
              Similarly, a temporary network failure should not be
              misrepresented as a confirmed revocation. Your application
              should distinguish an authorization denial from an inability
              to reach the verification service.
            </p>

            <h3>Handling verification failures</h3>
            <ul>
              <li>Do not grant protected access when a required verification fails.</li>
              <li>Do not expose internal service errors or credentials to end users.</li>
              <li>Give temporary network failures a deliberate recovery path.</li>
              <li>Use carefully defined caching rules if verification results are cached.</li>
              <li>Re-check authorization when a cached result is no longer trustworthy.</li>
            </ul>

            <InfoNote title="Availability">
              The verification behaviour described here is an architectural
              guide. Dozork's production verification endpoint, response
              schema and caching contract must be published before
              developers rely on them.
            </InfoNote>
          </section>

          <section id="api-overview" className="docs-section">
            <div className="docs-section-meta">
              <span>11 / API REFERENCE</span>
              <Status>Planned</Status>
            </div>
            <h2>API overview</h2>
            <p className="docs-lead">
              The planned API will provide programmatic access to licensing
              management and verification operations.
            </p>
            <p>
              Dozork is intended to expose separate interfaces for
              administrative operations and application-level license
              checks. This allows each interface to have its own
              authentication model, permissions and operational limits.
            </p>

            <h3>Management API</h3>
            <p>
              The management interface is intended for authorized
              developers and backend services. Its responsibilities include
              managing projects, products, customers and licenses, subject
              to the permissions of the authenticated account.
            </p>

            <h3>Verification API</h3>
            <p>
              The verification interface is intended for applications
              and trusted backend services that need to evaluate a
              license. It should expose only the information and operations
              required for that purpose.
            </p>

            <h3>API design principles</h3>
            <ul>
              <li>Consistent request and response structures.</li>
              <li>Clear authentication and permission boundaries.</li>
              <li>Predictable error responses.</li>
              <li>Input validation and explicit resource ownership.</li>
              <li>Rate limiting and abuse protection.</li>
              <li>Documented compatibility and versioning rules.</li>
            </ul>

            <InfoNote title="No released endpoint contract yet" type="warning">
              Endpoint paths, HTTP methods, request schemas, response
              examples and versioning rules are intentionally not specified
              here as released contracts. They must match the actual
              implementation before being published as API reference.
            </InfoNote>
          </section>

          <section id="api-auth" className="docs-section">
            <div className="docs-section-meta">
              <span>12 / API REFERENCE</span>
              <Status>Planned</Status>
            </div>
            <h2>Authentication</h2>
            <p className="docs-lead">
              API credentials identify the calling application or service
              and determine which operations it is allowed to perform.
            </p>
            <p>
              Authentication proves the identity associated with a
              request. Authorization determines whether that identity
              has permission to perform the requested operation.
              These are separate checks and should be designed together.
            </p>

            <h3>Credential separation</h3>
            <p>
              Management credentials should be reserved for trusted
              environments such as a developer's backend or secure
              deployment environment. They must not be embedded in
              browser code, public repositories or distributed application
              binaries.
            </p>
            <p>
              Verification credentials should have a narrower purpose
              and permission scope wherever the final architecture
              supports that separation.
            </p>

            <h3>Credential handling guidelines</h3>
            <div className="docs-checklist">
              <div className="docs-checklist-item">
                <span>01</span>
                <p>Store private credentials in environment variables or a dedicated secret manager.</p>
              </div>
              <div className="docs-checklist-item">
                <span>02</span>
                <p>Never commit credentials to source control or include them in client-side bundles.</p>
              </div>
              <div className="docs-checklist-item">
                <span>03</span>
                <p>Restrict credentials to the minimum required permissions.</p>
              </div>
              <div className="docs-checklist-item">
                <span>04</span>
                <p>Rotate credentials if they are exposed or suspected to be compromised.</p>
              </div>
              <div className="docs-checklist-item">
                <span>05</span>
                <p>Remove credentials that are no longer required.</p>
              </div>
            </div>

            <h3>Authentication is not authorization</h3>
            <p>
              A correctly authenticated request can still be rejected.
              For example, an account may not own the requested resource
              or the credential may not have permission to perform a
              particular operation. Implementations should enforce
              resource ownership and permission checks on the server.
            </p>

            <InfoNote title="Credential format" type="warning">
              Dozork's final API authentication scheme, credential format,
              rotation behaviour and permission scopes will be documented
              once those contracts are implemented.
            </InfoNote>
          </section>

          <section id="api-errors" className="docs-section">
            <div className="docs-section-meta">
              <span>13 / API REFERENCE</span>
              <Status>Guide</Status>
            </div>
            <h2>Errors and responses</h2>
            <p className="docs-lead">
              Reliable integrations distinguish application errors,
              authorization failures and temporary service problems.
            </p>
            <p>
              Your integration should not assume that every unsuccessful
              request has the same cause. A malformed request, an invalid
              credential and a temporary service outage require different
              responses from your application.
            </p>

            <h3>Common HTTP status categories</h3>
            <div className="docs-table-wrap">
              <table className="docs-table">
                <thead>
                  <tr>
                    <th>Status</th>
        
