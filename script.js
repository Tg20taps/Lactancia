/* ========== SCROLL REVEAL ========== */
function initReveal() {
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); } });
  }, { threshold: 0.12 });
  document.querySelectorAll('.reveal').forEach(el => obs.observe(el));
}

/* ========== NAVBAR SCROLL ========== */
function initNavbar() {
  const nav = document.querySelector('.navbar');
  const links = document.querySelectorAll('.nav-links a');
  const sections = document.querySelectorAll('.section');
  const progress = document.querySelector('.scroll-progress');
  const toggle = document.querySelector('.nav-toggle');
  const menu = document.querySelector('.nav-links');

  window.addEventListener('scroll', () => {
    // shadow
    nav.classList.toggle('scrolled', window.scrollY > 40);
    // progress bar
    const h = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.width = (window.scrollY / h * 100) + '%';
    // active link
    let current = '';
    sections.forEach(s => {
      if (window.scrollY >= s.offsetTop - 200) current = s.id;
    });
    links.forEach(a => {
      a.classList.toggle('active', a.getAttribute('href') === '#' + current);
    });
  });

  // mobile toggle
  if (toggle) {
    toggle.addEventListener('click', () => menu.classList.toggle('open'));
    links.forEach(a => a.addEventListener('click', () => menu.classList.remove('open')));
  }
}

/* ========== ACCORDION ========== */
function initAccordions() {
  document.querySelectorAll('.accordion-header').forEach(h => {
    h.addEventListener('click', () => {
      const item = h.parentElement;
      const wasOpen = item.classList.contains('open');
      // close all siblings
      item.parentElement.querySelectorAll('.accordion-item').forEach(i => i.classList.remove('open'));
      if (!wasOpen) item.classList.add('open');
    });
  });
}

/* ========== COUNTER ANIMATION ========== */
function initCounters() {
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting && !e.target.dataset.counted) {
        e.target.dataset.counted = 'true';
        const target = parseInt(e.target.dataset.target);
        const suffix = e.target.dataset.suffix || '';
        let current = 0;
        const step = Math.max(1, Math.floor(target / 60));
        const timer = setInterval(() => {
          current += step;
          if (current >= target) { current = target; clearInterval(timer); }
          e.target.textContent = current + suffix;
        }, 25);
      }
    });
  }, { threshold: 0.5 });
  document.querySelectorAll('.stat-number[data-target]').forEach(el => obs.observe(el));
}

/* ========== SMOOTH SCROLL ========== */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      e.preventDefault();
      const target = document.querySelector(a.getAttribute('href'));
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });
}

/* ========== INIT ========== */
document.addEventListener('DOMContentLoaded', () => {
  initReveal();
  initNavbar();
  initAccordions();
  initCounters();
  initSmoothScroll();
});
