export function ContactPage() {
  return (
    <section className="section section--sand">
      <div className="section__inner" style={{ display: 'grid', gap: '3rem', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))' }}>
        <div>
          <span className="heading-eyebrow">Concierge Desk</span>
          <h1 className="heading-highlight" style={{ marginTop: '1rem' }}>
            Let&apos;s Curate Your Coastal Escape
          </h1>
          <p className="text-muted" style={{ marginTop: '1.25rem' }}>
            Reach out to design a bespoke stay—from private chefs and yacht charters to family adventures and quiet sabbaticals.
          </p>
          <ul style={{ marginTop: '2rem', display: 'grid', gap: '0.8rem', color: 'var(--brand-blue-deep)' }}>
            <li><strong>Phone:</strong> +254 700 123 456</li>
            <li><strong>WhatsApp:</strong> +254 711 987 654</li>
            <li><strong>Email:</strong> reservations@shanzubeachfront.com</li>
            <li><strong>Address:</strong> Serena Road, Shanzu Beach, Mombasa, Kenya</li>
          </ul>
        </div>
        <form className="form-grid" style={{ background: 'rgba(255,255,255,0.95)', padding: '2.5rem', borderRadius: '28px', boxShadow: 'var(--shadow-soft)' }}>
          <div>
            <label className="heading-eyebrow" htmlFor="name">Name</label>
            <input id="name" className="input-field" placeholder="Full name" required />
          </div>
          <div>
            <label className="heading-eyebrow" htmlFor="email">Email</label>
            <input id="email" type="email" className="input-field" placeholder="you@example.com" required />
          </div>
          <div>
            <label className="heading-eyebrow" htmlFor="message">Message</label>
            <textarea id="message" className="textarea-field" placeholder="Tell us about your stay vision." required />
          </div>
          <button type="submit" className="button button--primary" disabled>
            Submit Inquiry
          </button>
          <p className="text-muted" style={{ fontSize: '0.8rem' }}>
            Concierge replies within 24 hours. For urgent requests, call or WhatsApp us directly.
          </p>
        </form>
      </div>
    </section>
  );
}
