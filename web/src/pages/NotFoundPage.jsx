import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

export default function NotFoundPage() {
  return (
    <section className="container section-pad" style={{ textAlign: 'center', maxWidth: 620 }}>
      <span className="eyebrow">404 / Not found</span>
      <h1 style={{ marginTop: 14, marginBottom: 18 }}>This page is not on the loom.</h1>
      <p className="lead-copy" style={{ marginBottom: 28 }}>
        The link you followed may have moved or does not exist. Explore our fabric categories or
        return home.
      </p>
      <Link to="/" className="button button-dark">
        Back to home <ArrowUpRight size={15} />
      </Link>
    </section>
  );
}
