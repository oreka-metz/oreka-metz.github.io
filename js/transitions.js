/* ============================================================
   OREKA — Page Loader & Transitions
   ============================================================ */

(function () {
  'use strict';

  const loader = document.getElementById('page-loader');
  if (!loader) return;

  const body = document.body;

  /* --- 1. Chargement initial --- */
  function initLoader() {
    // Marque le body comme en chargement pour masquer le contenu
    body.classList.add('page-loading');

    // Petit délai pour laisser l'animation de remplissage se voir
    setTimeout(() => {
      loader.classList.add('fade-out');
      body.classList.remove('page-loading');

      // Nettoyage du DOM après la transition
      setTimeout(() => {
        loader.remove();
      }, 700);
    }, 1400);
  }

  /* --- 2. Transitions entre pages (liens internes) --- */
  function setupLinkTransitions() {
    document.addEventListener('click', (event) => {
      const link = event.target.closest('a[href]');
      if (!link) return;

      const href = link.getAttribute('href');

      // Ignorer :
      // - liens externes (autre domaine)
      // - ancres (#)
      // - mailto / tel / javascript
      // - target="_blank"
      // - downloads
      if (!href) return;
      if (href.startsWith('#')) return;
      if (href.startsWith('mailto:') || href.startsWith('tel:') || href.startsWith('javascript:')) return;
      if (link.target === '_blank') return;
      if (link.hasAttribute('download')) return;

      try {
        const url = new URL(href, window.location.origin);
        if (url.origin !== window.location.origin) return;
      } catch (e) {
        return;
      }

      // Empêche la navigation immédiate
      event.preventDefault();

      // Lance l'animation de sortie
      loader.classList.remove('fade-out');
      loader.classList.add('page-exiting');
      body.classList.add('page-loading');

      // Après l'animation, on navigue
      setTimeout(() => {
        window.location.href = href;
      }, 500);
    });
  }

  /* --- Lancement --- */
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
      initLoader();
      setupLinkTransitions();
    });
  } else {
    initLoader();
    setupLinkTransitions();
  }

})();