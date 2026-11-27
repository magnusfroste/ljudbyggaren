/* Ljudbyggaren – app.js. Bygg ordet du hör: lyssna, tryck bokstäverna i ordning. */
(function () {
  'use strict';

  var P = { papper:'#FBF7EF', papper2:'#F4EDDF', bläck:'#2E2A26', accent:'#1F6FB2',
            accentLjus:'#D9E8F4', guld:'#F2B01E', grön:'#3E8E5A', röd:'#C4453C',
            kotte:'#A9693C', kotteMörk:'#7E4B27' };

  var S = { niva: 1, idx: 0, stjarnor: 0, fel: 0, ljud: true, lage: 'start',
            ord: null, slots: [], bricka: [], last: 0 };

  var slotsEl = document.getElementById('slots');
  var bricklada = document.getElementById('bricklada');
  var svarText = document.getElementById('svarText');
  var uppmaning = document.getElementById('uppmaning');
  var horKnapp = document.getElementById('hor');
  var hud = document.getElementById('hud');
  var spel = document.getElementById('spel');
  var startskarm = document.getElementById('startskarm');
  var ruta = document.getElementById('ruta');
  var rutaText = document.getElementById('rutaText');
  var rutaSiffra = document.getElementById('rutaSiffra');
  var rutaKnapp = document.getElementById('rutaKnapp');
  var prickar = document.getElementById('prickar');
  var stjarnText = document.getElementById('stjarnText');
  var nivaKnapp = document.getElementById('nivaKnapp');
  var ljudKnapp = document.getElementById('ljud');
  var timers = [];

  function spår(ev, data) {
    try { if (window.skolappar && window.skolappar.event) window.skolappar.event(ev, data); } catch (e) {}
  }
  function sen(fn, ms) { var t = setTimeout(fn, ms); timers.push(t); return t; }
  function rensaTimers() { timers.forEach(clearTimeout); timers = []; }

  /* ---------------- ljud ---------------- */
  var ac = null;
  function blip(frekvens, längd, typ) {
    if (!S.ljud) return;
    try {
      if (!ac) ac = new (window.AudioContext || window.webkitAudioContext)();
      var o = ac.createOscillator(), g = ac.createGain();
      o.type = typ || 'sine';
      o.frequency.value = frekvens;
      g.gain.setValueAtTime(0.0001, ac.currentTime);
      g.gain.exponentialRampToValueAtTime(0.14, ac.currentTime + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, ac.currentTime + (längd || 0.16));
      o.connect(g); g.connect(ac.destination);
      o.start(); o.stop(ac.currentTime + (längd || 0.16) + 0.02);
    } catch (e) {}
  }

  function tala(text) {
    if (!S.ljud || !text) return;
    try {
      if (window.__rost && window.__rost(text)) return;
      if ('speechSynthesis' in window) {
        var u = new SpeechSynthesisUtterance(text);
        u.lang = 'sv-SE';
        u.rate = 0.9;
        window.speechSynthesis.speak(u);
      }
    } catch (e) {}
  }

  /* ---------------- Kotten ---------------- */
  function kottenSVG(mood) {
    var ögaV, ögaH, mun, armar;
    if (mood === 'glad') {
      ögaV = '<circle cx="52" cy="52" r="7.5" fill="#fff"/><circle cx="53.5" cy="53" r="3.6" fill="#2E2A26"/>';
      ögaH = '<circle cx="70" cy="52" r="7.5" fill="#fff"/><circle cx="68.5" cy="53" r="3.6" fill="#2E2A26"/>';
      mun = '<path d="M54 63 q8 9 16 0" stroke="#2E2A26" stroke-width="3" fill="none" stroke-linecap="round"/>';
      armar = '<path d="M32 88 q-12 -8 -14 -18" stroke="#7E4B27" stroke-width="6" fill="none" stroke-linecap="round"/>' +
              '<path d="M88 88 q12 -8 14 -18" stroke="#7E4B27" stroke-width="6" fill="none" stroke-linecap="round"/>';
    } else if (mood === 'orolig') {
      ögaV = '<circle cx="52" cy="53" r="7" fill="#fff"/><circle cx="54" cy="54" r="3.4" fill="#2E2A26"/>';
      ögaH = '<circle cx="70" cy="53" r="7" fill="#fff"/><circle cx="68" cy="54" r="3.4" fill="#2E2A26"/>';
      mun = '<ellipse cx="61" cy="66" rx="4.5" ry="5" fill="#2E2A26" opacity=".8"/>';
      armar = '<path d="M34 92 q-10 4 -12 12" stroke="#7E4B27" stroke-width="6" fill="none" stroke-linecap="round"/>' +
              '<path d="M86 92 q10 4 12 12" stroke="#7E4B27" stroke-width="6" fill="none" stroke-linecap="round"/>';
    } else if (mood === 'firar') {
      ögaV = '<path d="M45 53 q7 -8 14 0" stroke="#2E2A26" stroke-width="3.4" fill="none" stroke-linecap="round"/>';
      ögaH = '<path d="M63 53 q7 -8 14 0" stroke="#2E2A26" stroke-width="3.4" fill="none" stroke-linecap="round"/>';
      mun = '<path d="M52 62 q9 12 18 0" stroke="#2E2A26" stroke-width="3.4" fill="none" stroke-linecap="round"/>';
      armar = '<path d="M30 82 q-14 -14 -10 -26" stroke="#7E4B27" stroke-width="6" fill="none" stroke-linecap="round"/>' +
              '<path d="M90 82 q14 -14 10 -26" stroke="#7E4B27" stroke-width="6" fill="none" stroke-linecap="round"/>';
    } else if (mood === 'tanker') {
      ögaV = '<circle cx="52" cy="52" r="7" fill="#fff"/><circle cx="55" cy="50" r="3.4" fill="#2E2A26"/>';
      ögaH = '<circle cx="70" cy="52" r="7" fill="#fff"/><circle cx="73" cy="50" r="3.4" fill="#2E2A26"/>';
      mun = '<path d="M55 65 h11" stroke="#2E2A26" stroke-width="3" stroke-linecap="round"/>';
      armar = '<path d="M34 92 q-8 6 -6 14" stroke="#7E4B27" stroke-width="6" fill="none" stroke-linecap="round"/>' +
              '<path d="M86 92 q10 -2 12 -10" stroke="#7E4B27" stroke-width="6" fill="none" stroke-linecap="round"/>';
    } else {
      ögaV = '<circle cx="52" cy="52" r="7.5" fill="#fff"/><circle cx="53" cy="53" r="3.6" fill="#2E2A26"/>';
      ögaH = '<circle cx="70" cy="52" r="7.5" fill="#fff"/><circle cx="69" cy="53" r="3.6" fill="#2E2A26"/>';
      mun = '<path d="M55 64 q6 6 12 0" stroke="#2E2A26" stroke-width="3" fill="none" stroke-linecap="round"/>';
      armar = '<path d="M33 92 q-9 4 -10 11" stroke="#7E4B27" stroke-width="6" fill="none" stroke-linecap="round"/>' +
              '<path d="M87 92 q9 4 10 11" stroke="#7E4B27" stroke-width="6" fill="none" stroke-linecap="round"/>';
    }
    return '<svg viewBox="0 0 120 140" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
      '<ellipse cx="60" cy="104" rx="31" ry="33" fill="' + P.kotte + '"/>' +
      '<path d="M33 96 q27 12 54 0 M31 108 q29 13 58 0 M35 120 q25 11 50 0" stroke="' + P.kotteMörk + '" stroke-width="2.4" fill="none" opacity=".55" stroke-linecap="round"/>' +
      armar +
      '<circle cx="60" cy="52" r="26" fill="' + P.kotte + '"/>' +
      '<path d="M40 34 q20 -12 40 0" stroke="' + P.kotteMörk + '" stroke-width="3" fill="none" stroke-linecap="round" opacity=".6"/>' +
      ögaV + ögaH + mun +
      '<path d="M52 78 q8 6 16 0" stroke="' + P.kotteMörk + '" stroke-width="2.5" fill="none" stroke-linecap="round" opacity=".7"/>' +
      '</svg>';
  }
  document.getElementById('startkotte').innerHTML = kottenSVG('glad');
  document.getElementById('rutaKotte').innerHTML = kottenSVG('firar');

  /* ---------------- spellogik ---------------- */
  function nivålista(n) { return window.ORD.NIVA[n]; }

  function blanda(a) {
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  function ritaPrickar() {
    var n = nivålista(S.niva).length;
    var html = '';
    for (var i = 0; i < n; i++) {
      html += '<i class="' + (i < S.idx ? 'klar' : (i === S.idx ? 'nu' : '')) + '"></i>';
    }
    prickar.innerHTML = html;
  }

  function ritaSlots() {
    slotsEl.innerHTML = '';
    S.slots.forEach(function (post, i) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'slot' + (post ? ' fylld' : '');
      b.textContent = post ? post.ch : '';
      b.setAttribute('aria-label', post ? 'Bokstaven ' + post.ch + ', tryck för att ta bort' : 'Tom ruta ' + (i + 1));
      if (post) b.dataset.ch = post.ch;
      b.addEventListener('click', function () { taBort(i); });
      slotsEl.appendChild(b);
    });
  }

  function ritaBrickor() {
    bricklada.innerHTML = '';
    S.bricka.forEach(function (post, i) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'bricka' + (post.brukt ? ' slut' : '');
      b.textContent = post.ch;
      b.setAttribute('aria-label', 'Bokstaven ' + post.ch);
      b.dataset.i = i;
      b.addEventListener('click', function () { lagg(i); });
      bricklada.appendChild(b);
    });
  }

  function nyttOrd() {
    rensaTimers();
    S.fel = 0;
    svarText.textContent = '';
    svarText.style.color = '';
    var lista = nivålista(S.niva);
    S.ord = lista[S.idx];
    var bokstäver = S.ord.ord.split('');
    S.slots = bokstäver.map(function () { return null; });
    S.bricka = blanda(bokstäver.concat(S.ord.extra)).map(function (ch) { return { ch: ch, brukt: false }; });
    S.lage = 'spel';
    ritaPrickar(); ritaSlots(); ritaBrickor();
    uppmaning.textContent = 'Lyssna och bygg ordet.';
    sen(function () { tala(S.ord.ord.charAt(0).toUpperCase() + S.ord.ord.slice(1) + '.'); }, 350);
  }

  function lagg(i) {
    if (S.lage !== 'spel') return;
    var post = S.bricka[i];
    if (!post || post.brukt) return;
    var tom = S.slots.indexOf(null);
    if (tom < 0) return;
    S.slots[tom] = { ch: post.ch, bricka: i };
    post.brukt = true;
    blip(520 + tom * 60, 0.09, 'triangle');
    ritaSlots(); ritaBrickor();
    if (S.slots.indexOf(null) < 0) sen(kontroll, 260);
  }

  function taBort(i) {
    if (S.lage !== 'spel') return;
    var post = S.slots[i];
    if (!post) return;
    S.bricka[post.bricka].brukt = false;
    S.slots[i] = null;
    blip(300, 0.07, 'sine');
    ritaSlots(); ritaBrickaOm();
  }

  function ritaBrickaOm() {
    Array.prototype.forEach.call(bricklada.children, function (b, i) {
      b.className = 'bricka' + (S.bricka[i].brukt ? ' slut' : '');
    });
  }

  function kontroll() {
    if (S.lage !== 'spel') return;
    var rätt = S.ord.ord.split('');
    var felIx = [];
    S.slots.forEach(function (post, i) { if (!post || post.ch !== rätt[i]) felIx.push(i); });
    var barn = slotsEl.children;
    if (!felIx.length) {
      S.lage = 'klarord';
      Array.prototype.forEach.call(barn, function (b) { b.classList.add('ratt'); });
      blip(660, 0.1, 'sine'); sen(function () { blip(880, 0.14, 'sine'); }, 110);
      S.stjarnor++;
      stjarnText.textContent = S.stjarnor;
      svarText.textContent = 'Rätt! ' + S.ord.ord.charAt(0).toUpperCase() + S.ord.ord.slice(1) + '.';
      svarText.style.color = P.grön;
      tala('Rätt! ' + S.ord.ord.charAt(0).toUpperCase() + S.ord.ord.slice(1) + '.');
      spår('round_done', Math.round(100 * (S.idx + 1) / nivålista(S.niva).length));
      sen(nästa, 1900);
      return;
    }
    S.fel++;
    felIx.forEach(function (i) { if (barn[i]) barn[i].classList.add('fel'); });
    blip(200, 0.18, 'square');
    if (S.fel >= 2) {
      var nästaRätt = S.slots.indexOf(null);
      if (nästaRätt < 0) nästaRätt = felIx[0];
      var ch = rätt[nästaRätt];
      svarText.textContent = 'Nästa bokstav är ' + ch + '.';
      svarText.style.color = P.dämpad;
      tala('Nästa bokstav är ' + ch + '.');
      spår('hint');
      sen(function () {
        Array.prototype.forEach.call(bricklada.children, function (b) {
          if (b.textContent === ch && !b.classList.contains('slut')) b.classList.add('hint');
        });
        horKnapp.classList.add('pulserar');
      }, 500);
      sen(function () {
        Array.prototype.forEach.call(bricklada.children, function (b) {
          if (b.textContent === ch && !b.classList.contains('slut')) b.classList.add('hint');
        });
      }, 1000);
    } else {
      svarText.textContent = 'Nästan. Lyssna igen och prova.';
      svarText.style.color = P.röd;
      tala('Nästan. Lyssna igen och prova.');
      horKnapp.classList.add('pulserar');
    }
    /* de rätta bokstäverna står kvar, de felaktiga går tillbaka till lådan */
    sen(function () {
      felIx.forEach(function (i) {
        var post = S.slots[i];
        if (post) { S.bricka[post.bricka].brukt = false; S.slots[i] = null; }
      });
      ritaSlots(); ritaBrickaOm();
      if (S.fel >= 2) tala(S.ord.ord.charAt(0).toUpperCase() + S.ord.ord.slice(1) + '.');
    }, 900);
  }

  function nästa() {
    horKnapp.classList.remove('pulserar');
    S.idx++;
    var lista = nivålista(S.niva);
    if (S.idx >= lista.length) return nivåKlar();
    nyttOrd();
  }

  function nivåKlar() {
    S.lage = 'ruta';
    var antal = nivålista(S.niva).length;
    rutaText.textContent = 'Nivå ' + S.niva + ' klar!';
    rutaSiffra.textContent = '★ ' + antal;
    rutaKnapp.setAttribute('aria-label', S.niva < 3 ? 'Nästa nivå' : 'Spela igen');
    ruta.hidden = false;
    tala('Nivå ' + S.niva + ' klar. ' + antal + ' stjärnor!');
    blip(700, 0.12); sen(function () { blip(900, 0.16); }, 140);
    if (S.niva < 3) spår('level', S.niva + 1);
  }

  function startaNivå(n) {
    rensaTimers();
    S.niva = n; S.idx = 0;
    var lista = nivålista(n);
    S.stjarnor = 0;
    stjarnText.textContent = '0';
    nivaKnapp.textContent = 'Nivå ' + n;
    ruta.hidden = true;
    hud.hidden = false; spel.hidden = false; startskarm.hidden = true;
    spår('round_start');
    spår('level', n);
    uppmaning.textContent = 'Lyssna och bygg ordet.';
    tala(window.ORD.NIVA_TAL[n]);
    sen(function () { nyttOrd(); }, 900);
    ritaPrickar();
  }

  /* ---------------- händelser ---------------- */
  document.getElementById('spela').addEventListener('click', function () { startaNivå(1); });
  horKnapp.addEventListener('click', function () {
    horKnapp.classList.remove('pulserar');
    if (S.ord) tala(S.ord.ord.charAt(0).toUpperCase() + S.ord.ord.slice(1) + '.');
  });
  nivaKnapp.addEventListener('click', function () {
    startaNivå(S.niva >= 3 ? 1 : S.niva + 1);
  });
  rutaKnapp.addEventListener('click', function () {
    startaNivå(S.niva < 3 ? S.niva + 1 : 1);
  });
  ljudKnapp.addEventListener('click', function () {
    S.ljud = !S.ljud;
    ljudKnapp.textContent = S.ljud ? '🔊' : '🔇';
    ljudKnapp.setAttribute('aria-label', S.ljud ? 'Stäng av ljudet' : 'Sätt på ljudet');
    ljudKnapp.setAttribute('aria-pressed', S.ljud ? 'true' : 'false');
    if (!S.ljud) { try { if (window.__rostStopp) window.__rostStopp(); } catch (e) {} spår('sound_off'); }
  });

  /* dev/test-hake */
  window.__ljud = { S: S, startaNivå: startaNivå, lagg: lagg, taBort: taBort, kontroll: kontroll, nyttOrd: nyttOrd };
})();
