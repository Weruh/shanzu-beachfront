import { useMemo } from 'react';
import { useAsync } from '../hooks/useAsync.js';
import { apiClient } from '../lib/apiClient.js';

export function GalleryPage() {
  const { data: groups, loading, error } = useAsync(() => apiClient.getApartmentGroups(), []);

  const images = useMemo(() => {
    const collected = new Set();
    (groups ?? []).forEach((group) => {
      group.items.forEach((apartment) => {
        const gallery = [apartment.image, ...(apartment.gallery ?? [])];
        gallery.forEach((image) => {
          if (image) {
            collected.add(image);
          }
        });
      });
    });
    return Array.from(collected);
  }, [groups]);

  if (loading) {
    return (
      <section className="section"><div className="section__inner"><p className="text-muted">Loading gallery...</p></div></section>
    );
  }

  if (error) {
    return (
      <section className="section"><div className="section__inner"><p className="text-muted">{error.message}</p></div></section>
    );
  }

  return (
    <section className="section section--cream">
      <div className="section__inner">
        <div style={{ textAlign: 'center', maxWidth: '720px', margin: '0 auto' }}>
          <span className="heading-eyebrow">Gallery</span>
          <h1 className="heading-highlight" style={{ marginTop: '1rem' }}>
            Coastal Moments, Captured in Light
          </h1>
          <p className="text-muted" style={{ marginTop: '1.25rem' }}>
            Discover the terraces, lounges, and horizon lines that wait for you at Shanzu Beachfront Apartments.
          </p>
        </div>
        <div className="gallery-grid" style={{ marginTop: '3rem' }}>
          {images.map((image) => (
            <img key={image} src={`/${image}`} alt="Shanzu gallery" />
          ))}
        </div>
      </div>
    </section>
  );
}
