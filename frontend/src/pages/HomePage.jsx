import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useAsync } from '../hooks/useAsync.js';
import { apiClient } from '../lib/apiClient.js';
import { ApartmentCard } from '../components/ApartmentCard.jsx';
import { BookingForm } from '../components/BookingForm.jsx';
import { ImageCarousel } from '../components/ImageCarousel.jsx';

const testimonials = [
  {
    name: 'Sylvia & Brian',
    quote: '“Our concierge surprised us with sunrise coffee on the balcony. We booked an extra night on the spot.”',
    image: '/imgs/couple.jfif',
    detail: 'Stayed in Private Suite 206',
  },
  {
    name: 'Njeri Kamau',
    quote: '“I haven’t felt this rested in years. The spa ritual and ocean lullabies were everything.”',
    image: '/imgs/njeri_kamau.jfif',
    detail: 'Penthouse Collection',
  },
  {
    name: 'Family Mwende',
    quote: '“Kids loved the infinity pool, we loved the private chef. Memories made for all of us.”',
    image: '/imgs/family_mwende.jfif',
    detail: '3BR Deluxe Residence',
  },
];

const storyImages = [
  'imgs/IMG-20250930-WA0021.jpg',
  'imgs/IMG-20250930-WA0017.jpg',
  'imgs/IMG-20250930-WA0018.jpg',
  'imgs/IMG-20250930-WA0036.jpg',
];

export function HomePage() {
  const { data: groups, loading } = useAsync(() => apiClient.getApartmentGroups(), []);
  const apartments = useMemo(() => groups?.flatMap((group) => group.items) ?? [], [groups]);

  const galleryImages = useMemo(() => {
    const images = [];
    (groups ?? []).forEach((group) => {
      group.items.forEach((item) => {
        item.gallery?.forEach((image) => {
          if (!images.includes(image) && images.length < 8) {
            images.push(image);
          }
        });
      });
    });
    return images;
  }, [groups]);

  return (
    <div>
      <section className="hero" id="hero">
        <div className="hero__media">
          <img src="/imgs/1000177705.jpg" alt="Shanzu coastline" />
        </div>
        <div className="hero__overlay" />
        <div className="hero__content">
          <span className="heading-eyebrow" style={{ color: 'rgba(201,164,93,0.9)' }}>
            Shanzu Beachfront Apartments
          </span>
          <h1 className="hero__title">Luxury You Don&apos;t Have to Imagine. Live It.</h1>
          <p className="hero__body">
            Wake up to the rhythm of waves, sip sunrise espresso on your private terrace, and end every evening beneath a sky full of stars. Welcome to a coastal sanctuary crafted for moments you&apos;ll replay forever.
          </p>
          <div className="hero__actions">
            <Link className="button button--primary" to="/booking">Book Your Stay</Link>
            <a className="button button--ghost" href="#story">Watch Our Story</a>
          </div>
        </div>
      </section>

      <section className="section section--dark" id="story">
        <div className="section__inner" style={{ textAlign: 'center' }}>
          <span className="heading-eyebrow" style={{ color: 'rgba(201,164,93,0.8)' }}>
            30 Seconds to Arrival
          </span>
          <h2 className="heading-highlight" style={{ color: 'white', marginTop: '1rem' }}>
            Press Play, Feel the Tide
          </h2>
          <p className="text-muted" style={{ color: 'rgba(255,255,255,0.75)', marginTop: '1.25rem' }}>
            A cinematic glimpse of stays that start with wonder and end with stories worth retelling.
          </p>
          <div style={{ marginTop: '3rem' }}>
            <ImageCarousel images={storyImages} title="Story reel" />
          </div>
        </div>
      </section>

      <section className="section section--cream" id="testimonials">
        <div className="section__inner">
          <div style={{ textAlign: 'center', maxWidth: '720px', margin: '0 auto' }}>
            <span className="heading-eyebrow">Loved Moments</span>
            <h2 className="heading-highlight" style={{ marginTop: '1rem' }}>
              Faces Behind the Five-Star Stories
            </h2>
            <p className="text-muted" style={{ marginTop: '1.25rem' }}>
              Real guests, real emotions, captured at the exact moment they decided to stay longer.
            </p>
          </div>
          <div className="card-grid card-grid--three" style={{ marginTop: '3rem' }}>
            {testimonials.map((testimonial) => (
              <article key={testimonial.name} className="testimonial-card">
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  <div className="testimonial-card__avatar">
                    <img src={testimonial.image} alt={testimonial.name} />
                  </div>
                  <div>
                    <h3 style={{ fontFamily: 'var(--accent-font)', fontWeight: 600 }}>{testimonial.name}</h3>
                    <p className="text-muted" style={{ fontSize: '0.85rem' }}>{testimonial.detail}</p>
                  </div>
                </div>
                <p style={{ fontSize: '1.05rem', lineHeight: 1.6 }}>{testimonial.quote}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="apartments">
        <div className="section__inner">
          <div style={{ textAlign: 'center', maxWidth: '680px', margin: '0 auto' }}>
            <span className="heading-eyebrow">Residences</span>
            <h2 className="heading-highlight" style={{ marginTop: '1rem' }}>
              Suites and Penthouses Curated for Every Escape
            </h2>
            <p className="text-muted" style={{ marginTop: '1.25rem' }}>
              Discover sanctuaries layered with private terraces, bespoke service, and effortless coastal luxury.
            </p>
          </div>

          {(groups ?? []).map((group) => (
            <div key={group.tier} style={{ marginTop: '3.5rem' }}>
              <div style={{ textAlign: 'left' }}>
                <span className="heading-eyebrow">{group.tier}</span>
                <h3 className="heading-highlight" style={{ fontSize: '2rem', marginTop: '0.75rem' }}>
                  {group.tier === 'Private Suites'
                    ? 'Private Suite Collection'
                    : group.tier === 'Penthouse Collection'
                      ? 'Sky High Penthouses'
                      : group.tier === 'Deluxe Residences'
                        ? 'Deluxe Coastal Residences'
                        : group.tier}
                </h3>
              </div>
              <div className="card-grid card-grid--four" style={{ marginTop: '2rem' }}>
                {group.items.slice(0, 4).map((apartment) => (
                  <ApartmentCard key={apartment.id} apartment={apartment} />
                ))}
              </div>
            </div>
          ))}

          {loading ? (
            <p className="text-muted" style={{ textAlign: 'center', marginTop: '2rem' }}>Loading apartments...</p>
          ) : null}
        </div>
      </section>

      <section className="section section--cream" id="gallery">
        <div className="section__inner">
          <div style={{ textAlign: 'center', maxWidth: '680px', margin: '0 auto' }}>
            <span className="heading-eyebrow">Gallery</span>
            <h2 className="heading-highlight" style={{ marginTop: '1rem' }}>
              Eight Frames of Oceanfront Bliss
            </h2>
            <p className="text-muted" style={{ marginTop: '1.25rem' }}>
              Wander through infinity pools, penthouse decks, and sunset lounges that define the Shanzu skyline.
            </p>
          </div>
          <div className="gallery-grid" style={{ marginTop: '3rem' }}>
            {galleryImages.map((image) => (
              <img key={image} src={`/${image}`} alt="Shanzu gallery" />
            ))}
          </div>
          <div style={{ textAlign: 'center', marginTop: '2.5rem' }}>
            <Link className="button button--primary" to="/gallery">View Full Gallery</Link>
          </div>
        </div>
      </section>

      <section className="section" id="booking">
        <div className="section__inner">
          <div style={{ textAlign: 'center', maxWidth: '680px', margin: '0 auto' }}>
            <span className="heading-eyebrow">Reserve Your Stay</span>
            <h2 className="heading-highlight" style={{ marginTop: '1rem' }}>
              Your Villa. Your Itinerary. Your Story.
            </h2>
            <p className="text-muted" style={{ marginTop: '1.25rem' }}>
              Select your residence, choose your dates, and our concierge team will script the rest—from arrival rituals to farewell surprises.
            </p>
          </div>
          <div style={{ marginTop: '3rem', borderRadius: '32px', border: '1px solid rgba(0,46,60,0.12)', padding: '3rem', background: 'rgba(255,255,255,0.92)', boxShadow: 'var(--shadow-soft)' }}>
            <BookingForm apartments={apartments} />
          </div>
        </div>
      </section>
    </div>
  );
}





