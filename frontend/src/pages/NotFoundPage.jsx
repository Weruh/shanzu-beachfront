import { Link } from 'react-router-dom';

export function NotFoundPage() {
  return (
    <section className="section">
      <div className="section__inner" style={{ textAlign: 'center' }}>
        <span className="heading-eyebrow">404</span>
        <h1 className="heading-highlight" style={{ marginTop: '1rem' }}>This tide has gone out.</h1>
        <p className="text-muted" style={{ marginTop: '1.25rem' }}>
          The page you&apos;re navigating to drifted away. Let&apos;s guide you back to the shoreline.
        </p>
        <Link to="/" className="button button--primary" style={{ marginTop: '2rem' }}>
          Return Home
        </Link>
      </div>
    </section>
  );
}
