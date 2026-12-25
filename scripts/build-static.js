const fs = require('node:fs');
const path = require('node:path');
const { ALLOWED_FILES } = require('../server.js');

const ROOT = path.resolve(__dirname, '..');
const DIST = path.join(ROOT, 'dist');

fs.rmSync(DIST, { recursive: true, force: true });
fs.mkdirSync(DIST, { recursive: true });

for (const file of ALLOWED_FILES) {
  fs.copyFileSync(path.join(ROOT, file), path.join(DIST, file));
}

console.log(`Built static showroom into dist/ (${ALLOWED_FILES.size} files).`);
