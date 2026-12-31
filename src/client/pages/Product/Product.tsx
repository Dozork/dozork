
import { Link } from "react-router-dom";
import "./product.css";
import { UnlockDemo } from "./UnlockDemo";

const flow = [
  ["Issue", "Create a license, link it to a customer and set an expiry date."],
  ["Activate", "The license is activated on a device, within the limit you set."],
  ["Verify", "Your app asks the API if the license is valid and what it allows."],
  ["Manage", "Change its status, deactivate a device or revoke it."],
];

const capabilities = [
  ["Licenses", "Create, view and manage licenses, set expiry dates and revoke access."],
  ["Activations", "Set device limits, and deactivate devices when a customer moves."],
  ["Entitlements", "Decide which product features or permissions a license unlocks."],
  ["Customers", "Keep each license connected to the person or business using it."],
];

export function Product() {
  return (
    <>
      <section className="section orange" style={{ textAlign: "center" }}>
        <div className="wrap">
          <h1>Licensing, so you can get back to your product.</h1>
          <p className="lead" style={{ marginInline: "auto" }}>
            Dozork is developer-focused infrastructure for issuing, verifying and managing software licenses.
          </p>
          <p>
            <strong>In development.</strong> The capabilities on this page are planned for version 1 and are not available yet.
          </p>

          <div className="product-cta-actions">
            <Link className="button" to="/signup">
              Get started <span aria-hidden="true">↗</span>
            </Link>
          </div>

          <UnlockDemo />
        </div>
      </section>

      <section className="section">
        <div className="wrap split">
          <h2>A license key is the easy part</h2>
          <div>
            <p>Generating a random string takes minutes. The work starts afterwards.</p>
            <p className="row">A customer replaces their laptop and needs to move their license.</p>
            <p className="row">A license expires, or you need to revoke it.</p>
            <p className="row">Someone scripts thousands of requests against your verification endpoint.</p>
            <p className="row">A support email asks what a customer bought, and you need a record.</p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <h2>How a license will move through Dozork</h2>
          <ol className="flow">
            {flow.map(([title, text]) => (
              <li key={title}>
                <h3>{title}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section">
        <div className="wrap split">
          <h2>What version 1 is planned to handle</h2>
          <div>
            {capabilities.map(([title, text]) => (
              <div className="row" key={title}>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section dark">
        <div className="wrap split">
          <div>
            <h2>Built to fit into your code</h2>
            <p>
              The plan is an HTTP API with documentation and one public npm SDK, backed by authentication, request validation, rate limiting and audit logs.
            </p>
            <p>This request and response are a proposed design and may change.</p>
          </div>
          <pre>{`POST /v1/licenses/verify
{
  "license_key": "dz_123456",
  "device_id": "device_01"
}

200 OK
{
  "valid": true,
  "status": "active",
  "expires_at": "2027-12-31T23:59:59Z",
  "entitlements": ["export"]
}`}</pre>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <h2>One place to see your licenses</h2>
          <p>A design concept with sample data, not a working dashboard.</p>
          <div className="concept">
            <table>
              <thead>
                <tr>
                  <th>License</th>
                  <th>Customer</th>
                  <th>Devices</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                <tr><td>dz_123456</td><td>Sample customer A</td><td>1 of 3</td><td>Active</td></tr>
                <tr><td>dz_234567</td><td>Sample customer B</td><td>2 of 2</td><td>Active</td></tr>
                <tr><td>dz_345678</td><td>Sample customer C</td><td>0 of 1</td><td>Revoked</td></tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap split">
          <h2>Open source first</h2>
          <div>
            <p className="row">The intention is an open-source core you can inspect, use and potentially self-host.</p>
            <p className="row">A managed cloud version is planned for those who would rather not run it themselves.</p>
            <p className="row">Pricing and plan limits are not final.</p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap split">
          <h2>Not in the first version</h2>
          <p>
            Payment processing, automatic renewals, advanced analytics, team management, passkeys and two-factor authentication are outside the initial scope. Offline verification is not confirmed.
          </p>
        </div>
      </section>

      <section className="section orange">
        <div className="wrap">
          <h2>Selling software? Tell us what you need.</h2>
          <div className="product-cta-actions">
            <Link className="button" to="/signup">
              Get started <span aria-hidden="true">↗</span>
            </Link>
            <a className="button product-contact-button" href="mailto:hello@dozork.com">
              Email us
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
