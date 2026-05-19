/* ================================================================
   JN CUSTOM FABRICATION — MAIN JAVASCRIPT
   ================================================================ */

document.addEventListener('DOMContentLoaded', function () {

  /* ── Navbar: shrink on scroll ─────────────────────────────── */
  const nav = document.getElementById('mainNav');
  if (nav) {
    const handleScroll = () => nav.classList.toggle('scrolled', window.scrollY > 50);
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
  }

  /* ── Navbar: highlight active page link ───────────────────── */
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('#mainNav .nav-link').forEach(function (link) {
    const href = link.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });

  /* ── Gallery: category filter ─────────────────────────────── */
  const filterBtns   = document.querySelectorAll('.gallery-filter-btn');
  const galleryItems = document.querySelectorAll('.gallery-item');

  filterBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      filterBtns.forEach(function (b) { b.classList.remove('active'); });
      this.classList.add('active');

      const filter = this.dataset.filter;
      galleryItems.forEach(function (item) {
        const show = filter === 'all' || item.dataset.category === filter;
        item.style.display = show ? '' : 'none';
      });
    });
  });

  /* ── Lightbox ─────────────────────────────────────────────── */
  const lightbox    = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxCap = document.getElementById('lightboxCaption');

  if (lightbox && lightboxImg) {
    let currentIndex = 0;

    function getVisible() {
      return Array.from(galleryItems).filter(function (i) {
        return i.style.display !== 'none';
      });
    }

    function openLightbox(index) {
      const items = getVisible();
      currentIndex = index;
      const item = items[currentIndex];
      if (!item) return;
      lightboxImg.src = item.querySelector('img').src;
      if (lightboxCap) lightboxCap.textContent = item.dataset.caption || '';
      lightbox.classList.add('active');
      document.body.style.overflow = 'hidden';
    }

    function closeLightbox() {
      lightbox.classList.remove('active');
      lightboxImg.src = '';
      document.body.style.overflow = '';
    }

    function navigate(direction) {
      const items = getVisible();
      currentIndex = (currentIndex + direction + items.length) % items.length;
      const item = items[currentIndex];
      if (!item) return;
      lightboxImg.src = item.querySelector('img').src;
      if (lightboxCap) lightboxCap.textContent = item.dataset.caption || '';
    }

    // Attach click to gallery items — use the visible-list index
    galleryItems.forEach(function (item) {
      item.addEventListener('click', function () {
        const visibleArr = getVisible();
        const idx = visibleArr.indexOf(item);
        if (idx !== -1) openLightbox(idx);
      });
    });

    const closeBtn = document.getElementById('lightboxClose');
    const prevBtn  = document.getElementById('lightboxPrev');
    const nextBtn  = document.getElementById('lightboxNext');

    if (closeBtn) closeBtn.addEventListener('click', closeLightbox);
    if (prevBtn)  prevBtn.addEventListener('click', function () { navigate(-1); });
    if (nextBtn)  nextBtn.addEventListener('click', function () { navigate(1); });

    lightbox.addEventListener('click', function (e) {
      if (e.target === lightbox) closeLightbox();
    });

    document.addEventListener('keydown', function (e) {
      if (!lightbox.classList.contains('active')) return;
      if (e.key === 'Escape')     closeLightbox();
      if (e.key === 'ArrowLeft')  navigate(-1);
      if (e.key === 'ArrowRight') navigate(1);
    });
  }

  /* ── Contact form: client-side validation ─────────────────── */
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();
      let valid = true;

      // Clear previous invalid states
      contactForm.querySelectorAll('.form-control, .form-select').forEach(function (el) {
        el.classList.remove('is-invalid');
      });

      const nameField    = document.getElementById('fname');
      const emailField   = document.getElementById('femail');
      const messageField = document.getElementById('fmessage');
      const emailRegex   = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (!nameField.value.trim()) {
        nameField.classList.add('is-invalid');
        valid = false;
      }

      if (!emailField.value.trim() || !emailRegex.test(emailField.value.trim())) {
        emailField.classList.add('is-invalid');
        valid = false;
      }

      if (!messageField.value.trim()) {
        messageField.classList.add('is-invalid');
        valid = false;
      }

      if (valid) {
        contactForm.reset();
        const successMsg = document.getElementById('formSuccess');
        if (successMsg) {
          successMsg.style.display = 'block';
          setTimeout(function () { successMsg.style.display = 'none'; }, 5000);
        }
      }
    });
  }

});
