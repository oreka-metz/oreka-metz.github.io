// Usage: node scripts/build-og-images.js
// Nécessite: rsvg-convert (librsvg) ou Inkscape

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const themes = ['winter', 'spring', 'summer', 'autumn'];
const assetsDir = path.join(__dirname, '..', 'assets', 'themes');

function checkTools() {
  try {
    execSync('where rsvg-convert', { stdio: 'ignore' });
    return 'rsvg-convert';
  } catch {
    try {
      execSync('where inkscape', { stdio: 'ignore' });
      return 'inkscape';
    } catch {
      console.log('⚠️  Installez rsvg-convert (librsvg) ou Inkscape pour convertir SVG → PNG');
      console.log('   Windows: choco install inkscape  OU  scoop install inkscape');
      console.log('   Ou utilisez: npx @svgdotjs/svg2png (npm install)');
      return null;
    }
  }
}

function convertSvgToPng(tool, svgPath, pngPath, width = 1200, height = 630) {
  try {
    if (tool === 'rsvg-convert') {
      execSync(`rsvg-convert -w ${width} -h ${height} -o "${pngPath}" "${svgPath}"`, { stdio: 'inherit' });
    } else if (tool === 'inkscape') {
      execSync(`inkscape "${svgPath}" --export-type=png --export-width=${width} --export-height=${height} --export-filename="${pngPath}"`, { stdio: 'inherit' });
    }
    console.log(`✅ Generated: ${path.basename(pngPath)}`);
    return true;
  } catch (e) {
    console.error(`❌ Failed: ${svgPath}`, e.message);
    return false;
  }
}

function main() {
  const tool = checkTools();
  if (!tool) {
    console.log('\n📋 Conversion manuelle possible:');
    console.log('   1. Ouvrez chaque SVG dans navigateur');
    console.log('   2. Clic droit → "Enregistrer l\'image" (ou capture écran 1200x630)');
    console.log('   3. Sauvegardez comme PNG dans le même dossier');
    return;
  }

  console.log(`🔧 Using ${tool} for conversion\n`);

  for (const theme of themes) {
    const themeDir = path.join(assetsDir, theme);
    const svgFile = path.join(themeDir, `og-${theme}.svg`);
    const pngFile = path.join(themeDir, `og-${theme}.png`);
    
    if (fs.existsSync(svgFile)) {
      convertSvgToPng(tool, svgFile, pngFile);
    } else {
      console.log(`⚠️  Missing: ${svgFile}`);
    }
  }

  // Aussi générer les logos et favicons PNG
  for (const theme of themes) {
    const themeDir = path.join(assetsDir, theme);
    
    ['logo', 'favicon'].forEach(base => {
      const svgFile = path.join(themeDir, `${base}-${theme}.svg`);
      const pngFile = path.join(themeDir, `${base}-${theme}.png`);
      if (fs.existsSync(svgFile)) {
        const size = base === 'favicon' ? 32 : 192;
        convertSvgToPng(tool, svgFile, pngFile, size, size);
      }
    });
  }

  console.log('\n✨ Build complete! Vérifiez assets/themes/*/og-*.png');
}

main();