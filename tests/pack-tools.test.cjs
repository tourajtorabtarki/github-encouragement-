'use strict';
const assert = require('assert');
const fs = require('fs');
const path = require('path');
const tools = require('../locales/pack-tools.js');
const root = path.join(__dirname, '..');
const en = JSON.parse(fs.readFileSync(path.join(root, 'locales/en.json'), 'utf8'));
const fa = JSON.parse(fs.readFileSync(path.join(root, 'locales/fa.json'), 'utf8'));

// FA/EN parity: same ui keys, same mission ids, same step counts
assert.deepStrictEqual(Object.keys(fa.ui).sort(), Object.keys(en.ui).sort());
assert.deepStrictEqual(fa.missions.map(m => m.id), en.missions.map(m => m.id));
fa.missions.forEach((m, i) => assert.strictEqual(m.steps.length, en.missions[i].steps.length));
assert.strictEqual(fa.meta.dir, 'rtl');
assert.strictEqual(en.meta.dir, 'ltr');
assert.strictEqual(en.missions.length, 8);

// partial custom pack: missing keys fall back to English, safety held
const partial = { meta: { code: 'tr', name: 'Türkçe', dir: 'ltr', safetyReviewed: false },
  ui: { title: 'GitHub Teşviki' }, missions: [{ title: 'İlk depo' }],
  safety: { secrets: 'UNREVIEWED', public: 'UNREVIEWED', reviewNote: 'UNREVIEWED' } };
let v = tools.validatePack(partial, en);
assert.strictEqual(v.ok, true);
assert.ok(v.missing.length > 0);
let merged = tools.mergePack(v.pack, en);
assert.strictEqual(merged.ui.title, 'GitHub Teşviki');
assert.strictEqual(merged.ui.intro, en.ui.intro);
assert.strictEqual(merged.missions[0].title, 'İlk depo');
assert.strictEqual(merged.missions[0].id, en.missions[0].id);
assert.strictEqual(merged.missions[1].title, en.missions[1].title);
assert.strictEqual(merged.safety.secrets, en.safety.secrets);

// reviewed RTL pack: safety strings applied
const reviewed = JSON.parse(JSON.stringify(partial));
reviewed.meta = { code: 'ar', name: 'العربية', dir: 'rtl', safetyReviewed: true };
reviewed.safety = { secrets: 'S', public: 'P', reviewNote: 'R' };
v = tools.validatePack(reviewed, en);
assert.strictEqual(v.ok, true);
merged = tools.mergePack(v.pack, en);
assert.strictEqual(merged.meta.dir, 'rtl');
assert.strictEqual(merged.safety.secrets, 'S');

// invalid packs rejected
assert.strictEqual(tools.validatePack(null, en).ok, false);
assert.strictEqual(tools.validatePack({ meta: { code: '!!', name: 'x', dir: 'up' } }, en).ok, false);
assert.strictEqual(tools.validatePack({ meta: { code: 'tr', name: 'x', dir: 'ltr' }, ui: { title: 5 } }, en).ok, false);
assert.strictEqual(tools.validatePack({ meta: { code: 'tr', name: 'x', dir: 'ltr' }, missions: [{ steps: 'no' }] }, en).ok, false);

// blank template shape
const t = tools.blankTemplate(en);
assert.strictEqual(t.meta.safetyReviewed, false);
assert.strictEqual(t.missions.length, en.missions.length);
assert.strictEqual(t.missions[0].id, en.missions[0].id);
assert.ok(Object.values(t.ui).every(x => x === ''));

// escaping
assert.strictEqual(tools.escapeHtml('<script>x</script>'), '&lt;script&gt;x&lt;/script&gt;');
assert.strictEqual(tools.escapeHtml('<b>ok</b>'), '<b>ok</b>');

console.log('PASS pack-tools: parity, 8 missions, fallback, safety review, template, escaping');
