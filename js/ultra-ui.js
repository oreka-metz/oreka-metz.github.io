/* ============================================================
   OREKA — Ultra UI Engine
   Particules canvas, parallax, split-text, compteurs animés,
   reveal au scroll, micro-interactions avancées
   ============================================================ */

(function () {
  'use strict';

  /* ============ 1. PARTICULES CANVAS (fond héro) ============ */
  function initParticles() {
    const canvas = document.getElementById('canvas-particles');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let width, height;
    let particles = [];
    const particleCount = 60;

    function resize() {
      width = canvas.width = canvas.parentElement.clientWidth || window.innerWidth;
      height = canvas.height = canvas.parentElement.clientHeight || window.innerHeight;
    }

    class Particle {
      constructor() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.vx = (Math.random() - 0.5) * 0.6;
        this.vy = (Math.random() - 0.5) * 0.6;
        this.radius = Math.random() * 3 + 1;
        this.alpha = Math.random() * 0.5 + 0.1;
        this.color = Math.random() > 0.5 ? '#0c6ebd' : '#084e8c';
      }

      update() {
        this.x += this.vx;
        this.y += this.vy;

        if (this.x < 0 || this.x > width) this.vx *= -1;
        if (this.y < 0 || this.y > height) this.vy *= -1;
      }

      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fillStyle = this.color;
        ctx.globalAlpha = this.alpha;
        ctx.fill();
      }
    }

    function initParticlesArray() {
      particles = [];
      for (let i = 0; i < particleCount; i++) particles.push(new Particle());
    }

    function animate() {
      ctx.clearRect(0, 0, width, height);
      particles.forEach((p, i) => {
        p.update();
        p.draw();
        // Lignes entre particules proches
        for (let j = i + 1; j < particles.length; j++) {
          const dx = p.x - particles[j].x;
          const dy = p.y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 120) {
            ctx.beginPath();
            ctx.strokeStyle = p.color;
            ctx.globalAlpha = 0.15 * (1 - dist / 120);
            ctx.lineWidth = 0.8;
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }
      });
      requestAnimationFrame(animate);
    }

    window.addEventListener('resize', resize);
    resize();
    initParticlesArray();
    animate();
  }

  /* ============ 2. SPLIT TEXT (lettre par lettre) ============ */
  function initSplitText() {
    const observers = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const el = entry.target;
          if (el.dataset.splitDone === 'true') return;
          const text = el.textContent.trim();
          el.innerHTML = '';
          [...text].forEach((char, i) => {
            const span = document.createElement('span');
            span.className = 'split-char';
            span.textContent === ' ' ? span.textContent = '\u00A0' : span.textContent = char;
            span.style.animationDelay = `${i * 0.06}s`;
            el.appendChild(span);
          });
          el.dataset.splitDone = 'true';
          observers.unobserve(el);
        }
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -80px 0px' });

    document.querySelectorAll('[data-split]').forEach((el) => observers.observe(el));
  }

  /* ============ 3. COMPTEURS ANIMÉS (stats) ============ */
  function initCounters() {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const el = entry.target;
          if (el.dataset.countDone === 'true') return;
          const target = parseInt(el.dataset.target, 10) || 0;
          const suffix = el.dataset.suffix || '';
          const duration = 1500;
          const start = performance.now();

          function count(now) {
            const elapsed = now - start;
            const progress = Math.min(elapsed / duration, 1);
            // Ease out cubic
            const ease = 1 - Math.pow(1 - progress, 3);
            const current = Math.floor(ease * target);
            el.textContent = current + suffix;
            if (progress < 1) requestAnimationFrame(count);
          }

          el.textContent = '0' + suffix;
          requestAnimationFrame(count);
          el.dataset.countDone = 'true';
          observer.unobserve(el);
        }
      });
    }, { threshold: 0.5 });

    document.querySelectorAll('[data-counter]').forEach((el) => observer.observe(el));
  }

  /* ============ 4. REVEAU AU SCROLL (upgrade) ============ */
  function initReveal() {
    if (!('IntersectionObserver' in window)) return;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -100px 0px' });

    document.querySelectorAll('.up-reveal').forEach((el) => observer.observe(el));
  }

  /* ============ 5. PARALLAX LÉGER (décoratif) ============ */
  function initParallax() {
    const elements = document.querySelectorAll('[data-parallax]');
    if (!elements.length) return;

    window.addEventListener('scroll', () => {
      const scrolled = window.pageYOffset;
      elements.forEach((el) => {
        const speed = parseFloat(el.dataset.parallax) || 0.15;
        const y = scrolled * speed;
        el.style.transform = `translateY(${y}px)`;
      });
    });
  }

  /* ============ 6. BOUTONS AVEC EFFET 3D + SOUND-STYLE FEEDBACK ============ */
  function initBtn3d() {
    document.querySelectorAll('.btn-3d, .btn-outline-3d').forEach((btn) => {
      btn.addEventListener('mousedown', () => {
        btn.style.transform = 'scale(0.96)';
      });
      btn.addEventListener('mouseup', () => {
        btn.style.transform = '';
      });
      btn.addEventListener('mouseleave', () => {
        btn.style.transform = '';
      });
    });
  }

  /* ============ 7. HEADER SCROLL EFFET ============ */
  function initHeaderEffects() {
    const header = document.querySelector('.site-header');
    if (!header) return;

    let lastScroll = 0;
    window.addEventListener('scroll', () => {
      const currentScroll = window.pageYOffset;
      if (currentScroll > 100) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
      lastScroll = currentScroll;
    }, { passive: true });
  }

  /* ============ INIT ============ */
  function init() {
    initParticles();
    initSplitText();
    initCounters();
    initReveal();
    initParallax();
    initBtn3d();
    initHeaderEffects();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();