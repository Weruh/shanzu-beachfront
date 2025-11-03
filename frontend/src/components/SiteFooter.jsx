import { Link } from 'react-router-dom';

const socialIcons = {
  facebook: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3.5l1.5-4H14V7a1 1 0 0 1 1-1h3V2z" />
    </svg>
  ),
  instagram: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <rect x="3" y="3" width="18" height="18" rx="4" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <path d="M17.5 6.5h.01" />
    </svg>
  ),
  twitter: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M22 4.01c-.77.46-1.6.79-2.48.97a4.22 4.22 0 0 0-7.18 3.85A11.95 11.95 0 0 1 3 5.1s-4 9 5 13a12.94 12.94 0 0 1-7 2c9 5 20 0 20-11.5a4.42 4.42 0 0 0-.08-.83 7.72 7.72 0 0 0 1.86-1.76z" />
    </svg>
  ),
};

export function SiteFooter() {
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <div className="footer__inner">
        <div>
          <h3 className="heading-highlight" style={{ color: 'white', fontSize: '1.8rem' }}>
            Shanzu Beachfront Apartments
          </h3>
          <p className="text-muted" style={{ color: 'rgba(255,255,255,0.75)', marginTop: '1rem' }}>
            Luxury residences curated for travelers who crave privacy, sophistication, and the rhythm of Shanzu&apos;s shoreline.
          </p>
          <div style={{ display: 'flex', gap: '0.75rem', marginTop: '1.5rem' }}>
            {[ 'facebook', 'instagram', 'twitter' ].map((network) => (
              <a
                key={network}
                href="#"
                aria-label={network}
                style={{
                  width: '42px',
                  height: '42px',
                  borderRadius: '999px',
                  display: 'grid',
                  placeItems: 'center',
                  border: '1px solid rgba(255,255,255,0.3)',
                  color: 'rgba(255,255,255,0.75)',
                }}
              >
                {socialIcons[network]}
              </a>
            ))}
          </div>
        </div>

        <div>
          <p className="heading-eyebrow" style={{ color: 'rgba(201,164,93,0.9)' }}>
            Visit & Contact
          </p>
          <ul style={{ marginTop: '1.5rem', display: 'grid', gap: '0.75rem', color: 'rgba(255,255,255,0.75)', fontSize: '0.95rem' }}>
            <li>Serena Road, Shanzu Beach, Mombasa, Kenya</li>
            <li>+254 700 123 456</li>
            <li>reservations@shanzubeachfront.com</li>
            <li>WhatsApp: +254 711 987 654</li>
          </ul>
        </div>

        <div>
          <p className="heading-eyebrow" style={{ color: 'rgba(201,164,93,0.9)' }}>
            Stay In The Tide
          </p>
          <p style={{ color: 'rgba(255,255,255,0.75)', marginTop: '1.5rem', fontSize: '0.95rem' }}>
            Join our newsletter for curated offers, oceanfront happenings, and early access to penthouse stays.
          </p>
          <form className="newsletter-form" style={{ marginTop: '1.5rem' }}>
            <input type="email" placeholder="Your email address" required />
            <button type="submit" className="button button--primary">
              Join
            </button>
          </form>
          <p style={{ marginTop: '1.25rem', fontSize: '0.75rem', color: 'rgba(255,255,255,0.6)' }}>
            Staff portal: <Link to="/admin/login" style={{ color: 'var(--brand-gold)' }}>Login</Link>
            <span style={{ margin: '0 0.25rem', color: 'rgba(255,255,255,0.35)' }}>|</span>
            <Link to="/admin/register" style={{ color: 'var(--brand-gold)' }}>Register</Link>
          </p>
        </div>
      </div>
      <div className="footer__bottom">&copy; Shanzu Beachfront Apartments {year}. Crafted for coastal connoisseurs.</div>
    </footer>
  );
}
