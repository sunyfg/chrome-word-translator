const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

const SVG_SOURCE = 'assets/icons/logo.svg';
const ICONS_DIR = 'assets/icons';
const SIZES = [16, 32, 48, 128, 256];

async function main() {
  if (!fs.existsSync(SVG_SOURCE)) {
    console.error(`Error: ${SVG_SOURCE} not found`);
    process.exit(1);
  }

  if (!fs.existsSync(ICONS_DIR)) {
    fs.mkdirSync(ICONS_DIR, { recursive: true });
  }

  const svg = fs.readFileSync(SVG_SOURCE);

  for (const size of SIZES) {
    const output = path.join(ICONS_DIR, `icon${size}.png`);
    await sharp(svg).resize(size, size).png().toFile(output);
    console.log(`✓ icon${size}.png (${size}x${size})`);
  }

  console.log('\nDone — all icons generated.');
}

main().catch((err) => {
  console.error('Failed:', err.message);
  process.exit(1);
});
