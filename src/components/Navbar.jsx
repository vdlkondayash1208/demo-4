import { useEffect, useState } from 'react';

const LINKS = [
  { href: '#features', label: 'Features' },
  { href: '#courses', label: 'Courses' },
  { href: '#gallery', label: 'Gallery' },
  { href: '#testimonials', label: 'Testimonials' },
  { href: '#contact', label: 'Contact' },
];

export default function Navbar({ active }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  // Add the solid background once the user scrolls past the hero fold.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Lock body scroll while the mobile menu is open.
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <nav className={`navbar${scrolled ? ' scrolled' : ''}`} id="navbar">
      <div className="nav-container">
        <a href="#hero" className="nav-logo" onClick={() => setOpen(false)}>
          <img src="/logo.jpg" alt="Netaji Defense Academy" className="logo-img" />
          <span className="logo-text">
            Netaji<span className="logo-sub">Defense Academy</span>
          </span>
        </a>

        <ul className={`nav-links${open ? ' open' : ''}`} id="navLinks">
          {LINKS.map((link) => {
            const isActive = active && `#${active}` === link.href;
            return (
              <li key={link.href}>
                <a
                  href={link.href}
                  className={`nav-link${isActive ? ' active' : ''}`}
                  onClick={() => setOpen(false)}
                >
                  {link.label}
                </a>
              </li>
            );
          })}
        </ul>

        <a href="#contact" className="btn-nav" onClick={() => setOpen(false)}>
          Enroll Now
        </a>

        <button
          className={`hamburger${open ? ' open' : ''}`}
          id="hamburger"
          aria-label="Toggle navigation"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>
    </nav>
  );
}
