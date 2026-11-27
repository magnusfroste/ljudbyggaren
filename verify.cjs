#!/usr/bin/env node
/* verify.cjs – kontrollerar ordbanken, bricklogiken och rösttäckningen. Kör: node verify.cjs */
const fs = require('fs');
const path = require('path');
global.window = {};
require('./public/data.js');
const ORD = global.window.ORD;
const ROST = (() => {
  const src = fs.readFileSync(path.join(__dirname, 'public/ljud/lines.js'), 'utf8');
  return JSON.parse(src.replace(/^window\.__ROST\s*=\s*/, '').replace(/;\s*$/, ''));
})();

let fel = 0, n = 0;
function kolla(namn, ok, extra) {
  n++;
  if (!ok) { fel++; console.log('FEL', namn, extra === undefined ? '' : extra); }
}
const stor = w => w[0].toUpperCase() + w.slice(1);
const alla = [];

for (const niv of ['1', '2', '3']) {
  const lista = ORD.NIVA[niv];
  kolla('nivå ' + niv + ' har fem ord', lista.length === 5, lista.length);
  kolla('nivåtext finns', typeof ORD.NIVA_TAL[niv] === 'string' && ORD.NIVA_TAL[niv].length > 5);
  for (const d of lista) {
    const w = d.ord;
    alla.push(w);
    kolla('ord i små bokstäver: ' + w, /^[a-zåäö]+$/.test(w), w);
    kolla('två lockbeten: ' + w, Array.isArray(d.extra) && d.extra.length === 2, d.extra);
    for (const e of d.extra) {
      kolla('lockbete är en bokstav: ' + w + ' ' + e, /^[a-zåäö]$/.test(e), e);
      kolla('lockbete finns inte i ordet: ' + w + ' ' + e, !w.includes(e), e);
    }
    const längd = w.length;
    if (niv === '1') kolla('nivå 1 är tre bokstäver: ' + w, längd === 3, längd);
    if (niv === '2') kolla('nivå 2 är fyra bokstäver: ' + w, längd === 4, längd);
    if (niv === '3') kolla('nivå 3 är 5–6 bokstäver: ' + w, längd >= 5 && längd <= 6, längd);
    kolla('inga dubbelteckningar i nivå 1–2: ' + w, !(längd <= 4 && /(.)\1/.test(w)), w);

    /* simulera en helt korrekt byggnad: varje bokstav i ordet måste finnas kvar i lådan */
    const låda = w.split('').concat(d.extra).map((ch, i) => ({ ch, brukt: false, i }));
    const slots = w.split('').map(() => null);
    let ok = true;
    for (const ch of w.split('')) {
      const tom = slots.indexOf(null);
      const post = låda.find(p => !p.brukt && p.ch === ch);
      if (!post) { ok = false; break; }
      post.brukt = true;
      slots[tom] = post.ch;
    }
    kolla('ordet går att bygga: ' + w, ok && slots.every((s, i) => s === w[i]), slots.join(''));
    kolla('lådan har två brickor kvar: ' + w, låda.filter(p => !p.brukt).length === 2);

    /* röstrader som appen säger om ordet */
    kolla('röst: ordet ' + w, !!ROST[stor(w) + '.'], stor(w) + '.');
    kolla('röst: rätt ' + w, !!ROST['Rätt! ' + stor(w) + '.'], 'Rätt! ' + stor(w) + '.');
    for (const ch of new Set(w.split(''))) {
      kolla('röst: ledtråd ' + ch, !!ROST['Nästa bokstav är ' + ch + '.'], ch);
    }
  }
}
kolla('inga dubbletter', new Set(alla).size === alla.length, alla.join(','));
kolla('femton ord', alla.length === 15, alla.length);

for (const s of ['Lyssna och bygg ordet.', 'Nästan. Lyssna igen och prova.', 'Nivå 1. Korta ord.', 'Nivå 2. Fyra ljud.', 'Nivå 3. Två stavelser.',
                 'Nivå 1 klar. 5 stjärnor!', 'Nivå 2 klar. 5 stjärnor!', 'Nivå 3 klar. 5 stjärnor!']) {
  kolla('röst: ' + s, !!ROST[s], s);
}
const mp3 = fs.readdirSync(path.join(__dirname, 'public/ljud')).filter(f => f.endsWith('.mp3'));
kolla('alla röstfiler finns som mp3', Object.values(ROST).every(id => mp3.includes(id + '.mp3')), mp3.length);
kolla('inga oanvända mp3', Object.keys(ROST).length === mp3.length, Object.keys(ROST).length + '/' + mp3.length);

const app = fs.readFileSync(path.join(__dirname, 'public/app.js'), 'utf8');
kolla('mp3 provas före talsyntesen', app.indexOf('__rost') > -1 && app.indexOf('__rost') < app.indexOf('speechSynthesis'));

console.log(`${n} kontroller, ${fel} fel`);
process.exit(fel ? 1 : 0);
