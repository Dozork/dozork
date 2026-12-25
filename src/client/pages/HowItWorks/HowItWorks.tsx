import "./how-it-works.css";
import { Link } from "react-router-dom";

const sections = [
  ["01", "Overview", "overview"],
  ["02", "The licensing problem", "problem"],
  ["03", "Connect your application", "connect"],
  ["04", "Issue licenses", "issue"],
  ["05", "Verify access", "verify"],
  ["06", "Device activation", "devices"],
  ["07", "License lifecycle", "lifecycle"],
  ["08", "Security and architecture", "security"],
  ["09", "Deployment choices", "deployment"],
  ["10", "Developer FAQ", "faq"],
] as const;

function IntegrationJourney() {
  return (
    <div className="hiw-journey">
      <div className="hiw-journey-head">
        <span>INTEGRATION JOURNEY</span>
        <span className="hiw-live"><i /> CONCEPT PREVIEW</span>
      </div>

      <div className="hiw-journey-stage">
        <div className="hiw-journey-track" />

        <div className="hiw-journey-node hiw-project">
          <span className="hiw-node-icon">⌘</span>
          <b>Your project</b>
          <small>Existing application</small>
        </div>

        <div className="hiw-journey-node hiw-connect">
          <span className="hiw-node-icon hiw-orange-icon">＋</span>
          <b>Dozork API</b>
          <small>Integration configured</small>
        </div>

        <div className="hiw-journey-node hiw-license">
          <span className="hiw-node-icon">▤</span>
          <b>License</b>
          <small>Issued to customer</small>
        </div>

        <div className="hiw-journey-packet" />
      </div>

      <div className="hiw-journey-foot">
        <span>APPLICATION</span>
        <span>LICENSING INFRASTRUCTURE</span>
        <span>ACCESS DECISION</span>
      </div>

      <p className="hiw-journey-note">
        Conceptual illustration. Actual setup steps and API contracts will be
        documented against the released implementation.
      </p>
    </div>
  );
}

function FlowDiagram() {
  return (
    <div className="hiw-flow-diagram">
      <div>
        <span>01</span>
        <b>Your application</b>
        <small>Backend receives an access request</small>
      </div>
      <i>→</i>
      <div className="hiw-flow-dozork">
        <span>02</span>
        <b>Dozork API</b>
        <small>Authenticates and evaluates the request</small>
      </div>
      <i>→</i>
      <div>
        <span>03</span>
        <b>Your application</b>
        <small>Applies its own access rules</small>
      </div>
    </div>
  );
}

export function HowItWorks() {
  return (
    <div className="hiw-page">
      <div className="hiw-layout">
        <aside className="hiw-toc">
          <span>ON THIS PAGE</span>
          {sections.map(([number, label, id]) => (
            <a key={id} href={`#${id}`}>
              <i>{number}</i>
              {label}
            </a>
          ))}
        </aside>

        <main className="hiw-main">
          {/* 01 — INTRODUCTION */}
          <section className="hiw-hero" id="overview">
            <div className="hiw-kicker">
              <span /> HOW DOZORK WORKS
            </div>

            <h1>Licensing infrastructure, explained.</h1>

            <p className="hiw-hero-lead">
              Dozork is being built to help software developers issue licenses,
              verify access and manage the lifecycle of software entitlements
              through an API.
            </p>

            <p className="hiw-status-note">
              Dozork is under development. This page describes the intended
              product model; capabilities are not presented as generally
              available until released.
            </p>

            <div className="hiw-hero-meta">
              <span>FOR SOFTWARE DEVELOPERS</span>
              <span>PRODUCT OVERVIEW & TECHNICAL MODEL</span>
            </div>
          </section>

          {/* 02 — THE PROBLEM */}
          <section className="hiw-section" id="problem">
            <div className="hiw-section-index">01 / THE PROBLEM</div>

            <div className="hiw-section-grid">
              <div>
                <h2>A license key is only the beginning.</h2>
              </div>

              <div>
                <p>
                  Creating a string and sending it to a customer is relatively
                  simple. A dependable licensing system also needs to answer
                  what that license permits, whether it is still valid, which
                  product it belongs to and how access should change over time.
                </p>

                <p>
                  As a software business grows, developers may also need to
                  handle device changes, expired access, revoked licenses,
                  support investigations and automated requests to their
                  verification service.
                </p>

                <p>
                  Dozork's purpose is to provide shared licensing
                  infrastructure for these recurring tasks, so each software
                  team does not have to design and operate every part
                  independently.
                </p>
              </div>
            </div>

            <div className="hiw-problem-list">
              <div><b>01</b><span>Customer and license records</span></div>
              <div><b>02</b><span>Verification and access decisions</span></div>
              <div><b>03</b><span>Device activation controls</span></div>
              <div><b>04</b><span>Expiry, revocation and auditability</span></div>
            </div>
          </section>

          {/* 03 — INTEGRATION */}
          <section className="hiw-section hiw-connect-section" id="connect">
            <div className="hiw-section-index">02 / INTEGRATION</div>

            <div className="hiw-section-grid hiw-connect-grid">
              <div>
                <h2>Connect the application you already have.</h2>

                <p>
                  Dozork is intended to sit alongside your application, not
                  replace its framework, database or sign-in system. Your
                  backend will communicate with the Dozork API when it needs
                  to issue or verify a license.
                </p>

                <p>
                  The planned integration journey starts by creating a product
                  in Dozork, configuring the project and securely storing its
                  credential on the server that makes API requests.
                </p>

                <ul>
                  <li>Keep private API credentials on the server.</li>
                  <li>Send requests from trusted backend code.</li>
                  <li>
                    Keep customer identity and payment systems separate unless
                    you deliberately integrate them.
                  </li>
                </ul>
              </div>

              <IntegrationJourney />
            </div>
          </section>

          {/* 04 — ISSUE LICENSES */}
          <section className="hiw-section" id="issue">
            <div className="hiw-section-index">03 / LICENSE ISSUANCE</div>

            <div className="hiw-section-grid">
              <div>
                <h2>Create a product. Issue a license.</h2>

                <p>
                  The planned model begins with a software product. A license
                  is then associated with that product and a customer record.
                  Depending on the rules configured for the product, the
                  license may also carry an expiry date, activation allowance
                  and entitlements.
                </p>

                <p>
                  A license record represents permission to use software under
                  defined conditions. It does not, by itself, prove that a
                  payment was collected. Your billing system remains
                  responsible for payment and subscription events unless a
                  separate integration is built.
                </p>
              </div>

              <div className="hiw-record">
                <div className="hiw-record-top">
                  <span>ILLUSTRATIVE LICENSE RECORD</span>
                  <span>EXAMPLE DATA</span>
                </div>

                <div className="hiw-record-row">
                  <small>PRODUCT</small>
                  <b>Acme Desktop</b>
                </div>
                <div className="hiw-record-row">
                  <small>CUSTOMER</small>
                  <b>customer_••••42</b>
                </div>
                <div className="hiw-record-row">
                  <small>LICENSE STATUS</small>
                  <b><i className="hiw-dot" /> Active (example)</b>
                </div>
                <div className="hiw-record-row">
                  <small>EXPIRY</small>
                  <b>Configured date</b>
                </div>
                <div className="hiw-record-row">
                  <small>ACTIVATION POLICY</small>
                  <b>Up to 3 devices</b>
                </div>

                <p>
                  Illustrative interface only. This is not a live Dozork
                  dashboard.
                </p>
              </div>
            </div>
          </section>

          {/* 05 — VERIFICATION */}
          <section className="hiw-section hiw-verify-section" id="verify">
            <div className="hiw-section-index">04 / VERIFICATION</div>

            <h2>Your application asks. Dozork responds.</h2>

            <p className="hiw-section-intro">
              The intended verification flow keeps the access decision in
              your application. Your backend sends a request to Dozork,
              evaluates the response and applies the rules for the feature
              being protected.
            </p>

            <FlowDiagram />

            <div className="hiw-verify-detail">
              <div>
                <h3>What the application needs to consider</h3>

                <p>
                  A response should be interpreted in context: license status,
                  expiry, product association and any entitlements returned
                  by the service. A successful HTTP response is not
                  automatically the same as permission to use a feature; your
                  code must inspect the application-level result.
                </p>

                <p>
                  Also decide how your application behaves when the network
                  is unavailable, a request times out or the service returns
                  an error. Do not silently treat an unknown result as a
                  valid license.
                </p>
              </div>

              <div className="hiw-code-card">
                <div>
                  <span>CONCEPTUAL RESPONSE SHAPE</span>
                  <span>NOT A RELEASED API CONTRACT</span>
                </div>

                <pre>{`{
  "valid": true,
  "status": "active",
  "expires_at": "…",
  "entitlements": ["…"]
}`}</pre>

                <small>
                  Illustrative JSON only. Field names, endpoint paths,
                  authentication and error formats must be confirmed in the
                  published API reference.
                </small>
              </div>
            </div>
          </section>

          {/* 06 — DEVICE ACTIVATION */}
          <section className="hiw-section" id="devices">
            <div className="hiw-section-index">05 / DEVICE ACTIVATION</div>

            <div className="hiw-section-grid hiw-device-grid">
              <div className="hiw-device-art">
                <div className="hiw-device-screen">
                  <span>DEVICE ACTIVATIONS</span>

                  <div><b>01</b><i>Desktop</i><em>ACTIVE</em></div>
                  <div><b>02</b><i>Laptop</i><em>ACTIVE</em></div>
                  <div className="hiw-device-empty">
                    <b>03</b><i>Available slot</i><em>AVAILABLE</em>
                  </div>
                </div>
              </div>

              <div>
                <h2>Know where a license is active.</h2>

                <p>
                  For software that needs device-based licensing, an
                  activation associates a license with a device or
                  installation identifier. A product can define an activation
                  allowance, and the application can request activation or
                  deactivation through the licensing service.
                </p>

                <p>
                  This is useful when a customer changes computers or reaches
                  the permitted number of activations. The exact device
                  identity strategy matters: device identifiers can be reset,
                  spoofed or changed, so they should not be treated as an
                  unbreakable hardware identity.
                </p>

                <p className="hiw-inline-status">
                  Planned for the initial product scope; not yet represented
                  as a live service.
                </p>
              </div>
            </div>
          </section>

          {/* 07 — LIFECYCLE */}
          <section className="hiw-section" id="lifecycle">
            <div className="hiw-section-index">06 / LICENSE LIFECYCLE</div>

            <h2>Different states mean different things.</h2>

            <p className="hiw-section-intro">
              A useful licensing system needs clear lifecycle rules. Expiry,
              revocation and device deactivation describe different events
              and should not be treated as synonyms.
            </p>

            <div className="hiw-lifecycle">
              <div>
                <span>01</span>
                <b>Created</b>
                <p>A license record is issued and associated with a product and customer.</p>
              </div>
              <div>
                <span>02</span>
                <b>Active</b>
                <p>The license is within its configured validity period and has not been revoked.</p>
              </div>
              <div>
                <span>03</span>
                <b>Expired</b>
                <p>The configured expiry time has passed. Access should be handled according to your app's policy.</p>
              </div>
              <div>
                <span>04</span>
                <b>Revoked</b>
                <p>An authorized action withdraws the license before or after its expiry.</p>
              </div>
            </div>

            <p className="hiw-muted">
              Deactivating a device removes an activation association; it does
              not necessarily revoke the underlying license.
            </p>
          </section>

          {/* 08 — SECURITY */}
          <section className="hiw-section hiw-security" id="security">
            <div className="hiw-section-index">07 / SECURITY & ARCHITECTURE</div>

            <h2>Security is shared responsibility.</h2>

            <p>
              Dozork can provide licensing controls, but the integrating
              application still has to protect credentials, enforce access
              and make sensible decisions when dependencies fail.
            </p>

            <div className="hiw-security-grid">
              <div>
                <b>Credential handling</b>
                <p>
                  Store private API credentials in server-side environment
                  secrets. Never embed them in browser JavaScript, mobile app
                  bundles or public repositories.
                </p>
              </div>

              <div>
                <b>Request boundaries</b>
                <p>
                  Authenticate requests, validate input and apply rate limits.
                  Keep administrative actions separate from public
                  client-facing operations.
                </p>
              </div>

              <div>
                <b>Application enforcement</b>
                <p>
                  Do not rely on a hidden UI element as access control.
                  Enforce protected operations in trusted server-side code.
                </p>
              </div>

              <div>
                <b>Operational visibility</b>
                <p>
                  Audit important changes and plan for timeouts, retries,
                  service errors and credential rotation.
                </p>
              </div>
            </div>

            <p className="hiw-security-note">
              These are architectural principles and planned product
              considerations, not a claim that every control is already
              implemented or independently certified.
            </p>
          </section>

          {/* 09 — DEPLOYMENT */}
          <section className="hiw-section" id="deployment">
            <div className="hiw-section-index">08 / DEPLOYMENT</div>

            <h2>Choose how you want to operate it.</h2>

            <p className="hiw-section-intro">
              The product direction separates the open-source deployment
              option from the hosted service plans.
            </p>

            <div className="hiw-deploy-grid">
              <article>
                <span>01 / OPEN SOURCE</span>
                <h3>Self-hosted</h3>
                <p>
                  Run the open-source core on infrastructure you control.
                  You are responsible for deployment, updates, availability,
                  backups and operations.
                </p>
              </article>

              <article>
                <span>02 / DOZORK CLOUD</span>
                <h3>Managed hosting</h3>
                <p>
                  Use Dozork-hosted infrastructure instead of operating the
                  service yourself. Cloud Free is intended to remain free
                  with limits; Cloud Pro is the paid hosted offering. Final
                  quotas and entitlements are not published yet.
                </p>
              </article>
            </div>
          </section>

          {/* 10 — FAQ */}
          <section className="hiw-section" id="faq">
            <div className="hiw-section-index">09 / DEVELOPER FAQ</div>
            <h2>Questions worth answering before you integrate.</h2>

            <div className="hiw-faq">
              <details>
                <summary>Does Dozork replace authentication?</summary>
                <p>
                  No. Your application still needs to authenticate its users.
                  Dozork is intended to manage software licenses and related
                  entitlements, not replace your identity provider.
                </p>
              </details>

              <details>
                <summary>Does Dozork process payments?</summary>
                <p>
                  Not in the initial product scope. A billing provider can
                  tell your system whether a customer paid; your integration
                  can then manage licensing accordingly. Payment processing
                  and automatic renewals are not currently promised features.
                </p>
              </details>

              <details>
                <summary>Can I use it for SaaS, desktop and mobile software?</summary>
                <p>
                  The product is aimed at developers building commercial
                  software, including SaaS and downloadable applications.
                  The exact integration pattern differs by platform and
                  should be documented for each supported environment.
                </p>
              </details>

              <details>
                <summary>Can a license be verified offline?</summary>
                
                <p>
                  Offline verification is not a confirmed initial capability.
                  Do not design around it until a supported offline
                  verification method and its security model are defined.
                </p>
              </details>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}

