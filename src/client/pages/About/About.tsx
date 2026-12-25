
import { Link } from "react-router-dom";
import "./about.css";

const principles = [
  {
    number: "01",
    title: "Developer-first",
    description:
      "Licensing infrastructure should make software easier to distribute, not create another system developers have to fight.",
  },
  {
    number: "02",
    title: "Open by design",
    description:
      "The foundations should be understandable, inspectable and built with an open-source-first mindset.",
  },
  {
    number: "03",
    title: "Honest by default",
    description:
      "Clear boundaries between what exists today, what is being built and what is still planned.",
  },
  {
    number: "04",
    title: "Focused infrastructure",
    description:
      "The goal is to handle licensing and access so developers can spend more time building their actual products.",
  },
];

export default function About() {
  return (
    <main className="about-page">
      <section className="about-hero">
        <div className="about-hero-copy">
          <span className="about-eyebrow">
            ABOUT DOZORK <span>—</span> THE REASON WE'RE BUILDING
          </span>

          <h1>
            Software should be yours to build.
            <em> Access should be yours to control.</em>
          </h1>

          <p className="about-hero-description">
            Dozork is being built to give software developers a clearer,
            more practical way to manage licenses, product access and
            activations.
          </p>

          <div className="about-hero-links">
            <Link to="/product" className="about-link-primary">
              Explore the product <span>↗</span>
            </Link>
            <Link to="/how-it-works" className="about-link-secondary">
              How it works
            </Link>
          </div>
        </div>

        <div className="about-art" aria-label="Abstract geometric key artwork">
          <div className="about-art-grid" />
          <div className="about-art-ring about-art-ring-one" />
          <div className="about-art-ring about-art-ring-two" />
          <div className="about-art-key">
            <div className="about-key-head">
              <span />
            </div>
            <div className="about-key-stem" />
            <div className="about-key-tooth" />
          </div>
          <span className="about-art-label">ACCESS / CONTROL</span>
          <span className="about-art-index">DZ—001</span>
        </div>

        <div className="about-hero-bottom">
          <span>INDEPENDENT SOFTWARE DESERVES BETTER INFRASTRUCTURE.</span>
          <span>01 — THE IDEA</span>
        </div>
      </section>

      <section className="about-origin">
        <div className="about-section-label">
          <span>02</span>
          <span>THE PROBLEM</span>
        </div>

        <div className="about-origin-content">
          <h2>
            Building software is hard enough.
            <span> Managing access shouldn't be.</span>
          </h2>

          <div className="about-origin-columns">
            <p>
              Developers spend their time designing products, writing code
              and solving real problems. But when a product needs licensing,
              activation limits or access control, another layer of
              infrastructure enters the picture.
            </p>
            <p>
              Dozork is being developed around that specific problem:
              providing a focused foundation for issuing, verifying and
              managing software licenses without making every developer
              build the same machinery from scratch.
            </p>
          </div>
        </div>
      </section>

      <section className="about-principles">
        <div className="about-section-label">
          <span>03</span>
          <span>WHAT GUIDES THE BUILD</span>
        </div>

        <div className="about-principles-heading">
          <h2>Four principles. One focused product.</h2>
          <p>
            These principles shape the decisions behind Dozork—from its
            architecture to the experience developers use.
          </p>
        </div>

        <div className="about-principles-list">
          {principles.map((principle) => (
            <article className="about-principle" key={principle.number}>
              <span className="about-principle-number">
                {principle.number}
              </span>
              <h3>{principle.title}</h3>
              <p>{principle.description}</p>
              <span className="about-principle-mark">↗</span>
            </article>
          ))}
        </div>
      </section>

      <section className="about-stage">
        <div className="about-stage-art">
          <div className="about-stage-square" />
          <div className="about-stage-circle" />
          <span>IN PROGRESS</span>
        </div>

        <div className="about-stage-copy">
          <span className="about-eyebrow">04 — WHERE WE ARE</span>
          <h2>Built carefully. Shipped honestly.</h2>
          <p>
            Dozork is under active development. The product experience,
            documentation and underlying infrastructure are being built
            together. Not every capability described in the product
            direction is available yet.
          </p>
          <p>
            We would rather be clear about what is ready than make promises
            about infrastructure that has not shipped.
          </p>
          <Link to="/documentation" className="about-link-primary">
            Visit documentation <span>↗</span>
          </Link>
        </div>
      </section>

      <section className="about-outro">
        <span className="about-eyebrow">THE NEXT PART IS THE BUILD</span>
        <h2>Make software. We'll work on the access layer.</h2>
        <Link to="/product" className="about-link-primary">
          Discover Dozork <span>↗</span>
        </Link>
      </section>
    </main>
  );
}
