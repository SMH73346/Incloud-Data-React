import { useCallback, useEffect, useRef, useState } from 'react';
import Background from './Background.jsx';
import Button from './Button.jsx';

const INTERVAL = 5000;

/** Full-screen cross-fading carousel (Ark "ff-slider carousel-fade"), autoplay, swipe and keyboard support. */
export default function PartnerSlider({ slides }) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchX = useRef(null);

  const go = useCallback((dir) => setActive((i) => (i + dir + slides.length) % slides.length), [slides.length]);

  useEffect(() => {
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (paused || reduce) return undefined;
    const t = setInterval(() => go(1), INTERVAL);
    return () => clearInterval(t);
  }, [paused, go]);

  return (
    <div
      className="partner-slider"
      role="region"
      aria-roledescription="carousel"
      aria-label="Our partners"
      tabIndex={0}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight') go(1);
        if (e.key === 'ArrowLeft') go(-1);
      }}
      onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (touchX.current == null) return;
        const dx = e.changedTouches[0].clientX - touchX.current;
        if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
        touchX.current = null;
      }}
    >
      {slides.map((s, i) => (
        <div
          key={s.url}
          className={`partner-slide${i === active ? ' active' : ''}`}
          aria-hidden={i !== active}
          aria-roledescription="slide"
          aria-label={`${i + 1} of ${slides.length}: ${s.name}`}
        >
          <Background color="#222222" image={s.image} position="center center" />
          <div className="partner-slide-content">
            <Button href={s.url} variant="solid-invert" size="md" tabIndex={i === active ? 0 : -1}>
              View Website
            </Button>
          </div>
        </div>
      ))}
    </div>
  );
}
