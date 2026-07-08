import { useRef, useCallback, useState } from 'react';
import { Link } from 'react-router-dom';

const CATEGORIES = [
  {
    name: 'Indian Air Force',
    slug: 'indian-air-force',
    emblem: 'IAF',
    description: 'AFCAT, Airmen, and technical trade coaching for the Indian Air Force.',
    bg: '#2e1a0f',
    accent: '#d9754a',
  },
  {
    name: 'Indian Navy',
    slug: 'indian-navy',
    emblem: 'IN',
    description: 'SSR, AA, and Matric Recruitment coaching for the Indian Navy.',
    bg: '#0f1a2e',
    accent: '#4a90d9',
  },
  {
    name: 'Indian Coast Guard',
    slug: 'indian-coast-guard',
    emblem: 'ICG',
    description: 'Navik (DB) and Yantrik coaching for the Indian Coast Guard.',
    bg: '#0e1a1a',
    accent: '#27a2c9',
  },
  {
    name: 'Indian Army',
    slug: 'indian-army',
    emblem: 'IA',
    description: 'Technical, Clerk, GD, and Tradesman coaching for the Indian Army.',
    bg: '#1a2e10',
    accent: '#c9a227',
  },
];

export default function CourseCarousel() {
  const trackRef = useRef(null);
  const [isDragging, setIsDragging] = useState(false);
  const [dragStartX, setDragStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);

  // Duplicate for seamless loop
  const allCards = [...CATEGORIES, ...CATEGORIES, ...CATEGORIES];

  const handleDragStart = useCallback((e) => {
    setIsDragging(true);
    const x = e.type === 'touchstart' ? e.touches[0].clientX : e.clientX;
    setDragStartX(x);
    if (trackRef.current) {
      setScrollLeft(trackRef.current.scrollLeft);
      trackRef.current.style.animationPlayState = 'paused';
    }
  }, []);

  const handleDragMove = useCallback((e) => {
    if (!isDragging) return;
    const x = e.type === 'touchmove' ? e.touches[0].clientX : e.clientX;
    const walk = (dragStartX - x) * 1.5;
    if (trackRef.current) {
      trackRef.current.scrollLeft = scrollLeft + walk;
      trackRef.current.style.animationPlayState = 'paused';
    }
  }, [isDragging, dragStartX, scrollLeft]);

  const handleDragEnd = useCallback(() => {
    setIsDragging(false);
    if (trackRef.current) {
      setTimeout(() => {
        if (trackRef.current) trackRef.current.style.animationPlayState = '';
      }, 300);
    }
  }, []);

  return (
    <div className="course-carousel">
      <div className="carousel-viewport">
        <div
          className="carousel-track"
          ref={trackRef}
          onMouseEnter={() => {
            if (trackRef.current) trackRef.current.style.animationPlayState = 'paused';
          }}
          onMouseLeave={() => {
            if (trackRef.current && !isDragging) trackRef.current.style.animationPlayState = '';
          }}
          onTouchStart={handleDragStart}
          onTouchMove={handleDragMove}
          onTouchEnd={handleDragEnd}
          onMouseDown={handleDragStart}
          onMouseMove={handleDragMove}
          onMouseUp={handleDragEnd}
        >
          {allCards.map((cat, index) => (
            <Link
              to={`/courses/${cat.slug}`}
              key={`${cat.slug}-${index}`}
              className="carousel-card category-card"
              style={{
                '--card-bg': cat.bg,
                '--card-accent': cat.accent,
              }}
              onClick={(e) => {
                if (isDragging) e.preventDefault();
              }}
            >
              <div className="card-emblem-wrap" style={{ width: 64, height: 64 }}>
                <div className="card-emblem" style={{ fontSize: '0.85rem' }}>{cat.emblem}</div>
              </div>
              <div className="card-branch-line" />
              <h3 className="card-title" style={{ fontSize: '0.9rem' }}>{cat.name}</h3>
              <p className="card-desc">{cat.description}</p>
              <div className="card-arrow" style={{ opacity: 1, transform: 'translateX(0)' }}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
