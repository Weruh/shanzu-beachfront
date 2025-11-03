import { useParams, Link } from 'react-router-dom';
import { useAsync } from '../hooks/useAsync.js';
import { apiClient } from '../lib/apiClient.js';
import { ImageCarousel } from '../components/ImageCarousel.jsx';

function formatCurrency(value) {
  return new Intl.NumberFormat('en-KE', { style: 'currency', currency: 'KES', maximumFractionDigits: 0 }).format(value ?? 0);
}

export function ApartmentDetailPage() {
  const { id } = useParams();
  const { data: apartment, loading, error } = useAsync(() => apiClient.getApartmentById(id), [id]);

  if (loading) {
    return (
      <section className="section"><div className="section__inner"><p className="text-muted">Loading residence...</p></div></section>
    );
  }

  if (error || !apartment) {
    return (
      <section className="section"><div className="section__inner"><p className="text-muted">Residence not found.</p></div></section>
    );
  }

  const galleryImages = [apartment.image, ...(apartment.gallery ?? [])].filter(Boolean).slice(0, 8);

  return (
    <section className="section">
      <div className="section__inner" style={{ display: 'grid', gap: '2.5rem' }}>
        <div style={{ display: 'grid', gap: '1.5rem' }}>
          <Link to="/apartments" className="text-muted" style={{ fontSize: '0.85rem' }}>
            {'<'} Back to residences
          </Link>
          <span className="heading-eyebrow">{apartment.tier}</span>
          <h1 className="heading-highlight" style={{ fontSize: '2.8rem' }}>{apartment.name}</h1>
          <p className="text-muted" style={{ fontSize: '1.05rem', maxWidth: '720px' }}>{apartment.summary}</p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1.5rem', alignItems: 'center' }}>
            <div>
              <p className="heading-eyebrow" style={{ letterSpacing: '0.25em' }}>Starting Rate</p>
              <p style={{ fontFamily: 'var(--display-font)', fontSize: '2.2rem', color: 'var(--brand-blue)', marginTop: '0.5rem' }}>
                {formatCurrency(apartment.final_price)}
              </p>
              {apartment.private_fee ? (
                <p className="text-muted" style={{ marginTop: '0.5rem', fontSize: '0.85rem' }}>
                  Includes private suite premium of {formatCurrency(apartment.private_fee)} nightly.
                </p>
              ) : null}
            </div>
            <div className="apartment-card__meta" style={{ gap: '1.5rem' }}>
              <span>{apartment.bedrooms ?? 1} bedroom{apartment.bedrooms > 1 ? 's' : ''}</span>
              <span>Sleeps {apartment.sleeps ?? 2}</span>
            </div>
            <Link className="button button--primary" to={`/booking?apartment=${apartment.id}`}>
              Reserve This Residence
            </Link>
          </div>
        </div>

        <ImageCarousel
          images={galleryImages}
          title={`${apartment.name} gallery`}
        />

        {apartment.addons?.length ? (
          <div>
            <span className="heading-eyebrow">Included Touches</span>
            <ul style={{ marginTop: '1rem', display: 'grid', gap: '0.6rem', maxWidth: '520px', color: 'var(--brand-muted)' }}>
              {apartment.addons.map((addon) => (
                <li key={addon}>{addon}</li>
              ))}
            </ul>
          </div>
        ) : null}
      </div>
    </section>
  );
}
