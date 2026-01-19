/**
 * Minify CSS files in the _site directory
 * Run with: node scripts/minify-css.js
 */

const fs = require('fs');
const path = require('path');
const CleanCSS = require('clean-css');

const cssDir = path.join(__dirname, '..', '_site', 'css');

// Check if directory exists
if (!fs.existsSync(cssDir)) {
  console.log('No CSS directory found. Skipping CSS minification.');
  process.exit(0);
}

// Get all CSS files
const cssFiles = fs.readdirSync(cssDir).filter(file => file.endsWith('.css'));

if (cssFiles.length === 0) {
  console.log('No CSS files found. Skipping CSS minification.');
  process.exit(0);
}

const cleanCSS = new CleanCSS({
  level: 2, // Level 2 optimizations (aggressive)
  compatibility: 'ie10',
  sourceMap: false,
  inline: false
});

let totalOriginalSize = 0;
let totalMinifiedSize = 0;

cssFiles.forEach(file => {
  const filePath = path.join(cssDir, file);
  const originalCSS = fs.readFileSync(filePath, 'utf8');
  const originalSize = Buffer.byteLength(originalCSS, 'utf8');

  const output = cleanCSS.minify(originalCSS);

  if (output.errors.length > 0) {
    console.error(`Error minifying ${file}:`, output.errors);
    return;
  }

  const minifiedSize = Buffer.byteLength(output.styles, 'utf8');
  const savings = ((1 - (minifiedSize / originalSize)) * 100).toFixed(2);

  fs.writeFileSync(filePath, output.styles, 'utf8');

  totalOriginalSize += originalSize;
  totalMinifiedSize += minifiedSize;

  console.log(`✓ Minified ${file}: ${originalSize} → ${minifiedSize} bytes (${savings}% reduction)`);
});

const totalSavings = ((1 - (totalMinifiedSize / totalOriginalSize)) * 100).toFixed(2);
console.log(`\n✓ Total CSS: ${totalOriginalSize} → ${totalMinifiedSize} bytes (${totalSavings}% reduction)`);
