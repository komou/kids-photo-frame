/**
 * Bu script placeholder icon ve splash dosyalarini olusturur.
 * Gercek ikonlar icin 1024x1024 PNG icon.png ve 1284x2778 splash.png kullanin.
 *
 * Kullanim: node scripts/generate-assets.js
 */
const fs = require('fs');
const path = require('path');

// Minimal 1x1 pink PNG (base64)
const pinkPixelPng = Buffer.from(
  'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8/5+hHgAHggJ/PchI7wAAAABJRU5ErkJggg==',
  'base64'
);

const assetsDir = path.join(__dirname, '..', 'assets');
if (!fs.existsSync(assetsDir)) {
  fs.mkdirSync(assetsDir, { recursive: true });
}

const files = ['icon.png', 'splash.png', 'adaptive-icon.png', 'favicon.png'];
files.forEach((file) => {
  const filePath = path.join(assetsDir, file);
  if (!fs.existsSync(filePath)) {
    fs.writeFileSync(filePath, pinkPixelPng);
    console.log(`Olusturuldu: assets/${file}`);
  } else {
    console.log(`Zaten var: assets/${file}`);
  }
});

console.log('\nAsset dosyalari hazir! Gercek ikonlar icin bu dosyalari degistirin.');
