// ===================== Anjali Artist — Interactions =====================

document.addEventListener('DOMContentLoaded', () => {
  initHeaderScroll();
  initMobileNav();
  initRevealAnimations();
  initTestimonialCarousel();
  initGalleryLightbox();
  initGalleryFilters();
  initBookingForm();
});

/* Header background changes on scroll */
function initHeaderScroll() {
  const header = document.getElementById('siteHeader');
  if (!header) return;
  const isGalleryPage = header.classList.contains('scrolled') && !document.getElementById('home');

  const onScroll = () => {
    if (window.scrollY > 40) {
      header.classList.add('scrolled');
    } else if (!isGalleryPage) {
      header.classList.remove('scrolled');
    }
  };
  window.addEventListener('scroll', onScroll);
  onScroll();
}

/* Mobile hamburger nav */
function initMobileNav() {
  const toggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');
  if (!toggle || !navLinks) return;

  toggle.addEventListener('click', () => {
    document.body.classList.toggle('menu-open');
  });

  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => document.body.classList.remove('menu-open'));
  });
}

/* Scroll reveal using IntersectionObserver */
function initRevealAnimations() {
  const items = document.querySelectorAll('.reveal');
  if (!items.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  items.forEach(item => observer.observe(item));
}

/* Testimonial auto-rotating carousel */
function initTestimonialCarousel() {
  const cards = document.querySelectorAll('.testimonial-card');
  const dots = document.querySelectorAll('.testimonial-dot');
  if (!cards.length) return;

  let current = 0;
  let timer;

  const show = (index) => {
    cards.forEach(c => c.classList.remove('active'));
    dots.forEach(d => d.classList.remove('active'));
    cards[index].classList.add('active');
    dots[index] && dots[index].classList.add('active');
    current = index;
  };

  const next = () => show((current + 1) % cards.length);

  const startTimer = () => {
    clearInterval(timer);
    timer = setInterval(next, 5000);
  };

  dots.forEach((dot, i) => {
    dot.addEventListener('click', () => { show(i); startTimer(); });
  });

  startTimer();
}

/* Lightbox for gallery images */
function initGalleryLightbox() {
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxCaption = document.getElementById('lightboxCaption');
  const closeBtn = document.getElementById('lightboxClose');
  const items = document.querySelectorAll('[data-lightbox]');
  if (!lightbox || !items.length) return;

  items.forEach(item => {
    item.addEventListener('click', () => {
      lightboxImg.src = item.dataset.img;
      lightboxImg.alt = item.dataset.name || '';
      lightboxCaption.textContent = `${item.dataset.tag || ''} — ${item.dataset.name || ''}`;
      lightbox.classList.add('open');
    });
  });

  const close = () => lightbox.classList.remove('open');
  closeBtn && closeBtn.addEventListener('click', close);
  lightbox.addEventListener('click', (e) => { if (e.target === lightbox) close(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });
}

/* Gallery category filters (gallery.html) */
function initGalleryFilters() {
  const buttons = document.querySelectorAll('.filter-btn');
  const items = document.querySelectorAll('#galleryGrid .gallery-item');
  if (!buttons.length || !items.length) return;

  buttons.forEach(btn => {
    btn.addEventListener('click', () => {
      buttons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.dataset.filter;

      items.forEach(item => {
        const match = filter === 'all' || item.dataset.category === filter;
        item.style.display = match ? '' : 'none';
      });
    });
  });
}

/* Booking form -> pre-filled WhatsApp message */
function initBookingForm() {
  const form = document.getElementById('bookingForm');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('name').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const occasion = document.getElementById('occasion').value;
    const date = document.getElementById('date').value;
    const city = document.getElementById('city').value.trim();
    const message = document.getElementById('message').value.trim();

    const lines = [
      `Namaste Anjali, main ${name} hoon.`,
      `Occasion: ${occasion}`,
      date ? `Date: ${date}` : null,
      city ? `City: ${city}` : null,
      `Contact: ${phone}`,
      message ? `Message: ${message}` : null,
    ].filter(Boolean);

    const text = encodeURIComponent(lines.join('\n'));
    const whatsappNumber = '919800000000';
    window.open(`https://wa.me/${whatsappNumber}?text=${text}`, '_blank');
  });
}
