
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
    
