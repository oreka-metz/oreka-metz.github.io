// node scripts/generate-themes-css.js
// Génère css/themes.css depuis themes/*.json

const fs = require('fs');
const path = require('path');

const COLOR_MAP = {
  bg: '--bg', surface: '--surface', ink: '--ink', muted: '--muted', faint: '--faint',
  lineColor: '--line-color', pink: '--pink', pink2: '--pink-2', pinkSoft: '--pink-soft',
  inkOnPink: '--ink-on-pink', linkHover: '--link-hover', alert: '--alert',
  memberLight: '--member-light', memberLight2: '--member-light-2'
};

const themesDir = path.join(__dirname, '..', 'themes');
const outputFile = path.join(__dirname, '..', 'css', 'themes.css');

let css = `/* OREKA Themes CSS Variables - Auto-generated from themes/*.json */\n/* DO NOT EDIT DIRECTLY - Run: npm run build:css */\n\n`;

const files = fs.readdirSync(themesDir).filter(f => f.endsWith('.json')).sort();

for (const file of files) {
  const theme = JSON.parse(fs.readFileSync(path.join(themesDir, file), 'utf8'));
  const selector = theme.id === 'default' ? ':root' : `.theme-${theme.id}`;
  css += `${selector} {\n`;
  for (const [key, value] of Object.entries(theme.colors)) {
    const cssVar = COLOR_MAP[key];
    if (cssVar) css += `  ${cssVar}: ${value};\n`;
  }
  css += `}\n\n`;
}

css += `/* Transitions douces */\n`;
css += `*,*::before,*::after{transition:background-color .3s ease,color .3s ease,border-color .3s ease,box-shadow .3s ease,fill .3s ease,stroke .3s ease;}\n\n`;

css += `/* Admin panel indicator */\n`;
css += `.theme-card.is-active::after{content:'✓';position:absolute;top:.5rem;right:.5rem;width:1.5rem;height:1.5rem;background:var(--pink);color:var(--ink-on-pink);border-radius:50%;display:flex;align-items:center;justify-content:center;font-weight:bold;font-size:.8rem;}\n`;

fs.writeFileSync(outputFile, css);
console.log(`✅ Generated ${outputFile} from ${files.length} themes: ${files.map(f => f.replace('.json','')).join(', ')}`);