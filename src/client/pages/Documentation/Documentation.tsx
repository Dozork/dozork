import { useMemo, useState } from "react";
import type { ReactNode } from "react";
import "./documentation.css";

/* =========================================================
   DOZORK DOCUMENTATION
   Main page structure and reusable documentation components
   ========================================================= */

type SectionItem = {
  id: string;
  title: string;
  group: string;
  description: string;
};

const sections: SectionItem[] = [
  {
    id: "introduction",
    title: "Introduction",
    group: "START HERE",
    description: "Understand Dozork and its core concepts.",
  },
  {
    id: "quickstart",
    title: "Quickstart",
    group: "START HERE",
    description: "Get familiar with the integration workflow.",
  },
  {
    id: "architecture",
    title: "Architecture",
    group: "FUNDAMENTALS",
    description: "Understand the main components.",
  },
  {
    id: "projects",
    title: "Projects and products",
    group: "FUNDAMENTALS",
    description: "Organize the software you manage.",
  },
  {
    id: "licenses",
    title: "Licenses",
    group: "FUNDAMENTALS",
    description: "Understand license records and their lifecycle.",
  },
  {
    id: "entitlements",
    title: "Entitlements",
    group: "FUNDAMENTALS",
    description: "Model product features and permissions.",
  },
  {
    id: "activations",
    title: "Activations and devices",
    group: "FUNDAMENTALS",
    description: "Understand device-based license usage.",
  },
  {
    id: "lifecycle",
    title: "License lifecycle",
    group: "FUNDAMENTALS",
    description: "Follow a license from issuance to revocation.",
  },
  {
    id: "integration",
    title: "Integration guide",
    group: "BUILD",
    description: "Plan an application integration.",
  },
  {
    id: "verification",
    title: "License verification",
    group: "BUILD",
    description: "Understand verification responsibilities.",
  },
  {
    id: "api",
    title: "API overview",
    group: "REFERENCE",
    description: "Understand API conventions and resources.",
  },
  {
    id: "authentication",
    title: "Authentication",
    group: "REFERENCE",
    description: "Understand API authentication principles.",
  },
  {
    id: "errors",
    title: "Errors and responses",
    group: "REFERENCE",
    description: "Handle failures and unexpected responses.",
  },
  {
    id: "sdk",
    title: "SDK strategy",
    group: "REFERENCE",
    description: "Understand the planned SDK approach.",
  },
  {
    id: "security",
    title: "Security",
    group: "OPERATIONS",
    description: "Apply secure integration practices.",
  },
  {
    id: "production",
    title: "Production checklist",
    group: "OPERATIONS",
    description: "Prepare an integration for production.",
  },
  {
    id: "troubleshooting",
    title: "Troubleshooting",
    group: "OPERATIONS",
    description: "Diagnose common integration problems.",
  },
  {
    id: "glossary",
    title: "Glossary",
    group: "REFERENCE",
    description: "Look up important terminology.",
  },
];

/* =========================================================
   REUSABLE COMPONENTS
   ========================================================= */

function DocsStatus({
  children,
  type = "neutral",
}: {
  children: ReactNode;
  type?: "neutral" | "available" | "planned";
}) {
  return (
    <span className={`docs-status docs-status-${type}`}>
      <span className="docs-status-dot" />
      {children}
    </span>
  );
}

function DocsCallout({
  title,
  children,
  type = "note",
}: {
  title: string;
  children: ReactNode;
  type?: "note" | "warning" | "tip";
}) {
  return (
    <aside className={`docs-callout docs-callout-${type}`}>
      <span className="docs-callout-label">{type.toUpperCase()}</span>
      <div className="docs-callout-body">
        <h4>{title}</h4>
        <div>{children}</div>
      </div>
    </aside>
  );
}

function DocsCode({
  language = "text",
  filename,
  children,
  code,
}: {
  language?: string;
  filename?: string;
  children?: string;
  code?: string;
}) {
  const source = (children ?? code ?? "").trim();

  return (
    <div className="docs-code">
      <div className="docs-code-header">
        <span>{filename || language}</span>
        <span className="docs-code-language">{language}</span>
      </div>
      <pre>
        <code>{source}</code>
      </pre>
    </div>
  );
}

function DocsSection({
  id,
  number,
  eyebrow,
  title,
  description,
  children,
}: {
  id: string;
  number: string;
  eyebrow: string;
  title: string;
  description: string;
  children: ReactNode;
}) {
  return (
    <section className="docs-section" id={id}>
      <div className="docs-section-heading">
        <div className="docs-section-meta">
          <span className="docs-section-number">{number}</span>
          <span className="docs-section-eyebrow">{eyebrow}</span>
        </div>
        <h2>{title}</h2>
        <p className="docs-section-description">{description}</p>
      </div>
      <div className="docs-section-content">{children}</div>
    </section>
  );
}

function DocsTable({
  headers,
  rows,
}: {
  headers: string[];
  rows: string[][];
}) {
  return (
    <div className="docs-table-wrap">
      <table className="docs-table">
        <thead>
          <tr>
            {headers.map((header) => (
              <th key={header}>{header}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, index) => (
            <tr key={`${row[0]}-${index}`}>
              {row.map((cell, cellIndex) => (
                <td key={`${index}-${cellIndex}`}>{cell}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function DocsList({ items }: { items: string[] }) {
  return (
    <ul className="docs-list">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

/* =========================================================
   01 — INTRODUCTION
   ========================================================= */

function Introduction() {
  return (
    <DocsSection
      id="introduction"
      number="01"
      eyebrow="START HERE"
      title="Introduction"
      description="A practical introduction to Dozork, the concepts behind it, and how it fits into your software."
    >
      <p className="docs-lead">
        Dozork is an open-source-first licensing and entitlement
        management platform for software developers and businesses.
        It is being built to help creators manage who can use their
        products, which permissions they receive, and how those
        permissions are validated by an application.
      </p>

      <p>
        Instead of building a separate licensing system for every
        application, developers can integrate a common licensing
        layer into their products. Dozork provides the foundation
        for managing license records, product entitlements, and
        device activations.
      </p>

      <div className="docs-feature-grid">
        <article className="docs-feature">
          <span className="docs-feature-index">01 / MANAGE</span>
          <h3>Licenses</h3>
          <p>
            Create and manage license records, their status,
            validity periods, and usage conditions.
          </p>
        </article>

        <article className="docs-feature">
          <span className="docs-feature-index">02 / DEFINE</span>
          <h3>Entitlements</h3>
          <p>
            Represent the features, permissions, and capabilities
            associated with a product or license.
          </p>
        </article>

        <article className="docs-feature">
          <span className="docs-feature-index">03 / CONTROL</span>
          <h3>Activations</h3>
          <p>
            Associate licenses with devices or installations
            and manage their permitted usage.
          </p>
        </article>
      </div>

      <h3>Who is Dozork for?</h3>

      <p>
        Dozork is intended for independent developers, software
        businesses, SaaS builders, and companies distributing
        applications that need a licensing or entitlement layer.
      </p>

      <DocsList
        items={[
          "Independent developers distributing paid desktop software.",
          "Businesses selling downloadable digital products.",
          "Game and application developers managing product access.",
          "Software teams that want licensing infrastructure without maintaining every component themselves.",
        ]}
      />

      <h3>Open-source first</h3>

      <p>
        Dozork is being developed with an open-source core and a
        hosted-service direction. Developers should be able to
        understand the system, inspect its implementation, and
        consider self-hosting rather than being forced into a
        single deployment model.
      </p>

      <DocsCallout title="Development status" type="note">
        Dozork is under active development. This documentation
        describes the intended product concepts and integration
        approach. A documented concept should not automatically
        be interpreted as a released or operational feature.
      </DocsCallout>
    </DocsSection>
  );
}

/* =========================================================
   02 — QUICKSTART
   ========================================================= */

function Quickstart() {
  return (
    <DocsSection
      id="quickstart"
      number="02"
      eyebrow="START HERE"
      title="Quickstart"
      description="Understand the sequence involved in connecting an application to Dozork."
    >
      <p className="docs-lead">
        An integration connects your application to Dozork so
        that licensing information can be managed centrally
        and checked when your application needs to make an
        access decision.
      </p>

      <h3>The integration journey</h3>

      <div className="docs-steps">
        {[
          ["01", "Create a project", "Set up a project to organize your software."],
          ["02", "Configure a product", "Define the product whose access you intend to manage."],
          ["03", "Connect your application", "Prepare your application to communicate with Dozork."],
          ["04", "Issue a license", "Create a license associated with the relevant product."],
          ["05", "Verify access", "Check the license before allowing protected operations."],
        ].map(([number, title, description]) => (
          <div className="docs-step" key={number}>
            <span className="docs-step-number">{number}</span>
            <div>
              <h4>{title}</h4>
              <p>{description}</p>
            </div>
          </div>
        ))}
      </div>

      <DocsCallout title="Before you begin" type="warning">
        The integration sequence above explains the intended
        workflow. Do not use invented API endpoints, package
        names, or credentials. Consult the current repository
        and release information for implementation details
        once those interfaces are available.
      </DocsCallout>

      <h3>What you should understand first</h3>

      <DocsList
        items={[
          "A project organizes your licensing configuration.",
          "A product represents the software being licensed.",
          "A license represents authorization to use that product.",
          "An entitlement describes what the license permits.",
          "Your application remains responsible for enforcing its own access rules.",
        ]}
      />
    </DocsSection>
  );
}

/* =========================================================
   03 — ARCHITECTURE
   ========================================================= */

function Architecture() {
  return (
    <DocsSection
      id="architecture"
      number="03"
      eyebrow="FUNDAMENTALS"
      title="Architecture"
      description="Understand the major parts of a licensing integration and how they relate to one another."
    >
      <p className="docs-lead">
        Dozork is designed to separate licensing management from
        the application that consumes licensing information.
        Your application communicates with the licensing layer,
        while the application remains responsible for enforcing
        the permissions it receives.
      </p>

      <h3>The main components</h3>

      <div className="docs-architecture">
        <div className="docs-architecture-layer">
          <span className="docs-architecture-index">01</span>
          <div>
            <h4>Your application</h4>
            <p>
              The desktop application, SaaS product, game, or
              other software that needs to control access.
            </p>
          </div>
          <span className="docs-architecture-role">APPLICATION</span>
        </div>

        <div className="docs-architecture-connector">
          <span>Communicates through an integration</span>
          <span aria-hidden="true">↓</span>
        </div>

        <div className="docs-architecture-layer">
          <span className="docs-architecture-index">02</span>
          <div>
            <h4>Dozork integration layer</h4>
            <p>
              The interface through which an application
              requests licensing operations and receives
              their results.
            </p>
          </div>
          <span className="docs-architecture-role">INTEGRATION</span>
        </div>

        <div className="docs-architecture-connector">
          <span>Works with licensing resources</span>
          <span aria-hidden="true">↓</span>
        </div>

        <div className="docs-architecture-layer">
          <span className="docs-architecture-index">03</span>
          <div>
            <h4>Licensing resources</h4>
            <p>
              Projects, products, licenses, entitlements,
              and activation records.
            </p>
          </div>
          <span className="docs-architecture-role">RESOURCES</span>
        </div>
      </div>

      <h3>Responsibility boundaries</h3>

      <DocsTable
        headers={["Component", "Responsibility"]}
        rows={[
          [
            "Dozork",
            "Manages licensing records and exposes licensing operations.",
          ],
          [
            "Your application",
            "Requests checks and decides how to enforce access.",
          ],
          [
            "Integration code",
            "Connects application workflows to the licensing interface.",
          ],
          [
            "Developer",
            "Protects credentials and implements appropriate enforcement.",
          ],
        ]}
      />

      <DocsCallout title="An important distinction">
        A successful verification response does not automatically
        protect your application. Your application must use the
        result correctly and enforce the corresponding access
        decision.
      </DocsCallout>
    </DocsSection>
  );
}

/* =========================================================
   04 — PROJECTS AND PRODUCTS
   ========================================================= */

function Projects() {
  return (
    <DocsSection
      id="projects"
      number="04"
      eyebrow="FUNDAMENTALS"
      title="Projects and products"
      description="Organize the software and licensing resources managed through Dozork."
    >
      <p className="docs-lead">
        Projects provide an organizational boundary for your
        licensing work. Products represent the individual
        software offerings whose access you want to manage.
      </p>

      <h3>Projects</h3>

      <p>
        A project represents a workspace for organizing related
        software and licensing configuration. It gives developers
        a place to manage the resources associated with a particular
        application or software initiative.
      </p>

      <h3>Products</h3>

      <p>
        A product represents the software being licensed. Depending
        on the application, this could be a desktop application,
        a downloadable tool, a game, or another software offering.
      </p>

      <div className="docs-concept-grid">
        <article className="docs-concept">
          <span className="docs-concept-label">ORGANIZATION</span>
          <h4>Project</h4>
          <p>
            Groups related licensing resources and product
            configuration.
          </p>
        </article>

        <article className="docs-concept">
          <span className="docs-concept-label">SOFTWARE</span>
          <h4>Product</h4>
          <p>
            Identifies the software whose usage and access
            are being managed.
          </p>
        </article>
      </div>

      <h3>Example structure</h3>

      <DocsCode language="text" filename="Conceptual structure">
{`Project: Creative Tools
│
├── Product: Image Editor
│   ├── Licenses
│   └── Entitlements
│
└── Product: Design Utility
    ├── Licenses
    └── Entitlements`}
      </DocsCode>

      <DocsCallout title="Conceptual example">
        This hierarchy explains the intended relationship
        between projects and products. It is not a claim about
        a finalized database schema or API response format.
      </DocsCallout>
    </DocsSection>
  );
}

/* =========================================================
   05 — LICENSES
   ========================================================= */

function Licenses() {
  return (
    <DocsSection
      id="licenses"
      number="05"
      eyebrow="FUNDAMENTALS"
      title="Licenses"
      description="Understand the central record that represents authorization to use a software product."
    >
      <p className="docs-lead">
        A license represents the authorization granted to a
        customer or user to access a particular product under
        defined conditions.
      </p>

      <h3>What a license represents</h3>

      <p>
        Rather than embedding licensing rules throughout your
        application, a license provides a record that can be
        managed independently of the software itself.
      </p>

      <p>
        A license may be associated with information such as
        its product, validity period, status, activation policy,
        and applicable entitlements. The exact fields and
        constraints depend on the implemented data model.
      </p>

      <h3>Common license states</h3>

      <DocsTable
        headers={["State", "Meaning"]}
        rows={[
          [
            "Active",
            "The license is currently considered active.",
          ],
          [
            "Expired",
            "The license has passed its validity period.",
          ],
          [
            "Revoked",
            "The license has been invalidated before its natural expiry.",
          ],
          [
            "Suspended",
            "The license has temporarily been made unavailable, if supported.",
          ],
        ]}
      />

      <h3>Validity and expiry</h3>

      <p>
        A license can be designed with a defined validity period.
        An application should not assume that a license remains
        valid indefinitely. Expiry must be considered whenever
        access is evaluated.
      </p>

      <h3>Revocation</h3>

      <p>
        Revocation is the process of invalidating a license before
        its natural expiry. It is useful when access must be
        withdrawn, such as when a license is cancelled or
        compromised.
      </p>

      <DocsCallout title="Do not rely on a local status alone" type="warning">
        Applications should use the authoritative licensing
        verification mechanism available to them rather than
        trusting a locally stored status indefinitely.
      </DocsCallout>
    </DocsSection>
  );
}

/* =========================================================
   06 — ENTITLEMENTS
   ========================================================= */

function Entitlements() {
  return (
    <DocsSection
      id="entitlements"
      number="06"
      eyebrow="FUNDAMENTALS"
      title="Entitlements"
      description="Represent the features, permissions, and capabilities available to a licensed user."
    >
      <p className="docs-lead">
        A license answers whether a user is authorized to use
        a product. Entitlements describe what that authorization
        allows them to access.
      </p>

      <h3>Why entitlements matter</h3>

      <p>
        Many software products have more than one access level.
        Some features may be available to every customer, while
        others may depend on the purchased plan or license.
        Entitlements provide a way to represent those differences.
      </p>

      <h3>Example feature model</h3>

      <DocsTable
        headers={["Feature", "Example entitlement"]}
        rows={[
          ["Export", "export.enabled"],
          ["Cloud sync", "cloud_sync.enabled"],
          ["Advanced tools", "advanced_tools.enabled"],
          ["Project limit", "projects.limit"],
          ["Storage allowance", "storage.limit"],
        ]}
      />

      <DocsCallout title="Illustrative identifiers">
        These entitlement names are examples to explain the
        concept. They are not confirmed production identifiers
        or a finalized Dozork API contract.
      </DocsCallout>

      <h3>Boolean and value-based permissions</h3>

      <div className="docs-concept-grid">
        <article className="docs-concept">
          <span className="docs-concept-label">BOOLEAN</span>
          <h4>Feature access</h4>
          <p>
            Represents whether a capability is enabled or
            disabled for a particular license.
          </p>
          <DocsCode language="json">
{`{
  "advanced_tools": true
}`}
          </DocsCode>
        </article>

        <article className="docs-concept">
          <span className="docs-concept-label">VALUE-BASED</span>
          <h4>Usage allowance</h4>
          <p>
            Represents a configurable limit or allowance
            associated with a product capability.
          </p>
          <DocsCode language="json">
{`{
  "projects_limit": 10
}`}
          </DocsCode>
        </article>
      </div>

      <h3>Enforcement belongs to the application</h3>

      <p>
        Dozork can provide licensing and entitlement information,
        but your application must decide how those permissions
        affect its own features. For example, an application
        might hide a feature, prevent an operation, or restrict
        usage when the corresponding entitlement is unavailable.
      </p>
    </DocsSection>
  );
}

// ============================================================
// 07 — ACTIVATIONS
// ============================================================

function Activations() {
  return (
    <DocsSection
      id="activations"
      number="07"
      eyebrow="FUNDAMENTALS"
      title="Device activations"
      description="Understand how license activations associate a license with the devices or installations using it."
    >
      <p>
        An activation represents an authorized use of a license on a device or
        installation. It gives an application a way to distinguish one
        installation from another and apply the license owner's activation
        limits.
      </p>

      <h3>Why activations matter</h3>
      <p>
        A license may be valid while still having a limit on how many devices
        can use it. Activation records help a licensing system track those
        associations instead of treating every verification request as an
        unrelated event.
      </p>

      <DocsList
        items={[
          "Associate a license with a device or installation.",
          "Track how many activations are currently associated with a license.",
          "Apply an activation limit when one is configured.",
          "Allow an existing activation to be released when deactivation is supported.",
          "Help distinguish a new installation from an already registered device."
        ]}
      />

      <h3>Conceptual activation flow</h3>
      <div className="docs-flow">
        <div className="docs-flow-step">
          <span className="docs-flow-index">01</span>
          <strong>Installation starts</strong>
          <p>The application prepares an installation identity.</p>
        </div>
        <div className="docs-flow-arrow">↓</div>
        <div className="docs-flow-step">
          <span className="docs-flow-index">02</span>
          <strong>Activation is requested</strong>
          <p>The application submits the license and device context.</p>
        </div>
        <div className="docs-flow-arrow">↓</div>
        <div className="docs-flow-step">
          <span className="docs-flow-index">03</span>
          <strong>Policy is evaluated</strong>
          <p>The licensing system checks validity and activation rules.</p>
        </div>
        <div className="docs-flow-arrow">↓</div>
        <div className="docs-flow-step">
          <span className="docs-flow-index">04</span>
          <strong>Result is returned</strong>
          <p>The application handles the activation outcome.</p>
        </div>
      </div>

      <DocsCallout
        title="Device identity is an implementation decision"
        variant="info"
      >
        A device identifier should be designed with privacy, stability, and
        abuse resistance in mind. Do not assume that a hardware identifier,
        IP address, or browser fingerprint is automatically an appropriate
        device identity.
      </DocsCallout>

      <h3>Activation limits</h3>
      <p>
        An activation limit defines how many device associations a license
        may have. The configured limit and the number of active associations
        are separate pieces of information.
      </p>

      <DocsTable
        headers={["Concept", "Meaning"]}
        rows={[
          ["Activation limit", "Maximum number of permitted device associations."],
          ["Active activations", "Number of associations currently counted as active."],
          ["Available capacity", "Remaining capacity under the configured limit."],
          ["Deactivation", "The process of releasing an existing device association, where supported."]
        ]}
      />

      <h3>Example</h3>
      <DocsCode
        language="text"
        code={`Configured activation limit: 3
Currently active activations: 2
Remaining activation capacity: 1

A new device requests activation.
The system evaluates the request against the license policy.`}
      />

      <DocsCallout title="Do not treat this example as a response schema">
        The values above illustrate the concept only. They do not define
        actual Dozork API fields or guarantee a particular activation
        response format.
      </DocsCallout>
    </DocsSection>
  );
}


// ============================================================
// 08 — LICENSE LIFECYCLE
// ============================================================

function LicenseLifecycle() {
  return (
    <DocsSection
      id="lifecycle"
      number="08"
      eyebrow="FUNDAMENTALS"
      title="License lifecycle"
      description="Follow a license from creation through its usable period and eventual expiration or revocation."
    >
      <p>
        A license has a lifecycle. Its status and associated policy determine
        whether an application should consider it usable at a particular
        moment.
      </p>

      <h3>Lifecycle at a glance</h3>
      <div className="docs-lifecycle">
        <div className="docs-lifecycle-node">
          <span className="docs-lifecycle-dot" />
          <div>
            <strong>Created</strong>
            <p>A license record is generated for a project or customer.</p>
          </div>
        </div>
        <div className="docs-lifecycle-line" />
        <div className="docs-lifecycle-node">
          <span className="docs-lifecycle-dot" />
          <div>
            <strong>Issued</strong>
            <p>The license is made available to its intended user.</p>
          </div>
        </div>
        <div className="docs-lifecycle-line" />
        <div className="docs-lifecycle-node">
          <span className="docs-lifecycle-dot" />
          <div>
            <strong>Used</strong>
            <p>The application verifies the license and applies its policy.</p>
          </div>
        </div>
        <div className="docs-lifecycle-line" />
        <div className="docs-lifecycle-node">
          <span className="docs-lifecycle-dot" />
          <div>
            <strong>Ends or changes</strong>
            <p>The license may expire, be revoked, or have its status changed.</p>
          </div>
        </div>
      </div>

      <h3>Common lifecycle states</h3>
      <DocsTable
        headers={["State", "Description", "Expected application behaviour"]}
        rows={[
          [
            "Active",
            "The license is currently eligible for use, subject to its policy.",
            "Continue with the permitted application functionality."
          ],
          [
            "Expired",
            "The license has passed its configured validity period.",
            "Do not treat it as currently valid."
          ],
          [
            "Revoked",
            "The license has been explicitly withdrawn.",
            "Reject further use according to the application's policy."
          ],
          [
            "Suspended",
            "A temporary restriction, if this state is implemented.",
            "Apply the restriction until the status changes."
          ]
        ]}
      />

      <h3>Expiration and revocation are different</h3>
      <p>
        Expiration is generally time-based. Revocation is an explicit
        administrative action. Both can make a license unusable, but they
        represent different events and should be handled distinctly in
        application logic.
      </p>

      <DocsCallout title="Status names are not a substitute for policy">
        Applications should evaluate the actual verification result and
        applicable license rules. Avoid assuming that a status label alone
        captures every condition that may affect use.
      </DocsCallout>

      <h3>Lifecycle considerations</h3>
      <DocsList
        items={[
          "Define when a license becomes usable.",
          "Decide how validity periods and time zones are handled.",
          "Make revocation behaviour clear to the application.",
          "Consider what happens to existing device activations after a status change.",
          "Keep administrative changes auditable where audit history is supported."
        ]}
      />
    </DocsSection>
  );
}


// ============================================================
// 09 — INTEGRATION GUIDE
// ============================================================

function IntegrationGuide() {
  return (
    <DocsSection
      id="integration"
      number="09"
      eyebrow="BUILD"
      title="Integration guide"
      description="A practical overview of connecting an application to a licensing workflow."
    >
      <p>
        Integrating a licensing system involves more than sending a license
        key to a server. Your application needs to collect the relevant
        context, communicate securely, interpret the result, and decide how
        that result affects access to protected functionality.
      </p>

      <h3>Before you begin</h3>
      <DocsList
        items={[
          "Create or select the project that represents your application.",
          "Understand the license types and policies your application needs.",
          "Identify which features should be controlled by license entitlements.",
          "Decide how your application will identify an installation.",
          "Determine how verification failures should affect the user experience."
        ]}
      />

      <h3>Integration journey</h3>
      <div className="docs-integration-journey">
        <div className="docs-journey-card">
          <span className="docs-journey-number">01</span>
          <div>
            <strong>Select a project</strong>
            <p>Choose the project associated with the application.</p>
          </div>
        </div>
        <div className="docs-journey-card">
          <span className="docs-journey-number">02</span>
          <div>
            <strong>Add the integration</strong>
            <p>Prepare the application to communicate with the licensing service.</p>
          </div>
        </div>
        <div className="docs-journey-card">
          <span className="docs-journey-number">03</span>
          <div>
            <strong>Connect the account</strong>
            <p>Configure the appropriate project and integration credentials.</p>
          </div>
        </div>
        <div className="docs-journey-card">
          <span className="docs-journey-number">04</span>
          <div>
            <strong>Configure the integration</strong>
            <p>Set up the license and entitlement behaviour your application requires.</p>
          </div>
        </div>
        <div className="docs-journey-card">
          <span className="docs-journey-number">05</span>
          <div>
            <strong>Issue a license</strong>
            <p>Create a license for the intended customer or user.</p>
          </div>
        </div>
        <div className="docs-journey-card">
          <span className="docs-journey-number">06</span>
          <div>
            <strong>Verify the license</strong>
            <p>Check the license before enabling protected functionality.</p>
          </div>
        </div>
        <div className="docs-journey-card">
          <span className="docs-journey-number">07</span>
          <div>
            <strong>Activate devices</strong>
            <p>Apply device activation rules where the integration supports them.</p>
          </div>
        </div>
        <div className="docs-journey-card">
          <span className="docs-journey-number">08</span>
          <div>
            <strong>Monitor the project</strong>
            <p>Use available project information to manage licenses and usage.</p>
          </div>
        </div>
      </div>

      <h3>Keep responsibilities separate</h3>
      <DocsTable
        headers={["Application", "Licensing service"]}
        rows={[
          [
            "Collects user input and license details.",
            "Evaluates the submitted license information."
          ],
          [
            "Sends requests using the appropriate integration credentials.",
            "Applies the configured license rules."
          ],
          [
            "Interprets the verification outcome.",
            "Returns the result of the operation."
          ],
          [
            "Controls access to its own protected features.",
            "Maintains licensing information and supported records."
          ]
        ]}
      />

      <DocsCallout title="Never expose private credentials in a client application" variant="warning">
        Secrets intended for server-side use must not be embedded in
        browser code, desktop application bundles, mobile application
        packages, or publicly distributed source files. Use the appropriate
        credential model for the integration you are building.
      </DocsCallout>

      <h3>Plan for failure</h3>
      <p>
        Network errors, invalid credentials, expired licenses, and service
        interruptions are different situations. Your application should
        handle them deliberately rather than treating every unsuccessful
        request as the same outcome.
      </p>
    </DocsSection>
  );
}


// ============================================================
// 10 — VERIFICATION
// ============================================================

function Verification() {
  return (
    <DocsSection
      id="verification"
      number="10"
      eyebrow="BUILD"
      title="License verification"
      description="Understand the role of verification and how an application should interpret its result."
    >
      <p>
        Verification is the process of checking whether a license can be used
        under the applicable rules. An application uses the verification
        outcome to decide whether protected functionality should be made
        available.
      </p>

      <h3>Conceptual verification flow</h3>
      <div className="docs-verification-flow">
        <div className="docs-verification-card">
          <span className="docs-verification-label">INPUT</span>
          <strong>License context</strong>
          <p>The license identifier and the information required by the integration.</p>
        </div>
        <div className="docs-verification-connector">↓</div>
        <div className="docs-verification-card">
          <span className="docs-verification-label">EVALUATION</span>
          <strong>Policy checks</strong>
          <p>Applicable status, validity, and supported restrictions are evaluated.</p>
        </div>
        <div className="docs-verification-connector">↓</div>
        <div className="docs-verification-card">
          <span className="docs-verification-label">RESULT</span>
          <strong>Verification outcome</strong>
          <p>The application receives information it must interpret.</p>
        </div>
        <div className="docs-verification-connector">↓</div>
        <div className="docs-verification-card">
          <span className="docs-verification-label">APPLICATION</span>
          <strong>Access decision</strong>
          <p>The application applies its own protected-feature behaviour.</p>
        </div>
      </div>

      <h3>What an application should consider</h3>
      <DocsList
        items={[
          "Whether the license exists and belongs to the expected project.",
          "Whether the license is currently eligible for use.",
          "Whether its validity period has ended.",
          "Whether it has been revoked or otherwise restricted.",
          "Whether activation requirements apply to the current installation.",
          "Whether the requested entitlement is available under the license."
        ]}
      />

      <h3>Verification is not the same as authorization</h3>
      <p>
        Verification provides licensing information. Your application still
        needs to enforce the result. A successful response does not
        automatically protect a feature if the application never checks
        that response before granting access.
      </p>

      <DocsCallout title="Enforce decisions on a trusted side" variant="warning">
        Avoid relying exclusively on client-side checks for valuable
        functionality. Where practical, enforce sensitive operations in a
        trusted server-side environment.
      </DocsCallout>

      <h3>Illustrative decision logic</h3>
      <DocsCode
        language="text"
        code={`Receive verification outcome

If the outcome indicates the license is usable:
    Check the entitlement required by the feature
    Allow the feature when the entitlement permits it
Otherwise:
    Apply the application's restricted-access behaviour

Handle communication failures separately.`}
      />

      <h3>Failure handling</h3>
      <DocsTable
        headers={["Situation", "Application consideration"]}
        rows={[
          [
            "License is not valid",
            "Do not grant access to the protected feature."
          ],
          [
            "License has expired",
            "Explain the expiration and apply the product's policy."
          ],
          [
            "License has been revoked",
            "Apply the revocation behaviour defined by the application."
          ],
          [
            "Activation cannot be completed",
            "Explain the activation issue and provide an appropriate recovery path."
          ],
          [
            "Service cannot be reached",
            "Apply an explicit network-failure policy; do not silently treat it as valid."
          ]
        ]}
      />

      <DocsCallout title="The exact API contract belongs in the API reference">
        This section explains the verification model, not a finalized
        endpoint, HTTP method, request body, or response schema. Use the
        published API contract when implementing an integration.
      </DocsCallout>
    </DocsSection>
  );
}

// ============================================================
// 11 — API OVERVIEW
// ============================================================

function ApiOverview() {
  return (
    <DocsSection
      id="api"
      number="11"
      eyebrow="REFERENCE"
      title="API overview"
      description="Understand the role of the Dozork API and the principles to follow when building an integration."
    >
      <p>
        The API is the interface through which an application or backend
        communicates with Dozork. It provides the foundation for integrating
        licensing operations into your own software.
      </p>

      <DocsCallout title="API availability and contract">
        The examples in this documentation describe integration concepts.
        They are not a declaration that particular endpoints, methods,
        headers, or response fields are currently available. Refer to the
        published API specification for the actual contract.
      </DocsCallout>

      <h3>What an API integration may involve</h3>
      <DocsTable
        headers={["Area", "Purpose"]}
        rows={[
          [
            "Projects",
            "Identify the project associated with an integration."
          ],
          [
            "Licenses",
            "Create and manage license records."
          ],
          [
            "Verification",
            "Evaluate whether a license can be used."
          ],
          [
            "Activations",
            "Manage supported device or installation associations."
          ],
          [
            "Entitlements",
            "Determine which product capabilities a license permits."
          ]
        ]}
      />

      <h3>Request and response fundamentals</h3>
      <p>
        An API request communicates an intended operation and its required
        information. The response communicates the result. Your integration
        should handle both successful operations and unsuccessful ones.
      </p>

      <DocsCode
        language="text"
        code={`Your application
       |
       |  Request
       v
Dozork API
       |
       |  Processing and policy evaluation
       v
API response
       |
       |  Interpret result
       v
Your application`}
      />

      <h3>Integration principles</h3>
      <DocsList
        items={[
          "Use the documented API contract rather than assuming endpoint names.",
          "Send only the information required for the operation.",
          "Keep private credentials on trusted server-side systems.",
          "Validate and interpret responses before changing application access.",
          "Handle unsuccessful requests and network failures explicitly.",
          "Avoid logging license keys, secrets, or unnecessary customer information."
        ]}
      />

      <h3>Versioning and compatibility</h3>
      <p>
        API versioning helps integrations evolve without unexpectedly
        changing the behaviour of existing applications. When a versioning
        policy is published, follow its compatibility and migration guidance.
      </p>

      <h3>Before shipping an integration</h3>
      <DocsList
        items={[
          "Confirm the API base URL and version.",
          "Review the authentication requirements for each operation.",
          "Check required fields and accepted values.",
          "Understand the documented error responses.",
          "Test invalid, expired, and revoked license scenarios.",
          "Keep integration credentials out of public repositories."
        ]}
      />
    </DocsSection>
  );
}


// ============================================================
// 12 — AUTHENTICATION
// ============================================================

function Authentication() {
  return (
    <DocsSection
      id="authentication"
      number="12"
      eyebrow="REFERENCE"
      title="Authentication and credentials"
      description="Understand why API credentials must be protected and how to structure access responsibly."
    >
      <p>
        Authentication establishes which account or integration is making
        an API request. Credentials should be handled according to their
        intended purpose and exposure level.
      </p>

      <h3>Credential handling</h3>
      <DocsTable
        headers={["Environment", "Recommended handling"]}
        rows={[
          [
            "Backend service",
            "Keep private credentials in server-side environment secrets."
          ],
          [
            "Browser application",
            "Never embed private API secrets in client-side JavaScript."
          ],
          [
            "Desktop application",
            "Assume distributed application bundles can be inspected."
          ],
          [
            "Mobile application",
            "Do not treat a credential embedded in an application package as secret."
          ],
          [
            "Source repository",
            "Do not commit credentials, tokens, or production secrets."
          ]
        ]}
      />

      <DocsCallout title="A public application is not a trusted secret store" variant="warning">
        Anything distributed to a user's device can potentially be
        inspected. If an operation requires a private credential, route it
        through a trusted backend rather than exposing that credential
        directly to the client.
      </DocsCallout>

      <h3>Separate account access from application integration</h3>
      <p>
        Signing in to a Dozork account and authenticating an application
        integration are different concerns. Account authentication protects
        access to the management interface. API authentication governs
        programmatic access to supported operations.
      </p>

      <div className="docs-comparison">
        <div className="docs-comparison-item">
          <span className="docs-comparison-label">ACCOUNT AUTHENTICATION</span>
          <strong>Who is using the dashboard?</strong>
          <p>Used to establish access to the Dozork account and its interface.</p>
        </div>
        <div className="docs-comparison-item">
          <span className="docs-comparison-label">API AUTHENTICATION</span>
          <strong>What is making the request?</strong>
          <p>Used to authenticate an application or integration with the API.</p>
        </div>
      </div>

      <h3>Credential security checklist</h3>
      <DocsList
        items={[
          "Use separate credentials for development and production.",
          "Grant only the access required by the integration.",
          "Restrict access to secrets within your infrastructure.",
          "Rotate credentials when exposure is suspected.",
          "Remove credentials that are no longer needed.",
          "Avoid sending credentials through URLs or public logs.",
          "Review access permissions periodically."
        ]}
      />

      <h3>Authentication errors</h3>
      <p>
        An authentication failure should be treated differently from a
        license verification failure. The former concerns whether a request
        is authorized to access the API; the latter concerns whether a
        particular license satisfies its licensing rules.
      </p>

      <DocsCallout title="Follow the published authentication scheme">
        The exact credential format, header names, token lifecycle, and
        authorization rules must come from the implemented API
        specification. Do not assume a particular authentication scheme
        from these conceptual guidelines.
      </DocsCallout>
    </DocsSection>
  );
}


// ============================================================
// 13 — ERRORS AND RESPONSES
// ============================================================

function ErrorsAndResponses() {
  return (
    <DocsSection
      id="errors"
      number="13"
      eyebrow="REFERENCE"
      title="Errors and responses"
      description="Build integrations that can distinguish application errors, authentication failures, licensing outcomes, and temporary service problems."
    >
      <p>
        Not every unsuccessful operation means the same thing. A request
        can fail because its input is invalid, credentials are incorrect,
        a license does not satisfy its policy, or the service cannot be
        reached.
      </p>

      <h3>Think in categories</h3>
      <DocsTable
        headers={["Category", "Example situation", "Integration response"]}
        rows={[
          [
            "Input validation",
            "Required information is missing or malformed.",
            "Correct the input before retrying."
          ],
          [
            "Authentication",
            "Credentials are missing, invalid, or no longer accepted.",
            "Review the integration's credential configuration."
          ],
          [
            "Authorization",
            "The authenticated identity lacks permission.",
            "Review access permissions."
          ],
          [
            "Licensing",
            "The license is expired, revoked, or otherwise ineligible.",
            "Apply the application's licensing policy."
          ],
          [
            "Activation",
            "An activation request cannot be accepted under the configured rules.",
            "Explain the issue and provide an appropriate recovery path."
          ],
          [
            "Network or service",
            "The request cannot reach the service or complete successfully.",
            "Handle temporary failure without assuming the license is valid."
          ]
        ]}
      />

      <h3>Do not confuse an error with a negative licensing result</h3>
      <p>
        A service error means the integration could not complete an operation.
        A negative licensing result means the licensing operation produced
        an outcome that does not permit the requested use. Your application
        should distinguish these situations.
      </p>

      <div className="docs-comparison">
        <div className="docs-comparison-item">
          <span className="docs-comparison-label">OPERATION FAILURE</span>
          <strong>The result is unavailable</strong>
          <p>The application could not reliably complete the requested check.</p>
        </div>
        <div className="docs-comparison-item">
          <span className="docs-comparison-label">LICENSING DECISION</span>
          <strong>The license is not eligible</strong>
          <p>The application has a licensing outcome it can act upon.</p>
        </div>
      </div>

      <h3>Retry behaviour</h3>
      <DocsList
        items={[
          "Do not repeatedly retry requests that fail because of invalid input.",
          "Correct authentication or permission problems before retrying.",
          "Use bounded retries for temporary network or service failures.",
          "Introduce backoff between repeated attempts.",
          "Avoid duplicate operations when retrying a request whose outcome is unknown.",
          "Use idempotency mechanisms only where the API explicitly supports them."
        ]}
      />

      <DocsCallout title="Do not invent response fields">
        Always use the actual response schema and error codes published for
        the API version you are integrating with. The categories on this
        page are explanatory, not a list of finalized Dozork error codes.
      </DocsCallout>

      <h3>Useful information for debugging</h3>
      <p>
        When investigating an integration issue, collect enough information
        to identify the failing operation without exposing sensitive data.
      </p>

      <DocsList
        items={[
          "The time the operation was attempted.",
          "The environment in which it occurred.",
          "The operation being performed.",
          "The documented error code, if one was returned.",
          "A request or correlation identifier, if provided by the service.",
          "A sanitized description of the relevant application behaviour."
        ]}
      />
    </DocsSection>
  );
}


// ============================================================
// 14 — SDK STRATEGY
// ============================================================

function SDKStrategy() {
  return (
    <DocsSection
      id="sdk"
      number="14"
      eyebrow="REFERENCE"
      title="SDKs and client libraries"
      description="Learn where SDKs fit into an integration and what to consider when choosing between a library and direct API requests."
    >
      <p>
        A software development kit can make an API easier to use by
        providing reusable methods, handling common request details, and
        presenting results in a language familiar to developers.
      </p>

      <h3>Direct API versus SDK</h3>
      <DocsTable
        headers={["Approach", "Advantages", "Considerations"]}
        rows={[
          [
            "Direct API integration",
            "Full control over requests and application behaviour.",
            "Your team handles request construction, parsing, and common utilities."
          ],
          [
            "SDK or client library",
            "Can reduce repetitive integration code and improve developer ergonomics.",
            "Depends on language support, maintenance, and compatibility."
          ]
        ]}
      />

      <h3>What a good SDK should handle</h3>
      <DocsList
        items={[
          "Consistent construction of supported API requests.",
          "Clear handling of authentication configuration.",
          "Predictable parsing of documented responses.",
          "Useful error information for application developers.",
          "Reasonable timeout and network failure handling.",
          "Compatibility with the supported API version.",
          "Clear examples and installation instructions."
        ]}
      />

      <h3>Choose the right integration boundary</h3>
      <p>
        An SDK does not make a private credential safe to distribute. If
        your application uses a public client, keep private operations and
        credentials behind a trusted backend. The SDK should fit your
        application's architecture rather than determine it.
      </p>

      <DocsCallout title="Language support must be verified">
        Do not assume that an SDK exists for a particular programming
        language or framework. Check the current official Dozork
        documentation and repository for available, maintained packages.
      </DocsCallout>

      <h3>Before adopting a library</h3>
      <DocsList
        items={[
          "Confirm that the package is published through an official channel.",
          "Check which API versions it supports.",
          "Review its release history and maintenance status.",
          "Understand its dependencies and runtime requirements.",
          "Verify how it handles credentials and sensitive information.",
          "Test its behaviour against the documented API contract."
        ]}
      />
    </DocsSection>
  );
}

// ============================================================
// 15 — SECURITY
// ============================================================

function Security() {
  return (
    <DocsSection
      id="security"
      number="15"
      eyebrow="OPERATIONS"
      title="Security best practices"
      description="Protect licensing data, integration credentials, and the application logic that depends on verification."
    >
      <p>
        A licensing integration is part of your application's security
        boundary. Protecting credentials, validating results, and limiting
        unnecessary exposure are essential to building a reliable
        implementation.
      </p>

      <h3>Protect credentials</h3>
      <DocsList
        items={[
          "Never commit private credentials to a public repository.",
          "Store secrets in an appropriate server-side secret manager.",
          "Keep development and production credentials separate.",
          "Limit access to credentials to the services that require them.",
          "Rotate credentials if they are exposed or compromised.",
          "Avoid placing secrets in browser storage or client-side bundles."
        ]}
      />

      <h3>Protect the verification workflow</h3>
      <p>
        A verification result should be treated as input to your application's
        authorization logic. Do not assume that hiding a button or disabling
        a client-side interface element is sufficient protection for a
        valuable operation.
      </p>

      <div className="docs-security-grid">
        <div className="docs-security-item">
          <span className="docs-security-number">01</span>
          <strong>Validate</strong>
          <p>Check the result and the conditions required by the feature.</p>
        </div>
        <div className="docs-security-item">
          <span className="docs-security-number">02</span>
          <strong>Enforce</strong>
          <p>Apply licensing decisions at an appropriate trusted boundary.</p>
        </div>
        <div className="docs-security-item">
          <span className="docs-security-number">03</span>
          <strong>Monitor</strong>
          <p>Observe unusual usage and unexpected integration behaviour.</p>
        </div>
        <div className="docs-security-item">
          <span className="docs-security-number">04</span>
          <strong>Review</strong>
          <p>Reassess credentials, permissions, and operational controls.</p>
        </div>
      </div>

      <h3>Protect customer and license information</h3>
      <DocsList
        items={[
          "Collect only the customer information your application needs.",
          "Avoid logging complete license keys or private credentials.",
          "Restrict access to customer and licensing records.",
          "Use encrypted connections when communicating with remote services.",
          "Define appropriate retention and deletion practices.",
          "Review third-party services that process licensing information."
        ]}
      />

      <h3>Rate limits and abuse protection</h3>
      <p>
        Integrations should avoid unnecessary repeated requests. Apply
        sensible request limits within your own application and follow any
        published service limits. Protect public-facing operations against
        automated abuse and unexpected traffic spikes.
      </p>

      <DocsCallout title="Security is an ongoing process" variant="warning">
        A secure integration requires ongoing review. Keep dependencies
        updated, investigate unexpected behaviour, and respond promptly
        when credentials or customer data may have been exposed.
      </DocsCallout>

      <h3>Security review checklist</h3>
      <DocsTable
        headers={["Area", "Review question"]}
        rows={[
          ["Credentials", "Are private secrets kept out of distributed clients?"],
          ["Transport", "Are remote connections protected in transit?"],
          ["Access", "Are permissions limited to required operations?"],
          ["Validation", "Does the application validate verification outcomes?"],
          ["Logging", "Are sensitive values excluded from logs?"],
          ["Monitoring", "Can unusual request patterns be identified?"],
          ["Recovery", "Is there a process for credential rotation and incident response?"]
        ]}
      />
    </DocsSection>
  );
}


// ============================================================
// 16 — PRODUCTION CHECKLIST
// ============================================================

function ProductionChecklist() {
  return (
    <DocsSection
      id="production"
      number="16"
      eyebrow="OPERATIONS"
      title="Production readiness"
      description="Review the integration, operational safeguards, and failure-handling behaviour before releasing your application."
    >
      <p>
        A working development integration is not automatically ready for
        production. Before release, verify the application's licensing
        behaviour, protect its credentials, and make sure it can handle
        unexpected conditions.
      </p>

      <h3>Integration readiness</h3>
      <DocsList
        items={[
          "The correct project and environment are configured.",
          "The integration uses the documented API contract.",
          "Private credentials are stored securely.",
          "License verification is performed at the appropriate points.",
          "Entitlements are checked before protected functionality is used.",
          "Activation behaviour has been tested where applicable.",
          "Invalid, expired, and revoked license scenarios have been tested."
        ]}
      />

      <h3>Failure and recovery</h3>
      <DocsList
        items={[
          "Network failures have a defined application response.",
          "Authentication and permission errors are handled separately.",
          "Temporary failures do not silently grant protected access.",
          "Retry behaviour is bounded and appropriate.",
          "The user receives understandable error messages.",
          "The application can recover when service connectivity returns."
        ]}
      />

      <h3>Operational readiness</h3>
      <DocsTable
        headers={["Area", "What to establish"]}
        rows={[
          [
            "Monitoring",
            "Visibility into request failures, latency, and unusual activity."
          ],
          [
            "Rate limiting",
            "Controls that reduce accidental overload and automated abuse."
          ],
          [
            "Resource budgets",
            "Expected usage and limits for the infrastructure supporting the integration."
          ],
          [
            "Spending controls",
            "Usage alerts and safeguards against unexpected infrastructure costs."
          ],
          [
            "Graceful degradation",
            "Defined behaviour when a dependency or service becomes unavailable."
          ],
          [
            "Load testing",
            "Testing against realistic usage patterns before wider release."
          ],
          [
            "Incident response",
            "A process for investigating and resolving production problems."
          ]
        ]}
      />

      <h3>Release sequence</h3>
      <div className="docs-release-steps">
        <div className="docs-release-step">
          <span>01</span>
          <div>
            <strong>Development validation</strong>
            <p>Confirm the integration works with test data and expected scenarios.</p>
          </div>
        </div>
        <div className="docs-release-step">
          <span>02</span>
          <div>
            <strong>Security review</strong>
            <p>Review credentials, permissions, data handling, and failure behaviour.</p>
          </div>
        </div>
        <div className="docs-release-step">
          <span>03</span>
          <div>
            <strong>Operational testing</strong>
            <p>Test resource usage, rate limits, monitoring, and recovery paths.</p>
          </div>
        </div>
        <div className="docs-release-step">
          <span>04</span>
          <div>
            <strong>Production release</strong>
            <p>Deploy with monitoring and a clear rollback or recovery process.</p>
          </div>
        </div>
      </div>

      <DocsCallout title="Do not launch without resource safeguards" variant="warning">
        A production service needs defined usage budgets, hard quotas where
        appropriate, abuse protections, monitoring, spending alerts, and
        realistic load testing. These controls help prevent unexpected
        infrastructure costs and service disruption.
      </DocsCallout>

      <h3>After release</h3>
      <p>
        Production readiness is not a one-time activity. Review usage
        patterns, investigate failures, update dependencies, and revise
        operational limits as real traffic and application requirements
        become clearer.
      </p>
    </DocsSection>
  );
}


// ============================================================
// 17 — TROUBLESHOOTING
// ============================================================

function Troubleshooting() {
  return (
    <DocsSection
      id="troubleshooting"
      number="17"
      eyebrow="OPERATIONS"
      title="Troubleshooting"
      description="Use these diagnostic steps to investigate common problems when integrating licensing into an application."
    >
      <p>
        Start by identifying which part of the integration is failing:
        account access, API authentication, license verification,
        activation, or your application's own enforcement logic.
      </p>

      <h3>Common problems</h3>
      <div className="docs-troubleshooting-list">
        <div className="docs-troubleshooting-item">
          <strong>API authentication is failing</strong>
          <p>
            Check that the configured credential is correct, belongs to the
            expected environment, and is being supplied according to the
            documented authentication requirements.
          </p>
          <span>Check credentials and authentication configuration.</span>
        </div>

        <div className="docs-troubleshooting-item">
          <strong>A license cannot be verified</strong>
          <p>
            Confirm that the license identifier is correct and that the
            license belongs to the intended project. Review the actual
            verification outcome rather than relying on assumptions.
          </p>
          <span>Check license information and verification results.</span>
        </div>

        <div className="docs-troubleshooting-item">
          <strong>A license is reported as expired</strong>
          <p>
            Review the configured validity period and the timestamps used
            by your application. Confirm that time-zone conversions are
            not affecting your interpretation.
          </p>
          <span>Check validity dates and time handling.</span>
        </div>

        <div className="docs-troubleshooting-item">
          <strong>A device cannot be activated</strong>
          <p>
            Review the license's applicable activation policy and any
            existing device associations. Confirm which activation
            operations are supported by your integration.
          </p>
          <span>Check activation policy and existing associations.</span>
        </div>

        <div className="docs-troubleshooting-item">
          <strong>An entitlement is unavailable</strong>
          <p>
            Confirm that the entitlement is configured for the relevant
            product or license and that your application is interpreting
            its value correctly.
          </p>
          <span>Check entitlement configuration and application logic.</span>
        </div>

        <div className="docs-troubleshooting-item">
          <strong>Requests are timing out</strong>
          <p>
            Investigate connectivity, request duration, and service
            availability. Use bounded retries and avoid creating duplicate
            operations when the original result is unknown.
          </p>
          <span>Check network behaviour and retry handling.</span>
        </div>

        <div className="docs-troubleshooting-item">
          <strong>The dashboard and application appear inconsistent</strong>
          <p>
            Confirm that both are referring to the same project, license,
            and environment. Check whether the application is using stale
            local information.
          </p>
          <span>Check project context and cached application state.</span>
        </div>
      </div>

      <h3>Diagnostic sequence</h3>
      <DocsCode
        language="text"
        code={`1. Identify the operation that failed.
2. Confirm the correct project and environment.
3. Review the documented authentication requirements.
4. Inspect the returned status and error information.
5. Check the relevant license or activation configuration.
6. Review application-side logs for the same operation.
7. Reproduce the issue with a controlled test case.
8. Apply a fix and verify the original scenario again.`}
      />

      <h3>When reporting an issue</h3>
      <DocsList
        items={[
          "Describe what you were trying to do.",
          "Explain what you expected to happen.",
          "Describe the actual behaviour.",
          "Include the relevant environment and operation.",
          "Provide sanitized error details where available.",
          "Include reproduction steps that do not expose credentials or customer data."
        ]}
      />

      <DocsCallout title="Keep diagnostic information safe" variant="warning">
        Remove API secrets, passwords, complete license keys, personal
        customer information, and other sensitive values before sharing
        logs or screenshots.
      </DocsCallout>
    </DocsSection>
  );
}

// ============================================================
// 18 — GLOSSARY
// ============================================================

function Glossary() {
  return (
    <DocsSection
      id="glossary"
      number="18"
      eyebrow="REFERENCE"
      title="Glossary"
      description="A reference for the terminology used throughout Dozork documentation."
    >
      <p>
        These definitions explain the main concepts used when working
        with projects, licenses, entitlements, activations, and API
        integrations.
      </p>

      <div className="docs-glossary">
        {[
          {
            term: "Activation",
            definition:
              "An association between a license and a device or installation."
          },
          {
            term: "Activation limit",
            definition:
              "The maximum number of device associations permitted by a license policy."
          },
          {
            term: "API",
            definition:
              "An interface that allows software systems to communicate programmatically."
          },
          {
            term: "Authentication",
            definition:
              "The process of establishing the identity of an account or integration."
          },
          {
            term: "Authorization",
            definition:
              "The process of determining whether an authenticated identity has permission to perform an operation."
          },
          {
            term: "Customer",
            definition:
              "The person or organization to whom a product or license is associated."
          },
          {
            term: "Device",
            definition:
              "A device or installation associated with a license through an activation workflow."
          },
          {
            term: "Entitlement",
            definition:
              "A permission, capability, or product benefit granted by a license."
          },
          {
            term: "Expiration",
            definition:
              "The end of a license's configured validity period."
          },
          {
            term: "Integration",
            definition:
              "The connection between an application and the Dozork licensing service."
          },
          {
            term: "License",
            definition:
              "A record representing permission to use a product under defined conditions."
          },
          {
            term: "License key",
            definition:
              "An identifier or credential used to reference a license, depending on the implemented system."
          },
          {
            term: "Project",
            definition:
              "A workspace or logical container used to organize licensing resources for an application or product."
          },
          {
            term: "Revocation",
            definition:
              "The explicit withdrawal of a license's permission to be used."
          },
          {
            term: "SDK",
            definition:
              "A software development kit that provides reusable tools for integrating with an API."
          },
          {
            term: "Verification",
            definition:
              "The process of evaluating a license against applicable rules and returning an outcome."
          }
        ].map((item) => (
          <div className="docs-glossary-item" key={item.term}>
            <strong>{item.term}</strong>
            <p>{item.definition}</p>
          </div>
        ))}
      </div>

      <DocsCallout title="Documentation evolves with the product">
        Terminology and implementation details may change as Dozork
        develops. Always refer to the current published documentation
        when implementing an integration.
      </DocsCallout>
    </DocsSection>
  );
}


// ============================================================
// DOCUMENTATION PAGE
// ============================================================

export default function Documentation() {
  const [search, setSearch] = useState("");
  const [activeSection, setActiveSection] = useState("introduction");
  const [mobileOpen, setMobileOpen] = useState(false);

  const filteredSections = useMemo(() => {
    const query = search.trim().toLowerCase();

    if (!query) return sections;

    return sections.filter((section) => {
      return (
        section.title.toLowerCase().includes(query) ||
        section.group.toLowerCase().includes(query) ||
        section.description.toLowerCase().includes(query)
      );
    });
  }, [search]);

  const groupedSections = useMemo(() => {
    const groups: Record<string, SectionItem[]> = {};

    filteredSections.forEach((section) => {
      if (!groups[section.group]) {
        groups[section.group] = [];
      }

      groups[section.group].push(section);
    });

    return groups;
  }, [filteredSections]);

  const navigateToSection = (id: string) => {
    setActiveSection(id);
    setMobileOpen(false);

    window.setTimeout(() => {
      const target = document.getElementById(id);

      target?.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });
    }, 50);
  };

  const handleSearch = (value: string) => {
    setSearch(value);
    setMobileOpen(true);
  };

  const clearSearch = () => {
    setSearch("");
  };

  return (
    <div className="docs-page">
      <div className="docs-shell">

        {/* SIDEBAR */}

        <aside
          className={`docs-sidebar ${mobileOpen ? "is-open" : ""}`}
          id="docs-navigation"
          aria-label="Documentation navigation"
        >
          <div className="docs-sidebar-header">
            <a
              href="/"
              className="docs-brand"
              aria-label="Dozork home"
            >
              <span className="docs-brand-mark">D</span>
              <span className="docs-brand-name">dozork</span>
              <span className="docs-brand-divider" />
              <span className="docs-brand-label">Docs</span>
            </a>

            <button
              type="button"
              className="docs-sidebar-close"
              aria-label="Close navigation"
              onClick={() => setMobileOpen(false)}
            >
              ×
            </button>
          </div>

          <div className="docs-sidebar-inner">

            {/* SEARCH */}

            <div className="docs-search-wrap">
              <div className="docs-search">
                <svg
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                  className="docs-search-icon"
                >
                  <circle
                    cx="10.8"
                    cy="10.8"
                    r="6.8"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.7"
                  />
                  <path
                    d="m16 16 4.2 4.2"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                  />
                </svg>

                <input
                  type="search"
                  value={search}
                  onChange={(event) =>
                    handleSearch(event.target.value)
                  }
                  placeholder="Search documentation..."
                  aria-label="Search documentation"
                />

                {search && (
                  <button
                    type="button"
                    className="docs-search-clear"
                    onClick={clearSearch}
                    aria-label="Clear search"
                  >
                    ×
                  </button>
                )}

                {!search && (
                  <span className="docs-search-shortcut">
                    /
                  </span>
                )}
              </div>

              <span className="docs-search-hint">
                Search by topic or section
              </span>
            </div>

            {/* NAVIGATION */}

            <nav className="docs-nav">
              {Object.entries(groupedSections).map(
                ([group, items]) => (
                  <div className="docs-nav-group" key={group}>
                    <div className="docs-nav-group-title">
                      {group}
                    </div>

                    <div className="docs-nav-items">
                      {items.map((item) => (
                        <button
                          type="button"
                          key={item.id}
                          className={`docs-nav-link ${
                            activeSection === item.id
                              ? "is-active"
                              : ""
                          }`}
                          onClick={() =>
                            navigateToSection(item.id)
                          }
                        >
                          <span className="docs-nav-link-title">
                            {item.title}
                          </span>

                          <span className="docs-nav-link-number">
                            {item.number}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>
                )
              )}

              {filteredSections.length === 0 && (
                <div className="docs-search-empty">
                  <span className="docs-search-empty-icon">
                    ⌕
                  </span>

                  <strong>No results found</strong>

                  <p>
                    Try another keyword or search for a different topic.
                  </p>

                  <button
                    type="button"
                    onClick={clearSearch}
                  >
                    Clear search
                  </button>
                </div>
              )}
            </nav>
          </div>

          {/* SIDEBAR FOOTER */}

          <div className="docs-sidebar-footer">
            <div className="docs-sidebar-footer-line" />

            <div className="docs-sidebar-footer-content">
              <span className="docs-sidebar-footer-indicator" />

              <div>
                <strong>Dozork Documentation</strong>
                <span>Developer reference</span>
              </div>
            </div>

            <a
              href="/"
              className="docs-sidebar-home"
            >
              <span>←</span>
              Back to Dozork
            </a>
          </div>
        </aside>

        {/* MOBILE OVERLAY */}

        {mobileOpen && (
          <button
            type="button"
            className="docs-mobile-overlay"
            aria-label="Close navigation"
            onClick={() => setMobileOpen(false)}
          />
        )}

        {/* MAIN CONTENT */}

        <main className="docs-main">

          {/* MOBILE HEADER */}

          <div className="docs-mobile-bar">
            <button
              type="button"
              className="docs-mobile-menu"
              aria-label="Open documentation navigation"
              aria-controls="docs-navigation"
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen(true)}
            >
              <span />
              <span />
              <span />
            </button>

            <a href="/" className="docs-mobile-brand">
              <span className="docs-brand-mark">D</span>
              <strong>dozork</strong>
              <span className="docs-mobile-brand-divider" />
              <span>Docs</span>
            </a>

            <span className="docs-mobile-version">
              Reference
            </span>
          </div>

          <div className="docs-content">

            {/* PAGE HEADER */}

            <div className="docs-breadcrumb">
              <a href="/">Dozork</a>
              <span>/</span>
              <span>Documentation</span>
            </div>

            <header className="docs-page-header">
              <div className="docs-page-header-top">
                <span className="docs-page-eyebrow">
                  DEVELOPER RESOURCES
                </span>

                <span className="docs-page-header-status">
                  <span />
                  Documentation
                </span>
              </div>

              <h1>
                Documentation
                <span>.</span>
              </h1>

              <p className="docs-page-description">
                Everything you need to understand Dozork and
                integrate licensing into your software. Explore
                the fundamentals, implementation concepts, and
                operational guidance.
              </p>

              <div className="docs-page-meta">
                <span>
                  <span className="docs-meta-dot" />
                  Developer reference
                </span>

                <span className="docs-meta-separator">/</span>

                <span>18 sections</span>

                <span className="docs-meta-separator">/</span>

                <span>Getting started to production</span>
              </div>
            </header>

            {/* DOCUMENTATION CONTENT */}

            <div className="docs-article">

              <Introduction />

              <Quickstart />

              <Architecture />

              <Projects />

              <Licenses />

              <Entitlements />

              <Activations />

              <LicenseLifecycle />

              <IntegrationGuide />

              <Verification />

              <ApiOverview />

              <Authentication />

              <ErrorsAndResponses />

              <SDKStrategy />

              <Security />

              <ProductionChecklist />

              <Troubleshooting />

              <Glossary />

            </div>

            {/* DOCUMENTATION FOOTER */}

            <footer className="docs-end">
              <div className="docs-end-divider" />

              <div className="docs-end-content">
                <div className="docs-end-brand">
                  <span className="docs-brand-mark">D</span>

                  <div>
                    <strong>dozork</strong>
                    <span>Developer documentation</span>
                  </div>
                </div>

                <div className="docs-end-links">
                  <a href="/">Home</a>
                  <a href="/about">About</a>
                </div>
              </div>

              <div className="docs-end-bottom">
                <span>
                  Documentation for the Dozork platform.
                </span>

                <span>
                  Built for developers.
                </span>
              </div>
            </footer>

          </div>
        </main>
      </div>
    </div>
  );
}
