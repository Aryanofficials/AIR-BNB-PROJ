(() => {
  'use strict';

  // Bootstrap form validation
  const forms = document.querySelectorAll('.needs-validation');
  Array.from(forms).forEach((form) => {
    form.addEventListener('submit', (event) => {
      if (!form.checkValidity()) {
        event.preventDefault();
        event.stopPropagation();
      }
      form.classList.add('was-validated');
    }, false);
  });

  // Navbar shadow on scroll
  const navbar = document.querySelector('.navbar');
  if (navbar) {
    const onScroll = () => {
      navbar.classList.toggle('scrolled', window.scrollY > 10);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  // Staggered scroll-reveal animations
  const revealEls = document.querySelectorAll('.reveal-on-scroll');
  if (revealEls.length > 0 && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const delay = entry.target.dataset.revealDelay || 0;
          entry.target.style.transitionDelay = `${delay}ms`;
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });

    revealEls.forEach((el, idx) => {
      el.dataset.revealDelay = String((idx % 8) * 45);
      observer.observe(el);
    });
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }

  // Auto-dismiss flash alerts
  document.querySelectorAll('.flash-alert').forEach((alertEl) => {
    setTimeout(() => {
      if (window.bootstrap && window.bootstrap.Alert) {
        const bsAlert = window.bootstrap.Alert.getOrCreateInstance(alertEl);
        bsAlert.close();
      }
    }, 4500);
  });

  // Sync active thumbnail with Bootstrap carousel on show page
  const carousel = document.getElementById('listingImagesCarousel');
  const thumbs = document.querySelectorAll('.carousel-thumb');
  if (carousel && thumbs.length > 0) {
    carousel.addEventListener('slide.bs.carousel', (e) => {
      thumbs.forEach((t, idx) => {
        t.classList.toggle('active-thumb', idx === e.to);
      });
    });
  }
})();
