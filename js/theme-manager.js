/**
 * OREKA Theme Manager v1.0
 * Charge, applique et persiste les thèmes
 * Inclure dans <head> ou avant </body> sur TOUTES les pages
 */
(function () {
  'use strict';

  const THEME_STORAGE_KEY = 'oreka-theme';
  const THEMES_BASE_PATH = 'themes/';
  let currentTheme = null;
  let themesCache = {};
  let isInitialized = false;

  const COLOR_MAP = {
    bg: '--bg',
    surface: '--surface',
    ink: '--ink',
    muted: '--muted',
    faint: '--faint',
    lineColor: '--line-color',
    pink: '--pink',
    pink2: '--pink-2',
    pinkSoft: '--pink-soft',
    inkOnPink: '--ink-on-pink',
    linkHover: '--link-hover',
    alert: '--alert',
    memberLight: '--member-light',
    memberLight2: '--member-light-2'
  };

  async function loadThemeList() {
    const list = ['default', 'winter', 'spring', 'summer', 'autumn'];
    for (const id of list) {
      try {
        const res = await fetch(`${THEMES_BASE_PATH}${id}.json`, { cache: 'no-store' });
        if (res.ok) themesCache[id] = await res.json();
      } catch (e) {
        console.warn(`[ThemeManager] Theme ${id} failed to load`, e);
      }
    }
    window.dispatchEvent(new CustomEvent('oreka:themesloaded', { detail: Object.values(themesCache) }));
    return Object.values(themesCache);
  }

  function applyTheme(theme) {
    if (!theme) return;
    const root = document.documentElement;

    // 1. Variables CSS couleurs
    Object.entries(theme.colors).forEach(([key, value]) => {
      const cssVar = COLOR_MAP[key];
      if (cssVar) root.style.setProperty(cssVar, value);
    });

    // 2. Assets visuels
    if (theme.assets) {
      // Logo principal (brand + data-logo)
      document.querySelectorAll('[data-logo], .brand img').forEach(img => {
        if (theme.assets.logo) img.src = theme.assets.logo + '?v=' + Date.now();
      });
      // Favicon
      const favicon = document.querySelector('link[rel="icon"]');
      if (favicon && theme.assets.favicon) favicon.href = theme.assets.favicon + '?v=' + Date.now();
      // Apple touch icon
      const appleIcon = document.querySelector('link[rel="apple-touch-icon"]');
      if (appleIcon && theme.assets.icon192) appleIcon.href = theme.assets.icon192 + '?v=' + Date.now();
    }

    // 3. Meta tags (OG, Twitter, theme-color)
    if (theme.meta) {
      const setMeta = (selector, attr, value) => {
        const el = document.querySelector(selector);
        if (el && value) el.setAttribute(attr, value);
      };
      setMeta('meta[name="theme-color"]', 'content', theme.meta.themeColor);
      setMeta('meta[property="og:title"]', 'content', theme.meta.ogTitle);
      setMeta('meta[property="og:description"]', 'content', theme.meta.ogDescription);
      setMeta('meta[name="twitter:title"]', 'content', theme.meta.twitterTitle);
      setMeta('meta[name="twitter:description"]', 'content', theme.meta.twitterDescription);
      if (theme.assets?.ogImage) {
        setMeta('meta[property="og:image"]', 'content', theme.assets.ogImage + '?v=' + Date.now());
        setMeta('meta[name="twitter:image"]', 'content', theme.assets.ogImage + '?v=' + Date.now());
      }
    }

    // 4. Textes dynamiques (data-bind)
    if (theme.texts) {
      Object.entries(theme.texts).forEach(([key, value]) => {
        document.querySelectorAll(`[data-bind="${key}"]`).forEach(el => {
          el.textContent = value;
        });
      });
    }

    // 5. Classe body pour CSS contextuel
    document.body.classList.remove(...Object.keys(themesCache).map(t => `theme-${t}`));
    document.body.classList.add(`theme-${theme.id}`);

    currentTheme = theme;
    localStorage.setItem(THEME_STORAGE_KEY, theme.id);
    localStorage.setItem('oreka-theme-userchoice', 'true'); // marque choix explicite

    window.dispatchEvent(new CustomEvent('oreka:themechange', { detail: theme }));
  }

  async function init() {
    if (isInitialized) return;
    await loadThemeList();
    isInitialized = true;

    // Priorité 1: Force via config.js (window.OREKA_FORCE_THEME)
    if (window.OREKA_FORCE_THEME && themesCache[window.OREKA_FORCE_THEME]) {
      applyTheme(themesCache[window.OREKA_FORCE_THEME]);
      return;
    }

    // Priorité 2: URL ?theme=winter (temporaire, ne persiste pas)
    const urlParams = new URLSearchParams(window.location.search);
    const urlTheme = urlParams.get('theme');
    if (urlTheme && themesCache[urlTheme]) {
      applyTheme(themesCache[urlTheme]);
      return;
    }

    // Priorité 3: localStorage (choix utilisateur)
    const saved = localStorage.getItem(THEME_STORAGE_KEY);
    if (saved && themesCache[saved]) {
      applyTheme(themesCache[saved]);
      return;
    }

    // Priorité 4: Auto-season (si activé et pas de choix user)
    const autoEnabled = localStorage.getItem('oreka-theme-auto') === 'true';
    const userChoice = localStorage.getItem('oreka-theme-userchoice');
    if (autoEnabled && !userChoice && window.OREKA_AUTO_THEME) {
      window.OREKA_AUTO_THEME.tryAutoTheme();
      return;
    }

    // Priorité 5: Défaut
    if (themesCache.default) applyTheme(themesCache.default);
  }

  // API publique
  window.OREKA_THEME = {
    getCurrent: () => currentTheme,
    getAll: () => Object.values(themesCache),
    apply: (id) => themesCache[id] && applyTheme(themesCache[id]),
    init,
    refresh: () => currentTheme && applyTheme(currentTheme) // réappliquer (ex: après maj assets)
  };

  // Auto-init
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();