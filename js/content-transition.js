/* ============================================================
   OREKA — Content Transition Engine
   Navigation sans rechargement entre index.html et mentions.html
   ============================================================ */

(function () {
  'use strict';

  const router = document.getElementById('content-router');
  if (!router) return;

  const currentView = router.querySelector('.content-view');
  if (!currentView) return;

  // Ne pas activer si l'API fetch ou l'historique n'est pas disponible
  if (!window.fetch || !window.history.pushState) return;

  let isTransitioning = false;

  /* --- Récupère le contenu <main> d'une page distante --- */
  async function fetchPageContent(url) {
    const response = await fetch(url, {
      headers: { 'X-Requested-With': 'XMLHttpRequest' },
      cache: 'no-store'
    });
    if (!response.ok) throw new Error('Page introuvable');

    const html = await response.text();
    const parser = new DOMParser();
    const doc = parser.parseFromString(html, 'text/html');

    // Cherche le contenu principal dans la page distante
    const target = doc.querySelector('#content-router .content-view') || doc.querySelector('main');
    if (!target) throw new Error('Aucun contenu principal trouvé');

    const title = doc.title || document.title;
    return { content: target.cloneNode(true), title };
  }

  /* --- Applique le nouveau contenu et réinitialise les scripts --- */
  async function navigateTo(url, newTitle) {
    if (isTransitioning) return;
    isTransitioning = true;

    document.body.classList.add('content-transitioning');

    // 1. Sortie de la vue actuelle
    currentView.classList.remove('content-active');
    currentView.classList.add('content-exiting');

    await new Promise((resolve) => setTimeout(resolve, 450));

    try {
      // 2. Récupère la nouvelle page
      const { content: newContent, title } = await fetchPageContent(url);

      // 3. Remplace le contenu
      newContent.classList.add('content-active', 'content-entering');
      router.replaceChild(newContent, currentView);

      // 4. Met à jour l'URL et le titre sans rechargement
      window.history.pushState({}, newTitle, url);
      document.title = newTitle;

      // 5. Référence la nouvelle vue pour les prochaines transitions
      // On garde currentView pointant vers le nouvel élément
      // (le prochain clic récupérera le nouveau .content-view)

      // 6. Ré-initialise les scripts après l'affichage
      setTimeout(() => {
        newContent.classList.remove('content-entering');
        document.body.classList.remove('content-transitioning');

        // Déclenche l'événement pour content.js (texte, couleurs, compteur, etc.)
        window.dispatchEvent(new Event('oreka-content'));
        document.dispatchEvent(new Event('oreka-content'));

        // Ré-affiche le curseur premium si présent
        if (window.OREKA_THEME) {
          window.OREKA_THEME.refresh?.();
        }

        isTransitioning = false;
      }, 50);

    } catch (error) {
      // En cas d'échec, navigation classique (fallback)
      window.location.href = url;
    }
  }

  /* --- Intercepte les clics sur les liens internes --- */
  document.addEventListener('click', (event) => {
    const link = event.target.closest('a[href]');
    if (!link || isTransitioning) return;

    const href = link.getAttribute('href');
    if (!href) return;

    // Ignore les ancres, externes, mailto, tel, téléchargement, nouvel onglet
    if (href.startsWith('#')) return;
    if (href.startsWith('mailto:') || href.startsWith('tel:') || href.startsWith('javascript:')) return;
    if (link.target === '_blank') return;
    if (link.hasAttribute('download')) return;

    try {
      const url = new URL(href, window.location.origin);
      // Ignore si même page sans hash
      if (url.origin !== window.location.origin) return;
      if (url.pathname === window.location.pathname && !url.search) return;

      event.preventDefault();

      const title = link.textContent.trim() || document.title;
      navigateTo(url.pathname + url.search + url.hash, title);
    } catch (e) {
      // Erreur d'URL, laisse le navigateur gérer normalement
    }
  });

  /* --- Gère les boutons Précédent / Suivant du navigateur --- */
  window.addEventListener('popstate', () => {
    if (isTransitioning) return;
    navigateTo(window.location.pathname + window.location.search, document.title);
  });

})();