// =====================================================
// MAMITAS PUB — Script
// =====================================================

// --- Nav scroll effect ----------------------------
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 60);
}, { passive: true });

// --- Mobile menu ----------------------------------
const burger = document.getElementById('burger');
const mob    = document.getElementById('mob');

burger.addEventListener('click', () => {
  mob.classList.add('open');
  document.body.style.overflow = 'hidden';
});

function closeMob() {
  mob.classList.remove('open');
  document.body.style.overflow = '';
}

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeMob();
});

// --- Scroll reveal --------------------------------
const io = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.transition = 'opacity .65s ease, transform .65s ease';
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
      io.unobserve(entry.target);
    }
  });
}, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll(
  '.beer__card, .mitem, .badge, .gitem, .review__card, .location__list li'
).forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(20px)';
  io.observe(el);
});

// --- Active nav on scroll -------------------------
const sections = document.querySelectorAll('section[id]');
window.addEventListener('scroll', () => {
  let cur = '';
  sections.forEach(s => {
    if (window.scrollY >= s.offsetTop - 110) cur = s.id;
  });
  document.querySelectorAll('.nav__links a').forEach(a => {
    a.style.color = a.getAttribute('href') === `#${cur}` ? 'var(--amber-lt)' : '';
  });
}, { passive: true });
