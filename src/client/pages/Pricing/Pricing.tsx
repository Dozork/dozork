
import { useState } from "react";
import { Link } from "react-router-dom";
import "./pricing.css";

type HostingMode = "self" | "cloud";

export function Pricing() {
  const [hostingMode, setHostingMode] = useState<HostingMode>("cloud");

  const isCloud = hostingMode === "cloud";

  return (
    <div className="pricing-page">
      <section className="section pricing-intro">
        <div className="wrap">
          <span className="pricing-eyebrow">PRICING / DOZORK</span>

          <h1>
            Licensing infrastructure.
            <br />
            Your way of running it.
          </h1>

          <p>
            Start with an open-source foundation, or choose a managed
            experience when you would rather not operate the infrastructure
            yourself.
          </p>
        </div>
      </section>

      <section className="section pricing-relay-section">
        <div className="wrap pricing-relay-layout">
          <div className="pricing-relay-copy">
            <span className="pricing-section-label">
              <span className="pricing-square" />
              YOUR INFRASTRUCTURE, YOUR CALL
            </span>

            <h2>Choose where your licenses live.</h2>

            <p>
              The same licensing purpose, with two different ways to
              operate Dozork.
            </p>

            <div
              className="pricing-switch"
              role="group"
              aria-label="Choose hosting model"
            >
              <button
                type="button"
                className={isCloud ? "" : "selected"}
                aria-pressed={!isCloud}
                onClick={() => setHostingMode("self")}
              >
                Self-hosted
              </button>

              <button
                type="button"
                className={isCloud ? "selected" : ""}
                aria-pressed={isCloud}
                onClick={() => setHostingMode("cloud")}
              >
                Managed cloud
              </button>
            </div>

            <p className="pricing-mode-description" aria-live="polite">
              {isCloud
                ? "Dozork operates the managed infrastructure. You focus on your application."
                : "You operate Dozork on infrastructure you control."}
            </p>
          </div>

          <div
            className={`pricing-relay pricing-relay--${hostingMode}`}
            data-mode={hostingMode}
          >
            <div className="pricing-relay-topline">
              <span>LICENSE VERIFICATION FLOW</span>
              <span className="pricing-relay-status">
                <span />
                {isCloud ? "MANAGED" : "SELF-HOSTED"}
              </span>
            </div>

            <svg
              className="pricing-relay-art"
              viewBox="0 0 600 260"
              role="img"
              aria-label={
                isCloud
                  ? "An application sends a license verification request through Dozork managed cloud infrastructure."
                  : "An application sends a license verification request through a self-hosted Dozork service."
              }
            >
              <defs>
                <pattern
                  id="pricing-grid"
                  width="20"
                  height="20"
                  patternUnits="userSpaceOnUse"
                >
                  <path
                    d="M20 0H0V20"
                    fill="none"
                    stroke="#E4D8CB"
                    strokeWidth="0.8"
                  />
                </pattern>
              </defs>

              <rect
                width="600"
                height="260"
                fill="url(#pricing-grid)"
              />

              {/* Verification routes */}
              <path
                className="pricing-route-line"
                d="M145 120H455"
              />

              <path
                className="pricing-route-line pricing-route-line--self"
                d="M145 120H190V205H410V120H455"
              />

              <path
                className="pricing-route-active"
                d="M145 120H455"
              />

              <path
                className="pricing-route-active pricing-route-active--self"
                d="M145 120H190V205H410V120H455"
              />

              {/* Application node */}
              <g className="pricing-node">
                <rect x="25" y="77" width="120" height="86" />
                <rect
                  className="pricing-node-screen"
                  x="40"
                  y="92"
                  width="90"
                  height="54"
                />
                <path
                  className="pricing-code-mark"
                  d="M76 108L63 119L76 130M94 108L107 119L94 130"
                />
                <text x="85" y="184" textAnchor="middle">
                  YOUR APP
                </text>
              </g>

              {/* Animated packets: behind the cloud and status nodes */}
              <g className="pricing-packet pricing-packet--cloud">
                <circle r="6" />
                <animateMotion
                  dur="3.2s"
                  repeatCount="indefinite"
                  path="M145 120H455"
                />
              </g>

              <g className="pricing-packet pricing-packet--self">
                <circle r="6" />
                <animateMotion
                  dur="3.2s"
                  repeatCount="indefinite"
                  path="M145 120H190V205H410V120H455"
                />
              </g>

              {/* Dozork Cloud / self-hosted server */}
              <g className="pricing-node pricing-node--server">
                <rect x="240" y="73" width="120" height="94" />
                <rect
                  className="pricing-server-slot"
                  x="254"
                  y="87"
                  width="92"
                  height="19"
                />
                <rect
                  className="pricing-server-slot"
                  x="254"
                  y="113"
                  width="92"
                  height="19"
                />
                <rect
                  className="pricing-server-slot"
                  x="254"
                  y="139"
                  width="92"
                  height="19"
                />
                <path
                  className="pricing-server-light"
                  d="M266 96H274M266 122H274M266 148H274"
                />
                <text x="300" y="190" textAnchor="middle">
                  {isCloud ? "DOZORK CLOUD" : "YOUR SERVER"}
                </text>
              </g>

              {/* Final license status node */}
              <g className="pricing-node">
                <rect x="455" y="77" width="120" height="86" />
                <path
                  className="pricing-document"
                  d="M485 97H545M485 113H545M485 129H535"
                />
                <path
                  className="pricing-check"
                  d="M514 145L523 154L540 136"
                />
                <text x="515" y="184" textAnchor="middle">
                  LICENSE STATUS
                </text>
              </g>
            </svg>

            <div className="pricing-relay-footer">
              <span>REQUEST</span>
              <span>DOZORK</span>
              <span>VERIFICATION</span>
            </div>
          </div>
        </div>
      </section>

      <section className="section pricing-models-section">
        <div className="wrap">
          <div className="pricing-models-heading">
            <span className="pricing-section-label">
              <span className="pricing-square" />
              THE DOZORK MODEL
            </span>

            <h2>Open by design. Managed by choice.</h2>

            <p>
              The intention is to keep the core open while offering a
              managed option for developers who prefer not to run it.
            </p>
          </div>

          <div className="pricing-models">
            <article className="pricing-model">
              <span className="pricing-model-number">
                01 / OPEN SOURCE
              </span>
              <h3>Open-source core</h3>
              <p>
                An inspectable foundation for developers who want to
                understand, use and potentially self-host their licensing
                infrastructure.
              </p>
              <span className="pricing-model-note">
                OPEN-SOURCE FIRST
              </span>
            </article>

            <article className="pricing-model">
              <span className="pricing-model-number">
                02 / MANAGED
              </span>
              <h3>Managed cloud</h3>
              <p>
                A hosted option for developers who want Dozork's licensing
                infrastructure without operating the service themselves.
              </p>
              <span className="pricing-model-note">
                MANAGED SERVICE PLANNED
              </span>
            </article>
          </div>
        </div>
      </section>

      <section className="section pricing-details-section">
        <div className="wrap pricing-details-layout">
          <h2>What about the actual pricing?</h2>

          <div>
            <p>
              We are still shaping the plans and deciding which capabilities
              belong in each offering. We would rather publish clear,
              sustainable pricing than promise limits that are not final.
            </p>

            <p>
              Pricing, plan details and usage limits will be published
              before public launch.
            </p>

            <Link className="button button-orange" to="/product">
              Explore the product <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
