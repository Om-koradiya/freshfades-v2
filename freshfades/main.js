/* ── main.js ─────────────────────────────────────────────── */

// ── Nav scroll shadow ───────────────────────────────────────
const nav = document.querySelector('.nav');
if (nav) {
  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 20);
  });
}

// ── Active nav link ─────────────────────────────────────────
(function setActiveNav() {
  const page = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav__link').forEach(link => {
    const href = link.getAttribute('href');
    if (href === page || (page === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });
})();

// ── Hamburger / mobile menu ─────────────────────────────────
const hamburger = document.querySelector('.nav__hamburger');
const mobileMenu = document.querySelector('.nav__mobile');
if (hamburger && mobileMenu) {
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    mobileMenu.classList.toggle('open');
    document.body.style.overflow = mobileMenu.classList.contains('open') ? 'hidden' : '';
  });
  mobileMenu.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      hamburger.classList.remove('open');
      mobileMenu.classList.remove('open');
      document.body.style.overflow = '';
    });
  });
}

// ── Scroll reveal (Intersection Observer) ──────────────────
(function initReveal() {
  const els = document.querySelectorAll('.reveal');
  if (!els.length) return;
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.12 });
  els.forEach(el => io.observe(el));
})();

// ── Gallery filters + lightbox ──────────────────────────────
(function initGallery() {
  const filters = document.querySelectorAll('.gallery-filter-btn');
  const items   = document.querySelectorAll('.gallery-item');
  if (!filters.length) return;

  filters.forEach(btn => {
    btn.addEventListener('click', () => {
      filters.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const cat = btn.dataset.filter;
      items.forEach(item => {
        if (cat === 'all' || item.dataset.category === cat) {
          item.style.display = '';
        } else {
          item.style.display = 'none';
        }
      });
    });
  });

  // Lightbox
  const lb      = document.querySelector('.lightbox');
  const lbImg   = lb ? lb.querySelector('.lightbox__img') : null;
  const lbClose = lb ? lb.querySelector('.lightbox__close') : null;
  const lbPrev  = lb ? lb.querySelector('.lightbox__arrow--prev') : null;
  const lbNext  = lb ? lb.querySelector('.lightbox__arrow--next') : null;
  if (!lb || !lbImg) return;

  let currentIndex = 0;
  const galleryImgs = [];

  items.forEach((item, i) => {
    const img = item.querySelector('img');
    if (img) galleryImgs.push({ src: img.src, alt: img.alt });
    item.addEventListener('click', () => openLightbox(i));
  });

  function openLightbox(i) {
    currentIndex = i;
    lbImg.src = galleryImgs[i].src;
    lbImg.alt = galleryImgs[i].alt;
    lb.classList.add('open');
    document.body.style.overflow = 'hidden';
  }
  function closeLightbox() {
    lb.classList.remove('open');
    document.body.style.overflow = '';
  }
  function navigate(dir) {
    currentIndex = (currentIndex + dir + galleryImgs.length) % galleryImgs.length;
    lbImg.src = galleryImgs[currentIndex].src;
  }

  if (lbClose) lbClose.addEventListener('click', closeLightbox);
  if (lbPrev)  lbPrev.addEventListener('click', () => navigate(-1));
  if (lbNext)  lbNext.addEventListener('click', () => navigate(1));
  lb.addEventListener('click', e => { if (e.target === lb) closeLightbox(); });
  document.addEventListener('keydown', e => {
    if (!lb.classList.contains('open')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') navigate(-1);
    if (e.key === 'ArrowRight') navigate(1);
  });
})();

// ── Highlight today in hours table ─────────────────────────
(function highlightToday() {
  const days = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
  const today = days[new Date().getDay()];
  document.querySelectorAll('.hours-table tr').forEach(tr => {
    const td = tr.querySelector('td');
    if (td && td.textContent.trim() === today) {
      tr.classList.add('today');
    }
  });
})();

// ── Contact form submit ─────────────────────────────────────
(function initContactForm() {
  const form = document.getElementById('booking-form');
  if (!form) return;
  form.addEventListener('submit', e => {
    e.preventDefault();
    const btn = form.querySelector('.btn--primary');
    btn.textContent = 'Message Sent!';
    btn.style.background = '#22c55e';
    btn.style.borderColor = '#22c55e';
    setTimeout(() => {
      btn.textContent = 'Book Your Appointment';
      btn.style.background = '';
      btn.style.borderColor = '';
      form.reset();
    }, 3000);
  });
})();
