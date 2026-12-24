
import { Link } from "react-router-dom";

const capabilities = [
  {
    number: "01",
    title: "Issue with intent",
    text: "Create licenses around the plans, products and permissions your software actually needs."
  },
  {
    number: "02",
    title: "Verify with confidence",
    text: "Give your application a reliable way to check whether access should be granted."
  },
  {
    number: "03",
    title: "Stay in control",
    text: "Manage activations, customers and license status from one considered workspace."
  }
];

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
            Access to your software.
            <br />
            <em>On your terms.</em>
          </h1>

          <p className="hero-description">
            Issue, verify and manage software licenses with infrastructure
            designed for the people building the product.
          </p>

          <div className="hero-actions">
            <Link className="button button-orange" to="/product">
              Explore the platform <span aria-hidden="true">↗</span>
            </Link>

            <Link className="underlined-link" to="/how-it-works">
              See how it works <span aria-hidden="true">→</span>
            </Link>
          </div>

          <div className="hero-note">
            <span className="note-rule" />
            A developer-first approach to software access.
          </div>
        </div>

        <div className="hero-art" aria-label="Abstract geometric Dozork artwork">
          <div className="art-grid" />
          <div className="art-index">DZ—001 / ACCESS CONTROL</div>
          <div className="art-shape art-shape-one" />
          <div className="art-shape art-shape-two" />
          <div className="art-shape art-shape-three" />
          <div className="art-cross">+</div>

          <div className="art-caption">
            <span>01</span>
            <span>CONTROL<br />IS A FEATURE.</span>
          </div>
        </div>
      </section>

      <section className="intro-band">
        <div className="section-shell intro-inner">
          <span className="section-index">A BETTER WAY TO LICENSE</span>

          <p>
            Licensing shouldn't become another product you have to build.
            <strong> Dozork gives your software a clear system for access.</strong>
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
            One connected foundation for the essential work of software licensing.
          </p>
        </div>

        <div className="capability-list">
          {capabilities.map((item) => (
            <article className="capability" key={item.number}>
              <span className="capability-number">{item.number}</span>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
              <span className="capability-mark" aria-hidden="true">↗</span>
            </article>
          ))}
        </div>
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
              Keep your team focused on the software you're making. Connect
              the licensing layer when you're ready, and manage access without
              stitching together the basics yourself.
            </p>

            <Link className="underlined-link" to="/documentation">
              Explore the developer experience <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
