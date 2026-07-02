/* ════════════════════════════════════════
   SHIELD Defense Academy — script.js
════════════════════════════════════════ */

// ── 1. Navbar scroll effect ──────────────
const navbar = document.getElementById('navbar');
const onScroll = () => {
  navbar.classList.toggle('scrolled', window.scrollY > 40);
};
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

// ── 2. Mobile hamburger ──────────────────
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('navLinks');
hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('open');
  const spans = hamburger.querySelectorAll('span');
  const isOpen = navLinks.classList.contains('open');
  spans[0].style.transform = isOpen ? 'rotate(45deg) translate(5px,5px)' : '';
  spans[1].style.opacity   = isOpen ? '0' : '1';
  spans[2].style.transform = isOpen ? 'rotate(-45deg) translate(5px,-5px)' : '';
});
document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    const spans = hamburger.querySelectorAll('span');
    spans.forEach(s => { s.style.transform = ''; s.style.opacity = '1'; });
  });
});

// ── 3. Hero particles ────────────────────
(function spawnParticles() {
  const container = document.getElementById('particles');
  const count = 40;
  for (let i = 0; i < count; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    const size = Math.random() * 2 + 1;
    p.style.cssText = `
      left: ${Math.random() * 100}%;
      top: ${Math.random() * 100}%;
      width: ${size}px;
      height: ${size}px;
      --dur: ${5 + Math.random() * 8}s;
      --delay: ${Math.random() * 6}s;
      opacity: 0;
    `;
    container.appendChild(p);
  }
})();

// ── 4. Counter animation ─────────────────
function animateCounter(el) {
  const target = parseInt(el.dataset.target, 10);
  const duration = 2000;
  const start = performance.now();
  const update = (now) => {
    const elapsed = Math.min(now - start, duration);
    const eased   = 1 - Math.pow(1 - elapsed / duration, 3);
    el.textContent = Math.floor(eased * target).toLocaleString('en-IN');
    if (elapsed < duration) requestAnimationFrame(update);
  };
  requestAnimationFrame(update);
}

// ── 5. Intersection Observer (reveal + counters) ──
const revealObs = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    const el = entry.target;

    if (el.classList.contains('feature-card')) {
      const delay = (el.dataset.delay || 0) / 1000;
      el.style.setProperty('--anim-delay', `${delay}s`);
      el.classList.add('visible');
    }

    if (el.dataset.target) {
      animateCounter(el);
    }

    revealObs.unobserve(el);
  });
}, { threshold: 0.15 });

document.querySelectorAll('.feature-card').forEach(c => revealObs.observe(c));
document.querySelectorAll('.stat-num').forEach(n => revealObs.observe(n));

// ── 6. Testimonial Slider ────────────────
const track  = document.getElementById('testimonialTrack');
const dotsEl = document.getElementById('sliderDots');
const slides = track.querySelectorAll('.testimonial-slide');
let current  = 0;
let autoTimer;

// Build dots
slides.forEach((_, i) => {
  const d = document.createElement('div');
  d.className = 'dot' + (i === 0 ? ' active' : '');
  d.setAttribute('aria-label', `Go to testimonial ${i + 1}`);
  d.addEventListener('click', () => goTo(i));
  dotsEl.appendChild(d);
});

function goTo(idx) {
  const dots = dotsEl.querySelectorAll('.dot');
  dots[current].classList.remove('active');
  current = (idx + slides.length) % slides.length;
  dots[current].classList.add('active');
  track.style.transform = `translateX(-${current * 100}%)`;
  resetAuto();
}

function resetAuto() {
  clearInterval(autoTimer);
  autoTimer = setInterval(() => goTo(current + 1), 5000);
}

document.getElementById('prevBtn').addEventListener('click', () => goTo(current - 1));
document.getElementById('nextBtn').addEventListener('click', () => goTo(current + 1));

// Touch swipe support
let touchStartX = 0;
track.addEventListener('touchstart', e => { touchStartX = e.touches[0].clientX; }, { passive: true });
track.addEventListener('touchend',   e => {
  const diff = touchStartX - e.changedTouches[0].clientX;
  if (Math.abs(diff) > 50) goTo(diff > 0 ? current + 1 : current - 1);
});

resetAuto();

// ── 7. Active nav link on scroll ────────────────
const sections = document.querySelectorAll('section[id], footer[id]');
const sectionObs = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    const id = entry.target.getAttribute('id');
    document.querySelectorAll('.nav-link').forEach(link => {
      link.classList.toggle('active',
        link.getAttribute('href') === `#${id}`);
    });
  });
}, { rootMargin: '-40% 0px -55% 0px' });

sections.forEach(s => sectionObs.observe(s));

// ── 8. Smooth gallery hover tilt ─────────────────
document.querySelectorAll('.gallery-item').forEach(item => {
  item.addEventListener('mousemove', e => {
    const rect = item.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width  - 0.5;
    const y = (e.clientY - rect.top)  / rect.height - 0.5;
    item.style.transform = `perspective(600px) rotateY(${x * 6}deg) rotateX(${-y * 6}deg) scale(1.02)`;
  });
  item.addEventListener('mouseleave', () => {
    item.style.transform = '';
  });
});

// ── 9. Add active nav link style ──────────────────
const styleEl = document.createElement('style');
styleEl.textContent = `.nav-link.active { color: var(--clr-gold) !important; }
.nav-link.active::after { width: 100% !important; }`;
document.head.appendChild(styleEl);
