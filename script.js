/* ==========================================================================
   ANUPAM KISLAY — INTERACTION SCRIPT
   Progress bar, sticky header, mobile menu, active nav, filters, reveal
   ========================================================================== */

(function () {
  const header = document.getElementById('siteHeader');
  const progress = document.getElementById('scrollProgress');
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mobileNav = document.getElementById('mobileNav');
  const mobileLinks = Array.from(document.querySelectorAll('.mobile-nav-link'));
  const navLinks = Array.from(document.querySelectorAll('.nav-links a[data-nav]'));
  const sections = Array.from(document.querySelectorAll('section[id]'));

  // 1. Sticky Header + Scroll Progress
  function onScroll() {
    if (header) header.classList.toggle('is-scrolled', window.scrollY > 24);
    if (progress) {
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      const ratio = max > 0 ? window.scrollY / max : 0;
      progress.style.width = Math.min(ratio * 100, 100) + '%';
    }
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  onScroll();

  // 2. Mobile Menu Toggle
  function setMobileMenu(open) {
    if (!mobileMenuBtn || !mobileNav) return;
    mobileMenuBtn.classList.toggle('is-open', open);
    mobileMenuBtn.setAttribute('aria-expanded', String(open));
    mobileNav.classList.toggle('is-open', open);
    mobileNav.setAttribute('aria-hidden', String(!open));
  }

  if (mobileMenuBtn && mobileNav) {
    mobileMenuBtn.addEventListener('click', () => {
      setMobileMenu(!mobileNav.classList.contains('is-open'));
    });

    mobileLinks.forEach((link) => {
      link.addEventListener('click', () => setMobileMenu(false));
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && mobileNav.classList.contains('is-open')) {
        setMobileMenu(false);
      }
    });
  }

  // 3. Active Navigation Tracking
  if ('IntersectionObserver' in window && navLinks.length && sections.length) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute('id');
            navLinks.forEach((link) => {
              link.classList.toggle('is-active', link.getAttribute('data-nav') === id);
            });
          }
        });
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: 0.01 }
    );
    sections.forEach((s) => observer.observe(s));
  }

  // 4. Scroll Reveal (safe for fast anchor jumps)
  const reveals = Array.from(document.querySelectorAll('.reveal'));
  function revealVisibleOrAbove() {
    const cutoff = window.innerHeight * 0.96;
    reveals.forEach((el) => {
      if (!el.classList.contains('is-visible')) {
        const rect = el.getBoundingClientRect();
        if (rect.top <= cutoff) el.classList.add('is-visible');
      }
    });
  }

  if ('IntersectionObserver' in window && reveals.length) {
    const revealObs = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting || entry.boundingClientRect.top < window.innerHeight) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.02 }
    );
    reveals.forEach((el) => revealObs.observe(el));
    window.addEventListener('scroll', revealVisibleOrAbove, { passive: true });
    revealVisibleOrAbove();
  } else {
    reveals.forEach((el) => el.classList.add('is-visible'));
  }

  // 5. Work Filter Pills
  const filterPills = Array.from(document.querySelectorAll('.filter-pill'));
  const workCards = Array.from(document.querySelectorAll('.work-card'));

  filterPills.forEach((pill) => {
    pill.addEventListener('click', () => {
      const target = pill.getAttribute('data-filter');
      filterPills.forEach((p) => {
        const active = p === pill;
        p.classList.toggle('is-active', active);
        p.setAttribute('aria-selected', String(active));
      });

      workCards.forEach((card) => {
        const cat = card.getAttribute('data-category');
        const show = target === 'all' || cat === target;
        card.classList.toggle('is-hidden', !show);
      });
    });
  });
})();
