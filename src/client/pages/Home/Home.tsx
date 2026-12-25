import { Link } from "react-router-dom";

const steps = [
  {
    title: "Create a license",
    description:
      "Issue licenses for the software and products you distribute."
  },
  {
    title: "Verify access",
    description:
      "Let your application check whether a license is valid before granting access."
  },
  {
    title: "Manage licenses",
    description:
      "Keep track of issued licenses, activations and their status."
  }
];

function ArrowIcon() {
  return (
    <svg
      viewBox="0 0 20 20"
      width="18"
      height="18"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M4 10h12M10 4l6 6-6 6"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg
      viewBox="0 0 20 20"
      width="18"
      height="18"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="m4 10 4 4 8-8"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Home() {
  return (
    <main className="home">

      {/* HERO */}

      <section className="home-hero section-shell">
        <div className="home-hero-copy">
          <span className="home-eyebrow">
            SOFTWARE LICENSING INFRASTRUCTURE
          </span>

          <h1>
            Software licensing,
            <br />
            <em>without the overhead.</em>
          </h1>

          <p className="home-lead">
            Create, verify and manage software licenses through
            one developer-focused licensing layer. Keep your
            attention on building your product.
          </p>

          <div className="home-actions">
            <Link className="button button-orange" to="/product">
              Explore Dozork <ArrowIcon />
            </Link>

            <Link className="underlined-link" to="/how-it-works">
              How it works <ArrowIcon />
            </Link>
          </div>
        </div>

        {/* PRODUCT FLOW */}

        <div className="license-visual">
          <div className="license-visual-header">
            <span>LICENSING FLOW</span>
            <span className="visual-example">ILLUSTRATIVE EXAMPLE</span>
          </div>

          <div className="flow-diagram">
            <div className="flow-node application-node">
              <span className="node-symbol">
                <svg viewBox="0 0 24 24" fill="none">
                  <rect
                    x="3"
                    y="4"
                    width="18"
                    height="16"
                    rx="2"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  />
                  <path
                    d="M3 9h18M8 4v5"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  />
                </svg>
              </span>
              <span className="node-title">Your application</span>
              <span className="node-subtitle">License check</span>
            </div>

            <div className="flow-connector">
              <span className="flow-line" />
              <span className="flow-pulse" />
              <span className="flow-connector-label">VERIFY</span>
            </div>

            <div className="flow-node dozork-node">
              <span className="node-symbol node-symbol-orange">
                <svg viewBox="0 0 24 24" fill="none">
                  <path
                    d="M12 3 20 7.5v9L12 21l-8-4.5v-9L12 3Z"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  />
                  <path
                    d="m8 12 2.5 2.5L16 9"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
              <span className="node-title">Dozork</span>
              <span className="node-subtitle">License verification</span>
            </div>
          </div>

          <div className="visual-divider" />

          <div className="license-result">
            <div className="result-information">
              <span className="result-label">VERIFICATION RESULT</span>
              <strong>License status</strong>
              <span className="result-description">
                Example response from a verification check
              </span>
            </div>

            <div className="result-status">
              <span className="status-indicator" />
              Active
            </div>
          </div>

          <div className="visual-bottom">
            <span>APPLICATION</span>
            <span>DOZORK</span>
            <span>ACCESS DECISION</span>
          </div>
        </div>
      </section>

      {/* EDITORIAL INTRO */}

      <section className="home-intro">
        <div className="section-shell home-intro-inner">
          <span className="home-eyebrow">
            THE LICENSING LAYER
          </span>

          <h2>
            Your software is the product.
            <br />
            <em>Licensing is infrastructure.</em>
          </h2>

          <p>
            You shouldn't have to build an entire licensing
            system around the software you're trying to ship.
            Dozork is being built to handle that layer.
          </p>
        </div>
      </section>

      {/* PROCESS */}

      <section className="home-process section-shell">
        <div className="process-heading">
          <div>
            <span className="home-eyebrow">HOW IT WORKS</span>
            <h2>
              Three parts.
              <br />
              <em>One connected flow.</em>
            </h2>
          </div>

          <p>
            From issuing a license to checking whether
            your application should grant access.
          </p>
        </div>

        <div className="process-list">
          {steps.map((step, index) => (
            <article className="process-row" key={step.title}>
              <span className="process-index">
                0{index + 1}
              </span>

              <h3>{step.title}</h3>

              <p>{step.description}</p>

              <span className="process-arrow">
                <ArrowIcon />
              </span>
            </article>
          ))}
        </div>
      </section>

      {/* DEVELOPER SECTION */}

      <section className="home-developer">
        <div className="section-shell developer-layout">
          <div className="developer-heading">
            <span className="home-eyebrow">
              BUILT AROUND YOUR SOFTWARE
            </span>

            <h2>
              Keep building.
              <br />
              <em>Keep control.</em>
            </h2>
          </div>

          <div className="developer-detail">
            <p>
              Dozork is being developed as a focused licensing
              platform for software creators. The aim is simple:
              make license creation, verification and management
              easier to integrate into the products you build.
            </p>

            <Link
              className="underlined-link"
              to="/documentation"
            >
              Explore documentation <ArrowIcon />
            </Link>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}

      <section className="home-final section-shell">
        <div>
          <span className="home-eyebrow">
            DOZORK
          </span>

          <h2>
            Build your software.
            <br />
            We'll handle the licensing layer.
          </h2>
        </div>

        <Link className="button button-orange" to="/product">
          Discover the platform <ArrowIcon />
        </Link>
      </section>

    </main>
  );
}
