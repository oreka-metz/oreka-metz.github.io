/**
 * OREKA Theme Admin Panel pour reglages.html
 * Inclure DANS reglages.html (après reglages.js)
 */
(function () {
  'use strict';

  function renderPanel() {
    const container = document.getElementById('theme-panel');
    if (!container) return;

    const themes = window.OREKA_THEME?.getAll() || [];
    const current = window.OREKA_THEME?.getCurrent();
    const currentId = current?.id || 'default';
    const autoEnabled = localStorage.getItem('oreka-theme-auto') === 'true';

    container.innerHTML = `
      <section class="settings-card">
        <h2>🎨 Thème du site</h2>
        <p class="help">Choisissez l'apparence globale. Les changements sont immédiats et sauvegardés.</p>
        
        <div class="theme-grid" style="display:grid;gap:1rem;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));margin-top:1rem;">
          ${themes.map(t => `
            <button 
              class="theme-card ${t.id === currentId ? 'is-active' : ''}" 
              data-theme="${t.id}"
              style="
                display:flex;flex-direction:column;align-items:center;padding:1.5rem;
                border:2px solid ${t.id === currentId ? 'var(--pink)' : 'var(--line)'};
                border-radius:16px;background:var(--surface);
                cursor:pointer;transition:border-color .2s,box-shadow .2s;
                box-shadow: ${t.id === currentId ? 'var(--shadow)' : 'none'};
              "
            >
              <div style="width:60px;height:60px;border-radius:12px;margin-bottom:.8rem;background:linear-gradient(135deg,${t.colors.pink},${t.colors.pinkSoft});"></div>
              <strong style="font-size:1.1rem;">${t.name}</strong>
              <small style="color:var(--faint);margin-top:.3rem;display:block;">${t.description}</small>
              ${t.season ? `<span style="margin-top:.5rem;font-size:.7rem;font-weight:700;background:var(--pink);color:var(--ink-on-pink);padding:.2rem .5rem;border-radius:999px;">${t.season}</span>` : ''}
            </button>
          `).join('')}
        </div>

        <div style="margin-top:1.5rem;padding:1rem;background:color-mix(in srgb, var(--pink) 8%, transparent);border-radius:12px;border:1px solid var(--line);font-size:.9rem;">
          <strong>Mode automatique :</strong> 
          <label style="display:flex;align-items:center;gap:.5rem;margin-top:.5rem;cursor:pointer;">
            <input type="checkbox" id="auto-theme-toggle" ${autoEnabled ? 'checked' : ''}>
            <span>Changer selon la saison (hiver/printemps/été/automne)</span>
          </label>
          <p class="help" style="margin:.5rem 0 0;">Désactivé automatiquement si vous choisissez un thème manuellement.</p>
        </div>

        <div style="margin-top:1rem;display:flex;gap:.5rem;flex-wrap:wrap;">
          <button class="btn btn-ghost" id="reset-theme" style="min-width:auto;">🔄 Réinitialiser au défaut</button>
          <button class="btn btn-primary" id="preview-all" style="min-width:auto;">👁️ Prévisualiser tous</button>
        </div>
      </section>
    `;

    // Events
    container.querySelectorAll('.theme-card').forEach(card => {
      card.addEventListener('click', () => selectTheme(card.dataset.theme));
    });

    document.getElementById('auto-theme-toggle')?.addEventListener('change', e => {
      if (e.target.checked) {
        localStorage.setItem('oreka-theme-auto', 'true');
        localStorage.removeItem('oreka-theme-userchoice');
        window.OREKA_AUTO_THEME?.tryAutoTheme();
      } else {
        localStorage.removeItem('oreka-theme-auto');
        localStorage.setItem('oreka-theme-userchoice', 'true');
      }
    });

    document.getElementById('reset-theme')?.addEventListener('click', () => {
      selectTheme('default');
      localStorage.removeItem('oreka-theme-auto');
      localStorage.setItem('oreka-theme-userchoice', 'true');
      document.getElementById('auto-theme-toggle').checked = false;
    });

    document.getElementById('preview-all')?.addEventListener('click', () => {
      previewAllThemes(themes);
    });
  }

  function selectTheme(themeId) {
    window.OREKA_THEME?.apply(themeId);
    localStorage.setItem('oreka-theme-userchoice', 'true');
    localStorage.removeItem('oreka-theme-auto');
    
    document.querySelectorAll('.theme-card').forEach(c => {
      const active = c.dataset.theme === themeId;
      c.classList.toggle('is-active', active);
      c.style.borderColor = active ? 'var(--pink)' : 'var(--line)';
      c.style.boxShadow = active ? 'var(--shadow)' : 'none';
    });
    document.getElementById('auto-theme-toggle').checked = false;
  }

  function previewAllThemes(themes) {
    let index = 0;
    const overlay = document.createElement('div');
    overlay.style.cssText = 'position:fixed;inset:0;background:rgba(0,0,0,.8);z-index:9999;display:flex;align-items:center;justify-content:center;flex-direction:column;gap:1rem;color:white;font-family:var(--sans);';
    overlay.innerHTML = `
      <div id="preview-card" style="max-width:90vw;max-height:80vh;overflow:auto;"></div>
      <div style="display:flex;gap:.5rem;">
        <button id="prev-theme" class="btn btn-ghost">← Précédent</button>
        <span id="preview-counter"></span>
        <button id="next-theme" class="btn btn-primary">Suivant →</button>
        <button id="close-preview" class="btn btn-ghost">Fermer</button>
      </div>
    `;
    document.body.appendChild(overlay);

    function show(i) {
      const t = themes[i];
      document.getElementById('preview-card').innerHTML = `
        <div style="padding:2rem;background:var(--surface);color:var(--ink);border-radius:16px;min-width:300px;">
          <div style="width:80px;height:80px;border-radius:16px;margin-bottom:1rem;background:linear-gradient(135deg,${t.colors.pink},${t.colors.pinkSoft});"></div>
          <h2 style="margin:0 0 .5rem;">${t.name}</h2>
          <p style="color:var(--muted);margin:0 0 1rem;">${t.description}</p>
          <div style="display:flex;gap:.5rem;flex-wrap:wrap;">
            ${Object.entries(t.colors).filter(([k]) => k.startsWith('pink') || k === 'bg' || k === 'ink').map(([k,v]) => `<span style="background:${v};color:${k.includes('pink')?'white':'var(--ink)'};padding:.2rem .6rem;border-radius:999px;font-size:.8rem;font-weight:600;">${k}: ${v}</span>`).join('')}
          </div>
        </div>
      `;
      document.getElementById('preview-counter').textContent = `${i+1} / ${themes.length}`;
    }

    show(index);
    overlay.querySelector('#next-theme').onclick = () => { index = (index + 1) % themes.length; show(index); };
    overlay.querySelector('#prev-theme').onclick = () => { index = (index - 1 + themes.length) % themes.length; show(index); };
    overlay.querySelector('#close-preview').onclick = () => overlay.remove();
    overlay.onclick = e => { if (e.target === overlay) overlay.remove(); };
  }

  // Attendre que reglages.js ait construit l'UI
  function waitForAdmin() {
    if (document.getElementById('theme-panel')) renderPanel();
    else setTimeout(waitForAdmin, 100);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', waitForAdmin);
  } else {
    waitForAdmin();
  }
})();