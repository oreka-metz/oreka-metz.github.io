/**
 * OREKA Auto-Theme by Season (Hémisphère Nord)
 * Inclure APRÈS theme-manager.js si souhaité
 */
(function () {
  'use strict';

  const SEASONS = [
    { id: 'spring', start: [2, 20], name: 'Printemps' },   // 20 mars
    { id: 'summer', start: [5, 21], name: 'Été' },         // 21 juin
    { id: 'autumn', start: [8, 23], name: 'Automne' },     // 23 sept
    { id: 'winter', start: [11, 21], name: 'Hiver' }       // 21 déc
  ];

  function getSeason(date = new Date()) {
    const month = date.getMonth(); // 0-11
    const day = date.getDate();
    for (let i = SEASONS.length - 1; i >= 0; i--) {
      const [sm, sd] = SEASONS[i].start;
      if (month > sm || (month === sm && day >= sd)) return SEASONS[i].id;
    }
    return 'winter';
  }

  function getNextTransition() {
    const now = new Date();
    const year = now.getFullYear();
    for (const s of SEASONS) {
      const d = new Date(year, s.start[0], s.start[1]);
      if (d > now) return { season: s.id, date: d };
    }
    return { season: 'spring', date: new Date(year + 1, 2, 20) };
  }

  async function tryAutoTheme() {
    // Attendre theme-manager
    await new Promise(resolve => {
      if (window.OREKA_THEME?.getAll?.().length) resolve();
      else window.addEventListener('oreka:themesloaded', resolve, { once: true });
    });

    const userChoice = localStorage.getItem('oreka-theme-userchoice');
    if (userChoice) return; // respect choix manuel

    const season = getSeason();
    const themes = window.OREKA_THEME.getAll();
    const theme = themes.find(t => t.id === season || t.season === season);

    if (theme) {
      window.OREKA_THEME.apply(theme.id);
      localStorage.setItem('oreka-theme-auto', 'true');
      console.log(`[AutoTheme] Applied ${theme.name} (${season})`);
    }
  }

  window.OREKA_AUTO_THEME = { getSeason, getNextTransition, tryAutoTheme };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', tryAutoTheme);
  } else {
    tryAutoTheme();
  }
})();