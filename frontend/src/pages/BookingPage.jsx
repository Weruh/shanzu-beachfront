import { useMemo } from 'react';
import { useLocation } from 'react-router-dom';
import { useAsync } from '../hooks/useAsync.js';
import { apiClient } from '../lib/apiClient.js';
import { BookingForm } from '../components/BookingForm.jsx';

function useQuery() {
  const { search } = useLocation();
  return useMemo(() => new URLSearchParams(search), [search]);
}

export function BookingPage() {
  const { data: groups, loading, error } = useAsync(() => apiClient.getApartmentGroups(), []);
  const query = useQuery();
  const apartments = useMemo(() => groups?.flatMap((group) => group.items) ?? [], [groups]);
  const preselect = query.get('apartment');
  const selectedApartment = apartments.find((item) => item.id === preselect);

  return (
    <section className="section">
      <div className="section__inner" style={{ display: 'grid', gap: '3rem' }}>
        <div style={{ textAlign: 'center', maxWidth: '720px', margin: '0 auto' }}>
          <span className="heading-eyebrow">Booking Concierge</span>
          <h1 className="heading-highlight" style={{ marginTop: '1rem' }}>
            Reserve Your Oceanfront Hideaway
          </h1>
          <p className="text-muted" style={{ marginTop: '1.25rem' }}>
            Share your travel details and our concierge will craft a stay with tailored rituals, curated dining, and seamless arrival planning.
          </p>
        </div>

        <div style={{ display: 'grid', gap: '2rem', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))' }}>
          <div style={{ borderRadius: '28px', padding: '2rem', background: 'rgba(255,255,255,0.95)', boxShadow: 'var(--shadow-soft)' }}>
            <h2 className="heading-highlight" style={{ fontSize: '1.6rem' }}>What happens next?</h2>
            <ul style={{ marginTop: '1.5rem', display: 'grid', gap: '0.9rem', color: 'var(--brand-muted)', fontSize: '0.95rem' }}>
              <li>Our concierge confirms availability and sends a tailored stay itinerary.</li>
              <li>Secure payment link delivered via Paystack once details are perfect.</li>
              <li>Pre-arrival rituals prepared—from welcome refreshments to curated excursions.</li>
            </ul>
          </div>
          {selectedApartment ? (
            <div style={{ borderRadius: '28px', padding: '2rem', background: 'rgba(0,46,60,0.04)' }}>
              <span className="heading-eyebrow">Selected Residence</span>
              <h3 className="heading-highlight" style={{ fontSize: '1.6rem', marginTop: '0.75rem' }}>{selectedApartment.name}</h3>
              <p className="text-muted" style={{ marginTop: '1rem' }}>{selectedApartment.summary}</p>
            </div>
          ) : null}
        </div>

        <div style={{ borderRadius: '32px', border: '1px solid rgba(0,46,60,0.12)', padding: '3rem', background: 'rgba(255,255,255,0.92)', boxShadow: 'var(--shadow-soft)' }}>
          {loading && <p className="text-muted">Loading residences...</p>}
          {error && <p className="text-muted">{error.message}</p>}
          {!loading && !error ? (
            <BookingForm apartments={apartments} />
          ) : null}
        </div>
      </div>
    </section>
  );
}
