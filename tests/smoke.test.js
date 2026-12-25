const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { ALLOWED_FILES } = require('../server.js');

test('all showroom runtime and SEO assets exist', () => {
  for (const file of ALLOWED_FILES) {
    const full = path.join(__dirname, '..', file);
    assert.ok(fs.existsSync(full), `Missing expected asset: ${file}`);
  }
});

test('server allowlist excludes server.js itself', () => {
  assert.equal(ALLOWED_FILES.has('server.js'), false);
});
