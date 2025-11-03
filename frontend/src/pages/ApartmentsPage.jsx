import { useState } from 'react';
import { useAsync } from '../hooks/useAsync.js';
import { apiClient } from '../lib/apiClient.js';
import { ApartmentCard } from '../components/ApartmentCard.jsx';

export function ApartmentsPage() {
  const { data: groups, loading, error } = useAsync(() => apiClient.getApartmentGroups(), []);
  const [activeTier, setActiveTier] = useState('All');

  if (loading) {
    return (
      <section className="section"><div className="section__inner"><p className="text-muted">Loading residences...</p></div></section>
    );
  }

  if (error) {
    return (
      <section className="section"><div className="section__inner"><p className="text-muted">{error.message}</p></div></section>
    );
  }

  const tiers = ['All', ...(groups?.map((group) => group.tier) ?? [])];
  const filtered = (groups ?? []).filter((group) => activeTier === 'All' || group.tier === activeTier);

  return (
    <section className="section">
      <div className="section__inner">
        <div style={{ textAlign: 'center', maxWidth: '720px', margin: '0 auto' }}>
          <span className="heading-eyebrow">Apartment Collection</span>
          <h1 className="heading-highlight" style={{ marginTop: '1rem' }}>
            Choose Your Coastal Sanctuary
          </h1>
          <p className="text-muted" style={{ marginTop: '1.25rem' }}>
            From penthouse sky decks to private suites with bespoke concierge rituals, select the space that matches your stay story.
          </p>
        </div>

        <div style={{ marginTop: '2.5rem', display: 'flex', gap: '0.75rem', flexWrap: 'wrap', justifyContent: 'center' }}>
          {tiers.map((tier) => (
            <button
              key={tier}
              type="button"
              onClick={() => setActiveTier(tier)}
              className="button"
              style={{
                background: activeTier === tier ? 'var(--brand-gold)' : 'white',
                color: activeTier === tier ? 'var(--brand-blue)' : 'var(--brand-blue)',
                borderColor: 'rgba(0,46,60,0.15)',
              }}
            >
              {tier}
            </button>
          ))}
        </div>

        {filtered.map((group) => (
          <div key={group.tier} style={{ marginTop: '3.5rem' }}>
            <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
              <div>
                <span className="heading-eyebrow">{group.tier}</span>
                <h2 className="heading-highlight" style={{ fontSize: '2rem', marginTop: '0.75rem' }}>{group.tier}</h2>
              </div>
              <p className="text-muted" style={{ maxWidth: '520px' }}>
                Hand-selected residences with curated amenities and ocean-kissed views. Explore suites, residences, and penthouses designed for every travel cadence.
              </p>
            </div>
            <div className="card-grid card-grid--four" style={{ marginTop: '2rem' }}>
              {group.items.map((apartment) => (
                <ApartmentCard key={apartment.id} apartment={apartment} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
