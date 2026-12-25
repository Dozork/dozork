
import { useMemo, useState } from "react";
import type { ReactNode } from "react";

type DocsSection = {
  id: string;
  title: string;
  group: string;
  description: string;
};

type CodeLanguage = "bash" | "typescript" | "javascript" | "json";

const sections: DocsSection[] = [
  {
    id: "introduction",
    title: "Introduction",
    group: "START HERE",
    description: "Understand Dozork and the licensing problems it is designed to solve.",
  },
  {
    id: "quickstart",
    title: "Quickstart",
    group: "START HERE",
    description: "Follow the intended integration journey from project setup to verification.",
  },
  {
    id: "architecture",
    title: "Architecture",
    group: "FUNDAMENTALS",
    description: "Understand the components and responsibilities of a licensing system.",
  },
  {
    id: "projects",
    title: "Projects and products",
    group: "FUNDAMENTALS",
    description: "Organise software projects and the products distributed through them.",
  },
  {
    id: "licenses",
    title: "Licenses",
    group: "FUNDAMENTALS",
    description: "Learn the purpose, structure and lifecycle of a software license.",
  },
  {
    id: "entitlements",
    title: "Entitlements",
    group: "FUNDAMENTALS",
    description: "Represent the features and capabilities a customer is allowed to use.",
  },
  {
    id: "activations",
    title: "Activations and devices",
    group: "FUNDAMENTALS",
    description: "Understand device activation, activation limits and deactivation.",
  },
  {
    id: "lifecycle",
    title: "License lifecycle",
    group: "FUNDAMENTALS",
    description: "Follow a license from creation through expiry or revocation.",
  },
  {
    id: "integration",
    title: "Integration guide",
    group: "BUILD",
    description: "Plan the application-side work required to integrate licensing.",
  },
  {
    id: "verification",
    title: "License verification",
    group: "BUILD",
    description: "Understand how an application should validate a license.",
  },
  {
    id: "api",
    title: "API overview",
    group: "REFERENCE",
    description: "Explore the planned API conventions and resource model.",
  },
  {
    id: "authentication",
    title: "Authentication",
    group: "REFERENCE",
    description: "Understand identity, credentials and access boundaries.",
  },
  {
    id: "errors",
    title: "Errors and responses",
    group: "REFERENCE",
    description: "Design predictable handling for unsuccessful requests.",
  },
  {
    id: "sdks",
    title: "SDK strategy",
    group: "REFERENCE",
    description: "Understand the role of client libraries in an integration.",
  },
  {
    id: "security",
    title: "Security",
    group: "OPERATIONS",
    description: "Review security responsibilities and recommended safeguards.",
  },
  {
    id: "production",
    title: "Production checklist",
    group: "OPERATIONS",
    description: "Prepare an integration for real customers and production traffic.",
  },
  {
    id: "troubleshooting",
    title: "Troubleshooting",
    group: "OPERATIONS",
    description: "Diagnose common licensing and integration problems.",
  },
  {
    id: "glossary",
    title: "Glossary",
    group: "REFERENCE",
    description: "Find definitions for the terminology used throughout these docs.",
  },
];

function Status({
  children,
  tone = "neutral",
}: {
  children: ReactNode;
  tone?: "neutral" | "planned" | "available";
}) {
  return (
    <span className={`docs-status docs-status-${tone}`}>
      {children}
    </span>
  );
}

function InfoNote({
  title,
  children,
  tone = "info",
}: {
  title: string;
  children: ReactNode;
  tone?: "info" | "warning";
}) {
  return (
    <aside className={`docs-note docs-note-${tone}`}>
      <span className="docs-note-mark" aria-hidden="true">
        {tone === "warning" ? "!" : "i"}
      </span>
      <div className="docs-note-body">
        <strong>{title}</strong>
        <div>{children}</div>
      </div>
    </aside>
  );
}

function CodeSample({
  language,
  children,
  label,
}: {
  language: CodeLanguage;
  children: string;
  label?: string;
}) {
  const [copied, setCopied] = useState(false);

  async function copyCode() {
    try {
      await navigator.clipboard.writeText(children);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="docs-code">
      <div className="docs-code-header">
        <div className="docs-code-label">
          <span className="docs-code-language">{language}</span>
          {label && <span>{label}</span>}
        </div>
        <button
          type="button"
          className="docs-copy-button"
          onClick={copyCode}
          aria-label="Copy code example"
        >
          {copied ? "Copied" : "Copy"}
        </button>
      </div>
      <pre>
        <code>{children}</code>
      </pre>
    </div>
  );
}

function SectionHeading({
  number,
  eyebrow,
  title,
  children,
}: {
  number: string;
  eyebrow: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <header className="docs-section-header">
      <div className="docs-section-meta">
        <span>{number}</span>
        <span>{eyebrow}</span>
      </div>
      <h2>{title}</h2>
      <div className="docs-lead">{children}</div>
    </header>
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

function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="docs-list">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

function NumberedList({ items }: { items: string[] }) {
  return (
    <ol className="docs-ordered-list">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ol>
  );
}

function DocsSection({
  id,
  number,
  eyebrow,
  title,
  children,
}: {
  id: string;
  number: string;
  eyebrow: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section className="docs-section" id={id}>
      <SectionHeading
        number={number}
        eyebrow={eyebrow}
        title={title}
      >
        {children}
      </SectionHeading>
    </section>
  );
}

function Introduction() {
  return (
    <DocsSection
      id="introduction"
      number="01"
      eyebrow="START HERE"
      title="Licensing infrastructure for software products."
    >
      Dozork is being built to give software developers a dedicated
      place to issue, verify and manage software licenses. These
      documents explain the concepts behind the platform and the
      intended integration model.
      <div className="docs-section-content">
        <p>
          If you distribute a desktop application, a developer tool,
          a commercial open-source project or another software product,
          you may need a reliable way to control access to paid
          capabilities. That usually means keeping track of customers,
          license status, product permissions and the devices using
          a license.
        </p>
        <p>
          Dozork is designed to centralise those licensing concerns
          instead of requiring every developer to build and maintain
          the same infrastructure independently.
        </p>

        <InfoNote title="Documentation status">
          This documentation describes the intended product model.
          Features, API contracts and SDKs marked as planned are not
          represented as released functionality. Confirm the current
          implementation before using any example in a production
          application.
        </InfoNote>

        <h3>What Dozork is designed to handle</h3>
        <div className="docs-feature-list">
          <div className="docs-feature-row">
            <span className="docs-feature-index">01</span>
            <div>
              <strong>License management</strong>
              <p>
                Create and manage license records associated with
                software products and customers.
              </p>
            </div>
          </div>
          <div className="docs-feature-row">
            <span className="docs-feature-index">02</span>
            <div>
              <strong>Access verification</strong>
              <p>
                Give an application a consistent way to ask whether
                a license is currently valid.
              </p>
            </div>
          </div>
          <div className="docs-feature-row">
            <span className="docs-feature-index">03</span>
            <div>
              <strong>Device activations</strong>
              <p>
                Associate a license with permitted devices and apply
                activation limits where required.
              </p>
            </div>
          </div>
          <div className="docs-feature-row">
            <span className="docs-feature-index">04</span>
            <div>
              <strong>Product entitlements</strong>
              <p>
                Describe which features or capabilities a particular
                license grants access to.
              </p>
            </div>
          </div>
        </div>

        <h3>Who these docs are for</h3>
        <BulletList
          items={[
            "Independent developers distributing paid software.",
            "Open-source maintainers offering commercial editions.",
            "Small software businesses managing customer licenses.",
            "SaaS and application teams adding license-based access control.",
          ]}
        />

        <h3>How to use this documentation</h3>
        <p>
          Start with the quickstart to understand the overall journey.
          Read the fundamentals to understand the resource model, then
          move to the integration and reference sections when designing
          your application.
        </p>
        <p>
          You do not need to implement every concept at once. A useful
          first milestone is to understand how a product, license and
          verification decision relate to one another.
        </p>
      </div>
    </DocsSection>
  );
}

function Quickstart() {
  return (
    <DocsSection
      id="quickstart"
      number="02"
      eyebrow="START HERE"
      title="The integration journey."
    >
      A licensing integration connects your software to a service
      responsible for managing license records and evaluating access.
      The steps below describe the intended journey, not a claim that
      every step is currently available in the hosted product.
      <div className="docs-section-content">
        <InfoNote title="Before you begin">
          The examples in this guide are illustrative. Do not copy
          placeholder commands, package names or endpoint paths into
          an application and assume they are active Dozork interfaces.
        </InfoNote>

        <div className="docs-lifecycle">
          {[
            ["01", "Create a project", "Establish a workspace for the software you distribute."],
            ["02", "Add a product", "Describe the application or edition that will use licensing."],
            ["03", "Configure licensing", "Choose the intended license and activation rules."],
            ["04", "Integrate your application", "Connect the application to the verification workflow."],
            ["05", "Issue a license", "Create a license record for a customer or test account."],
            ["06", "Verify access", "Check the license before enabling protected capabilities."],
            ["07", "Manage usage", "Review license status and associated activations."],
          ].map(([number, title, description]) => (
            <div className="docs-lifecycle-step" key={number}>
              <span className="docs-lifecycle-number">{number}</span>
              <div>
                <strong>{title}</strong>
                <p>{description}</p>
              </div>
            </div>
          ))}
        </div>

        <h3>1. Create a project</h3>
        <p>
          A project represents the software or software business
          you manage. It provides a logical boundary for organising
          products, licensing configuration and related records.
        </p>

        <h3>2. Add a product</h3>
        <p>
          A product represents a distributable application, edition
          or software offering. Keep products separate when they have
          different licensing rules or customer access models.
        </p>

        <h3>3. Define the license model</h3>
        <p>
          Decide whether access should be time-limited, perpetual,
          tied to a specific number of devices or associated with
          a set of product entitlements. The right model depends
          on how your software is sold and delivered.
        </p>

        <h3>4. Integrate verification</h3>
        <p>
          Your application needs a deliberate point at which it
          evaluates whether the current user or installation may
          access a protected feature. Avoid scattering unrelated
          licensing checks throughout the codebase.
        </p>

        <h3>5. Test the complete journey</h3>
        <NumberedList
          items={[
            "Create a test product and a test license.",
            "Run the application using a controlled test environment.",
            "Verify the expected valid-license behaviour.",
            "Test invalid, expired and revoked license scenarios.",
            "Test activation limits and device removal behaviour.",
            "Confirm that failures do not accidentally grant protected access.",
          ]}
        />

        <InfoNote title="Recommended first milestone">
          Build one complete test journey before adding advanced
          licensing rules. A single product, one test license and
          a working verification flow are easier to reason about
          than several partially integrated features.
        </InfoNote>
      </div>
    </DocsSection>
  );
}

function Architecture() {
  return (
    <DocsSection
      id="architecture"
      number="03"
      eyebrow="FUNDAMENTALS"
      title="Understand the system boundaries."
    >
      A licensing platform has several distinct responsibilities.
      Keeping those responsibilities separate makes the integration
      easier to secure, maintain and evolve.
      <div className="docs-section-content">
        <h3>The main components</h3>
        <div className="docs-architecture">
          <div className="docs-architecture-node">
            <span>01 / YOUR APPLICATION</span>
            <strong>Software being licensed</strong>
            <p>
              The application requests a licensing decision and
              applies that decision to its own features.
            </p>
          </div>
          <div className="docs-architecture-connector">↕</div>
          <div className="docs-architecture-node docs-architecture-primary">
            <span>02 / LICENSING SERVICE</span>
            <strong>License management and verification</strong>
            <p>
              The service maintains licensing records and evaluates
              whether a requested operation is permitted.
            </p>
          </div>
          <div className="docs-architecture-connector">↕</div>
          <div className="docs-architecture-node">
            <span>03 / DATA AND CONTROL</span>
            <strong>Projects, products and license records</strong>
            <p>
              Persistent records describe ownership, status,
              entitlements and activation relationships.
            </p>
          </div>
        </div>

        <h3>Management and verification are different operations</h3>
        <p>
          Management operations change or inspect licensing data.
          They may include creating a product, issuing a license,
          updating a record or revoking access.
        </p>
        <p>
          Verification operations evaluate whether a license may
          currently be used. They should be designed for predictable
          application-side behaviour and should not expose privileged
          management capabilities.
        </p>

        <DocsTable
          headers={["Concern", "Management responsibility", "Verification responsibility"]}
          rows={[
            ["Products", "Create and configure product records.", "Identify the product being checked."],
            ["Licenses", "Issue, update or revoke licenses.", "Evaluate current license status."],
            ["Activations", "Inspect and manage device associations.", "Apply activation rules where relevant."],
            ["Entitlements", "Define granted capabilities.", "Return the capabilities relevant to access."],
            ["Security", "Protect privileged account operations.", "Validate the request and limit exposed data."],
          ]}
        />

        <h3>Keep responsibilities in the right place</h3>
        <BulletList
          items={[
            "Your application owns its user interface and feature enforcement.",
            "The licensing service owns authoritative license records.",
            "Management credentials must remain in trusted server-side environments.",
            "A public application must never contain a privileged secret key.",
            "A successful network request alone is not proof of a valid license.",
          ]}
        />

        <InfoNote title="Important boundary">
          A licensing service can provide a decision, but your software
          must still enforce that decision. Hiding a button in the
          interface is not sufficient protection for a privileged
          operation or valuable feature.
        </InfoNote>
      </div>
    </DocsSection>
  );
}

function Projects() {
  return (
    <DocsSection
      id="projects"
      number="04"
      eyebrow="FUNDAMENTALS"
      title="Projects and products."
    >
      Projects and products organise the software you manage. They
      provide the context needed to issue licenses and evaluate
      which application or edition a license belongs to.
      <div className="docs-section-content">
        <h3>Project</h3>
        <p>
          A project is a top-level organisational boundary for a
          software offering. It can represent an application,
          a developer tool or a related family of software products.
        </p>

        <h3>Product</h3>
        <p>
          A product is a specific distributable offering within
          a project. For example, a developer might maintain a
          standard edition and a professional edition as separate
          products when their access rules differ.
        </p>

        <div className="docs-hierarchy">
          <div className="docs-hierarchy-item">
            <span>PROJECT</span>
            <strong>Example software suite</strong>
            <div className="docs-hierarchy-children">
              <div>
                <span>PRODUCT A</span>
                <strong>Standard edition</strong>
              </div>
              <div>
                <span>PRODUCT B</span>
                <strong>Professional edition</strong>
              </div>
            </div>
          </div>
        </div>

        <h3>When should products be separate?</h3>
        <p>
          Use separate products when offerings have m
eaningfully different licensing rules, feature sets or distribution
          identities. Do not create a separate product for every
          customer or every individual license.
        </p>

        <DocsTable
          headers={["Situation", "Suggested organisation"]}
          rows={[
            ["One application with one license model", "One project and one product."],
            ["One application with separate editions", "One project with multiple products."],
            ["Unrelated applications", "Separate projects."],
            ["Different customer license records", "Separate licenses under the relevant product."],
          ]}
        />

        <h3>Keep your product model understandable</h3>
        <BulletList
          items={[
            "Choose names that match the names customers recognise.",
            "Keep edition boundaries consistent with actual software distribution.",
            "Avoid creating duplicate products for the same offering.",
            "Review product ownership before issuing customer licenses.",
          ]}
        />

        <InfoNote title="Design consideration">
          Product organisation should reflect how your software is
          distributed and supported. It should not become an arbitrary
          folder structure that makes license ownership difficult
          to understand.
        </InfoNote>
      </div>
    </DocsSection>
  );
}

function Licenses() {
  return (
    <DocsSection
      id="licenses"
      number="05"
      eyebrow="FUNDAMENTALS"
      title="A license represents permission."
    >
      A software license is a record describing whether a customer
      or installation is permitted to use a particular product under
      defined conditions.
      <div className="docs-section-content">
        <h3>What a license can describe</h3>
        <BulletList
          items={[
            "The product to which the license belongs.",
            "The customer or account associated with the license.",
            "The current status of the license.",
            "The period during which the license is valid.",
            "The number of permitted device activations.",
            "The entitlements granted by the license.",
          ]}
        />

        <h3>Common license models</h3>
        <DocsTable
          headers={["Model", "Meaning", "Typical use"]}
          rows={[
            ["Perpetual", "No scheduled expiry date.", "One-time software purchases."],
            ["Time-limited", "Valid until a defined expiry date.", "Subscriptions or temporary access."],
            ["Device-limited", "Restricted by an activation allowance.", "Desktop and installed software."],
            ["Feature-based", "Grants a defined set of capabilities.", "Tiered editions and add-ons."],
          ]}
        />

        <p>
          These are licensing concepts, not a statement that every
          model or configuration is currently available in Dozork.
          The actual supported options must be confirmed against
          the released product.
        </p>

        <h3>License status</h3>
        <p>
          A license status communicates its current administrative
          or access state. Applications should not assume that a
          license remains valid merely because it was valid during
          an earlier session.
        </p>

        <DocsTable
          headers={["Conceptual state", "Meaning", "Expected application response"]}
          rows={[
            ["Active", "The license is currently permitted.", "Continue with the granted access."],
            ["Expired", "The allowed validity period has ended.", "Do not grant time-limited access."],
            ["Revoked", "The license has been withdrawn.", "Deny access that depends on the license."],
            ["Suspended", "Access has been temporarily restricted.", "Follow the configured denial behaviour."],
            ["Pending", "The record is not yet ready for normal use.", "Do not treat it as active without confirmation."],
          ]}
        />

        <InfoNote title="Status names are conceptual">
          The table explains common states in a licensing system.
          It is not a guarantee of the exact status values or response
          fields exposed by a released Dozork API.
        </InfoNote>

        <h3>Issue licenses deliberately</h3>
        <p>
          Before issuing a license, confirm the product, customer,
          validity rules and intended permissions. A license should
          have a clear owner and a reason for existing.
        </p>

        <h3>Revocation is an access decision</h3>
        <p>
          Revoking a license should prevent future verification
          from granting access. Applications that cache previous
          successful results need a deliberate refresh strategy
          so that a revoked license does not remain usable
          indefinitely.
        </p>
      </div>
    </DocsSection>
  );
}

function Entitlements() {
  return (
    <DocsSection
      id="entitlements"
      number="06"
      eyebrow="FUNDAMENTALS"
      title="Model what a license allows."
    >
      A license answers whether access is permitted. Entitlements
      describe what that permission includes. This distinction
      is useful when a product has multiple editions or optional
      capabilities.
      <div className="docs-section-content">
        <h3>Why entitlements matter</h3>
        <p>
          A simple valid-or-invalid check may be enough for a small
          application. As a product grows, different customers may
          receive different features, usage allowances or service
          levels. Entitlements provide a structured way to represent
          those differences.
        </p>

        <h3>Example entitlement model</h3>
        <CodeSample language="json" label="Illustrative data only">
{`{
  "edition": "professional",
  "features": {
    "advanced_export": true,
    "team_workspaces": true,
    "priority_support": false
  },
  "limits": {
    "projects": 25,
    "devices": 3
  }
}`}
        </CodeSample>

        <InfoNote title="Illustrative example">
          This JSON demonstrates a possible application-side
          representation. It is not a confirmed Dozork response
          schema or a released API contract.
        </InfoNote>

        <h3>Feature flags and entitlements</h3>
        <p>
          A feature flag is usually an application-controlled
          mechanism for enabling or disabling functionality.
          An entitlement is a permission associated with a license
          or customer. Your application can use entitlement data
          to decide which feature flags or capabilities should
          be enabled.
        </p>

        <DocsTable
          headers={["Term", "Responsibility", "Example"]}
          rows={[
            ["License", "Represents permission to use a product.", "A customer has an active license."],
            ["Entitlement", "Describes a granted capability.", "Advanced export is permitted."],
            ["Feature flag", "Controls application behaviour.", "Show the advanced export interface."],
            ["Usage limit", "Defines a permitted quantity.", "Allow up to a defined number of projects."],
          ]}
        />

        <h3>Recommended implementation practices</h3>
        <BulletList
          items={[
            "Use stable entitlement identifiers rather than display labels.",
            "Define what happens when an entitlement is missing.",
            "Validate sensitive operations on a trusted server.",
            "Avoid assuming that an older cached entitlement is still current.",
            "Keep user-facing feature names separate from internal permission identifiers.",
          ]}
        />

        <h3>Do not confuse visibility with enforcement</h3>
        <p>
          Hiding a feature in the interface improves the user
          experience, but it does not secure the underlying operation.
          A user may be able to call an endpoint or modify local
          application state. Enforce important permissions at the
          boundary where the protected operation is performed.
        </p>
      </div>
    </DocsSection>
  );
}

function Activations() {
  return (
    <DocsSection
      id="activations"
      number="07"
      eyebrow="FUNDAMENTALS"
      title="Understand activations and devices."
    >
      An activation associates a license with an installation or
      device. Activation rules help software developers control
      how many installations can use a license at the same time.
      <div className="docs-section-content">
        <h3>What an activation represents</h3>
        <p>
          An activation is a relationship between a license and
          an installation identity. It is not necessarily a
          permanent hardware identity. Devices can be replaced,
          operating systems can be reinstalled and application
          data can be removed.
        </p>

        <h3>Activation flow</h3>
        <NumberedList
          items={[
            "The application identifies the installation using an appropriate identifier.",
            "The application requests activation for the relevant license.",
            "The licensing service evaluates the license and activation policy.",
            "The service records or rejects the activation according to that policy.",
            "The application handles the result and enables or denies access.",
          ]}
        />

        <h3>Activation limits</h3>
        <p>
          A license may permit a fixed number of simultaneous
          activations. For example, a developer might choose to
          allow a customer to use a desktop application on a
          limited number of personal devices.
        </p>

        <CodeSample language="json" label="Conceptual policy">
{`{
  "activation_policy": {
    "maximum_devices": 3,
    "allow_deactivation": true
  }
}`}
        </CodeSample>

        <p>
          This is a conceptual configuration example. It does
          not define a currently supported Dozork request format.
        </p>

        <h3>Deactivation</h3>
        <p>
          Deactivation removes an installation's active association
          with a license. It can be useful when a customer replaces
          a device, reaches an activation limit or no longer uses
          an installation.
        </p>

        <h3>Device identity considerations</h3>
        <BulletList
          items={[
            "Avoid collecting unnecessary hardware information.",
            "Do not assume a device identifier can never change.",
            "Use an application-generated installation identifier where appropriate.",
            "Treat identifiers as sensitive operational data.",
            "Provide a recovery path for legitimate device replacements.",
          ]}
        />

        <InfoNote title="Privacy and reliability">
          Device identifiers should be designed with data minimisation
          in mind. A licensing system should not collect more device
          information than it needs to perform its intended function.
        </InfoNote>
      </div>
    </DocsSection>
  );
}
function LicenseLifecycle() {
  return (
    <DocsSection
      id="lifecycle"
      number="08"
      eyebrow="FUNDAMENTALS"
      title="Understand the license lifecycle."
    >
      A license changes over time. A clear lifecycle helps your
      application respond consistently when access is granted,
      restricted, renewed or withdrawn.
      <div className="docs-section-content">
        <h3>From issuance to termination</h3>
        <div className="docs-lifecycle">
          {[
            ["01", "Created", "A license record is issued for a product and customer."],
            ["02", "Activated", "An installation or device is associated with the license."],
            ["03", "Verified", "The application checks whether access is currently permitted."],
            ["04", "Updated", "The license configuration or validity may change."],
            ["05", "Expired or revoked", "The license can no longer grant normal access."],
          ].map(([number, title, description]) => (
            <div className="docs-lifecycle-step" key={number}>
              <span className="docs-lifecycle-number">{number}</span>
              <div>
                <strong>{title}</strong>
                <p>{description}</p>
              </div>
            </div>
          ))}
        </div>

        <h3>Expiry and revocation are different</h3>
        <p>
          Expiry is normally associated with the end of a defined
          validity period. Revocation is an administrative decision
          to withdraw permission before or regardless of that date.
        </p>

        <DocsTable
          headers={["Event", "Cause", "What the application should consider"]}
          rows={[
            ["Expiry", "The validity period ends.", "Stop granting time-limited access."],
            ["Revocation", "An authorised owner withdraws access.", "Reject future verification."],
            ["Suspension", "Access is temporarily restricted.", "Apply the appropriate restricted state."],
            ["Renewal", "The validity period is extended or replaced.", "Refresh the license state."],
            ["Deactivation", "An installation is disconnected.", "Remove that installation's active association."],
          ]}
        />

        <h3>Plan for state changes</h3>
        <BulletList
          items={[
            "Do not assume a license remains valid forever after one successful check.",
            "Define how often the application refreshes its verification result.",
            "Handle expiry and revocation as distinct outcomes.",
            "Avoid silently treating network errors as successful verification.",
            "Keep an understandable history of important license changes.",
          ]}
        />

        <InfoNote title="Lifecycle implementation">
          Exact transition rules depend on the final product implementation.
          Treat this section as a conceptual model until the relevant
          Dozork functionality and API behaviour are released.
        </InfoNote>
      </div>
    </DocsSection>
  );
}

function IntegrationGuide() {
  return (
    <DocsSection
      id="integration"
      number="09"
      eyebrow="BUILD"
      title="Integrate licensing into your application."
    >
      A good integration separates license communication from
      application feature logic. This makes the implementation
      easier to test and reduces the risk of inconsistent access
      decisions across different parts of your software.
      <div className="docs-section-content">
        <h3>Choose the right integration boundary</h3>
        <p>
          Before writing integration code, identify where licensing
          decisions need to happen. A desktop application may check
          access during startup and before selected protected
          operations. A web application may perform important
          checks on its server rather than relying on browser code.
        </p>

        <h3>Recommended integration structure</h3>
        <CodeSample language="typescript" label="Illustrative application structure">
{`interface LicenseDecision {
  valid: boolean;
  reason?: string;
  entitlements?: Record<string, boolean>;
}

async function checkApplicationLicense():
  Promise<LicenseDecision> {
  // Connect this function to your licensing provider.
  // Do not place privileged credentials in public code.
  throw new Error("Provider integration not configured");
}

async function canUseAdvancedFeature() {
  const decision = await checkApplicationLicense();

  return (
    decision.valid &&
    decision.entitlements?.advanced_export === true
  );
}`}
        </CodeSample>

        <InfoNote title="Example only">
          This is an application architecture example, not a
          functioning Dozork SDK or API integration. The provider
          connection must be implemented against an actual released
          interface.
        </InfoNote>

        <h3>Keep licensing logic centralised</h3>
        <p>
          Avoid implementing separate, slightly different license
          checks in every screen or module. A shared licensing
          service makes it easier to change verification behaviour,
          handle errors and test the application's response.
        </p>

        <h3>Separate public and private credentials</h3>
        <DocsTable
          headers={["Credential category", "Intended location", "Important rule"]}
          rows={[
            ["Public identifier", "Client application, when explicitly designed for public use.", "Do not treat it as a secret."],
            ["Private management credential", "Trusted server-side environment.", "Never bundle it into distributed software."],
            ["User session", "Authenticated application context.", "Apply normal session security controls."],
          ]}
        />

        <h3>Test failure scenarios</h3>
        <BulletList
          items={[
            "The license is invalid or does not exist.",
            "The license has expired or been revoked.",
            "The device activation limit has been reached.",
            "The network is unavailable.",
            "The verification service returns an unexpected response.",
            "The application receives incomplete or outdated entitlement data.",
          ]}
        />

        <h3>Make the user experience understandable</h3>
        <p>
          A licensing error should explain what happened and what
          the user can do next. Avoid exposing internal stack traces,
          secret values or implementation details in customer-facing
          messages.
        </p>
      </div>
    </DocsSection>
  );
}

function Verification() {
  return (
    <DocsSection
      id="verification"
      number="10"
      eyebrow="BUILD"
      title="Verify before granting protected access."
    >
      Verification is the process of evaluating whether a license
      currently permits an application to provide access to a
      product or capability.
      <div className="docs-section-content">
        <h3>What verification should establish</h3>
        <BulletList
          items={[
            "The license can be identified.",
            "The license belongs to the expected product.",
            "The current license state permits access.",
            "The relevant validity rules have been satisfied.",
            "Required activation rules have been satisfied.",
            "The requested capability is included in the granted entitlements.",
          ]}
        />

        <h3>Conceptual verification flow</h3>
        <div className="docs-architecture">
          <div className="docs-architecture-node">
            <span>STEP 01</span>
            <strong>Application request</strong>
            <p>Provide the license context required for verification.</p>
          </div>
          <div className="docs-architecture-connector">↓</div>
          <div className="docs-architecture-node">
            <span>STEP 02</span>
            <strong>Validation</strong>
            <p>Check the request and identify the relevant license.</p>
          </div>
          <div className="docs-architecture-connector">↓</div>
          <div className="docs-architecture-node docs-architecture-primary">
            <span>STEP 03</span>
            <strong>Access decision</strong>
            <p>Evaluate status, validity and applicable permissions.</p>
          </div>
          <div className="docs-architecture-connector">↓</div>
          <div className="docs-architecture-node">
            <span>STEP 04</span>
            <strong>Application enforcement</strong>
            <p>Grant or deny the protected operation appropriately.</p>
          </div>
        </div>

        <h3>Do not confuse availability with validity</h3>
        <p>
          A successful HTTP response only indicates that a request
          received a response. The application must still interpret
          the verification result and determine whether access
          is permitted.
        </p>

        <h3>Handling verification outcomes</h3>
        <DocsTable
          headers={["Outcome", "Suggested handling"]}
          rows={[
            ["Valid", "Allow the capabilities granted by the license."],
            ["Invalid", "Do not grant protected access."],
            ["Expired", "Explain that the validity period has ended."],
            ["Revoked", "Deny access and explain the license is no longer active."],
            ["Unavailable", "Apply an explicitly designed network-failure policy."],
          ]}
        />

        <h3>Online and offline considerations</h3>
        <p>
          Online verification allows an application to obtain a
          relatively current decision from its licensing service.
          Offline verification introduces additional design
          requirements because the application cannot ask the
          service for a fresh decision at every check.
        </p>
        <p>
          Offline verification may require signed data, expiry
          boundaries and key-management procedures. It should
          not be improvised by storing a previous successful
          response indefinitely.
        </p>

        <InfoNote title="Do not assume offline support">
          Offline verification is a separate technical capability.
          Do not assume it is available until it has been implemented
          and documented as a supported feature.
        </InfoNote>
      </div>
    </DocsSection>
  );
}
function ApiOverview() {
  return (
    <DocsSection
      id="api"
      number="11"
      eyebrow="REFERENCE"
      title="A consistent interface for licensing operations."
    >
      The API is intended to provide a structured interface for
      managing projects, products, licenses and verification.
      This section explains the planned resource model and design
      conventions, not released endpoint contracts.
      <div className="docs-section-content">
        <Status tone="planned">API reference planned</Status>

        <h3>API design principles</h3>
        <BulletList
          items={[
            "Consistent resource naming and response structures.",
            "Clear separation between management and verification operations.",
            "Explicit authentication and permission boundaries.",
            "Predictable validation and error handling.",
            "Safe handling of repeated requests where appropriate.",
            "Versioning and compatibility considerations.",
          ]}
        />

        <h3>Conceptual resource model</h3>
        <DocsTable
          headers={["Resource", "Purpose"]}
          rows={[
            ["Projects", "Organise software and related products."],
            ["Products", "Represent individual software offerings."],
            ["Licenses", "Represent customer permissions."],
            ["Activations", "Represent license-to-installation associations."],
            ["Entitlements", "Describe granted features and limits."],
          ]}
        />

        <h3>Management and verification</h3>
        <p>
          Management operations are intended for trusted developer
          environments. Verification operations are intended to
          support application licensing checks. Keeping these
          responsibilities separate reduces the risk of exposing
          administrative capabilities to distributed applications.
        </p>

        <h3>Request conventions</h3>
        <p>
          A production API should document its accepted HTTP methods,
          request headers, content types, validation rules and
          response formats. It should also define how pagination,
          filtering and resource identifiers work.
        </p>

        <InfoNote title="No live endpoint contract yet">
          The following endpoint names and request examples are
          intentionally not provided as working commands. Actual
          paths, parameters, authentication requirements and response
          fields must be documented from the implemented API.
        </InfoNote>

        <h3>What a complete endpoint reference should include</h3>
        <NumberedList
          items={[
            "The HTTP method and exact endpoint path.",
            "The purpose and required permissions.",
            "Path parameters, query parameters and request body fields.",
            "A complete example request.",
            "A complete success response.",
            "Possible validation and authorisation errors.",
            "Rate limits and retry guidance where applicable.",
          ]}
        />

        <h3>Pagination</h3>
        <p>
          List operations can return large collections. A predictable
          pagination strategy helps clients retrieve records without
          requesting an unbounded amount of data in one operation.
        </p>

        <h3>Idempotency</h3>
        <p>
          Operations that create or modify important records may
          need idempotency protection. This helps prevent accidental
          duplicate actions when a client retries after a timeout
          or an interrupted network connection.
        </p>

        <h3>Versioning</h3>
        <p>
          API changes should be introduced with compatibility in
          mind. Breaking changes need a clear versioning and
          migration strategy so developers can update integrations
          deliberately rather than discovering unexpected behaviour
          in production.
        </p>
      </div>
    </DocsSection>
  );
}

function Authentication() {
  return (
    <DocsSection
      id="authentication"
      number="12"
      eyebrow="REFERENCE"
      title="Authentication and access boundaries."
    >
      Authentication establishes the identity associated with a
      request. Authorisation determines whether that identity is
      allowed to perform the requested operation.
      <div className="docs-section-content">
        <h3>Authentication is not authorisation</h3>
        <p>
          A successfully authenticated user should not automatically
          receive access to every project, product or license.
          Each management operation must also evaluate the user's
          permissions and ownership of the requested resource.
        </p>

        <DocsTable
          headers={["Concept", "Question answered", "Example"]}
          rows={[
            ["Authentication", "Who is making this request?", "A developer has signed in."],
            ["Authorisation", "What may this identity access?", "The developer can manage a specific project."],
            ["Credential", "What proves or represents access?", "A session or API credential."],
            ["Scope", "What operations are permitted?", "Read-only access to selected resources."],
          ]}
        />

        <h3>Protect private credentials</h3>
        <p>
          Private credentials should only be used in environments
          where they can be protected. Do not include management
          secrets in browser bundles, public repositories, mobile
          application packages or desktop binaries distributed
          to customers.
        </p>

        <h3>Use least privilege</h3>
        <BulletList
          items={[
            "Give each credential only the permissions it requires.",
            "Keep development and production credentials separate.",
            "Rotate credentials when exposure is suspected.",
            "Revoke credentials that are no longer required.",
            "Avoid sharing one privileged credential across unrelated systems.",
          ]}
        />

        <h3>Protect authenticated sessions</h3>
        <p>
          Account sessions should be handled with appropriate
          expiration, secure cookie settings and protection against
          common session theft risks. Applications should not
          expose session tokens in URLs or logs.
        </p>

        <InfoNote title="Implementation status">
          The authentication model and exact credential formats
          must be confirmed against the implemented Dozork
          authentication and API systems. Do not assume a particular
          token format or header is supported without that reference.
        </InfoNote>
      </div>
    </DocsSection>
  );
}

function ErrorsAndResponses() {
  return (
    <DocsSection
      id="errors"
      number="13"
      eyebrow="REFERENCE"
      title="Handle errors predictably."
    >
      A reliable integration needs to handle unsuccessful requests
      as carefully as successful ones. Clear error behaviour helps
      developers identify problems without exposing sensitive
      implementation details.
      <div className="docs-section-content">
        <h3>Categories of errors</h3>
        <DocsTable
          headers={["Category", "Meaning", "Typical response"]}
          rows={[
            ["Validation", "The submitted input is not acceptable.", "Correct the request data."],
            ["Authentication", "The request cannot establish an identity.", "Check the credentials or session."],
            ["Authorisation", "The identity lacks the required permission.", "Review access and ownership."],
            ["Not found", "The requested resource cannot be located.", "Check the resource identifier."],
            ["Conflict", "The requested change conflicts with current state.", "Refresh the resource and resolve the conflict."],
            ["Rate limited", "The request frequency exceeded an applicable limit.", "Wait before retrying."],
            ["Server error", "The service could not complete the operation.", "Retry carefully and investigate if persistent."],
          ]}
        />

        <h3>Do not treat every failure the same way</h3>
        <p>
          A validation error usually requires a corrected request.
          An authentication failure may require a new session.
          A rate limit requires a delay. A temporary server failure
          may be retryable, while an authorisation failure generally
          requires a permissions change.
        </p>

        <h3>Illustrative error structure</h3>
        <CodeSample language="json" label="Conceptual response only">
{`{
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "The submitted value is not valid.",
    "details": [
      {
        "field": "example_field",
        "reason": "Required value is missing."
      }
    ]
  }
}`}
        </CodeSample>

        <InfoNote title="Not a released response schema">
          This example illustrates how an API might communicate
          an error. It is not a confirmed Dozork response format
          or a promise that these fields are currently returned.
        </InfoNote>

        <h3>Retry carefully</h3>
        <BulletList
          items={[
            "Do not retry requests indefinitely.",
            "Use exponential backoff for appropriate temporary failures.",
            "Respect any retry guidance returned by the service.",
            "Avoid automatically retrying non-idempotent operations without protection.",
            "Log enough information to investigate failures without recording secrets.",
          ]}
        />

        <h3>Keep customer-facing messages safe</h3>
        <p>
          Internal logs can contain structured diagnostic information.
          User-facing messages should be concise and actionable.
          Never expose secret credentials, database details,
          internal stack traces or sensitive customer information.
        </p>
      </div>
    </DocsSection>
  );
}

function SDKStrategy() {
  return (
    <DocsSection
      id="sdks"
      number="14"
      eyebrow="REFERENCE"
      title="SDKs make integrations easier."
    >
      A software development kit can wrap common licensing
      operations in a language-specific interface. It reduces
      repetitive integration work and helps developers follow
      consistent error-handling and verification patterns.
      <div className="docs-section-content">
        <Status tone="planned">SDK availability to be confirmed</Status>

        <h3>What an SDK should provide</h3>
        <BulletList
          items={[
            "A predictable interface for supported licensing operations.",
            "Typed request and response models where appropriate.",
            "Consistent error handling.",
            "Safe credential configuration.",
            "Reasonable network timeouts.",
            "Clear examples and migration guidance.",
          ]}
        />

        <h3>SDK responsibilities</h3>
        <p>
          An SDK should simplify communication with the licensing
          service. It should not replace the service's authority
          over license records or make privileged decisions using
          untrusted local data.
        </p>

        <h3>Server and client environments</h3>
        <DocsTable
          headers={["Environment", "Integration consideration"]}
          rows={[
            ["Backend application", "Can protect private credentials and perform trusted operations."],
            ["Desktop application", "Must assume distributed binaries can be inspected."],
            ["Mobile application", "Must not rely on bundled private secrets."],
            ["Browser application", "Must avoid exposing privileged credentials to the client."],
          ]}
        />

        <h3>Before adopting an SDK</h3>
        <NumberedList
          items={[
            "Confirm that the SDK is officially published.",
            "Check the supported language and runtime versions.",
            "Review installation and configuration instructions.",
            "Understand which operations require private credentials.",
            "Read the error-handling and security guidance.",
            "Pin and update dependencies responsibly.",
          ]}
        />

        <InfoNote title="Do not guess package names">
          Only use package installation commands published in
          official Dozork documentation. Package names and SDK
          availability must be verified before being presented
          as supported installation instructions.
        </InfoNote>
      </div>
    </DocsSection>
  );
}
function Security() {
  return (
    <DocsSection
      id="security"
      number="15"
      eyebrow="OPERATIONS"
      title="Security is part of the integration."
    >
      Licensing systems manage access to software and valuable
      capabilities. Their security depends on both the licensing
      service and the application integrating with it.
      <div className="docs-section-content">
        <h3>Protect credentials and secrets</h3>
        <p>
          Credentials must be handled according to their purpose
          and privilege level. A private management credential
          should never be embedded in a distributed application
          or exposed through a public browser interface.
        </p>

        <BulletList
          items={[
            "Store private credentials in server-side environment secrets.",
            "Never commit credentials to a public repository.",
            "Use separate credentials for development and production.",
            "Rotate credentials if they may have been exposed.",
            "Revoke credentials that are no longer needed.",
            "Avoid printing credentials or tokens in application logs.",
          ]}
        />

        <h3>Enforce resource ownership</h3>
        <p>
          Every management operation should verify that the
          authenticated identity is permitted to access the
          requested resource. Never trust a project or account
          identifier supplied by the client without checking
          ownership.
        </p>

        <h3>Validate all input</h3>
        <p>
          Validate incoming data on the server, even when the
          client already performs validation. Client-side checks
          improve usability but can be bypassed.
        </p>

        <h3>Protect verification operations</h3>
        <BulletList
          items={[
            "Validate the license and product relationship.",
            "Apply appropriate request rate limits.",
            "Reject malformed or incomplete requests.",
            "Avoid exposing internal license records unnecessarily.",
            "Prevent one customer's data from being accessed by another.",
            "Use secure transport for communication.",
          ]}
        />

        <h3>Plan for abuse and unusual traffic</h3>
        <p>
          Public verification interfaces may receive automated
          traffic, repeated invalid requests or attempts to
          discover valid license identifiers. Rate limits,
          monitoring and carefully designed error responses
          help reduce these risks.
        </p>

        <h3>Maintain an audit trail</h3>
        <p>
          Important administrative changes should be attributable
          to an authorised actor. Examples include issuing,
          revoking or modifying a license and changing security
          settings.
        </p>

        <InfoNote title="Security is shared responsibility">
          Dozork can provide licensing infrastructure, but your
          application remains responsible for protecting its own
          users, credentials, backend operations and protected
          features.
        </InfoNote>

        <h3>Security review areas</h3>
        <DocsTable
          headers={["Area", "Review question"]}
          rows={[
            ["Authentication", "Are identities established securely?"],
            ["Authorisation", "Are permissions checked for every protected operation?"],
            ["Tenant isolation", "Can one customer access another customer's resources?"],
            ["Secrets", "Are private credentials kept out of distributed code?"],
            ["Transport", "Is sensitive communication protected in transit?"],
            ["Monitoring", "Can suspicious activity and failures be detected?"],
          ]}
        />
      </div>
    </DocsSection>
  );
}

function ProductionChecklist() {
  const checklist = [
    "Confirm the product and license model.",
    "Separate development and production environments.",
    "Protect all private credentials.",
    "Centralise licensing logic in the application.",
    "Test valid, invalid, expired and revoked licenses.",
    "Test activation limits and device replacement.",
    "Handle timeouts and network failures explicitly.",
    "Verify that protected operations enforce access server-side where appropriate.",
    "Review logging and remove sensitive values.",
    "Test the integration with realistic customer workflows.",
    "Document recovery and support procedures.",
    "Review rate limits and expected traffic.",
  ];

  const [completed, setCompleted] = useState<string[]>([]);

  function toggleItem(item: string) {
    setCompleted((current) =>
      current.includes(item)
        ? current.filter((entry) => entry !== item)
        : [...current, item]
    );
  }

  return (
    <DocsSection
      id="production"
      number="16"
      eyebrow="OPERATIONS"
      title="Prepare before going live."
    >
      A production licensing integration needs more than a
      successful test request. Review the application behaviour,
      security boundaries and failure scenarios before making
      the integration available to customers.
      <div className="docs-section-content">
        <h3>Production readiness checklist</h3>
        <p>
          Use this checklist to track the work required before
          releasing your licensing integration.
        </p>

        <div className="docs-checklist">
          <div className="docs-checklist-header">
            <strong>Integration readiness</strong>
            <span>
              {completed.length} / {checklist.length} complete
            </span>
          </div>
          <div className="docs-checklist-progress">
            <span
              style={{
                width: `${(completed.length / checklist.length) * 100}%`,
              }}
            />
          </div>
          {checklist.map((item, index) => (
            <label className="docs-checklist-item" key={item}>
              <input
                type="checkbox"
                checked={completed.includes(item)}
                onChange={() => toggleItem(item)}
              />
              <span className="docs-checklist-number">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span>{item}</span>
            </label>
          ))}
        </div>

        <h3>Test more than the happy path</h3>
        <p>
          A production integration should be tested with both
          expected and unexpected conditions. A valid license
          is only one part of the overall behaviour.
        </p>

        <DocsTable
          headers={["Scenario", "What to verify"]}
          rows={[
            ["Valid license", "The intended features are accessible."],
            ["Invalid license", "Protected features remain unavailable."],
            ["Expired license", "The application handles expiry correctly."],
            ["Revoked license", "Future checks no longer grant access."],
            ["Activation limit", "Additional activations follow the configured policy."],
            ["Network interruption", "The application follows its defined failure policy."],
            ["Service error", "The application handles unexpected responses safely."],
          ]}
        />

        <h3>Monitor after release</h3>
        <BulletList
          items={[
            "Track verification failures and unusual request patterns.",
            "Monitor application errors related to licensing.",
            "Review support reports for recurring activation problems.",
            "Watch for unexpected increases in API traffic.",
            "Keep a documented process for responding to credential exposure.",
          ]}
        />

        <InfoNote title="Release gradually">
          When possible, test the integration with a controlled
          group before enabling it for every customer. This makes
          unexpected behaviour easier to identify and resolve.
        </InfoNote>
      </div>
    </DocsSection>
  );
}

function Troubleshooting() {
  const issues = [
    {
      title: "A license is reported as invalid",
      cause:
        "The identifier may be incorrect, the license may not belong to the expected product, or its current state may not permit access.",
      action:
        "Confirm the license identifier, product association and current license status.",
    },
    {
      title: "A customer cannot activate another device",
      cause:
        "The license may have reached its configured activation allowance.",
      action:
        "Review existing activations and the applicable device policy before attempting another activation.",
    },
    {
      title: "A license appears expired",
      cause:
        "The validity period may have ended, or the application may be interpreting date values incorrectly.",
      action:
        "Check the authoritative expiry value and ensure consistent time handling.",
    },
    {
      title: "Verification requests are timing out",
      cause:
        "Network instability, connection configuration or service availability may be affecting requests.",
      action:
        "Check connectivity, request timeouts and service status. Avoid unlimited retries.",
    },
    {
      title: "A feature remains unavailable",
      cause:
        "The license may be valid but may not include the required entitlement.",
      action:
        "Inspect the granted permissions and confirm the application's enforcement logic.",
    },
    {
      title: "The application works locally but fails after deployment",
      cause:
        "Production environment variables, credential permissions or network settings may differ from development.",
      action:
        "Compare the deployed configuration with the known working development setup without exposing secret values.",
    },
  ];

  return (
    <DocsSection
      id="troubleshooting"
      number="17"
      eyebrow="OPERATIONS"
      title="Diagnose common integration problems."
    >
      When a licensing integration behaves unexpectedly, identify
      which part of the flow is failing before changing the
      license or application configuration.
      <div className="docs-section-content">
        <h3>Common problems</h3>
        <div className="docs-troubleshooting">
          {issues.map((issue, index) => (
            <details className="docs-troubleshooting-item" key={issue.title}>
              <summary>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <strong>{issue.title}</strong>
                <span className="docs-accordion-icon">+</span>
              </summary>
              <div className="docs-troubleshooting-answer">
                <p>
                  <strong>Possible cause</strong>
                  {issue.cause}
                </p>
                <p>
                  <strong>What to check</strong>
                  {issue.action}
                </p>
              </div>
            </details>
          ))}
        </div>

        <h3>Use a consistent debugging process</h3>
        <NumberedList
          items={[
            "Identify the exact operation that failed.",
            "Record the time and relevant non-sensitive request context.",
            "Check the application logs for the corresponding error.",
            "Confirm the license and product relationship.",
            "Check credentials and permissions.",
            "Review the network response and retry behaviour.",
            "Reproduce the issue with a controlled test account where possible.",
          ]}
        />

        <h3>Logging recommendations</h3>
        <p>
          Logs should help identify failures without creating
          another security problem. Avoid recording full credentials,
          session tokens, private keys or unnecessary customer data.
        </p>

        <InfoNote title="Still having trouble?">
          When reporting an integration issue, include the
          operation being performed, the expected behaviour,
          the actual behaviour and any relevant non-sensitive
          error code. Never include private credentials.
        </InfoNote>
      </div>
    </DocsSection>
  );
}
function Glossary() {
  const terms = [
    {
      term: "Activation",
      definition:
        "The process of registering a device or installation against a license so that it can use the licensed product.",
    },
    {
      term: "API",
      definition:
        "An application programming interface that allows your application to communicate with Dozork programmatically.",
    },
    {
      term: "Device",
      definition:
        "A device or installation associated with a license activation. The exact identifier strategy depends on the integrating application.",
    },
    {
      term: "Entitlement",
      definition:
        "A permission, feature, capability, or usage allowance associated with a product or license.",
    },
    {
      term: "License",
      definition:
        "A record that represents a customer's authorization to use a product under defined conditions.",
    },
    {
      term: "License verification",
      definition:
        "A check that evaluates a license and returns whether it is valid for the requested operation.",
    },
    {
      term: "Project",
      definition:
        "A workspace-level resource used to organize a software product and its licensing configuration.",
    },
    {
      term: "Product",
      definition:
        "The software or service whose access and capabilities are managed through Dozork.",
    },
    {
      term: "Revocation",
      definition:
        "The act of invalidating a license before its natural expiry, preventing further authorized use.",
    },
    {
      term: "SDK",
      definition:
        "A software development kit intended to make integration with Dozork easier from a supported programming environment.",
    },
    {
      term: "Tenant",
      definition:
        "An isolated account or customer context used to keep resources and data associated with the correct owner.",
    },
    {
      term: "Verification",
      definition:
        "The broader process of checking a license or entitlement before allowing an application operation.",
    },
  ];

  return (
    <DocsSection
      id="glossary"
      title="Glossary"
      description="A shared vocabulary for the concepts used throughout Dozork documentation."
    >
      <div className="docs-glossary">
        {terms.map((item) => (
          <div className="docs-glossary-row" key={item.term}>
            <h3>{item.term}</h3>
            <p>{item.definition}</p>
          </div>
        ))}
      </div>

      <InfoNote>
        Some implementation details are still being finalized. Where a term
        describes planned behavior, the relevant guide should be treated as
        the source of truth for its current availability.
      </InfoNote>
    </DocsSection>
  );
}

export default function Documentation() {
  const [search, setSearch] = useState("");
  const [activeSection, setActiveSection] = useState("introduction");
  const [mobileOpen, setMobileOpen] = useState(false);

  const filteredSections = useMemo(() => {
    const normalizedSearch = search.trim().toLowerCase();

    if (!normalizedSearch) {
      return sections;
    }

    return sections.filter((section) => {
      const searchableText = [
        section.title,
        section.group,
        section.description,
      ]
        .join(" ")
        .toLowerCase();

      return searchableText.includes(normalizedSearch);
    });
  }, [search]);

  const sectionGroups = useMemo(() => {
    return Array.from(
      new Set(filteredSections.map((section) => section.group))
    );
  }, [filteredSections]);

  const navigateToSection = (id: string) => {
    setActiveSection(id);
    setMobileOpen(false);

    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  return (
    <div className="docs-page">
      <div className="docs-layout">
        <aside
          className={`docs-sidebar ${mobileOpen ? "is-open" : ""}`}
          aria-label="Documentation navigation"
        >
          <div className="docs-sidebar-header">
            <div className="docs-sidebar-heading">
              <span className="docs-sidebar-kicker">DOZORK DEVELOPER</span>
              <h2>Documentation</h2>
            </div>

            <button
              type="button"
              className="docs-mobile-close"
              onClick={() => setMobileOpen(false)}
              aria-label="Close documentation navigation"
            >
              <span aria-hidden="true">×</span>
            </button>
          </div>

          <div className="docs-search">
            <span className="docs-search-icon" aria-hidden="true">
              /
            </span>
            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search documentation..."
              aria-label="Search documentation sections"
            />
            <span className="docs-search-shortcut" aria-hidden="true">
              /
            </span>
          </div>

          <nav className="docs-nav">
            {sectionGroups.length > 0 ? (
              sectionGroups.map((group) => (
                <div className="docs-nav-group" key={group}>
                  <div className="docs-nav-group-title">{group}</div>

                  {filteredSections
                    .filter((section) => section.group === group)
                    .map((section) => (
                      <button
                        type="button"
                        key={section.id}
                        className={`docs-nav-link ${
                          activeSection === section.id ? "is-active" : ""
                        }`}
                        onClick={() => navigateToSection(section.id)}
                        aria-current={
                          activeSection === section.id ? "location" : undefined
                        }
                      >
                        <span>{section.title}</span>
                        <span
                          className="docs-nav-indicator"
                          aria-hidden="true"
                        />
                      </button>
                    ))}
                </div>
              ))
            ) : (
              <div className="docs-search-empty">
                <p>No matching sections.</p>
                <button type="button" onClick={() => setSearch("")}>
                  Clear search
                </button>
              </div>
            )}
          </nav>

          <div className="docs-sidebar-footer">
            <span className="docs-sidebar-footer-mark">D.</span>
            <span>Built for developers.</span>
          </div>
        </aside>

        {mobileOpen && (
          <button
            type="button"
            className="docs-sidebar-backdrop"
            onClick={() => setMobileOpen(false)}
            aria-label="Close navigation"
          />
        )}

        <main className="docs-main">
          <div className="docs-mobile-bar">
            <button
              type="button"
              className="docs-mobile-menu-button"
              onClick={() => setMobileOpen(true)}
              aria-expanded={mobileOpen}
              aria-controls="documentation-navigation"
            >
              <span aria-hidden="true">☰</span>
              <span>Documentation</span>
            </button>
            <span className="docs-mobile-brand">DOZORK</span>
          </div>

          <div className="docs-content">
            <div className="docs-breadcrumb">
              <span>Developers</span>
              <span aria-hidden="true">/</span>
              <span>Documentation</span>
            </div>

            <header className="docs-page-header">
              <div className="docs-page-eyebrow">
                DEVELOPER DOCUMENTATION
              </div>
              <h1>Build with Dozork.</h1>
              <p className="docs-lead">
                Understand the licensing model, integrate your application,
                and manage access to your software through a consistent
                licensing and entitlement workflow.
              </p>

              <div className="docs-page-meta">
                <span>Guides and reference</span>
                <span className="docs-meta-divider" aria-hidden="true">
                  /
                </span>
                <span>Continuously evolving</span>
              </div>
            </header>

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

            <footer className="docs-end">
              <div className="docs-end-rule" />
              <div className="docs-end-content">
                <div>
                  <span className="docs-end-eyebrow">END OF DOCUMENTATION</span>
                  <h2>Build something worth protecting.</h2>
                  <p>
                    Dozork is being developed as open-source licensing
                    infrastructure for software creators.
                  </p>
                </div>

                <button
                  type="button"
                  className="docs-back-to-top"
                  onClick={() => navigateToSection("introduction")}
                >
                  Back to top <span aria-hidden="true">↑</span>
                </button>
              </div>
            </footer>
          </div>
        </main>
      </div>
    </div>
  );
}
