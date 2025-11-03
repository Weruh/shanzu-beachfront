import { useCallback, useEffect, useMemo, useRef, useState } from 'react';

const AUTO_PLAY_DELAY = 5000;

export function ImageCarousel({ images = [], title }) {
  const sanitizedImages = useMemo(() => images.filter(Boolean), [images]);
  const [activeIndex, setActiveIndex] = useState(0);
  const trackRef = useRef(null);
  const intervalRef = useRef(null);

  const startAutoplay = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    if (sanitizedImages.length > 1) {
      intervalRef.current = setInterval(() => {
        setActiveIndex((current) => {
          const nextIndex = (current + 1) % sanitizedImages.length;
          return nextIndex;
        });
      }, AUTO_PLAY_DELAY);
    }
  }, [sanitizedImages.length]);

  useEffect(() => {
    setActiveIndex(0);
  }, [sanitizedImages.length]);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) {
      return;
    }
    const slide = track.children[activeIndex];
    if (slide) {
      slide.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
    }
  }, [activeIndex, sanitizedImages.length]);

  useEffect(() => {
    startAutoplay();
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    };
  }, [startAutoplay]);

  if (sanitizedImages.length === 0) {
    return null;
  }

  const goTo = (index) => {
    if (sanitizedImages.length === 0) {
      return;
    }
    setActiveIndex((current) => {
      let nextIndex = index;
      if (index < 0) {
        nextIndex = sanitizedImages.length - 1;
      } else if (index >= sanitizedImages.length) {
        nextIndex = 0;
      }
      return nextIndex;
    });
    startAutoplay();
  };

  return (
    <div className="image-carousel">
      <div className="image-carousel__viewport" ref={trackRef} role="listbox" aria-label={title}>
        {sanitizedImages.map((src, index) => (
          <div
            key={`${src}-${index}`}
            className={`image-carousel__slide${index === activeIndex ? ' image-carousel__slide--active' : ''}`}
            aria-selected={index === activeIndex}
            role="option"
          >
            <img src={`/${src}`} alt={title ?? 'Residence gallery'} loading={index === 0 ? 'eager' : 'lazy'} />
          </div>
        ))}
      </div>
      {sanitizedImages.length > 1 ? (
        <>
          <button
            type="button"
            className="image-carousel__control image-carousel__control--prev"
            onClick={() => goTo(activeIndex - 1)}
            aria-label="Previous image"
          >
            &#8592;
          </button>
          <button
            type="button"
            className="image-carousel__control image-carousel__control--next"
            onClick={() => goTo(activeIndex + 1)}
            aria-label="Next image"
          >
            &#8594;
          </button>
        </>
      ) : null}
    </div>
  );
}
