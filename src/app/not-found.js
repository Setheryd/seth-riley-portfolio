import Link from 'next/link';

export default function NotFound() {
  return (
    <main id="main" className="page">
      <section className="section">
        <p className="kicker mono">404</p>
        <h1>Page not found</h1>
        <p className="section-lead">The page you requested is not on this site.</p>
        <Link className="btn btn-primary" href="/">
          Back to portfolio
        </Link>
      </section>
    </main>
  );
}
