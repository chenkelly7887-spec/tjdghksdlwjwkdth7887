// Scroll-triggered reveal — pops product cards in dramatically as they enter view
const io = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (e.isIntersecting) {
      e.target.classList.add('is-in');
      io.unobserve(e.target);
    }
  });
}, { threshold: 0.15, rootMargin: '0px 0px -60px 0px' });

document.querySelectorAll('.pop, .reveal, .burst').forEach((el) => io.observe(el));

// Subtle parallax on the hero floating ACs based on cursor position
const hero = document.querySelector('.hero');
const floats = document.querySelectorAll('.float');
if (hero && floats.length) {
  hero.addEventListener('mousemove', (ev) => {
    const r = hero.getBoundingClientRect();
    const dx = (ev.clientX - r.width / 2) / r.width;
    const dy = (ev.clientY - r.height / 2) / r.height;
    floats.forEach((f, i) => {
      const depth = (i + 1) * 14;
      f.style.translate = `${dx * depth}px ${dy * depth}px`;
    });
  });
  hero.addEventListener('mouseleave', () => {
    floats.forEach((f) => (f.style.translate = '0 0'));
  });
}

// Make the hero title characters react to scroll
const lines = document.querySelectorAll('.hero__title .line');
window.addEventListener('scroll', () => {
  const y = window.scrollY;
  lines.forEach((l, i) => {
    l.style.transform = `translateY(${-y * (0.15 + i * 0.05)}px)`;
  });
}, { passive: true });
