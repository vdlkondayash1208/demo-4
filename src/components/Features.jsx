import useScrollReveal from '../hooks/useScrollReveal.js';

// Each feature: icon (inline SVG), title, description, and a stagger delay.
const FEATURES = [
  {
    delay: 0,
    title: 'Expert Trainers',
    desc: 'Retired officers from the Indian Army, Navy, and Air Force with decades of operational experience and a passion for mentoring.',
    icon: (
      <>
        <circle cx="24" cy="14" r="8" stroke="currentColor" strokeWidth="2.5" />
        <path
          d="M8 40c0-8.837 7.163-16 16-16s16 7.163 16 16"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <path
          d="M30 20l4 4-4 4"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="36" cy="24" r="3" stroke="currentColor" strokeWidth="2" />
      </>
    ),
  },
  {
    delay: 100,
    title: 'Physical Fitness',
    desc: 'Structured PT schedules, obstacle training, swimming, cross-country runs and yoga — all under the guidance of professional fitness coaches.',
    icon: (
      <>
        <path
          d="M24 6L6 18v6l18 12 18-12v-6L24 6z"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        <path
          d="M6 24l18 12 18-12"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        <path
          d="M24 36v6"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
      </>
    ),
  },
  {
    delay: 200,
    title: 'Mock Interviews',
    desc: 'Realistic SSB interview simulations with psychological assessments, GTO tasks, and personal interviews conducted by ex-SSB board members.',
    icon: (
      <>
        <rect
          x="8"
          y="14"
          width="32"
          height="22"
          rx="3"
          stroke="currentColor"
          strokeWidth="2.5"
        />
        <path
          d="M16 26h16M16 20h10"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <path
          d="M20 36v4M28 36v4M14 40h20"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
      </>
    ),
  },
  {
    delay: 300,
    title: 'Hostel Facilities',
    desc: 'Military-standard accommodation with a disciplined environment, nutritious mess food, study halls, and 24/7 security — a complete residential experience.',
    icon: (
      <>
        <path
          d="M10 18h28v22H10z"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        <path
          d="M6 18h36M18 18V12a6 6 0 0 1 12 0v6"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <path
          d="M20 28h8M24 24v8"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
      </>
    ),
  },
];

export default function Features() {
  return (
    <section className="section features" id="features">
      <div className="container">
        <div className="section-header">
          <span className="section-tag">Why Choose Us</span>
          <h2 className="section-title">
            Built for <span className="gold">Excellence</span>
          </h2>
          <p className="section-desc">
            Every pillar of our program is designed to build not just officers, but
            leaders of character.
          </p>
        </div>

        <div className="features-grid">
          {FEATURES.map((feature) => (
            <FeatureCard key={feature.title} {...feature} />
          ))}
        </div>
      </div>
    </section>
  );
}

function FeatureCard({ delay, title, desc, icon }) {
  const [ref, visible] = useScrollReveal();
  return (
    <div
      ref={ref}
      className={`feature-card glass-card${visible ? ' visible' : ''}`}
      style={{ '--anim-delay': `${delay / 1000}s` }}
    >
      <div className="feature-icon-wrap">
        <svg
          className="feature-icon"
          viewBox="0 0 48 48"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {icon}
        </svg>
      </div>
      <h3 className="feature-title">{title}</h3>
      <p className="feature-desc">{desc}</p>
      <div className="feature-line"></div>
    </div>
  );
}
