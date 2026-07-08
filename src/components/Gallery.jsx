import { useRef } from 'react';

const GALLERY = [
  {
    src: '/gallery1.png',
    alt: 'Cadets performing physical training',
    caption: 'Morning Physical Training',
    className: 'gallery-large',
  },
  {
    src: '/gallery2.png',
    alt: 'Mock SSB interview session',
    caption: 'Mock SSB Interview',
  },
  {
    src: '/gallery3.png',
    alt: 'Cadets on parade ground',
    caption: 'Passing Out Parade',
  },
  {
    src: '/gallery4.png',
    alt: 'Cadets in classroom strategy session',
    caption: 'Strategic Classroom Sessions',
    className: 'gallery-wide',
  },
  {
    src: '/gallery5.png',
    alt: 'Cadets fitness assessment on track',
    caption: 'Fitness Assessment',
  },
];

export default function Gallery() {
  return (
    <section className="section gallery" id="gallery">
      <div className="container">
        <div className="section-header">
          <span className="section-tag">Life at Netaji</span>
          <h2 className="section-title">
            Inside the <span className="gold">Academy</span>
          </h2>
          <p className="section-desc">
            A glimpse of discipline, dedication and brotherhood within our walls.
          </p>
        </div>

        <div className="gallery-grid">
          {GALLERY.map((item) => (
            <GalleryItem key={item.src} {...item} />
          ))}
        </div>
      </div>
    </section>
  );
}

function GalleryItem({ src, alt, caption, className = '' }) {
  const ref = useRef(null);

  // Subtle 3D tilt that follows the cursor (port of the original mousemove handler).
  const handleMouseMove = (e) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    el.style.transform = `perspective(600px) rotateY(${x * 6}deg) rotateX(${-y * 6}deg) scale(1.02)`;
  };

  const handleMouseLeave = () => {
    const el = ref.current;
    if (el) el.style.transform = '';
  };

  return (
    <div
      ref={ref}
      className={`gallery-item${className ? ' ' + className : ''}`}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <img src={src} alt={alt} loading="lazy" />
      <div className="gallery-overlay">
        <span className="gallery-caption">{caption}</span>
      </div>
    </div>
  );
}
