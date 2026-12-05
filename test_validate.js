// Prüft: Für jeden Tag 500 Besucher erzeugen und die vom Generator beabsichtigte Lösung
// mit validate() vergleichen. Aufruf: node test_validate.js [index.html]
'use strict';
const fs = require('fs'), vm = require('vm'), path = require('path');
const file = process.argv[2] || path.join(__dirname, 'index.html');
const src = fs.readFileSync(file, 'utf8');
const m = src.match(/<script id="core">([\s\S]*?)<\/script>/);
const code = m ? m[1] : src;
const sandbox = {}; vm.createContext(sandbox); vm.runInContext(code, sandbox);
const C = sandbox.Core;

const sameSet = (a, b) => a.length === b.length && a.every(x => b.includes(x));
let totalErr = 0;
const PER_DAY = 500;
const FEAT = ['bsevita-valid', 'bsevita-fake', 'homograph', 'jpg', 'sus', 'company', 'donau', 'pannonia', 'revoked-new'];

// Punycode-Selbsttest
const pc = [['bücher', 'bcher-kva'], ['münchen', 'mnchen-3ya'], ['bsеvita', 'bsvita-4of']];
for (const [u, e] of pc) { const got = C.punyEncode(u); if (e && got !== e) { console.log('PUNY', u, got, '!=', e); } }
console.log('Punycode bsеvita.at ->', C.toAscii('bsеvita.at'));

// Namensregeln-Selbsttest
const nm = [['*.bsevita.at', 'www.bsevita.at', true], ['*.bsevita.at', 'bsevita.at', false], ['*.bsevita.at', 'a.b.bsevita.at', false],
  ['bsevita.at', 'BSEVITA.at', true], ['bsevita.at.evil.example', 'bsevita.at', false], ['bsevlta.at', 'bsevita.at', false]];
for (const [p, h, e] of nm) if (C.nameMatches(p, h) !== e) { console.log('NAME-REGEL FALSCH', p, h); totalErr++; }

for (let day = 1; day <= 6; day++) {
  let err = 0, valid = 0, n = 0, featured = 0, retries = 0;
  const cats = {}; const variants = {};
  const game = C.makeGame(1000 + day);
  let made = 0, attempt = 0;
  while (made < PER_DAY) {
    const ctx = C.makeDay(game, day, attempt++);
    const rng = C.makeRng(77 + attempt * 13 + day);
    const events = C.dayPlan(day).events;
    let prev = null;
    for (let i = 0; i < 50 && made < PER_DAY; i++) {
      if (events.length && rng.chance(0.08)) C.applyEvent(ctx, events.shift().type);
      let v, normal = false;
      if (prev && rng.chance(0.15)) { v = C.makeRetry(ctx, prev); if (v) retries++; }
      if (!v && rng.chance(0.2)) { v = C.genFeatured(ctx, rng.pick(FEAT), { turbo: rng.chance(0.2) }); featured++; }
      if (!v) { v = C.genVisitor(ctx, { turbo: rng.chance(0.2) }); normal = true; }
      const r = C.validate(v, ctx);
      made++;
      if (normal) { n++; if (v.intended.valid) valid++; }
      const key = v.intended.valid ? 'gültig' : v.intended.reasons.join('+');
      cats[key] = (cats[key] || 0) + 1;
      Object.entries(v.variants || {}).forEach(([k, x]) => { variants[k + ':' + x] = (variants[k + ':' + x] || 0) + 1; });
      if (v.intended.valid !== r.valid || !sameSet(v.intended.reasons, r.reasons)) {
        err++;
        if (err <= 5) console.log(`  ✗ Tag ${day}: beabsichtigt`, JSON.stringify(v.intended), 'validate:', JSON.stringify(r.reasons), JSON.stringify(v.variants), v.host, v.leaf && v.leaf.cn, r.details.map(d => d.msg).join(' | '));
      }
      // Fehler pro Besucher: höchstens 2 (Ausnahme: JPG)
      if (v.kind === 'cert' && v.intended.reasons.length > 2) { err++; console.log('  ✗ zu viele Fehler', v.intended.reasons); }
      prev = (!v.intended.valid) ? v : prev;
    }
  }
  totalErr += err;
  console.log(`Tag ${day}: ${made} Besucher, Abweichungen: ${err}, gültig (normale Besucher): ${(100 * valid / n).toFixed(1)} %, Featured: ${featured}, Retries: ${retries}`);
  console.log('   Kategorien:', Object.entries(cats).sort((a, b) => b[1] - a[1]).map(([k, c]) => k + '=' + c).join(', '));
  console.log('   Varianten:', Object.entries(variants).sort().map(([k, c]) => k + '=' + c).join(', '));
}
console.log(totalErr === 0 ? '\nALLES OK ✔' : `\nFEHLER: ${totalErr}`);
process.exit(totalErr ? 1 : 0);
