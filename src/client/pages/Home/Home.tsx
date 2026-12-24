
import { Link } from "react-router-dom";

const capabilities = [
  {
    number: "01",
    title: "Create licenses",
    text: "Define license keys around your products, plans and the permissions customers receive."
  },
  {
    number: "02",
    title: "Verify access",
    text: "Give your application a consistent way to check license validity and access permissions."
  },
  {
    number: "03",
    title: "Manage activations",
    text: "Keep track of customers, activations, license status and changes from one workspace."
  }
];

const features = [
  {
    icon: "↯",
    title: "Fast verification",
    text: "A straightforward verification layer between your application and its licensing rules."
  },
  {
    icon: "</>",
    title: "Developer focused",
    text: "An API-first approach designed to fit into the software you already build."
  },
  {
    icon: "⌑",
    title: "Clear control",
    text: "A considered way to manage license access without building every component yourself."
  }
];

function HeroArtwork() {
  return (
    <div className="hero-art" aria-label="Dozork geometric artwork">
      <svg
        className="hero-art-svg"
        viewBox="0 0 600 520"
        role="img"
        aria-labelledby="art-title"
      >
        <title id="art-title">Geometric orange and black composition</title>

        <defs>
          <pattern
            id="art-grid-pattern"
            width="48"
            height="48"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 48 0 L 0 0 0 48"
              fill="none"
              stroke="#171714"
              strokeOpacity=".11"
              strokeWidth="1"
            />
          </pattern>
        </defs>

        <rect width="600" height="520" fill="url(#art-grid-pattern)" />

        <g
          fill="none"
          stroke="#171714"
          strokeOpacity=".22"
          strokeWidth="1"
        >
          <circle cx="340" cy="245" r="205" />
          <path d="M340 0V520M0 245H600" />
          <path d="M120 0V520M460 0V520M0 100H600M0 390H600" />
          <path d="M120 100H460V390H120Z" />
          <path d="M120 100L460 390M460 100L120 390" strokeOpacity=".06" />
        </g>

        <path
          d="M120 100H390V240H270V390H120Z"
          fill="#f15b2a"
        />

        <rect
          x="390"
          y="240"
          width="120"
          height="150"
          fill="#171714"
        />

        <rect
          x="390"
          y="30"
          width="80"
          height="80"
          fill="#171714"
        />

        <rect
          x="510"
          y="0"
          width="70"
          height="70"
          fill="#171714"
        />

        <rect
          x="80"
          y="390"
          width="45"
          height="70"
          fill="#171714"
        />

        <g
          fill="none"
          stroke="#171714"
          strokeOpacity=".3"
          strokeWidth="1"
        >
          <path d="M120 100H80M120 390H80M510 390H550" />
          <path d="M390 30V0M470 30H510" />
        </g>
      </svg>

      <span className="art-index">DZ—001 / ACCESS CONTROL</span>
      <span className="art-coordinate art-coordinate-top">01 / 04</span>
      <div className="art-caption">
        <span>LICENSING SYSTEMS</span>
        <span>ACCESS IS A FEATURE.</span>
      </div>
    </div>
  );
}

function ApiPreview() {
  return (
    <div className="api-preview">
      <div className="api-preview-header">
        <div className="terminal-dots" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
        <span>ILLUSTRATIVE API REQUEST</span>
        <span className="terminal-language">curl</span>
      </div>

      <div className="api-preview-body">
        <p>
          <span className="api-method">POST</span>{" "}
          /v1/licenses/verify
        </p>
        <pre>{`{
  "license_key": "dz_123456"
}`}</pre>
        <div className="api-response">
          <span className="response-dot" />
          <span>Response:</span>
          <code>{'{ "status": "active" }'}</code>
        </div>
      </div>
    </div>
  );
}

export function Home() {
  return (
    <>
      <section className="hero section-shell">
        <div className="hero-copy">
          <div className="eyebrow">
            <span className="eyebrow-dot" />
            SOFTWARE LICENSING INFRASTRUCTURE
          </div>

          <h1>
            Software licensing,
            <br />
            <em>reimagined.</em>
          </h1>

          <p className="hero-description">
            Create, verify and manage software licenses with
            infrastructure designed for developers and the
            products they build.
          </p>

          <div className="hero-actions">
            <Link className="button button-orange" to="/product">
              Explore Dozork <span aria-hidden="true">→</span>
            </Link>

            <Link className="underlined-link" to="/how-it-works">
              Learn more
            </Link>
          </div>

          <div className="hero-note">
            <span className="note-rule" />
            BUILT FOR THE PEOPLE BUILDING SOFTWARE.
          </div>
        </div>

        <HeroArtwork />
      </section>

      <section className="feature-preview section-shell">
        <div className="feature-grid">
          {features.map((feature) => (
            <article className="feature-item" key={feature.title}>
              <span className="feature-icon">{feature.icon}</span>
              <h2>{feature.title}</h2>
              <p>{feature.text}</p>
            </article>
          ))}
        </div>

        <ApiPreview />
      </section>

      <section className="intro-band">
        <div className="section-shell intro-inner">
          <span className="section-index">A BETTER WAY TO LICENSE</span>

          <p>
            Licensing shouldn't become another product you
            have to build. <strong>Dozork provides a dedicated
            foundation for software access.</strong>
          </p>
        </div>
      </section>

      <section className="capabilities section-shell">
        <div className="section-heading">
          <div>
            <span className="section-index">THE FOUNDATION</span>
            <h2>
              Everything starts
              <br />
              with <em>control.</em>
            </h2>
          </div>

          <p>
            The essential building blocks for issuing,
            verifying and managing software licenses.
          </p>
        </div>

        <div className="capability-list">
          {capabilities.map((item) => (
            <article className="capability" key={item.number}>
              <span className="capability-number">{item.number}</span>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
              <span className="capability-mark" aria-hidden="true">
                ↗
              </span>
            </article>
          ))}
        </div>

        <Link className="section-more-link" to="/product">
          Explore the platform <span aria-hidden="true">→</span>
        </Link>
      </section>

      <section className="developer-band">
        <div className="section-shell developer-inner">
          <div>
            <span className="section-index">MADE FOR BUILDERS</span>
            <h2>
              Your product.
              <br />
              <em>Your rules.</em>
            </h2>
          </div>

          <div className="developer-copy">
            <p>
              Your application should own its product experience.
              Dozork is being built to handle the licensing layer
              alongside it, with developer-friendly tools and
              a clear approach to software access.
            </p>

            <Link className="underlined-link" to="/documentation">
              Explore the developer experience
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
