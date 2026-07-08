import { useCallback, useEffect, useRef, useState } from 'react';

const TESTIMONIALS = [
  {
    text: 'Netaji Academy transformed me from a civilian into an officer. The structured training, mock SSBs, and the discipline instilled here were the cornerstone of my selection into the Indian Army.',
    initials: 'RS',
    name: 'Lt. Rajveer Singh',
    role: 'Indian Army · NDA 148th Course',
  },
  {
    text: 'The physical training modules here are unmatched. I cleared my CPSS and AIB in the first attempt. The Air Force wing coaching is second to none in the country. Proud AFCAT topper!',
    initials: 'PK',
    name: 'Fg. Off. Priya Kaur',
    role: 'Indian Air Force · Flying Branch',
  },
  {
    text: 'I joined Netaji after two failed SSB attempts. Their personalized coaching, psychological training, and the confidence they built in me helped me crack it on the third try. Forever grateful.',
    initials: 'AM',
    name: 'Sub-Lt. Aryan Mehta',
    role: 'Indian Navy · Executive Branch',
  },
  {
    text: "As a CDS aspirant, I needed more than just exam coaching. Netaji gave me the complete package — academics, personality development, and military bearing. IMA is now my home. Thank you!",
    initials: 'VR',
    name: '2Lt. Vaibhav Rao',
    role: 'Indian Military Academy · IMA 161st',
  },
];

const AUTOPLAY_MS = 5000;
const SWIPE_THRESHOLD = 50;

export default function Testimonials() {
  const [current, setCurrent] = useState(0);
  const trackRef = useRef(null);
  const touchStartX = useRef(0);

  const goTo = useCallback((idx) => {
    setCurrent((prev) => (idx + TESTIMONIALS.length) % TESTIMONIALS.length);
  }, []);

  const next = useCallback(() => goTo(current + 1), [current, goTo]);
  const prev = useCallback(() => goTo(current - 1), [current, goTo]);

  // Autoplay — restart the 5s timer whenever the slide changes.
  useEffect(() => {
    const timer = setInterval(next, AUTOPLAY_MS);
    return () => clearInterval(timer);
  }, [next]);

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    const diff = touchStartX.current - e.changedTouches[0].clientX;
    if (Math.abs(diff) > SWIPE_THRESHOLD) {
      goTo(diff > 0 ? current + 1 : current - 1);
    }
  };

  return (
    <section className="section testimonials" id="testimonials">
      <div className="container">
        <div className="section-header">
          <span className="section-tag">Alumni Speak</span>
          <h2 className="section-title">
            Words of <span className="gold">Honor</span>
          </h2>
          <p className="section-desc">
            Hear from the officers who began their journey here.
          </p>
        </div>

        <div className="testimonial-slider" id="testimonialSlider">
          <div
            className="testimonial-track"
            id="testimonialTrack"
            ref={trackRef}
            style={{ transform: `translateX(-${current * 100}%)` }}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          >
            {TESTIMONIALS.map((t) => (
              <div className="testimonial-slide" key={t.name}>
                <div className="testimonial-card glass-card">
                  <div className="quote-icon">&ldquo;</div>
                  <p className="testimonial-text">{t.text}</p>
                  <div className="testimonial-author">
                    <div className="author-avatar">{t.initials}</div>
                    <div className="author-info">
                      <span className="author-name">{t.name}</span>
                      <span className="author-role">{t.role}</span>
                    </div>
                    <div className="author-stars">★★★★★</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="slider-controls">
          <button
            className="slider-btn"
            id="prevBtn"
            aria-label="Previous testimonial"
            onClick={prev}
          >
            <svg viewBox="0 0 24 24" fill="none">
              <path
                d="M15 18l-6-6 6-6"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>

          <div className="slider-dots" id="sliderDots">
            {TESTIMONIALS.map((_, i) => (
              <button
                key={i}
                className={`dot${i === current ? ' active' : ''}`}
                aria-label={`Go to testimonial ${i + 1}`}
                onClick={() => goTo(i)}
              />
            ))}
          </div>

          <button
            className="slider-btn"
            id="nextBtn"
            aria-label="Next testimonial"
            onClick={next}
          >
            <svg viewBox="0 0 24 24" fill="none">
              <path
                d="M9 18l6-6-6-6"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}
