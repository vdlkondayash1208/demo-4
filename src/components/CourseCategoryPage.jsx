import { useParams, Link } from 'react-router-dom';

const CATEGORIES = {
  'indian-air-force': {
    name: 'Indian Air Force',
    emblem: 'IAF',
    icon: '✈️',
    description: 'Join the Indian Air Force and serve the nation in the skies. Comprehensive coaching for all Air Force entry schemes.',
    courses: [
      { name: 'Technical', slug: 'technical', emblem: 'AFT', desc: 'Technical branch entry for engineering and technical roles in the IAF.' },
      { name: 'Non-Technical', slug: 'non-technical', emblem: 'AFN', desc: 'Administration, logistics, and ground duty branch opportunities.' },
      { name: 'Air Garud Police', slug: 'air-garud-police', emblem: 'GAR', desc: 'Specialized Garud commando force and security wing training.' },
    ],
  },
  'indian-navy': {
    name: 'Indian Navy',
    emblem: 'IN',
    icon: '⚓',
    description: 'Defend India\'s maritime borders with a career in the Indian Navy. Expert coaching for all naval recruitment exams.',
    courses: [
      { name: 'AA (Artificer Apprentice)', slug: 'aa', emblem: 'NAV', desc: 'Technical training for engine room and mechanical roles in the Navy.' },
      { name: 'SSR (Senior Secondary Recruit)', slug: 'ssr', emblem: 'SSR', desc: 'Entry for 10+2 candidates into various naval branches.' },
      { name: 'Matric Recruitment (MR)', slug: 'mr', emblem: 'MR', desc: 'Entry-level positions for matriculate candidates.' },
    ],
  },
  'indian-coast-guard': {
    name: 'Indian Coast Guard',
    emblem: 'ICG',
    icon: '🚢',
    description: 'Protect India\'s coastline with a career in the Indian Coast Guard. Specialized coaching for Coast Guard entries.',
    courses: [
      { name: 'Navik (DB)', slug: 'navik-db', emblem: 'CGD', desc: 'Domestic Branch entry for general duties in the Coast Guard.' },
      { name: 'Yantrik', slug: 'yantrik', emblem: 'CGY', desc: 'Technical branch entry for engineering roles in the Coast Guard.' },
    ],
  },
  'indian-army': {
    name: 'Indian Army',
    emblem: 'IA',
    icon: '🛡️',
    description: 'Serve the nation\'s largest defence force. Comprehensive preparation for all Indian Army recruitment exams.',
    courses: [
      { name: 'Technical', slug: 'technical', emblem: 'IAT', desc: 'Technical entry for science background candidates into the Army.' },
      { name: 'Clerk / Store Keeper', slug: 'clerk-store-keeper', emblem: 'CLK', desc: 'Clerical and storekeeping roles across Army establishments.' },
      { name: 'General Duty', slug: 'general-duty', emblem: 'GD', desc: 'General Duty soldier recruitment for combat and support roles.' },
      { name: 'Tradesman', slug: 'tradesman', emblem: 'TRD', desc: 'Skilled tradesman positions in various Army trade roles.' },
    ],
  },
};

export default function CourseCategoryPage() {
  const { category } = useParams();
  const cat = CATEGORIES[category];

  if (!cat) {
    return (
      <div className="course-page section" style={{ minHeight: '60vh', display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: '20px' }}>
        <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '2rem' }}>Category Not Found</h2>
        <p style={{ color: 'var(--clr-white-50)' }}>This course category doesn't exist.</p>
        <Link to="/" className="btn-primary">Back to Home</Link>
      </div>
    );
  }

  return (
    <div className="course-page section" style={{ paddingTop: '120px' }}>
      <div className="container">
        {/* Breadcrumb */}
        <div className="cat-breadcrumb">
          <Link to="/" className="cat-breadcrumb-link">Home</Link>
          <span className="cat-breadcrumb-sep">/</span>
          <span className="cat-breadcrumb-current">{cat.name}</span>
        </div>

        {/* Category hero */}
        <div className="cat-hero">
          <div className="cat-emblem">{cat.emblem}</div>
          <h1 className="cat-title">{cat.name}</h1>
          <p className="cat-desc">{cat.description}</p>
        </div>

        {/* Course grid */}
        <div className="cat-courses-grid">
          {cat.courses.map((course) => {
            const colors = [
              { bg: '#1a2e10', accent: '#c9a227' },
              { bg: '#2e1a0f', accent: '#d9754a' },
              { bg: '#0f1a2e', accent: '#4a90d9' },
              { bg: '#0e1a1a', accent: '#27a2c9' },
            ];
            const c = colors[cat.courses.indexOf(course) % colors.length];
            return (
              <Link
                key={course.slug}
                to={`/courses/${category}/${course.slug}`}
                className="cat-course-card"
                style={{ '--card-bg': c.bg, '--card-accent': c.accent }}
              >
                <div className="cat-course-emblem-wrap">
                  <span className="cat-course-emblem">{course.emblem}</span>
                </div>
                <h3 className="cat-course-name">{course.name}</h3>
                <p className="cat-course-desc">{course.desc}</p>
                <div className="cat-course-arrow">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
