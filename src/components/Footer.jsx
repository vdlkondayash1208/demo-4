const QUICK_LINKS = [
  { href: '#features', label: 'Why Netaji' },
  { href: '#courses', label: 'All Courses' },
  { href: '#gallery', label: 'Academy Life' },
  { href: '#testimonials', label: 'Success Stories' },
  { href: '#', label: 'Admission Process' },
  { href: '#', label: 'Scholarship Info' },
];

const COURSE_LINKS = [
  { href: '#course-nda', label: 'NDA Coaching' },
  { href: '#course-cds', label: 'CDS Coaching' },
  { href: '#course-agniveer', label: 'Agniveer' },
  { href: '#course-airforce', label: 'Air Force (AFCAT)' },
  { href: '#course-navy', label: 'Navy' },
  { href: '#', label: 'SSB Interview Prep' },
];

export default function Footer() {
  return (
    <footer className="footer" id="contact">
      <div className="footer-top">
        <div className="container footer-grid">
          {/* Brand + social */}
          <div className="footer-brand">
            <a href="#hero" className="nav-logo footer-logo">
              <span className="logo-icon">⬡</span>
              <span className="logo-text">
                Netaji<span className="logo-sub">Defense Academy</span>
              </span>
            </a>
            <p className="footer-tagline">
              Forging tomorrow's officers with today's discipline. Your uniform.
              Your destiny.
            </p>
            <div className="footer-social">
              <a href="#" className="social-btn" aria-label="Facebook" id="fb-link">
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                </svg>
              </a>
              <a href="#" className="social-btn" aria-label="Instagram" id="ig-link">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="2" y="2" width="20" height="20" rx="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                </svg>
              </a>
              <a href="#" className="social-btn" aria-label="YouTube" id="yt-link">
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.95C18.88 4 12 4 12 4s-6.88 0-8.59.47A2.78 2.78 0 0 0 1.46 6.42 29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58 2.78 2.78 0 0 0 1.95 1.95C5.12 20 12 20 12 20s6.88 0 8.59-.47a2.78 2.78 0 0 0 1.95-1.95A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z" />
                  <polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" fill="#1a2e0f" />
                </svg>
              </a>
              <a href="#" className="social-btn" aria-label="Twitter/X" id="tw-link">
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Quick links */}
          <div className="footer-col">
            <h4 className="footer-col-title">Quick Links</h4>
            <ul className="footer-links">
              {QUICK_LINKS.map((link) => (
                <li key={link.label}>
                  <a href={link.href}>{link.label}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Course links */}
          <div className="footer-col">
            <h4 className="footer-col-title">Our Courses</h4>
            <ul className="footer-links">
              {COURSE_LINKS.map((link) => (
                <li key={link.label}>
                  <a href={link.href}>{link.label}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="footer-col footer-contact-col">
            <h4 className="footer-col-title">Contact Us</h4>
            <address className="footer-address">
              <div className="contact-item" id="address-item">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
                <span>
                  48-B, Defence Colony Road
                  <br />
                  Allahabad, UP – 211001
                </span>
              </div>
              <div className="contact-item" id="phone-item">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.62 3.38 2 2 0 0 1 3.6 1.22h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L7.91 8.8a16 16 0 0 0 6 6l.54-.54a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 21 16.92z" />
                </svg>
                <span>
                  +91 98765 43210
                  <br />
                  +91 70123 45678
                </span>
              </div>
              <div className="contact-item" id="email-item">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                  <polyline points="22,6 12,13 2,6" />
                </svg>
                <span>admissions@shielddefence.in</span>
              </div>
            </address>
            <a
              href="mailto:admissions@shielddefence.in"
              className="btn-primary btn-sm"
              id="emailBtn"
            >
              Send Enquiry
            </a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container footer-bottom-inner">
          <p className="footer-copy">
            © 2024 Netaji Defense Academy. All rights reserved.
          </p>
          <div className="footer-bottom-links">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
            <a href="#">Refund Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
