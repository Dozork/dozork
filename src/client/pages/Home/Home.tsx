import { Link } from "react-router-dom";
import { PixelKey } from "../../components/marketing/PixelKey";

const steps = [
  ["Create a license", "Issue a key for each customer and product, so access is tied to what they bought."],
  ["Verify access", "Your app sends the key to Dozork and unlocks only when the answer says it is valid."],
  ["Manage it", "See which licenses are active, where they are activated, and turn one off when needed."],
];
const uses = [
  ["Desktop apps", "Check a key at launch and unlock the paid features."],
  ["Plugins and themes", "Give each buyer a key and limit how many sites can use it."],
  ["Internal tools", "Control which teams and machines can run your software."],
];
const faqs = [
  ["Is Dozork available now?", "Dozork is still being built. Contact us if you want to follow its progress."],
  ["Do I have to build my own license server?", "No. Handling that part for you is what Dozork is designed to do."],
  ["What will it cost?", "Pricing will be published before public launch."],
];

export function Home() {
  return (
    <>
      <section className="section orange" style={{ textAlign: "center" }}>
        <div className="wrap">
          <h1>One key opens<br />what you allow.</h1>
          <p>Software licensing and license management for the products you build.</p>
          <a className="button" href="#how">See how it works</a>
          <PixelKey />
        </div>
      </section>

      <section className="section" id="how">
        <div className="wrap split">
          <div>
            <h2>From sale to unlocked in three steps</h2>
            <p>Your software stays your product. Dozork is being built to handle who can use it.</p>
          </div>
          <ol>
            {steps.map(([title, text]) => (
              <li className="row" key={title}><h3>{title}</h3><p>{text}</p></li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section dark">
        <div className="wrap split">
          <div>
            <h2>One request answers the question</h2>
            <p>Your app asks whether a key is valid and acts on the reply. This example shows the planned shape, not a live API.</p>
          </div>
          <pre>{`POST /v1/licenses/verify
{ "license_key": "dz_123456" }

200 OK
{ "status": "active" }`}</pre>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <h2>Made for software you sell or share</h2>
          <div className="split">
            {uses.map(([title, text]) => (
              <div className="row" key={title}><h3>{title}</h3><p>{text}</p></div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap split">
          <h2>Questions</h2>
          <div>
            {faqs.map(([q, a]) => (
              <details key={q}><summary>{q}</summary><p>{a}</p></details>
            ))}
          </div>
        </div>
      </section>

      <section className="section orange">
        <div className="wrap">
          <h2>Build your software. Control who uses it.</h2>
          <Link className="button" to="/product">Explore the product</Link>
        </div>
      </section>
    </>
  );
}
