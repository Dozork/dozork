
import { Link } from "react-router-dom";

interface SimplePageProps {
  eyebrow: string;
  title: string;
  description: string;
}

export function SimplePage({
  eyebrow,
  title,
  description
}: SimplePageProps) {
  return (
    <section className="simple-page section-shell">
      <span className="section-index">{eyebrow}</span>

      <h1>{title}</h1>

      <p>{description}</p>

      <Link className="button button-orange" to="/">
        Back to home <span aria-hidden="true">↗</span>
      </Link>
    </section>
  );
}

