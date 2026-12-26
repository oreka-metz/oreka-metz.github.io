// Usage: node scripts/set-theme.js winter
// Modifie config.js pour forcer un thème au build

const fs = require('fs');
const path = require('path');

const theme = process.argv[2];
const validThemes = ['default', 'winter', 'spring', 'summer', 'autumn'];

if (!theme || !validThemes.includes(theme)) {
  console.error(`Usage: node scripts/set-theme.js <${validThemes.join('|')}>`);
  process.exit(1);
}

const configPath = path.join(__dirname, '..', 'js', 'config.js');
let content = fs.readFileSync(configPath, 'utf8');

// Remplace ou ajoute OREKA_FORCE_THEME
const forceLine = `window.OREKA_FORCE_THEME = '${theme}';`;
if (content.includes('OREKA_FORCE_THEME')) {
  content = content.replace(/window\.OREKA_FORCE_THEME\s*=\s*['"][^'"]*['"];/, forceLine);
} else {
  // Insérer au début
  content = forceLine + '\n' + content;
}

fs.writeFileSync(configPath, content);
console.log(`✅ Theme forced to: ${theme}`);
console.log(`   Run 'npm run build' then commit & push`);