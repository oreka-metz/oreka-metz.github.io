/* ============================================================
   OREKA — Premium UI Interactions
   Reveal au scroll, tilt des cartes, ripple boutons, curseur
   ============================================================ */

(function () {
  'use strict';

  /* --- 1. Reveal au scroll avec délai progressif (stagger) --- */
  function initReveal() {
    if (!('IntersectionObserver' in window)) return;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('reveal-in');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -80px 0px' });

    document.querySelectorAll('.premium-reveal').forEach((el) => {
      observer.observe(el);
    });
  }

  /* --- 2. Tilt 3D léger sur les cartes partenaires --- */
  function initTilt() {
    const cards = document.querySelectorAll('.reel-card');
    if (!cards.length) return;

    cards.forEach((card) => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        const rotateX = ((y - centerY) / centerY) * -5; // max -5deg
        const rotateY = ((x - centerX) / centerX) * 5;   // max 5deg
        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`;
      });

      card.addEventListener('mouseleave', () => {
        card.style.transform = '';
      });
    });
  }

  /* --- 3. Effet ripple au clic sur les boutons --- */
  function initRipple() {
    document.addEventListener('click', (e) => {
      const btn = e.target.closest('.btn');
      if (!btn) return;

      const rect = btn.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height);
      const x = e.clientX - rect.left - size / 2;
      const y = e.clientY - rect.top - size / 2;

      const ripple = document.createElement('span');
      ripple.className = 'btn-ripple';
      ripple.style.width = ripple.style.height = size + 'px';
      ripple.style.left = x + 'px';
      ripple.style.top = y + 'px';

      btn.appendChild(ripple);

      setTimeout(() => ripple.remove(), 600);
    });
  }

  /* --- 4. Curseur personnalisé (desktop) --- */
  function initCursor() {
    if (window.matchMedia('(min-width: 1024px) and (hover: hover)').matches === false) return;

    const cursor = document.createElement('div');
    cursor.className = 'premium-cursor';
    document.body.appendChild(cursor);

    let mouseX = 0, mouseY = 0;
    let cursorX = 0, cursorY = 0;

    document.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    });

    const hoverables = document.querySelectorAll(
      'a, button, [role="button"], .btn, .nav-link, .reel-card, .members button, .choice, input, textarea'
    );

    const toggleHover = (isHovered) => {
      if (isHovered) cursor.classList.add('hovered');
      else cursor.classList.remove('hovered');
    };

    hoverables.forEach((el) => {
      el.addEventListener('mouseenter', () => toggleHover(true));
      el.addEventListener('mouseleave', () => toggleHover(false));
    });

    function animate() {
      const distX = mouseX - cursorX;
      const distY = mouseY - cursorY;
      cursorX += distX * 0.15;
      cursorY += distY * 0.15;
      cursor.style.left = cursorX + 'px';
      cursor.style.top = cursorY + 'px';
      requestAnimationFrame(animate);
    }

    animate();
  }

  /* --- 5. Header scrolled (ombre au scroll) --- */
  function initHeaderScroll() {
    const header = document.querySelector('.site-header');
    if (!header) return;

    window.addEventListener('scroll', () => {
      if (window.scrollY > 40) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
    });
  }

  /* --- Initialisation --- */
  document.addEventListener('DOMContentLoaded', () => {
    initReveal();
    initTilt();
    initRipple();
    initCursor();
    initHeaderScroll();
  });

})();