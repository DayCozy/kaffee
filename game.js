'use strict';
/* =========================================================
   UMFRAGE.EXE  –  Einstellungen
   ========================================================= */
const ER_NAME = "Kubilay";
const SIE_NAME = "Leyla";          // z. B. "Lena" – dann wird sie im Dialog mit Namen angesprochen
const WHATSAPP_NUMMER = "4915773335248";   // Format 49151…  – leer = WhatsApp lässt den Kontakt auswählen

(() => {
/* =========================================================
   Helfer
   ========================================================= */
const $ = (s, r = document) => r.querySelector(s);
const sleep = ms => new Promise(r => setTimeout(r, ms));
const RMQ = window.matchMedia('(prefers-reduced-motion: reduce)');
let RM = RMQ.matches;
if (RMQ.addEventListener) RMQ.addEventListener('change', e => { RM = e.matches; });
const el = (tag, cls, txt) => { const e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; };
const ER = ER_NAME.toUpperCase();

/* =========================================================
   Palette (16 Farben, warme Café-Palette)
   ========================================================= */
const PAL = {
  '0': '#1a1220', '1': '#3b2333', '2': '#5e3a3a', '3': '#8a5a3c',
  '4': '#c08552', '5': '#e8b87a', '6': '#f6e7c1', '7': '#fffaf0',
  '8': '#d94f4f', '9': '#f29e9e', 'a': '#5b7f3a', 'b': '#a3c45e',
  'c': '#2e3e66', 'd': '#6f9bd1', 'e': '#f5c542', 'f': '#8e7f99',
};
// Licht der Lampe: jede Farbe eine Stufe heller
const LIGHT = { '0': '1', '1': '2', '2': '3', '3': '4', '4': '5', '5': '6', '6': '7', 'c': 'd', 'a': 'b', '8': '9', 'f': '6' };

/* =========================================================
   Sprites  ( . = transparent )
   ========================================================= */
const SPR = {
  cat: [
    '..0..........0..',
    '..00........00..',
    '..030......030..',
    '..093000000390..',
    '..033332233330..',
    '.03333333333330.',
    '.03370333370330.',
    '.03300333300330.',
    '.03336699663330.',
    '.03366600666330.',
    '..033366663330..',
    '...0333333330...',
    '..033366663330..',
    '.03336666663330.',
    '.03366333366330.',
    '..000000000000..',
  ],
  tailA: [
    '...0.',
    '..030',
    '..030',
    '..030',
    '.030.',
    '.030.',
    '030..',
    '30...',
  ],
  tailB: [
    '.....',
    '...00',
    '..033',
    '..030',
    '..030',
    '.030.',
    '030..',
    '30...',
  ],
  clip: [
    '..000..',
    '0307030',
    '0777770',
    '07ff770',
    '0777770',
    '07fff70',
    '0777770',
    '07ff770',
    '0000000',
  ],
  cupS: [
    '0000000..',
    '0LLLLL0..',
    '077777000',
    '0777770.0',
    '077777000',
    '.00000...',
  ],
  plant: [
    '......a......',
    '.....aba.....',
    '..a..aba..a..',
    '.aba.aba.aba.',
    '.abba.a.abba.',
    '..abbaaabba..',
    '...aaabaaa...',
    '..a..aba..a..',
    '.aba..a..aba.',
    '.abbaaaaabba.',
    '..aabbabbaa..',
    '....aaaaa....',
    '..000000000..',
    '..034444430..',
    '...0444440...',
    '...0444440...',
    '...0333330...',
    '....00000....',
  ],
  neon: [
    '.88.88.',
    '8..8..8',
    '8.....8',
    '.8...8.',
    '..8.8..',
    '...8...',
  ],
  moonBig: [
    '...666..',
    '.6666...',
    '.666....',
    '6666....',
    '6666....',
    '.666....',
    '.6666...',
    '...666..',
  ],
  moon: [
    '.66..',
    '66...',
    '66...',
    '66...',
    '.66..',
  ],
  cloud: [
    '..777....',
    '.77777.77',
    '777777777',
  ],
  gQ: ['000', '..0', '.00', '...', '.0.'],
  gEx: ['.0.', '.0.', '.0.', '...', '.0.'],
  gDots: ['0.0.0'],
  gHeart: ['88.88', '88888', '.888.', '..8..'],

  /* UI */
  arrR: ['0...', '00..', '000.', '0000', '000.', '00..', '0...'],
  arrD: ['0000000', '.00000.', '..000..', '...0...'],
  chk: ['.....0', '....00', '0..00.', '0000..', '.00...'],
  heartF: ['.00.00.', '0890880', '0888880', '.08880.', '..080..', '...0...'],
  heartE: ['.00.00.', '0110110', '0111110', '.01110.', '..010..', '...0...'],
  spkOn: [
    '...0.....',
    '..00...0.',
    '0000.0..0',
    '0000..0.0',
    '0000..0.0',
    '0000.0..0',
    '..00...0.',
    '...0.....',
  ],
  spkOff: [
    '...0.....',
    '..00.....',
    '0000.0.0.',
    '0000..0..',
    '0000.0.0.',
    '0000.....',
    '..00.....',
    '...0.....',
  ],
  confHeart: ['88.88', '89888', '.888.', '..8..'],
  confHeart2: ['99.99', '97999', '.999.', '..9..'],
  confBean: ['.44.', '4434', '4344', '4434', '.44.'],
  confBean2: ['.55.', '5545', '5455', '5545', '.55.'],

  /* Tageszeiten (9x9) */
  tMorgen: [
    '....e....',
    '.e..e..e.',
    '..e...e..',
    '...eee...',
    '..eeeee..',
    'e.eeeee.e',
    '.........',
    '000000000',
    '.0.0.0.0.',
  ],
  tMittag: [
    '....e....',
    '.e.....e.',
    '...eee...',
    '..eeeee..',
    'e.eeeee.e',
    '..eeeee..',
    '...eee...',
    '.e.....e.',
    '....e....',
  ],
  tNachmittag: [
    '..444....',
    '.4eee4...',
    '4eeeee4..',
    '4eeffff..',
    '4ef7777f.',
    '.f777777f',
    'f7777777f',
    '.fffffff.',
    '.........',
  ],
  tAbend: [
    '...ccc...',
    '.ccc...e.',
    '.cc......',
    'ccc....e.',
    'ccc......',
    'ccc...e..',
    '.cc......',
    '.ccc.....',
    '...ccc...',
  ],

  /* ---------- Items (12x12) ---------- */
  cappuccino: [
    '...6..6.....',
    '....6..6....',
    '0000000000..',
    '0665646650..',
    '077777777000',
    '0777777760.0',
    '0777777760.0',
    '077777776000',
    '.06666660...',
    '..000000....',
    '077777777770',
    '.0000000000.',
  ],
  lattemac: [
    '.......f....',
    '...0000f00..',
    '...07777f0..',
    '...0777770..',
    '...0744440..',
    '...0444440..',
    '...0544450..',
    '...0766660..',
    '...0666660..',
    '...0666660..',
    '...0000000..',
    '............',
  ],
  flatwhite: [
    '...000000...',
    '..07777770..',
    '.0744444470.',
    '074774477470',
    '074777777470',
    '074477774470',
    '074447744470',
    '074444444470',
    '.0744444470.',
    '..07777770..',
    '...000000...',
    '............',
  ],
  icedlatte: [
    '.......8....',
    '.......8....',
    '..00000800..',
    '..0d7d58d0..',
    '..0dd558d0..',
    '..055d5850..',
    '..04555840..',
    '..04445840..',
    '..03444840..',
    '..03334330..',
    '..00000000..',
    '............',
  ],
  chai: [
    '............',
    '........3...',
    '.......33...',
    '.000000300..',
    '.055455350..',
    '.09888888000',
    '.098888880.0',
    '.098888880.0',
    '.09888888000',
    '.098888880..',
    '.000000000..',
    '............',
  ],
  matcha: [
    '............',
    '...6...6....',
    '....6...6...',
    '.000000000..',
    '.0bb7bbbb0..',
    '.07777777000',
    '.07aaaaaa0.0',
    '.07bbbbbb0.0',
    '.07777777000',
    '.077777770..',
    '.000000000..',
    '............',
  ],
  schoko: [
    '............',
    '....7.......',
    '....777.....',
    '...77777....',
    '..7787877...',
    '.000000000..',
    '.0ddddddd000',
    '.0d7ddddd0.0',
    '.0ddddddd0.0',
    '.0ddddddd000',
    '.0ccccccc0..',
    '.000000000..',
  ],
  tee: [
    '............',
    '.....00.....',
    '....0bb0....',
    '...000000...',
    '..0bbbbbb0..',
    '0.0b7bbbb000',
    '0bbb7bbbb0.0',
    '.0bbbbbbb0.0',
    '..0bbbbbb000',
    '..0abbbba0..',
    '...000000...',
    '............',
  ],
  zimt: [
    '............',
    '...000000...',
    '..05555550..',
    '.0533373350.',
    '.0535555350.',
    '.0535335350.',
    '.0535575350.',
    '.0533335350.',
    '.0555555350.',
    '..03333350..',
    '...000000...',
    '............',
  ],
  croissant: [
    '............',
    '............',
    '....0000....',
    '..00544500..',
    '.0453443540.',
    '045345543540',
    '045340043540',
    '0430....0340',
    '.00......00.',
    '............',
    '............',
    '............',
  ],
  cheesecake: [
    '............',
    '............',
    '..........00',
    '........0890',
    '......008890',
    '....00888890',
    '..0088888890',
    '066666666660',
    '066666666660',
    '044444444440',
    '000000000000',
    '............',
  ],
  waffel: [
    '............',
    '.0000000000.',
    '.0535353530.',
    '.0333333330.',
    '.0535ee3530.',
    '.0333ee3330.',
    '.0535353530.',
    '.0333333330.',
    '.0535353530.',
    '.0333333330.',
    '.0000000000.',
    '............',
  ],
  brownie: [
    '............',
    '............',
    '.0000000000.',
    '.0272227220.',
    '.0222222220.',
    '.0323232320.',
    '.0333333330.',
    '.0353333530.',
    '.0333353330.',
    '.0333333330.',
    '.0000000000.',
    '............',
  ],
  tiramisu: [
    '............',
    '............',
    '.0000000000.',
    '.0232323230.',
    '.0666666660.',
    '.0444444440.',
    '.0666666660.',
    '.0434343430.',
    '.0666666660.',
    '.0444444440.',
    '.0000000000.',
    '............',
  ],
  bagel: [
    '............',
    '...000000...',
    '..04744740..',
    '.0444444440.',
    '.0474004740.',
    '.0440..0440.',
    '.0470..0740.',
    '.0444004440.',
    '.0347444730.',
    '..03333330..',
    '...000000...',
    '............',
  ],
  avocado: [
    '............',
    '..00000000..',
    '.0455555540.',
    '045bbbbbb540',
    '045babbab540',
    '045bbbbbb540',
    '045bab8bb540',
    '045bbbbbb540',
    '045555555540',
    '044444444440',
    '000000000000',
    '............',
  ],
  quiche: [
    '............',
    '...000000...',
    '..04444440..',
    '.04eeeeee40.',
    '04eeaeeeee40',
    '04eeeeeaee40',
    '04e8eeeeee40',
    '04eeeeae8e40',
    '.04eeeeee40.',
    '..04444440..',
    '...000000...',
    '............',
  ],
  panini: [
    '............',
    '............',
    '............',
    '.0000000000.',
    '044434443440',
    '043444344430',
    '0b8eb8eb8eb0',
    '044434443440',
    '034443444430',
    '.0000000000.',
    '............',
    '............',
  ],
  pancakes: [
    '............',
    '....0ee0....',
    '.0000000000.',
    '033333333330',
    '045555553540',
    '.0000000300.',
    '045555555540',
    '.0000000000.',
    '045555555540',
    '.0000000000.',
    '0ffffffffff0',
    '.0000000000.',
  ],
  shakshuka: [
    '............',
    '..00000000..',
    '.0188888810.',
    '018778888810',
    '0187e788a810',
    '018778887810',
    '0188a87e7810',
    '018888877810',
    '.0188888810.',
    '..0000000000',
    '..........00',
    '............',
  ],
  frenchtoast: [
    '............',
    '..00000000..',
    '.0444444440.',
    '045575575540',
    '045555555540',
    '045585575540',
    '0455c5555540',
    '045575555540',
    '044444444440',
    '000000000000',
    '0ffffffffff0',
    '.0000000000.',
  ],
  acai: [
    '............',
    '............',
    '..00000000..',
    '.0f8fe1fbf0.',
    '0ff1fefff8f0',
    '000000000000',
    '077777777770',
    '.0777777760.',
    '..07777760..',
    '...000000...',
    '............',
    '............',
  ],
  pizza: [
    '............',
    '.0000000000.',
    '044444444440',
    '.0e8eeee8e0.',
    '.0eeeeaeee0.',
    '..0ee8eee0..',
    '..0eeeeee0..',
    '...0e8ee0...',
    '...0eeee0...',
    '....0ee0....',
    '.....00.....',
    '............',
  ],
  pasta: [
    '..........f.',
    '.........f..',
    '...e5e5ef...',
    '..5e888e5e..',
    '.e5e8a8e5e5.',
    '000000000000',
    '077777777770',
    '.0777777760.',
    '..07777760..',
    '...000000...',
    '............',
    '............',
  ],
  sushi: [
    '............',
    '...000000...',
    '..01111110..',
    '.0177777710.',
    '.0177997710.',
    '.01799b9710.',
    '.0177997710.',
    '.0177777710.',
    '..01111110..',
    '...000000...',
    '............',
    '............',
  ],
  burger: [
    '............',
    '...000000...',
    '..04444440..',
    '.0474474740.',
    '.0444444440.',
    '0bbbbbbbbbb0',
    '0eeeeeeeeee0',
    '022222222220',
    '088888888880',
    '.0444444440.',
    '..00000000..',
    '............',
  ],
  doener: [
    '............',
    '..b8b3b8b...',
    '.0b33b83b30.',
    '.07b37b3730.',
    '055555555550',
    '054555555450',
    '.0555555550.',
    '.0545555450.',
    '..05555550..',
    '..05555550..',
    '...055550...',
    '....0000....',
  ],
};

/* Item-Katalog */
const CATS = [
  { id: 'trinken', label: 'Getränke', icon: 'cappuccino', items: [
    ['cappuccino', 'Cappuc\u00ADcino'], ['lattemac', 'Latte Mac\u00ADchiato'], ['flatwhite', 'Flat White'], ['icedlatte', 'Iced Latte'],
    ['chai', 'Chai Latte'], ['matcha', 'Matcha Latte'], ['schoko', 'Heiße Scho\u00ADkolade'], ['tee', 'Tee']] },
  { id: 'suess', label: 'Süß', icon: 'zimt', items: [
    ['zimt', 'Zimt\u00ADschnecke'], ['croissant', 'Croissant'], ['cheesecake', 'Cheese\u00ADcake'], ['waffel', 'Waffeln'],
    ['brownie', 'Brownie'], ['tiramisu', 'Tiramisu']] },
  { id: 'herzhaft', label: 'Herzhaft', icon: 'avocado', items: [
    ['bagel', 'Bagel'], ['avocado', 'Avocado-Toast'], ['quiche', 'Quiche'], ['panini', 'Panini']] },
  { id: 'brunch', label: 'Brunch', icon: 'pancakes', items: [
    ['pancakes', 'Pancakes'], ['shakshuka', 'Shakshuka'], ['frenchtoast', 'French Toast'], ['acai', 'Açaí-Bowl']] },
  { id: 'essen', label: 'Richtig essen', icon: 'pizza', items: [
    ['pizza', 'Pizza'], ['pasta', 'Pasta'], ['sushi', 'Sushi'], ['burger', 'Burger'], ['doener', 'Döner']] },
];
const ITEM = {};
CATS.forEach(c => c.items.forEach(([id, name]) => { ITEM[id] = { id, name: name.replace(/\u00AD/g, ''), cat: c.id }; }));

// Sprites prüfen (alle Zeilen gleich lang)
for (const k in SPR) {
  const w = SPR[k][0].length;
  SPR[k].forEach((r, i) => { if (r.length !== w) console.warn(`Sprite ${k} Zeile ${i}: ${r.length} statt ${w}`); });
}

/* =========================================================
   Sprite → <canvas> fürs DOM (scharf auf jedem Display)
   ========================================================= */
function spriteEl(spr, scale, opts = {}) {
  const rows = typeof spr === 'string' ? SPR[spr] : spr;
  const w = rows[0].length, h = rows.length;
  const d = Math.max(1, Math.round(window.devicePixelRatio || 1));
  const u = scale * d;
  const c = document.createElement('canvas');
  c.width = w * u; c.height = h * u;
  c.style.width = w * scale + 'px'; c.style.height = h * scale + 'px';
  const x = c.getContext('2d');
  rows.forEach((r, j) => {
    for (let i = 0; i < r.length; i++) {
      let ch = r[opts.flip ? r.length - 1 - i : i];
      if (opts.map && opts.map[ch]) ch = opts.map[ch];
      if (!PAL[ch]) continue;
      x.fillStyle = PAL[ch]; x.fillRect(i * u, j * u, u, u);
    }
  });
  c.className = 'spr' + (opts.cls ? ' ' + opts.cls : '');
  c.setAttribute('aria-hidden', 'true');
  return c;
}
function fillSprites(root = document) {
  root.querySelectorAll('[data-spr]').forEach(s => {
    if (s.firstChild) return;
    const name = s.dataset.spr;
    const flip = name === 'arrL';
    s.appendChild(spriteEl(flip ? 'arrR' : name, name.startsWith('arr') ? 3 : 2, { flip }));
  });
}

/* Hintergrund-Kachel + Favicon */
(function decor() {
  const TILE = [
    '1111111111111111',
    '1111111111111111',
    '1112211111111111',
    '1122221111111111',
    '1121221111111111',
    '1122121111111111',
    '1112211111111111',
    '1111111111111111',
    '1111111111111111',
    '1111111111211111',
    '1111111111111111',
    '1111111111111111',
    '1111111111111111',
    '1111111111111111',
    '1111111111111111',
    '1111111111111111',
  ];
  const t = spriteEl(TILE, 4);
  document.body.style.backgroundImage = `url(${t.toDataURL()})`;
  const f = document.createElement('canvas'); f.width = f.height = 32;
  const fx = f.getContext('2d');
  SPR.clip.forEach((r, j) => { for (let i = 0; i < r.length; i++) { if (!PAL[r[i]]) continue; fx.fillStyle = PAL[r[i]]; fx.fillRect(5 + i * 3, 2 + j * 3, 3, 3); } });
  $('#favicon').href = f.toDataURL();
})();

/* =========================================================
   Sound (Web Audio, 8-Bit, standardmäßig AUS)
   ========================================================= */
const Snd = {
  on: false, ac: null,
  init() {
    if (!this.ac) {
      const A = window.AudioContext || window.webkitAudioContext;
      if (!A) return false;
      this.ac = new A();
    }
    if (this.ac.state === 'suspended') this.ac.resume();
    return true;
  },
  tone(f, d, o = {}) {
    if (!this.on || !this.ac) return;
    const t0 = this.ac.currentTime + (o.at || 0);
    const osc = this.ac.createOscillator(), gn = this.ac.createGain();
    osc.type = o.type || 'square';
    osc.frequency.setValueAtTime(f, t0);
    if (o.to) osc.frequency.exponentialRampToValueAtTime(o.to, t0 + d);
    const v = o.vol || 0.045;
    gn.gain.setValueAtTime(v, t0);
    gn.gain.setValueAtTime(v, t0 + d * 0.75);
    gn.gain.linearRampToValueAtTime(0.0001, t0 + d);
    osc.connect(gn); gn.connect(this.ac.destination);
    osc.start(t0); osc.stop(t0 + d + 0.03);
  },
  blip() { this.tone(988, 0.025, { vol: 0.018 }); },
  cursor() { this.tone(660, 0.045, { vol: 0.035 }); },
  next() { this.tone(523, 0.04, { vol: 0.03 }); this.tone(784, 0.05, { at: 0.04, vol: 0.03 }); },
  ok() { this.tone(523, 0.06); this.tone(784, 0.06, { at: 0.06 }); this.tone(1047, 0.1, { at: 0.12 }); },
  flee() { this.tone(1200, 0.16, { to: 180, vol: 0.04 }); this.tone(220, 0.06, { at: 0.14, type: 'triangle', vol: 0.06 }); },
  bump() { this.tone(140, 0.08, { type: 'triangle', vol: 0.07 }); },
  fanfare() {
    const n = [[523, 0, .1], [659, .1, .1], [784, .2, .1], [1047, .3, .22], [784, .55, .1], [1047, .65, .45]];
    n.forEach(([f, at, d]) => this.tone(f, d, { at, vol: 0.05 }));
    [[131, 0, .3], [196, .3, .25], [262, .55, .55]].forEach(([f, at, d]) => this.tone(f, d, { at, type: 'triangle', vol: 0.09 }));
  },
  whoosh() { this.tone(200, 0.35, { to: 1600, vol: 0.03 }); },
};
const sndBtn = $('#snd');
function renderSnd() {
  const ico = sndBtn.querySelector('.ico');
  ico.innerHTML = '';
  ico.appendChild(spriteEl(Snd.on ? 'spkOn' : 'spkOff', 2));
  $('#sndtxt').textContent = Snd.on ? 'AN' : 'AUS';
  sndBtn.setAttribute('aria-pressed', String(Snd.on));
  sndBtn.setAttribute('aria-label', Snd.on ? 'Ton ausschalten' : 'Ton einschalten');
}
sndBtn.addEventListener('click', e => {
  e.stopPropagation();
  Snd.on = !Snd.on;
  if (Snd.on) { Snd.init(); Snd.ok(); }
  renderSnd();
});

/* =========================================================
   Szenen-Renderer (112 x 72 Pixel, ganzzahlig skaliert)
   ========================================================= */
const SW = 112, SH = 72;
const buf = document.createElement('canvas'); buf.width = SW; buf.height = SH;
const g = buf.getContext('2d');
const sceneC = $('#scene');
const sctx = sceneC.getContext('2d');
const scene = { name: 'title', bubble: null, talking: false, drink: 'kaffee' };
const bgCache = {};

function R(c, x, y, w, h, col) { c.fillStyle = PAL[col]; c.fillRect(x, y, w, h); }
function P(c, x, y, col) { c.fillStyle = PAL[col]; c.fillRect(x, y, 1, 1); }
function S(c, rows, x, y, o = {}) {
  for (let j = 0; j < rows.length; j++) {
    if (o.clipY != null && y + j >= o.clipY) break;
    const r = rows[j];
    for (let i = 0; i < r.length; i++) {
      let ch = r[o.flip ? r.length - 1 - i : i];
      if (o.map && o.map[ch]) ch = o.map[ch];
      if (!PAL[ch]) continue;
      c.fillStyle = PAL[ch]; c.fillRect(x + i, y + j, 1, 1);
    }
  }
}
function rng(seed) { let s = seed >>> 0; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }

function catRows(o) {
  const rows = SPR.cat.slice();
  if (o.blink) rows[6] = '.03333333333330.';
  else if (o.look) rows[6] = '.03307333307330.';
  if (o.talk) rows[10] = rows[10].slice(0, 7) + '88' + rows[10].slice(9);
  return rows;
}
function drawCat(c, x, y, o = {}) {
  if (!o.noTail) S(c, o.tail ? SPR.tailB : SPR.tailA, x + 12, y + 7);
  S(c, catRows(o), x, y, { clipY: o.clipY });
}
function drawBubble(c, x, y, kind) {
  R(c, x, y, 11, 9, '0'); R(c, x + 1, y + 1, 9, 7, '7');
  P(c, x + 2, y + 9, '0'); P(c, x + 1, y + 10, '0');
  if (kind === '?') S(c, SPR.gQ, x + 4, y + 2);
  else if (kind === '!') S(c, SPR.gEx, x + 4, y + 2);
  else if (kind === 'dots') S(c, SPR.gDots, x + 3, y + 4);
  else if (kind === 'heart') S(c, SPR.gHeart, x + 3, y + 2);
}
function drawSteam(c, x, y, f) {
  for (let w = 0; w < 2; w++) {
    for (let k = 0; k < 6; k++) {
      if ((k + f + w) % 3 === 0) continue;
      const dx = Math.round(Math.sin(f * 0.6 + k * 0.9 + w * 2));
      P(c, x + w * 3 + dx, y - k, '6');
    }
  }
}

/* --- Hintergründe (einmal gezeichnet, dann gecacht) --- */
const titleStars = (() => { const r = rng(7); const a = []; for (let i = 0; i < 26; i++) a.push({ x: (r() * SW) | 0, y: (r() * 46) | 0, p: (r() * 24) | 0 }); return a; })();
const cafeStars = (() => { const r = rng(42); const a = []; for (let i = 0; i < 14; i++) a.push({ x: 8 + ((r() * 28) | 0), y: 8 + ((r() * 24) | 0), p: (r() * 20) | 0 }); return a; })();

function bgTitle(c) {
  R(c, 0, 0, SW, 56, '1');
  titleStars.forEach(s => P(c, s.x, s.y, 'f'));
  for (let y = 48; y < 56; y++) for (let x = 0; x < SW; x++) if (((x + y) & 1) === 0 && (y > 51 || (x & 3) === 0)) P(c, x, y, '2');
  R(c, 0, 56, SW, 16, '2');
  R(c, 0, 56, SW, 1, '3');
  for (let y = 57; y < SH; y++) for (let x = 0; x < SW; x++) {
    const dx = (x - 56) / 30, dy = (y - 60) / 7;
    if (dx * dx + dy * dy < 1 && ((x + y) & 1) === 0) P(c, x, y, '3');
  }
  // Kissen
  R(c, 40, 52, 32, 7, '0'); R(c, 41, 53, 30, 5, '8'); R(c, 41, 53, 30, 1, '9');
  P(c, 39, 58, '0'); P(c, 72, 58, '0'); P(c, 40, 59, 'e'); P(c, 71, 59, 'e');
  // Mond
  S(c, SPR.moonBig, 93, 5);
}

function bgSurvey(c) {
  R(c, 0, 0, SW, 50, '5');
  for (let y = 3; y < 50; y += 6) for (let x = ((y / 6) | 0) % 2 ? 3 : 0; x < SW; x += 6) P(c, x, y, '6');
  R(c, 0, 50, SW, 1, '3'); R(c, 0, 51, SW, 4, '4'); R(c, 0, 55, SW, 1, '0');
  R(c, 0, 56, SW, 16, '4');
  for (let y = 56; y < SH; y += 4) {
    R(c, 0, y, SW, 1, '3');
    for (let x = ((y / 4) | 0) % 2 ? 12 : 0; x < SW; x += 24) R(c, x, y, 1, 4, '3');
  }
  // Fenster (Scheiben werden live gezeichnet)
  R(c, 7, 7, 32, 28, '0'); R(c, 8, 8, 30, 26, '7');
  R(c, 5, 35, 36, 2, '4'); R(c, 5, 35, 36, 1, '6'); R(c, 5, 37, 36, 1, '3');
  // Bild an der Wand
  R(c, 70, 9, 20, 16, '0'); R(c, 71, 10, 18, 14, '3'); R(c, 73, 12, 14, 10, 'd');
  R(c, 73, 18, 14, 4, 'b'); R(c, 76, 17, 6, 1, 'b'); R(c, 77, 16, 3, 1, 'b'); R(c, 73, 20, 14, 2, 'a');
  P(c, 84, 14, 'e'); P(c, 85, 14, 'e'); P(c, 84, 13, 'e'); P(c, 85, 13, 'e');
  // Pflanze
  S(c, SPR.plant, 94, 38);
}

function bgCafe(c) {
  R(c, 0, 0, SW, 40, '2');
  for (let x = 3; x < SW; x += 8) for (let y = 1; y < 40; y += 3) P(c, x, y, '1');
  R(c, 0, 40, SW, 1, '4'); R(c, 0, 41, SW, 1, '3');
  R(c, 0, 42, SW, 13, '3');
  for (let x = 3; x < SW; x += 7) R(c, x, 43, 1, 11, '2');
  R(c, 0, 55, SW, 1, '0');
  for (let y = 56; y < SH; y += 4) for (let x = 0; x < SW; x += 4) R(c, x, y, 4, 4, ((x + y) / 4) % 2 ? '1' : '2');
  // Fenster
  R(c, 5, 5, 34, 30, '0'); R(c, 6, 6, 32, 28, '4'); R(c, 8, 8, 28, 24, 'c');
  S(c, SPR.moon, 30, 10);
  R(c, 21, 8, 2, 24, '4'); R(c, 8, 19, 28, 2, '4');
  R(c, 3, 34, 38, 3, '4'); R(c, 3, 34, 38, 1, '5'); R(c, 3, 37, 38, 1, '0');
  // Tafel mit "Kreide"
  R(c, 86, 4, 22, 15, '0'); R(c, 87, 5, 20, 13, '4'); R(c, 88, 6, 18, 11, '1');
  [[90, 8, 9], [90, 11, 12], [90, 14, 7]].forEach(([x, y, w]) => { for (let i = 0; i < w; i++) if (i % 4 !== 3) P(c, x + i, y, '6'); });
  // Regal
  R(c, 86, 26, 22, 2, '4'); R(c, 86, 28, 22, 1, '0');
  R(c, 88, 20, 4, 6, '0'); R(c, 89, 21, 2, 5, 'e');
  R(c, 94, 21, 5, 5, '0'); R(c, 95, 22, 3, 4, 'b');
  R(c, 101, 19, 4, 7, '0'); R(c, 102, 20, 2, 6, '6');
  // Lampe
  R(c, 76, 0, 1, 10, '0');
  for (let i = 0; i < 5; i++) { R(c, 74 - i, 10 + i, 5 + i * 2, 1, '4'); P(c, 73 - i, 10 + i, '0'); P(c, 79 + i, 10 + i, '0'); }
  R(c, 73, 9, 7, 1, '0'); R(c, 69, 15, 15, 1, '0'); R(c, 74, 11, 1, 3, '5');
  R(c, 75, 16, 3, 1, 'e');
  // Stühle
  R(c, 45, 33, 2, 31, '0'); R(c, 45, 33, 4, 2, '0');
  R(c, 45, 49, 13, 3, '0'); R(c, 46, 50, 11, 1, '3'); R(c, 55, 52, 2, 12, '0');
  R(c, 105, 33, 2, 31, '0'); R(c, 103, 33, 4, 2, '0');
  R(c, 94, 49, 13, 3, '0'); R(c, 95, 50, 11, 1, '3'); R(c, 95, 52, 2, 12, '0');
  // Tisch
  R(c, 58, 44, 36, 3, '0'); R(c, 59, 44, 34, 1, '5'); R(c, 59, 45, 34, 1, '4');
  R(c, 75, 47, 3, 15, '0'); R(c, 76, 47, 1, 15, '1');
  R(c, 69, 62, 15, 2, '0');
  lampLight(c);
}

function lampLight(c) {
  const id = c.getImageData(0, 0, SW, SH), d = id.data;
  const rev = {}, rgb = {};
  for (const k in PAL) {
    const h = PAL[k];
    const v = [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];
    rgb[k] = v; rev[v.join(',')] = k;
  }
  for (let y = 17; y < SH; y++) {
    const hw = 3 + (y - 17) * 0.42;
    for (let x = 0; x < SW; x++) {
      const dx = Math.abs(x - 76.5);
      if (dx > hw) continue;
      const on = dx < hw * 0.55 ? ((x + y) & 1) === 0 : ((x & 1) === 0 && (y & 1) === 0);
      if (!on) continue;
      const i = (y * SW + x) * 4;
      const ch = rev[d[i] + ',' + d[i + 1] + ',' + d[i + 2]];
      const L = ch && LIGHT[ch];
      if (!L) continue;
      d[i] = rgb[L][0]; d[i + 1] = rgb[L][1]; d[i + 2] = rgb[L][2];
    }
  }
  c.putImageData(id, 0, 0);
}

function bg(name) {
  if (!bgCache[name]) {
    const c = document.createElement('canvas'); c.width = SW; c.height = SH;
    const x = c.getContext('2d');
    ({ title: bgTitle, survey: bgSurvey, cafe: bgCafe })[name](x);
    bgCache[name] = c;
  }
  return bgCache[name];
}

/* --- Live-Ebenen pro Szene --- */
function drawTitle(c, f) {
  c.drawImage(bg('title'), 0, 0);
  titleStars.forEach(s => { if ((f + s.p) % 24 < 3) P(c, s.x, s.y, '7'); });
  const blink = f % 37 < 2;
  const look = ((f >> 4) % 5) === 2;
  drawCat(c, 48, 39, { blink, look, tail: (f >> 2) % 2 });
  if (f % 60 > 34) drawBubble(c, 63, 26, 'dots');
}

function drawSurvey(c, f) {
  c.drawImage(bg('survey'), 0, 0);
  // Fensterscheiben mit ziehenden Wolken
  c.save(); c.beginPath(); c.rect(10, 10, 26, 22); c.clip();
  R(c, 10, 10, 26, 22, 'd');
  const cx = ((f * 0.25) | 0) % 50 - 12;
  S(c, SPR.cloud, 10 + cx, 13); S(c, SPR.cloud, 10 + ((cx + 27) % 50) - 12, 23);
  c.restore();
  R(c, 22, 10, 2, 22, '7'); R(c, 10, 20, 26, 2, '7');
  // Mokka hinterm Tisch
  const blink = f % 41 < 2;
  drawCat(c, 44, 28, { blink, look: false, talk: scene.talking && (f & 1), noTail: true, clipY: 44 });
  // Tisch
  R(c, 24, 43, 64, 1, '0'); R(c, 24, 44, 64, 2, '4'); R(c, 24, 44, 64, 1, '5'); R(c, 24, 46, 64, 1, '0');
  R(c, 26, 47, 60, 9, '3'); R(c, 26, 47, 1, 9, '0'); R(c, 85, 47, 1, 9, '0');
  R(c, 33, 49, 20, 5, '0'); R(c, 34, 50, 18, 3, '2'); R(c, 42, 51, 2, 1, '5');
  R(c, 59, 49, 20, 5, '0'); R(c, 60, 50, 18, 3, '2'); R(c, 68, 51, 2, 1, '5');
  // Klemmbrett + Tasse
  S(c, SPR.clip, 57, 36);
  S(c, SPR.cupS, 29, 37, { map: { L: '3' } });
  drawSteam(c, 30, 35, RM ? 0 : f);
  if (scene.bubble) drawBubble(c, 59, 17, scene.bubble);
}

const DRINK_COL = { kaffee: '3', tee: '4', matcha: 'b', schoko: '2' };
function drawCafe(c, f) {
  c.drawImage(bg('cafe'), 0, 0);
  cafeStars.forEach(s => {
    if (s.x >= 21 && s.x <= 22) return;
    if (s.y >= 19 && s.y <= 20) return;
    if (s.x >= 29 && s.y <= 15) return;
    P(c, s.x, s.y, (f + s.p) % 20 < 3 ? '7' : 'f');
  });
  // Neon-Herz an der Wand
  const neonOn = !(f % 53 === 7 || f % 53 === 9);
  S(c, SPR.neon, 52, 13, { map: neonOn ? null : { '8': '1' } });
  // Mokka auf der Fensterbank
  drawCat(c, 13, 18, { blink: f % 43 < 2, look: true, tail: (f >> 3) % 2 });
  // Tassen
  S(c, SPR.cupS, 64, 38, { map: { L: DRINK_COL[scene.drink] || '3' } });
  S(c, SPR.cupS, 80, 38, { map: { L: '3' }, flip: true });
  const sf = RM ? 0 : f;
  drawSteam(c, 65, 36, sf); drawSteam(c, 83, 36, sf + 3);
  if (scene.bubble) drawBubble(c, 25, 4, scene.bubble);
}

const DRAW = { title: drawTitle, survey: drawSurvey, cafe: drawCafe };
let sceneScale = 3;
function layoutScene() {
  const vw = Math.min(document.documentElement.clientWidth, 480);
  const avail = vw - 16 - 8;
  const hFrac = $('#app').dataset.mode === 'title' ? 0.42 : 0.34;
  let k = Math.min(Math.floor(avail / SW), Math.floor((window.innerHeight * hFrac) / SH), 5);
  k = Math.max(k, Math.min(2, Math.floor(avail / SW)), 1);
  sceneScale = k;
  const dpr = window.devicePixelRatio || 1;
  sceneC.style.width = SW * k + 'px';
  sceneC.style.height = SH * k + 'px';
  sceneC.width = Math.round(SW * k * dpr);
  sceneC.height = Math.round(SH * k * dpr);
  lastDrawn = -1;
}
let lastDrawn = -1, t0 = performance.now();
function loop(now) {
  const f = RM ? 0 : Math.floor((now - t0) / 125);
  const key = f + '|' + scene.name + '|' + scene.bubble + '|' + scene.talking + '|' + scene.drink;
  if (key !== lastDrawn && sceneC.offsetParent !== null) {
    lastDrawn = key;
    DRAW[scene.name](g, f);
    sctx.imageSmoothingEnabled = false;
    sctx.drawImage(buf, 0, 0, sceneC.width, sceneC.height);
  }
  requestAnimationFrame(loop);
}
function setScene(n) { scene.name = n; scene.bubble = null; lastDrawn = -1; }

/* =========================================================
   Overlay: Pixel-Wipe & Konfetti
   ========================================================= */
const fx = $('#fx'), fctx = fx.getContext('2d');
function sizeFx() {
  const d = window.devicePixelRatio || 1;
  fx.width = Math.round(window.innerWidth * d); fx.height = Math.round(window.innerHeight * d);
  fctx.imageSmoothingEnabled = false;
}
function wipe(mid) {
  return new Promise(resolve => {
    if (RM) { mid(); resolve(); return; }
    sizeFx(); fx.classList.add('block');
    Snd.whoosh();
    const d = window.devicePixelRatio || 1;
    const B = Math.ceil(28 * d);
    const cols = Math.ceil(fx.width / B), rows = Math.ceil(fx.height / B);
    const r = rng(99);
    const cells = [];
    for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) cells.push({ x, y, k: (x + y) / (cols + rows) + r() * 0.18 });
    const T = 420, start = performance.now();
    let phase = 0, swapped = false;
    function step(now) {
      const p = Math.min(1, (now - start - phase * T) / T);
      fctx.clearRect(0, 0, fx.width, fx.height);
      if (phase === 0 && now - start < 70) { fctx.fillStyle = PAL['7']; fctx.fillRect(0, 0, fx.width, fx.height); }
      cells.forEach(c => {
        const t = c.k / 1.18;
        const show = phase === 0 ? p >= t : p < t;
        if (!show) return;
        fctx.fillStyle = (c.x + c.y) % 2 ? PAL['0'] : PAL['1'];
        fctx.fillRect(c.x * B, c.y * B, B, B);
      });
      if (p >= 1 && phase === 0) {
        if (!swapped) { swapped = true; mid(); }
        phase = 1;
      } else if (p >= 1 && phase === 1) {
        fctx.clearRect(0, 0, fx.width, fx.height);
        fx.classList.remove('block');
        resolve();
        return;
      }
      requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  });
}

let confettiId = 0;
function stopConfetti() { confettiId++; fctx.clearRect(0, 0, fx.width, fx.height); }
function confetti() {
  sizeFx();
  const myId = ++confettiId;
  const d = window.devicePixelRatio || 1;
  const U = Math.round(4 * d);
  const W = fx.width, H = fx.height;
  const kinds = ['confHeart', 'confHeart2', 'confBean', 'confBean2'];
  const N = RM ? 36 : 130;
  const parts = [];
  for (let i = 0; i < N; i++) {
    parts.push({
      x: Math.random() * W, y: RM ? Math.random() * H * 0.7 : -Math.random() * H * 0.8 - 20,
      vy: (1.2 + Math.random() * 2.2) * d, ph: Math.random() * 6.28, sw: (0.6 + Math.random()) * d,
      s: SPR[kinds[i % 4]],
    });
  }
  function drawP(p) {
    const x0 = Math.round(p.x / U) * U, y0 = Math.round(p.y / U) * U;
    p.s.forEach((r, j) => { for (let i = 0; i < r.length; i++) { const ch = r[i]; if (!PAL[ch]) continue; fctx.fillStyle = PAL[ch]; fctx.fillRect(x0 + i * U, y0 + j * U, U, U); } });
  }
  if (RM) {
    fctx.clearRect(0, 0, W, H); parts.forEach(drawP);
    setTimeout(() => { if (myId === confettiId) fctx.clearRect(0, 0, W, H); }, 2200);
    return;
  }
  const start = performance.now();
  (function frame(now) {
    if (myId !== confettiId) return;
    const el2 = now - start;
    fctx.clearRect(0, 0, W, H);
    parts.forEach(p => { p.y += p.vy; p.x += Math.sin(p.ph + el2 / 260) * p.sw; drawP(p); });
    if (el2 < 4500) requestAnimationFrame(frame); else fctx.clearRect(0, 0, W, H);
  })(start);
}

/* =========================================================
   Dialog-Engine (Schreibmaschine, Tippen überspringt, ▼ weiter)
   ========================================================= */
const app = $('#app'), dlg = $('#dlg'), dlgText = $('#dlgtext'), menu = $('#menu'), nameTag = $('#nametag'), live = $('#live');
const D = { typing: false, skip: false, waitRes: null };
const state = { menuKey: null, startRes: null, answers: {}, sel: new Set(), tab: 'trinken', date: null, time: null, note: '' };

function setMode(m) {
  if (m !== 'talk' && m !== app.dataset.mode) stopConfetti();
  app.dataset.mode = m;
  window.scrollTo(0, 0);
  layoutScene();
}
function setWho(who) {
  if (who) { nameTag.textContent = who; nameTag.classList.remove('off'); }
  else nameTag.classList.add('off');
}
function renderTyped(text, n) {
  dlgText.textContent = '';
  dlgText.appendChild(document.createTextNode(text.slice(0, n)));
  if (n < text.length) dlgText.appendChild(el('span', 'ghost', text.slice(n)));
}
async function typeText(text, who) {
  if (who !== undefined) setWho(who);
  dlg.classList.remove('wait');
  live.textContent = (who ? who + ': ' : '') + text;
  D.typing = true; D.skip = false; scene.talking = true;
  if (RM) { renderTyped(text, text.length); }
  else {
    for (let i = 1; i <= text.length; i++) {
      if (D.skip) break;
      renderTyped(text, i);
      const ch = text[i - 1];
      if (i % 2 === 0 && ch !== ' ') Snd.blip();
      await sleep(/[.!?]/.test(ch) && text[i] === ' ' ? 170 : ch === ',' ? 90 : 26);
    }
    renderTyped(text, text.length);
  }
  D.typing = false; D.skip = false; scene.talking = false;
}
function waitAdvance() {
  dlg.classList.add('wait');
  return new Promise(r => { D.waitRes = () => { D.waitRes = null; dlg.classList.remove('wait'); Snd.next(); r(); }; });
}
function advanceDialog() {
  if (D.typing) { D.skip = true; return; }
  if (D.waitRes) D.waitRes();
}
async function say(text, who) { await typeText(text, who); await waitAdvance(); }

dlg.addEventListener('click', advanceDialog);
$('#scenewrap').addEventListener('click', () => {
  if (app.dataset.mode === 'title') { if (state.startRes) state.startRes(); }
  else advanceDialog();
});

function ensureVisible(node) {
  requestAnimationFrame(() => {
    const r = node.getBoundingClientRect();
    if (r.bottom > window.innerHeight || r.top < 0) node.scrollIntoView({ block: 'nearest', behavior: RM ? 'auto' : 'smooth' });
  });
}
function optBtn(label, cls) {
  const b = el('button', 'btn opt' + (cls ? ' ' + cls : ''));
  b.type = 'button';
  const cur = el('span', 'cur'); cur.appendChild(spriteEl('arrR', 3));
  b.append(cur, document.createTextNode(label));
  return b;
}

/* --- Auswahlmenü mit ▶-Cursor --- */
function choose(opts, cols = 2) {
  return new Promise(resolve => {
    menu.className = 'menu' + (cols === 1 ? ' one' : '');
    menu.innerHTML = '';
    let cur = 0, finished = false;
    const btns = opts.map((o, i) => {
      const b = optBtn(o);
      b.addEventListener('click', e => { e.stopPropagation(); done(i); });
      b.addEventListener('mouseenter', () => setCur(i));
      b.addEventListener('focus', () => setCur(i));
      menu.appendChild(b);
      return b;
    });
    function setCur(i) {
      if (i !== cur) Snd.cursor();
      cur = i;
      btns.forEach((b, j) => b.classList.toggle('on', j === i));
    }
    function done(i) {
      if (finished) return;
      finished = true; state.menuKey = null;
      Snd.ok();
      menu.innerHTML = '';
      resolve(i);
    }
    btns[0].classList.add('on');
    btns[0].focus({ preventScroll: true });
    ensureVisible(menu);
    state.menuKey = e => {
      const k = e.key; let dlt = 0;
      if (k === 'ArrowDown') dlt = cols; else if (k === 'ArrowUp') dlt = -cols;
      else if (k === 'ArrowRight') dlt = 1; else if (k === 'ArrowLeft') dlt = -1;
      if (dlt) {
        e.preventDefault();
        const n = (cur + dlt + btns.length) % btns.length;
        setCur(n); btns[n].focus({ preventScroll: true });
        return true;
      }
      if (k === 'Enter' || k === ' ') { e.preventDefault(); done(cur); return true; }
      return false;
    };
  });
}

/* --- Herzen 1–10 --- */
function rate() {
  return new Promise(resolve => {
    menu.className = 'menu one'; menu.innerHTML = '';
    const box = el('div', 'rate');
    const row = el('div', 'hearts');
    row.setAttribute('role', 'radiogroup'); row.setAttribute('aria-label', 'Wie war dein Tag, 1 bis 10');
    const lbl = el('p', 'rate-lbl', 'Tipp ein Herz an');
    const ok = el('button', 'btn btn-go', 'OK'); ok.type = 'button'; ok.setAttribute('aria-disabled', 'true');
    const sc = window.innerWidth < 370 ? 3 : 4;
    const words = ['', 'AUTSCH', 'AUTSCH', 'NAJA', 'GEHT SO', 'GEHT SO', 'OKAY', 'GUT', 'GUT', 'MEGA', 'PERFEKT'];
    let v = 0, finished = false;
    const hs = [];
    for (let i = 1; i <= 10; i++) {
      const b = el('button', 'heart'); b.type = 'button';
      b.setAttribute('role', 'radio'); b.setAttribute('aria-checked', 'false'); b.setAttribute('aria-label', i + ' von 10');
      b.append(spriteEl('heartE', sc, { cls: 'h-empty' }), spriteEl('heartF', sc, { cls: 'h-full' }));
      b.addEventListener('click', e => { e.stopPropagation(); set(i); });
      row.appendChild(b); hs.push(b);
    }
    function set(i) {
      if (i !== v) Snd.cursor();
      v = Math.max(1, Math.min(10, i));
      hs.forEach((b, j) => { b.classList.toggle('full', j < v); b.setAttribute('aria-checked', String(j === v - 1)); });
      lbl.textContent = `${v}/10  ${words[v]}`;
      ok.removeAttribute('aria-disabled');
    }
    function done() {
      if (!v || finished) { if (!v) Snd.bump(); return; }
      finished = true; state.menuKey = null; Snd.ok(); menu.innerHTML = ''; resolve(v);
    }
    ok.addEventListener('click', e => { e.stopPropagation(); done(); });
    box.append(row, lbl, ok); menu.appendChild(box);
    ensureVisible(menu);
    hs[0].focus({ preventScroll: true });
    state.menuKey = e => {
      const k = e.key;
      if (k === 'ArrowRight' || k === 'ArrowUp') { e.preventDefault(); set(v + 1); hs[v - 1].focus({ preventScroll: true }); return true; }
      if (k === 'ArrowLeft' || k === 'ArrowDown') { e.preventDefault(); set(Math.max(1, v - 1)); hs[v - 1].focus({ preventScroll: true }); return true; }
      if (/^[0-9]$/.test(k)) { set(k === '0' ? 10 : +k); return true; }
      if (k === 'Enter' || k === ' ') {
        e.preventDefault();
        if (document.activeElement && document.activeElement.classList.contains('heart') && !v) set(hs.indexOf(document.activeElement) + 1);
        else done();
        return true;
      }
      return false;
    };
  });
}

/* --- Kampf-Menü JA / NEIN (NEIN flieht immer) --- */
const FLUCHT_START = ['Sicher?', 'Netter Versuch!', 'NEIN ist geflohen!', 'Flucht gescheitert... äh, gelungen.', 'Fast!'];
const FLUCHT_MEHR = [
  'NEIN setzt TELEPORT ein!', 'Es ist nicht sehr effektiv...', 'NEIN ist zu schüchtern.',
  'Der Knopf ist wohl kaputt.', 'JA sieht immer besser aus.', 'Hm. Versuch\'s mal mit JA.',
  'NEIN hat sich versteckt.', 'Fast! Wirklich, ganz knapp.', 'NEIN ist im Urlaub.', 'Wildes NEIN flieht!',
];
let lastPointer = { x: -999, y: -999 };
window.addEventListener('pointermove', e => { lastPointer = { x: e.clientX, y: e.clientY }; }, { passive: true });

function hit(a, b) { return a[0] < b[2] && a[2] > b[0] && a[1] < b[3] && a[3] > b[1]; }
function placeNein(nein, ja) {
  const vv = window.visualViewport;
  const vw = vv ? vv.width : window.innerWidth, vh = vv ? vv.height : window.innerHeight;
  const ox = vv ? vv.offsetLeft : 0, oy = vv ? vv.offsetTop : 0;
  const r = nein.getBoundingClientRect();
  const w = r.width, h = r.height, m = 10;
  const j = ja.getBoundingClientRect();
  const pad = 22;
  const jaBox = [j.left - pad, j.top - pad, j.right + pad, j.bottom + pad];
  const d = dlg.getBoundingClientRect();
  const dlgBox = [d.left, d.top, d.right, d.bottom];
  const old = [r.left + w / 2, r.top + h / 2];
  let best = null;
  for (let i = 0; i < 200 && !best; i++) {
    const x = ox + m + Math.random() * Math.max(0, vw - w - 2 * m);
    const y = oy + m + Math.random() * Math.max(0, vh - h - 2 * m);
    const box = [x, y, x + w, y + h];
    if (hit(box, jaBox)) continue;
    if (i < 120 && hit(box, dlgBox)) continue;
    const cx = x + w / 2, cy = y + h / 2;
    if (i < 150 && Math.hypot(cx - old[0], cy - old[1]) < Math.min(vw, vh) * 0.3) continue;
    if (i < 180 && Math.hypot(cx - lastPointer.x, cy - lastPointer.y) < 90) continue;
    best = [x, y];
  }
  if (!best) {
    const corners = [[ox + m, oy + m], [ox + vw - w - m, oy + m], [ox + m, oy + vh - h - m], [ox + vw - w - m, oy + vh - h - m]];
    best = corners.find(([x, y]) => !hit([x, y, x + w, y + h], jaBox)) || corners[0];
  }
  nein.style.left = Math.round(best[0]) + 'px';
  nein.style.top = Math.round(best[1]) + 'px';
}

function battle() {
  return new Promise(resolve => {
    menu.className = 'menu one'; menu.innerHTML = '';
    const box = el('div', 'battle');
    const log = el('p', 'log', 'Was wirst du tun?');
    log.setAttribute('aria-live', 'polite');
    const ja = optBtn('JA', 'ja'), nein = optBtn('NEIN', 'nein');
    box.append(log, ja, nein); menu.appendChild(box);
    let cur = 0, n = 0, last = 0, finished = false;
    const pool = FLUCHT_MEHR.slice();
    let lastMsg = '';
    function msg() {
      if (n <= FLUCHT_START.length) return FLUCHT_START[n - 1];
      let m2; do { m2 = pool[(Math.random() * pool.length) | 0]; } while (m2 === lastMsg);
      return m2;
    }
    function setCur(i) {
      if (i !== cur) Snd.cursor();
      cur = i; ja.classList.toggle('on', i === 0); nein.classList.toggle('on', i === 1);
    }
    function flee(e) {
      if (e) { if (e.cancelable) e.preventDefault(); e.stopPropagation(); }
      if (finished) return;
      const now = performance.now();
      if (now - last < 160) return;
      last = now; n++;
      Snd.flee();
      lastMsg = msg(); log.textContent = lastMsg;
      ja.style.setProperty('--g', String(Math.min(1 + n * 0.14, 2.1)));
      if (!nein.classList.contains('nein-fixed')) {
        box.classList.add('fled');
        nein.classList.add('nein-fixed');
        document.body.appendChild(nein);
      }
      placeNein(nein, ja);
      if (!RM) { nein.classList.remove('pop'); void nein.offsetWidth; nein.classList.add('pop'); }
      setCur(0);
      if (document.activeElement === nein) ja.focus({ preventScroll: true });
    }
    nein.addEventListener('touchstart', flee, { passive: false });
    nein.addEventListener('pointerdown', flee);
    nein.addEventListener('mouseenter', flee);
    nein.addEventListener('click', flee);
    nein.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ' || e.key === 'Spacebar') flee(e); });
    nein.addEventListener('focus', () => setCur(1));
    ja.addEventListener('mouseenter', () => setCur(0));
    ja.addEventListener('focus', () => setCur(0));

    function recheck() {
      if (!nein.classList.contains('nein-fixed')) return;
      const a = nein.getBoundingClientRect(), b = ja.getBoundingClientRect();
      const vw = window.innerWidth, vh = window.innerHeight;
      const out = a.left < 0 || a.top < 0 || a.right > vw || a.bottom > vh;
      if (out || hit([a.left, a.top, a.right, a.bottom], [b.left - 8, b.top - 8, b.right + 8, b.bottom + 8])) placeNein(nein, ja);
    }
    window.addEventListener('resize', recheck);
    window.addEventListener('scroll', recheck, { passive: true });
    if (window.visualViewport) window.visualViewport.addEventListener('resize', recheck);

    ja.addEventListener('click', e => {
      e.stopPropagation();
      if (finished) return;
      finished = true; state.menuKey = null;
      window.removeEventListener('resize', recheck);
      window.removeEventListener('scroll', recheck);
      if (window.visualViewport) window.visualViewport.removeEventListener('resize', recheck);
      nein.remove();
      menu.innerHTML = '';
      resolve(n);
    });

    setCur(0);
    ja.classList.add('on');
    ja.focus({ preventScroll: true });
    ensureVisible(menu);
    state.menuKey = e => {
      const k = e.key;
      if (['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(k)) {
        e.preventDefault();
        const to = cur ? 0 : 1;
        setCur(to); (to ? nein : ja).focus({ preventScroll: true });
        return true;
      }
      if (k === 'Enter' || k === ' ') {
        e.preventDefault();
        if (cur === 1) flee(); else ja.click();
        return true;
      }
      return false;
    };
  });
}

/* --- Globale Tastatur --- */
document.addEventListener('keydown', e => {
  const t = e.target;
  if (t && (t.tagName === 'TEXTAREA' || t.tagName === 'INPUT')) return;
  if (e.altKey || e.ctrlKey || e.metaKey) return;
  const k = e.key;
  if (app.dataset.mode === 'title') {
    if ((k === 'Enter' || k === ' ') && state.startRes && t !== sndBtn) { e.preventDefault(); state.startRes(); }
    return;
  }
  if (app.dataset.mode !== 'talk') return;
  if (t === sndBtn) return;
  if (state.menuKey && state.menuKey(e)) return;
  if ((k === 'Enter' || k === ' ' || k === 'z' || k === 'Z') && (D.typing || D.waitRes)) {
    if (t && t.closest && t.closest('#menu')) return;
    e.preventDefault(); advanceDialog();
  }
});

/* =========================================================
   XP-Leiste
   ========================================================= */
const xpbar = $('#xpbar'), xptxt = $('#xptxt');
for (let i = 0; i < 6; i++) xpbar.appendChild(document.createElement('i'));
function setXP(n, label, full) {
  [...xpbar.children].forEach((s, i) => s.classList.toggle('on', i < n));
  xpbar.classList.toggle('full', !!full);
  xptxt.textContent = label;
}

/* =========================================================
   Datum-Helfer
   ========================================================= */
const WT = ['Sonntag', 'Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag', 'Samstag'];
const WT_K = ['Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa', 'So'];
const MON = ['Januar', 'Februar', 'März', 'April', 'Mai', 'Juni', 'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember'];
const MON_K = ['JAN', 'FEB', 'MÄR', 'APR', 'MAI', 'JUN', 'JUL', 'AUG', 'SEP', 'OKT', 'NOV', 'DEZ'];
const fmtLong = dt => `${WT[dt.getDay()]}, ${dt.getDate()}. ${MON[dt.getMonth()]}`;
const sameDay = (a, b) => a && b && a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
const TIMES = [['Vormittag', 'tMorgen'], ['Mittag', 'tMittag'], ['Nachmittag', 'tNachmittag'], ['Abend', 'tAbend']];

/* =========================================================
   Inventar
   ========================================================= */
function renderInv() {
  const tabs = $('#tabs'), grid = $('#grid');
  tabs.innerHTML = '';
  CATS.forEach(c => {
    const b = el('button', 'btn tab'); b.type = 'button';
    b.setAttribute('role', 'tab');
    b.setAttribute('aria-selected', String(state.tab === c.id));
    b.id = 'tab-' + c.id;
    const n = c.items.filter(([id]) => state.sel.has(id)).length;
    const cnt = el('span', 'cnt' + (n ? '' : ' zero'), String(n));
    cnt.setAttribute('aria-label', n + ' ausgewählt');
    b.append(spriteEl(c.icon, 2), document.createTextNode(c.label), cnt);
    b.addEventListener('click', () => { if (state.tab !== c.id) { Snd.cursor(); state.tab = c.id; renderInv(); $('#tab-' + c.id).focus({ preventScroll: true }); } });
    tabs.appendChild(b);
  });
  grid.innerHTML = '';
  grid.setAttribute('aria-labelledby', 'tab-' + state.tab);
  const cat = CATS.find(c => c.id === state.tab);
  cat.items.forEach(([id, name]) => {
    const s = el('button', 'slot'); s.type = 'button';
    s.setAttribute('aria-pressed', String(state.sel.has(id)));
    const chk = el('span', 'chk'); chk.appendChild(spriteEl('chk', 2));
    s.append(chk, spriteEl(id, 4), el('span', 'nm', name));
    s.addEventListener('click', () => {
      if (state.sel.has(id)) { state.sel.delete(id); Snd.cursor(); } else { state.sel.add(id); Snd.ok(); }
      s.setAttribute('aria-pressed', String(state.sel.has(id)));
      updateCounts();
    });
    grid.appendChild(s);
  });
  updateCounts();
}
function updateCounts() {
  CATS.forEach(c => {
    const n = c.items.filter(([id]) => state.sel.has(id)).length;
    const cnt = $('#tab-' + c.id + ' .cnt');
    if (cnt) { cnt.textContent = String(n); cnt.classList.toggle('zero', !n); cnt.setAttribute('aria-label', n + ' ausgewählt'); }
  });
  const list = orderedSel();
  $('#bagcount').textContent = String(list.length);
  $('#baglist').textContent = list.length ? list.map(id => ITEM[id].name).join(', ') : 'Noch leer: Überrasch mich!';
  $('#inv-next-txt').textContent = list.length ? 'WEITER' : 'ÜBERRASCH MICH';
}
function orderedSel() {
  const out = [];
  CATS.forEach(c => c.items.forEach(([id]) => { if (state.sel.has(id)) out.push(id); }));
  return out;
}
function invScreen() {
  return new Promise(resolve => {
    setMode('inv'); setXP(6, 'INVENTAR', true);
    renderInv();
    $('#inv-next').onclick = () => { Snd.ok(); resolve(); };
  });
}

/* =========================================================
   Kalender
   ========================================================= */
function dateScreen() {
  return new Promise(resolve => {
    setMode('date'); setXP(6, 'KALENDER', true);
    const now = new Date();
    const days = [];
    for (let i = 1; i <= 14; i++) days.push(new Date(now.getFullYear(), now.getMonth(), now.getDate() + i));
    const a = days[0], z = days[13];
    $('#cal-h').textContent = a.getMonth() === z.getMonth()
      ? `${MON[a.getMonth()].toUpperCase()} ${a.getFullYear()}`
      : `${MON_K[a.getMonth()]}${a.getFullYear() !== z.getFullYear() ? ' ' + a.getFullYear() : ''} / ${MON_K[z.getMonth()]} ${z.getFullYear()}`;
    const cal = $('#cal'); cal.innerHTML = '';
    WT_K.forEach(w => cal.appendChild(el('div', 'wd', w.toUpperCase())));
    const lead = (a.getDay() + 6) % 7;
    for (let i = 0; i < lead; i++) cal.appendChild(el('div', 'blank'));
    days.forEach((dt, i) => {
      const b = el('button', 'btn day' + (dt.getDay() === 0 || dt.getDay() === 6 ? ' we' : '')); b.type = 'button';
      if (i === 0 || dt.getDate() === 1) b.appendChild(el('span', 'm', MON_K[dt.getMonth()]));
      b.appendChild(document.createTextNode(String(dt.getDate())));
      b.setAttribute('aria-label', fmtLong(dt));
      b.setAttribute('aria-pressed', String(sameDay(dt, state.date)));
      b.addEventListener('click', () => {
        state.date = dt; Snd.ok();
        cal.querySelectorAll('.day').forEach(x => x.setAttribute('aria-pressed', 'false'));
        b.setAttribute('aria-pressed', 'true');
        $('#pickdate').textContent = fmtLong(dt);
        check();
      });
      cal.appendChild(b);
    });
    $('#pickdate').textContent = state.date ? fmtLong(state.date) : 'Wähl einen Tag.';
    if (state.date && !days.some(d => sameDay(d, state.date))) { state.date = null; $('#pickdate').textContent = 'Wähl einen Tag.'; }

    const times = $('#times'); times.innerHTML = '';
    TIMES.forEach(([t, ico]) => {
      const b = el('button', 'btn time'); b.type = 'button';
      b.setAttribute('aria-pressed', String(state.time === t));
      b.append(spriteEl(ico, 3), document.createTextNode(t.toUpperCase()));
      b.addEventListener('click', () => {
        state.time = t; Snd.ok();
        times.querySelectorAll('.time').forEach(x => x.setAttribute('aria-pressed', 'false'));
        b.setAttribute('aria-pressed', 'true');
        check();
      });
      times.appendChild(b);
    });
    const note = $('#note');
    note.value = state.note;
    note.oninput = () => { state.note = note.value; };
    const warn = $('#date-warn');
    warn.textContent = '';
    function check() {
      const ok = state.date && state.time;
      $('#date-next').setAttribute('aria-disabled', ok ? 'false' : 'true');
      if (ok) warn.textContent = '';
    }
    check();
    $('#date-next').onclick = () => {
      if (!state.date || !state.time) {
        Snd.bump();
        warn.textContent = !state.date && !state.time ? 'Wähl noch Tag & Tageszeit.' : !state.date ? 'Wähl noch einen Tag.' : 'Wähl noch eine Tageszeit.';
        return;
      }
      state.note = note.value.trim();
      Snd.ok(); resolve('next');
    };
    $('#date-back').onclick = () => { state.note = note.value; Snd.cursor(); resolve('back'); };
  });
}

/* =========================================================
   Ticket / Quest-Log
   ========================================================= */
const ANTW = {
  sonntag: ['Ausschlafen & Serien', 'Natur', 'Freunde', 'Spontan'],
  typ: ['Morgenmensch', 'Nachteule'],
  saison: ['Frühling', 'Sommer', 'Herbst', 'Winter'],
  drink: ['Kaffee', 'Tee', 'Matcha', 'Heiße Schokolade'],
};
function buildMessage() {
  const sel = orderedSel();
  const drinks = sel.filter(id => ITEM[id].cat === 'trinken').map(id => ITEM[id].name);
  const food = sel.filter(id => ITEM[id].cat !== 'trinken').map(id => ITEM[id].name);
  const a = state.answers;
  const L = [];
  L.push(`Hey ${ER_NAME}! QUEST ANGENOMMEN: Ja, ich hab Lust auf einen Kaffee mit dir.`);
  L.push('');
  L.push(`Tag: ${fmtLong(state.date)}`);
  L.push(`Tageszeit: ${state.time}`);
  if (!drinks.length && !food.length) L.push('Essen & Trinken: Überrasch mich!');
  else {
    L.push(`Trinken: ${drinks.length ? drinks.join(', ') : 'Überrasch mich!'}`);
    L.push(`Essen: ${food.length ? food.join(', ') : 'Überrasch mich!'}`);
  }
  if (state.note) L.push(`Notiz: ${state.note}`);
  L.push('');
  const u = [];
  if (a.sonntag != null) u.push('Sonntag: ' + ANTW.sonntag[a.sonntag]);
  if (a.typ != null) u.push(ANTW.typ[a.typ]);
  if (a.saison != null) u.push(ANTW.saison[a.saison]);
  if (a.drink != null) u.push(ANTW.drink[a.drink]);
  if (a.tag != null) u.push(`Tag: ${a.tag}/10`);
  if (u.length) L.push(`(Umfrage: ${u.join(' | ')})`);
  if (SIE_NAME) L.push(`- ${SIE_NAME}`);
  return L.join('\n');
}
function ticketScreen() {
  return new Promise(resolve => {
    setMode('ticket'); setXP(6, 'QUEST-LOG', true);
    $('#t-title').textContent = SIE_NAME ? `KAFFEE: ${SIE_NAME.toUpperCase()} & ${ER}` : `KAFFEE MIT ${ER}`;
    const sel = orderedSel();
    const drinks = sel.filter(id => ITEM[id].cat === 'trinken').map(id => ITEM[id].name);
    const food = sel.filter(id => ITEM[id].cat !== 'trinken').map(id => ITEM[id].name);
    const rows = [
      ['TAG', fmtLong(state.date)],
      ['ZEIT', state.time],
      ['TRINKEN', drinks.length ? drinks.join(', ') : 'Überrasch mich!'],
      ['ESSEN', food.length ? food.join(', ') : 'Überrasch mich!'],
      ['NOTIZ', state.note || '-'],
    ];
    const dl = $('#t-rows'); dl.innerHTML = '';
    rows.forEach(([k, v]) => { dl.append(el('dt', null, k), el('dd', null, v)); });
    const items = $('#t-items'); items.innerHTML = '';
    sel.forEach(id => { const w = el('span', 'it'); w.title = ITEM[id].name; w.appendChild(spriteEl(id, 2)); items.appendChild(w); });
    items.style.display = sel.length ? '' : 'none';

    const msg = buildMessage();
    const nr = String(WHATSAPP_NUMMER).replace(/[^0-9]/g, '');
    const wa = $('#wa');
    wa.href = `https://wa.me/${nr}?text=${encodeURIComponent(msg)}`;
    wa.textContent = `PER WHATSAPP AN ${ER} SCHICKEN`;
    wa.onclick = () => Snd.ok();
    const copy = $('#copy');
    copy.textContent = 'TEXT KOPIEREN';
    copy.onclick = async () => {
      const ok = await copyText(msg);
      Snd[ok ? 'ok' : 'bump']();
      copy.textContent = ok ? 'KOPIERT!' : 'GING NICHT :(';
      setTimeout(() => { copy.textContent = 'TEXT KOPIEREN'; }, 2200);
    };
    $('#edit').onclick = () => { Snd.cursor(); resolve('edit'); };
  });
}
async function copyText(t) {
  try {
    if (navigator.clipboard && window.isSecureContext) { await navigator.clipboard.writeText(t); return true; }
  } catch (e) { /* Fallback unten */ }
  const ta = document.createElement('textarea');
  ta.value = t; ta.setAttribute('readonly', '');
  ta.style.position = 'fixed'; ta.style.top = '0'; ta.style.left = '0'; ta.style.opacity = '0';
  document.body.appendChild(ta);
  ta.select(); ta.setSelectionRange(0, t.length);
  let ok = false;
  try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
  ta.remove();
  return ok;
}

/* =========================================================
   Ablauf
   ========================================================= */
async function run() {
  setMode('title'); setScene('title');
  await new Promise(r => { state.startRes = r; $('#start').onclick = e => { e.stopPropagation(); r(); }; });
  state.startRes = null;
  Snd.ok();
  await wipe(() => { setMode('talk'); setScene('survey'); setXP(0, 'FRAGE 1/6'); renderTyped('', 0); });

  const M = 'MOKKA';
  await say(`${SIE_NAME ? 'Hallo ' + SIE_NAME + '!' : 'Hallo du!'} Ich bin MOKKA, der offizielle Umfrage-Bot.`, M);
  await say('Ich hab nur 5 kurze Fragen. Dauert keine Minute, versprochen!', M);

  async function ask(nr, text, opts) {
    setXP(nr - 1, `FRAGE ${nr}/6`);
    scene.bubble = '?';
    await typeText(text, M);
    const i = await choose(opts);
    scene.bubble = null;
    setXP(nr, `FRAGE ${nr}/6`);
    return i;
  }
  async function react(text) { scene.bubble = '!'; await say(text, M); scene.bubble = null; }

  const A = state.answers;
  A.sonntag = await ask(1, 'Frage 1: Wie sieht dein perfekter Sonntag aus?', ['Ausschlafen & Serien', 'Raus in die Natur', 'Freunde treffen', 'Ganz spontan']);
  await react(['Decke, Snacks, nächste Folge. Sehr solide.', 'Frische Luft! Notiert.', 'Gesellig! Gefällt mir.', 'Abenteuerlich! Notiert.'][A.sonntag]);

  A.typ = await ask(2, 'Frage 2: Bist du eher Morgenmensch oder Nachteule?', ['Morgen\u00ADmensch', 'Nachteule']);
  await react(['Früher Vogel! Respekt.', 'Nachts ist eh alles gemütlicher.'][A.typ]);

  A.saison = await ask(3, 'Frage 3: Was ist deine Lieblingsjahreszeit?', ['Frühling', 'Sommer', 'Herbst', 'Winter']);
  await react(['Blüten überall! Schön.', 'Eis und lange Abende!', 'Blätter, Tee und Kuscheldecke!', 'Schnee und heiße Getränke!'][A.saison]);

  A.drink = await ask(4, 'Frage 4: Was ist dein Lieblingsgetränk?', ['Kaffee', 'Tee', 'Matcha', 'Heiße Schokolade']);
  scene.drink = ['kaffee', 'tee', 'matcha', 'schoko'][A.drink];
  await react(['Kaffee! Sehr gut. Sehr, sehr gut. *kritzelt etwas*', 'Tee! Interessant... *kritzelt etwas*', 'Matcha! Grün und edel. *kritzelt etwas*', 'Heiße Schoko! Gemütlich. *kritzelt etwas*'][A.drink]);

  setXP(4, 'FRAGE 5/6');
  scene.bubble = '?';
  await typeText('Frage 5: Wie war dein Tag bisher? Tipp die Herzen an!', M);
  A.tag = await rate();
  scene.bubble = null;
  setXP(5, 'FRAGE 5/6');
  await react(A.tag >= 8 ? 'Wow! Dann machen wir ihn gleich noch besser.' : A.tag >= 5 ? 'Okay! Da geht aber noch was.' : 'Oh nein. Vielleicht kann ich da helfen...');

  await say('Danke! Das war\'s auch schon.', M);
  scene.bubble = 'dots';
  await say('...', M);
  setXP(5, 'FRAGE 6/6');
  scene.bubble = '!';
  await say('Moment! Eine letzte Frage noch...', M);
  await say('Die ist aber nicht von mir.', M);
  scene.bubble = null;

  await wipe(() => { setScene('cafe'); renderTyped('', 0); setWho(null); });
  await say('Ein wildes KAFFEE-DATE erscheint!', null);
  await say(`${SIE_NAME ? 'Hey ' + SIE_NAME + '!' : 'Hey!'} Ich bin's, ${ER_NAME}. Die Umfrage war nur Tarnung.`, ER);
  const extra = ['', ' (...oder einen Tee.)', ' (...oder einen Matcha.)', ' (...oder eine heiße Schokolade.)'][A.drink];
  await typeText(`Hast du Lust, mit mir einen Kaffee trinken zu gehen?${extra}`, ER);
  await battle();

  // JA!
  Snd.fanfare(); confetti();
  setXP(6, 'LEVEL UP!', true);
  scene.bubble = 'heart';
  menu.className = 'menu one';
  menu.innerHTML = '<div class="banner"><p class="b1">QUEST<br>ANGENOMMEN!</p><p class="b2">LEVEL UP! +100 XP</p></div>';
  live.textContent = 'Quest angenommen! Level up!';
  await typeText('Juhu! Das freut mich riesig. Lass uns kurz planen, was wir mitnehmen.', ER);
  await new Promise(r => {
    const b = el('button', 'btn btn-go'); b.type = 'button';
    b.append(document.createTextNode('LOS GEHT\'S'), spriteEl('arrR', 3));
    b.addEventListener('click', e => { e.stopPropagation(); r(); });
    menu.appendChild(b); b.focus({ preventScroll: true }); ensureVisible(b);
  });
  Snd.ok();

  // Lieblingsgetränk schon mal einpacken
  state.sel.add(['cappuccino', 'tee', 'matcha', 'schoko'][A.drink]);
  state.tab = 'trinken';

  for (;;) {
    await invScreen();
    const r = await dateScreen();
    if (r === 'back') continue;
    await ticketScreen();
  }
}

/* Start */
fillSprites();
renderSnd();
layoutScene();
window.addEventListener('resize', () => { layoutScene(); });
requestAnimationFrame(loop);
run();

})();
