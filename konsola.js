/* Konsola DJ Damiano: dwa talerze, mikser, efekty i playlista.
   Jak dodać własny utwór lub miks na stałe:
   1. wgraj plik MP3 do folderu "muzyka",
   2. dopisz wiersz do listy UTWORY poniżej (bez "dl" strona sama odczyta długość, a bez "bpm" sama zmierzy tempo). */
{
const UTWORY = [
  { plik: 'muzyka/nocny-parkiet.mp3', tytul: 'Nocny parkiet', styl: 'Disco house', bpm: 123, dl: 93.65853, takt: 4 },
  { plik: 'muzyka/wschod-slonca.mp3', tytul: 'Wschód słońca', styl: 'Klubowe', bpm: 126, dl: 91.42857, takt: 4 },
  { plik: 'muzyka/do-bialego-rana.mp3', tytul: 'Do białego rana', styl: 'Biesiada', bpm: 132, dl: 87.27272, takt: 4 },
  { plik: 'muzyka/goraca-sala.mp3', tytul: 'Gorąca sala', styl: 'Latino', bpm: 104, dl: 92.30769, takt: 4 },
  { plik: 'muzyka/neonowa-noc.mp3', tytul: 'Neonowa noc', styl: 'Lata 80.', bpm: 112, dl: 85.71429, takt: 4 },
  { plik: 'muzyka/pierwszy-taniec.mp3', tytul: 'Pierwszy taniec', styl: 'Walc', bpm: 92, dl: 78.26087, takt: 3 },
];

/* Kształt fal dwóch pierwszych utworów, widoczny, zanim ktoś włączy muzykę. Po zmianie utworów można usunąć zawartość nawiasów { }. */
const PODGLAD = {"muzyka/nocny-parkiet.mp3":{"o":"kfdbYheedYcffghhiglalqkuklskwfkqkqml0nwhmqlvlqqjrijsmrlnsnujntlrknvjpemtkqllumwqrrpsmqqoqklootoqrpujkppuknontgoonrmqroyoholljqqnmZauhlrmlmnlprouqpqnshmtnvnosquqruptlousrnrsoumourtossnsmqtpriqtmqnosuxsqwntnqtrqksunwnptuxrorixinrgvkiqirlntixk","c":"kceZYcaZWVWXXXXVVXWTTUTTSSQQROOPNONNMLTYYVTYYUbYeedZaYZfcaWZdYUWUUUSUTRQQXXTWPVSTTZOYRQPQURPPPMPPadZbYaXZZWXWXVUVSSTSSRSPPaTUWVWUQWaNZQOQUMSNPPPMObbXZYYXWWUVUUTTTSRRSRQQPPYVSVXUVURTXRPPPOQMOPMRNJhgaabXaadaYZZUWWTYVVYURVQQPTSOTORRPNPMLMJJJKIIJHecYYWWXVWVVVUTTTSRSRRQQQPRdaZVUVTXTUWTNSSLUQSTQNOecaaYYUWWVUVUUTTTSRSRQPPPPOONMMMMLLKKJKTNSQVUTURNabcYWWdbZXYYWUXUWTWUSVRRQPPPNNMNMMMKKJJJIIIHHHHGFcZWXWWWVVVUUTTTSSRSRQQPPTZWYVUSSQQOOOMRbTXVaUXZQRfbebZeaXWbXZTSUSSSRQRSPPXdXbbXXaUVYUUSVORPSNUMNQffbaWaZVZYXWVTVSRSSQQQRRPYgbYWYXSXYWWWUSQihdggbgVeXZbWSXXcSWVQQJIHgebWeZXSeeecRKQZXYaVXUPOYgeVXZeYXSSUPMTXcTZUVVWVrvrunijjlkVXYVVaaaSUVRQTSbZedVXaZWdYPQWdddUYUZYXXieheTUVRXbfgeSNacZOZZZWMZhePefbOPSPLMNNZXYYXYXYZVqqioijhdaZfaZVcaXUWWWUSQXhfdcZdZbaabaXUXZYXXXTMIGibbcTUUQWefeYOSbdYNYYTNMYfdcecWacXeSOLYVYTXWYWYYrrmnrlmlgilXYYVbZbVTVTPTSeedfcaaZacdRNLcddWbUYZYWnigkfcbegOZedPWaZacZPZYJbdWbcPcZPQPNNNNbXZYXWZXZXtmoongdgbbZbYWaaYVXVWUTQVeXbcYdbTWbSecNYWNWYRQMGGeiaXcbgYdVgYbSdXbUbUaMQLbgkebYfWcYaTMMTaYTXXZRWXbugxgpkicjeZZWVbYZWUUUPSSecZhaccdaXYRNOkZefcWWZdc","n":"XWWUSWVTRQRSTTSSRSSRRRQPPONNNMMLLKKKJJNONNKOOKNPRWVTSSTVWUSUUTRSRRRPRPPPOOROQNQNONPPQMKLKLMKKKIJJRUUUTVTVWUTSUTSSQRRQQPPOOSPPQORONNQJRKMMMHNJKLKKIRTTUTUUUUTSTTSSSRRRQQPPOORPOPRNONMNQMKLLLLJIJHLIHYYVVUTWVWTTSUSSTQURPSPOPPONQOMNMNMLLLJIJIHHIHHHGQUTUSTUTTTTTSSRRRRRQQPPPOOVRSPOPMQOORLMLMJOKLNJIIPUSUUTTUUTSSSTSSSRRQQPPOOONNNMMLLLKKJJJLJMMLNMKKJSUWUSTTVUVTUTTTRTRRSQRPPONONMLMLKLKJJJJIIHHHHGGGFSUTUTUUTTTTTSSSRRRQQQPPOOONNMMMLLKKJJJJPLPNSNPMKKRQYXUYWTTXTUQQRRRQPPQQONOUOSPNOQPOPNLLMJMLLJNJIKRUUXRUWSVVVUTRSQQRQQPPPQOPUQPOMOMSQRRRRPNOVTXQQXMXSVWQPRNTNSSNMKGFTWWWbWRMacXVUJMSTVYSUSONNUTMNPYSTPKNMJKPVOVRTTSTVXWRNOMWZZJRSQPTTUQQSQNQQSSPVOLVUQXXJMMQTSNTOVURTVXZVKPQNNTYecVMUZZMSYYUJVYUGTUUHJLKKJJISPRRRSSTURTRRSRSTSRSSRRQTTSQRRSRPOOTSQTRVTUVUUVQOQPRRRSOIGEZZWUPPQNRVcdVMNUZVLTVRLLOTUPVVOUWSYMKISORRRRSSTTUVWSXXYYWYbSRQQSSUQQRQNPPQPPWUUTRTWXNIHUTSPUPSTTSWVVcaWZZbOUcbOQWWSaaKWXIYYJRUHTUKKLKJJITRSSRQUSUTTPSTQSSSRRSRRQTTSRRRSRPOOWISVKXXMRWMXYJMRIPUMMKGFSVUQVZbWbQdcYRYQYRYQYKPLNUYSVNWRWTUOJIHSTNRRUNSTWWOTNZYYUYVWSPPSSTQQRQNPPPQOVRUWVVQSKJLaOTYVSSUYX"},"muzyka/wschod-slonca.mp3":{"o":"njgfZfifhafggjZglngbpvhxsoujtslylxpkvhzmnxlvupyqvwqtmuxswnvolwovwrupwsnvpswtzmvpmtpyoqxp0spzmwqpvlxwqnlkkolkpmpmsolqponkponpoprnqqmmopouutytxwmvvtyptvtupwvvwowprtowvyypxytxtuxsvuyxnwouyvzqvvvxowwqupvppxpvtmzmxutyrwtpxpyvjyhuvmwlvrqwmwsmrizm","c":"ngfcdcZcZbbcWXYWXWXUUUWUSSRRRQQQQRSUTOOMNMMMLONjfbYXYZXYYaaYXXVXYXVYUXTXSRRROPORPTUTTSTTTSSVRTRgbbaXcYZYZaYXVWXXVYWYWXVTQTQRPROQQRQRNNMLLKMLMLefaaZaZcXbZYXZVWVWWWWTXRUSQQPQPQPSQQPQQNRPQPSLPNfebaZcYZaYWZVWXVWXVSWWVWRSRSRSQRTYbVXMOPMMOMOLMKiYaXYaXaZZcacaVVSVVUVWUUROPPRSPRPNQQVOSPXTYXdXfecacXaZZZXYWYWWVUSUTUUTUSPPQRRQRSPPSQVOMMNNMLNNKhbXaYYZabZZXaWVXTTVWSSRUSRSPQPTOQQQOSUVXUTTTPTOcfdbXaYYabbZYXXTUSUSUTVVVQPRQQPQTTRTSMOOMMMOOOMMgfbZZZZZXbYYWXWWVTVTSXUVXRRSOPPPPPTPQTQQQQVTRTTSgbbZYaWZYaXWXWWUUWYVTYWVSQPPQPRQTTPQPOMONMKQnnkddeidhgecURRPPXVViqjeaYVSRUWXVjlhedZWXYaakifcbdcZZZYXabZZVSSPNUUYhlleZecdefbbelaWVRROQRWOvvuvqkfgegfaegYYSSONTTVXrkfgeWbcVfXTZcbbZcbXbXeqkgfcdbZXZYYabbYaUXVXaYYUcjedXadabdedgZVZTWRUUTVowwmppghjbhbheeXbXXXZZZUgpibcbbXaYbRZjkffZcXcZdUmfbcbabYZbcZbbbbXYXXYZWVhfhcdWfZdaXUgXUYSVTUSVVwsnuulokhcfbefcbYXZXXaXWhsfigfccYbUXSXZYbVcceZaVjhcedcaYYXYWZYUQYYXdaSPMijjWXYYdeYZRmcYQRVVYUWQLnrqpnmjedabdgVQSWYZbYQMiojeWaYYdbSNSiifYYcdceWUghccZcdcabbXbaUUSXZbbbQOejljeabcbcaSVbRJJPQXVSQLzsnshihhebaYeeWRTXXcZTMNmkgebceebdbTdcaTXdegcbV","n":"WWVTUWUVTUUUSSRSRSRQQPQPPNONNMMMMLMKMJKIJIIHIIHTVUVTUVUVUUUTTTSTRSQSPSPQOONNLMMNLNMNMKMKNKMLLKLTVSWUVVVUTTUTSSTTTSSSQRPPOONMMNLMLLLMJJJIJHIHHHQWTUTWVVVTVUUUSTSRSRRQQQQPNNNONONNMLLKLJLIKIKHJHSVUVUXUUVVUUTTTSSTQQTSQQQPOONNNNNPOLKKKLIIIJKHHGWVWUTVTVVVVVUUSSRRSSQRRQPNNNOOMMMLMKOJLKLLKOONPRUVVUWWVVTTTTTTSRRRRRQPQPPNNONNNOMMMMNKJJJIJJIIHVWTVVUWTVWWTVSTTRRTQQQPRPOONNNNLLNLMNNONKLMLKKJLUUUUVVVVVUTTTTTRQRQRQRQQPOPNNNMNMNLMKLJKIIHKIIHVVUUUUVVUVVUUTTTSRRRQQPQQPOONNMLLNOLLMLLLKLJJLILWWVWUWUVVWTUUTTSRSSQQRRQPNNNNNMMLMLNKJJKJJIKQRSSSSRSRYZTPNMJJNPQQaZURQLKFNNPNWYWVTQROTVWUUUVTUUTUUTTVWUTPPOKKOQTTVXTRUTUXXYSMURPMIIHJKQLUTTUUTTTSSSSVZTTPNMJLNQQaTLSSOSVOXQNSYWWSTTNVQYUUTTSUVUTVTUTWYWXSVRUUTUQQTOSOTQTRWSPPQMPKOLPMQMTUSRSTSSRRSSWYXUVSUQRTRROWWPSORNRNSQNRXSXSXSXRYNUSUUSUVTUUVTVWXXWVVUUTSQUQVOVMWOWRRLQQMPLOOPOROTVSTRSTTRRSSXZXUVSURSTRSPYPTQUOTOUOQLSVTWRXSYSWOVTTVTVUSTTUSVUQNMSUZZSMJSVSJIMRYWSOHVWOGGLPSPOKGUTTSRUTRSRRRYQPKRTUWVMIObXSKMQRWVPMKUVTMQXXZXUOSUVUSVVUUUTTUURNMSVVZWMHQSTUSQSVWUWOOWMGFINSSOKHRURTRSSSSTSSWXQMNRTXVNIKXTUTNQUWUSUNWVTPRWYaWWQ"}};

const kon = document.getElementById('konsola'), q = s => kon.querySelector(s), qa = s => [...kon.querySelectorAll(s)];
const spokoj = matchMedia('(prefers-reduced-motion:reduce)').matches;
const OBROT = 1.8;               // sekundy muzyki na jeden obrót płyty (33 1/3 obr./min)
const ogr = (v, a, b) => Math.max(a, Math.min(b, v));
const czas = s => { s = Math.max(0, Math.floor(s)); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); };

let ac = null, szyna, suma, widmo, echoWe, echoCz, auto = true, przejscie = null, naBit = [], ostBit = -1, widac = true, klatka = 0;

/* ---------- silnik dźwięku ---------- */
function wlaczDzwiek() {
  if (!ac) {
    ac = new (window.AudioContext || window.webkitAudioContext)({ latencyHint: 'interactive' });
    szyna = ac.createGain();
    const lim = ac.createDynamicsCompressor();
    lim.threshold.value = -4; lim.knee.value = 3; lim.ratio.value = 14; lim.attack.value = .002; lim.release.value = .14;
    suma = ac.createGain(); suma.gain.value = q('#gl').value / 100;
    widmo = ac.createAnalyser(); widmo.fftSize = 2048; widmo.smoothingTimeConstant = .72;
    szyna.connect(lim); lim.connect(suma); suma.connect(widmo); widmo.connect(ac.destination);
    // echo w rytmie utworu
    echoWe = ac.createGain(); echoWe.gain.value = 0;
    echoCz = ac.createDelay(2); echoCz.delayTime.value = .366;
    const zwr = ac.createGain(), hp = ac.createBiquadFilter();
    zwr.gain.value = .58; hp.type = 'highpass'; hp.frequency.value = 320;
    echoWe.connect(echoCz); echoCz.connect(hp); hp.connect(zwr); zwr.connect(echoCz); hp.connect(lim);
    for (const t of T) t.graf();
    kon.querySelector('.dj').classList.add('on');
    zastosuj();
  }
  if (ac.state !== 'running') ac.resume();
}

const pamiec = new Map();
async function pobierz(u, postep) {
  if (pamiec.has(u.plik)) return pamiec.get(u.plik).slice(0);
  const r = await fetch(u.plik);
  if (!r.ok) throw new Error('HTTP ' + r.status);
  const ile = +r.headers.get('content-length') || 0;
  let dane;
  if (r.body && r.body.getReader) {
    const cz = r.body.getReader(), kaw = []; let n = 0;
    for (;;) { const { done, value } = await cz.read(); if (done) break; kaw.push(value); n += value.length; postep(ile ? Math.round(n / ile * 100) + '%' : (n / 1048576).toFixed(1) + ' MB'); }
    const calosc = new Uint8Array(n); let p = 0; for (const k of kaw) { calosc.set(k, p); p += k.length; } dane = calosc.buffer;
  } else dane = await r.arrayBuffer();
  pamiec.set(u.plik, dane);
  return dane.slice(0);
}
const dekoduj = d => new Promise((ok, zle) => { const p = ac.decodeAudioData(d, ok, zle); if (p && p.catch) p.catch(zle); });

// tempo i pierwszy bit dla plików wgranych przez gości strony
function zbadajTempo(buf) {
  const sr = buf.sampleRate, L = Math.min(buf.length, sr * 80), st = Math.floor((buf.length - L) / 2), x = buf.getChannelData(0), H = Math.round(sr / 200), er = sr / H, n = Math.floor(L / H), e = new Float32Array(n), sr3 = new Float32Array(n);
  const a = 1 - Math.exp(-2 * Math.PI * 170 / sr); let lp = 0, prz = 0, gd = 0, d1 = 0, d2 = 0, prs = 0; const ag = 1 - Math.exp(-2 * Math.PI * 900 / sr), ad = 1 - Math.exp(-2 * Math.PI * 95 / sr);
  for (let i = 0; i < n; i++) { let s = 0, w = 0, z = 0; for (let j = 0; j < H; j++) { const v = x[st + i * H + j]; lp += a * (v - lp); s += lp * lp; const h = v - lp; w += h * h; gd += ag * (v - gd); d1 += ad * (gd - d1); const p1 = gd - d1; d2 += ad * (p1 - d2); const p2 = p1 - d2; z += p2 * p2; } const g = Math.log(1 + 900 * s / H) + .45 * Math.log(1 + 900 * w / H); e[i] = Math.max(0, g - prz); prz = g; const m = Math.sqrt(z / H); sr3[i] = Math.max(0, m - prs); prs = m; }
  let sr2 = 0; for (const v of e) sr2 += v; sr2 /= n; for (let i = 0; i < n; i++) e[i] -= sr2;
  const kor = l => { let s = 0; const m = n - l; for (let i = 0; i < m; i++) s += e[i] * e[i + l]; return s / m; };
  let naj = 0, wyn = -1e9;
  const K = new Float32Array(1540); for (let l = 60; l < 1540 && l < n / 2; l++) K[l] = kor(l);
  const szczyt = l => { let m = -1e9; const d = Math.max(1, Math.round(l / 160)); for (let i = Math.round(l) - d; i <= Math.round(l) + d; i++) m = Math.max(m, K[i] || 0); return m; };
  for (let l = 62; l <= 190; l += .5) { const b = 60 * er / l, w = Math.exp(-.5 * (Math.log2(b / 122) / .6) ** 2); let s = 0; for (const k of [1, 2, 3, 4, 5, 6, 7, 8]) s += szczyt(l * k); s *= w; if (s > wyn) { wyn = s; naj = l; } }
  if (!(wyn > 0)) return { bpm: 0, faza: 0 };
  let dok = naj;
  for (const k of [4, 16, 40]) { const c = Math.round(dok * k); if (c > n / 2) break; let b = c, m = -1e9; const zak = k < 10 ? 4 : k < 20 ? 8 : 10; for (let l = c - zak; l <= c + zak; l++) { const s = kor(l); if (s > m) { m = s; b = l; } } const y0 = kor(b - 1), y1 = m, y2 = kor(b + 1), d = y0 - 2 * y1 + y2; dok = (b + (d ? .5 * (y0 - y2) / d : 0)) / k; }
  let fz = 0, fm = -1e9; for (let p = 0; p < dok; p++) { let s = 0; for (let t = p; t < n; t += dok) { const i = Math.round(t); s += (sr3[i] || 0) + .5 * ((sr3[i - 1] || 0) + (sr3[i + 1] || 0)); } if (s > fm) { fm = s; fz = p; } }
  let bit = dok / er; const cal = Math.round(60 / bit); if (Math.abs(60 / bit - cal) < .06) bit = 60 / cal; // większość nagrań ma równe tempo
  return { bpm: Math.round(600 / bit) / 10, bit, faza: ((st / sr + fz / er) % bit) };
}

class Talerz {
  constructor(id) {
    this.id = id; this.el = q(`.tal[data-t="${id}"]`); this.u = null; this.buf = null; this.poz = 0; this.t0 = 0; this.tempo = 1; this.gra = false; this.petla = null; this.ham = null; this.cue = 0; this.scr = null; this.wraca = false; this.los = 0;
    this.wir = this.el.querySelector('.wir'); this.plyta = this.el.querySelector('.plyta'); this.os = this.el.querySelector('.os'); this.swiatlo = q('.sw.' + id);
  }
  graf() {
    const g = () => ac.createGain(), f = (typ, hz, Q) => { const b = ac.createBiquadFilter(); b.type = typ; b.frequency.value = hz; if (Q) b.Q.value = Q; return b; };
    this.we = g(); this.dol = f('lowshelf', 140); this.sro = f('peaking', 1000, .7); this.gor = f('highshelf', 4200); this.lp = f('lowpass', 20000, .8); this.hp = f('highpass', 10, .8); this.vol = g(); this.xf = g(); this.an = ac.createAnalyser(); this.an.fftSize = 512; this.prob = new Uint8Array(512);
    [this.we, this.dol, this.sro, this.gor, this.lp, this.hp, this.vol, this.xf].reduce((a, b) => (a.connect(b), b));
    this.vol.connect(this.an); this.xf.connect(szyna); this.xf.connect(echoWe);
  }
  get bit() { return this.bitS || (this.u && this.u.bpm ? 60 / this.u.bpm : 0); }
  get drugi() { return this === T[0] ? T[1] : T[0]; }
  zawin(p) { if (this.petla) { const [a, b] = this.petla; return p >= b ? a + (p - a) % (b - a) : p; } return ((p % this.dl) + this.dl) % this.dl; }
  teraz() {
    if (!this.gra || !this.buf) return this.poz;
    const x = Math.max(0, ac.currentTime - this.t0);
    if (this.ham) { const d = this.ham.d, y = Math.min(x, d); return this.zawin(this.poz + this.ham.r * (y - y * y / (2 * d))); }
    return this.zawin(this.poz + x * this.tempo);
  }
  napis(t) { this.el.querySelector('.inf').textContent = t; }
  podglad(u) { // utwór leży na talerzu, ale jeszcze się nie pobrał
    const z = u && PODGLAD[u.plik]; if (!z) return; const n = Math.floor(u.dl * 100), w = c => ('ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_'.indexOf(c)) / 63;
    this.u = u; this.dl = u.dl; this.faza = 0; this.off = 0; this.bitS = 60 / u.bpm; this.cal = new Float32Array(n); this.nis = new Float32Array(n);
    for (let i = 0; i < n; i++) this.cal[i] = w(z.o[Math.min(z.o.length - 1, Math.floor(i / n * z.o.length))]);
    for (let i = 0; i < 520; i++) { this.cal[i] = w(z.c[i]); this.nis[i] = w(z.n[i]); this.cal[n - 520 + i] = w(z.c[520 + i]); this.nis[n - 520 + i] = w(z.n[520 + i]); }
  }
  async wczytaj(u) {
    wlaczDzwiek();
    const nr = ++this.los; this.stop(); if (this.u !== u) this.cal = null; this.u = u; this.laduje = u; this.buf = null; this.petla = null; this.poz = 0; this.cue = 0; this.wraca = false; this.ustawTempo(1); odswiez(); rysujListe(); this.rysujOs(); rysuj(); this.napis('Wczytuję…');
    try {
      const d = u.buf || await dekoduj(u.obj ? await u.obj.arrayBuffer() : await pobierz(u, p => { if (nr === this.los) this.napis('Wczytuję ' + p); })); if (u.obj) u.buf = null;
      if (nr !== this.los) return false;
      if (u.bpm && u.dl) { this.off = Math.abs(d.duration - u.dl) < .003 ? 0 : Math.min(1105 / 44100, Math.max(0, d.duration - u.dl)); this.dl = u.dl; this.faza = 0; this.bitS = 60 / u.bpm; }
      else { if (!u.bit) Object.assign(u, zbadajTempo(d)); this.off = 0; this.dl = d.duration; this.faza = u.faza || 0; this.bitS = u.bit || 0; u.dlug = d.duration; }
      this.buf = d; this.laduje = null; this.fala(); this.plyta.classList.add('zywa'); odswiez(); rysujListe(); return true;
    } catch (e) { if (nr === this.los) { this.u = this.cal = this.laduje = null; odswiez(); rysuj(); this.napis('Nie udało się wczytać. Sprawdźcie internet.'); } return false; }
  }
  fala() { // kształt fali do ekranu i odwrócona kopia do scratchu
    const b = this.buf, sr = b.sampleRate, L = b.getChannelData(0), R = b.numberOfChannels > 1 ? b.getChannelData(1) : L, H = Math.round(sr / 100), n = Math.floor(b.length / H), cal = new Float32Array(n), nis = new Float32Array(n), a = 1 - Math.exp(-2 * Math.PI * 190 / sr); let lp = 0;
    for (let i = 0; i < n; i++) { let m = 0, l = 0; for (let j = 0; j < H; j += 2) { const v = (L[i * H + j] + R[i * H + j]) * .5; lp += a * 2 * (v - lp); const w = v < 0 ? -v : v, z = lp < 0 ? -lp : lp; if (w > m) m = w; if (z > l) l = z; } cal[i] = m; nis[i] = l; }
    this.cal = cal; this.nis = nis;
    const m = b.length >> 1, o = ac.createBuffer(1, m, sr / 2), d = o.getChannelData(0); for (let i = 0, k = b.length - 1; i < m; i++, k -= 2) d[i] = (L[k] + R[k]) * .5; this.odw = o; this.rysujOs();
  }
  wlacz(kiedy) {
    const n = kiedy || ac.currentTime + .005, s = ac.createBufferSource(), g = ac.createGain();
    s.buffer = this.buf; s.loop = true; s.loopStart = this.off + (this.petla ? this.petla[0] : 0); s.loopEnd = this.off + (this.petla ? this.petla[1] : this.dl); s.playbackRate.value = this.tempo;
    g.gain.setValueAtTime(0, n); g.gain.linearRampToValueAtTime(1, n + .006); s.connect(g); g.connect(this.we); s.start(n, this.off + this.poz);
    this.src = s; this.sg = g; this.t0 = n; this.gra = true; this.ham = null; budz(); odswiez();
  }
  stop() { if (this.src) { const n = ac.currentTime; try { this.sg.gain.cancelScheduledValues(n); this.sg.gain.setTargetAtTime(0, n, .004); this.src.stop(n + .04); } catch (e) {} this.src = null; } this.gra = false; this.ham = null; }
  hamuj() { // płyta zwalnia jak na prawdziwym gramofonie
    const n = ac.currentTime, d = .45; this.poz = this.teraz(); this.t0 = n; this.ham = { r: this.tempo, d };
    const p = this.src.playbackRate; p.cancelScheduledValues(n); p.setValueAtTime(this.tempo, n); p.linearRampToValueAtTime(.03, n + d); this.sg.gain.setTargetAtTime(0, n + d * .75, .04); this.src.stop(n + d + .1);
    const s = this.src; setTimeout(() => { if (this.src === s && this.ham) { this.poz = this.teraz(); this.src = null; this.gra = false; this.ham = null; odswiez(); } }, d * 1000 + 20); odswiez();
  }
  async graj() {
    wlaczDzwiek();
    if (!this.buf) { const u = this.u || wolny(); if (!await this.wczytaj(u)) return; }
    if (this.gra && !this.ham) { if (przejscie) przejscie = null; this.hamuj(); return; }
    if (this.ham) { this.poz = this.teraz(); this.stop(); }
    if (glosXf(this) < .05) suwXf(this.drugi.gra ? 50 : this === T[0] ? 0 : 100, 250);
    this.wlacz();
  }
  skocz(p) { const g = this.gra && !this.ham; if (this.gra) this.stop(); this.petla = this.petla && p >= this.petla[0] && p < this.petla[1] ? this.petla : null; this.poz = this.zawin(p); if (g) this.wlacz(); else odswiez(); }
  naCue() { if (!this.buf) return; if (this.gra) { this.stop(); this.petla = null; this.poz = this.cue; } else if (Math.abs(this.poz - this.cue) < .02) { this.cue = this.poz = 0; } else this.cue = this.poz; odswiez(); }
  ustawTempo(t) { t = ogr(t, .5, 2); if (this.gra && !this.ham) { this.poz = this.teraz(); this.t0 = ac.currentTime; this.src.playbackRate.cancelScheduledValues(ac.currentTime); this.src.playbackRate.setValueAtTime(t, ac.currentTime); } this.tempo = t; const s = this.el.querySelector('.tem input'); s.value = ogr((t - 1) * 1000, +s.min, +s.max); this.opisTempa(); }
  opisTempa() { const p = (this.tempo - 1) * 100; this.el.querySelector('.tem output').textContent = (p > .04 ? '+' : p < -.04 ? '−' : '') + Math.abs(p).toFixed(1).replace('.', ',') + '%'; }
  ustawPetle(n) {
    if (!this.buf || !this.bit) return; const p = this.teraz(); if (this.gra && !this.ham) { this.poz = p; this.t0 = ac.currentTime; }
    if (this.petla && this.petla[2] === n) this.petla = null; else { const b = this.bit, a = Math.max(0, this.faza + Math.floor((p - this.faza) / b + .02) * b); if (a + n * b > this.dl) return; this.petla = [a, a + n * b, n]; if (this.poz < a) this.poz = a; }
    if (this.src) { this.src.loopStart = this.off + (this.petla ? this.petla[0] : 0); this.src.loopEnd = this.off + (this.petla ? this.petla[1] : this.dl); } odswiez();
  }
  zgraj(o) { // synchronizacja tempa i bitu z drugim talerzem
    if (!this.buf || !o.buf || !this.bit || !o.bit) return false;
    let r = (this.bit / o.bit) * o.tempo; for (const k of [.5, 2]) if (Math.abs(Math.log2(r * k)) < Math.abs(Math.log2(r))) r *= k;
    if (Math.abs(r - 1) > .135) return false;
    this.wraca = false; this.ustawTempo(r);
    if (o.gra) { const fa = t => { const x = (t.teraz() - t.faza) / t.bit; return x - Math.floor(x); }; let d = fa(o) - fa(this); d -= Math.round(d); if (Math.abs(d) > .008) this.skocz(this.teraz() + d * this.bit); }
    return true;
  }
  /* scratch */
  chwyt(e) {
    if (!this.buf) return; wlaczDzwiek(); if (przejscie) przejscie = null;
    this.scr = { bylo: this.gra && !this.ham, kat: this.kat(e), t: performance.now(), ost: performance.now(), v: 0, dir: 0 }; this.poz = this.teraz(); this.stop(); this.petla = null; budz(); this.plyta.classList.add('trzym');
  }
  kat(e) { const r = this.plyta.getBoundingClientRect(); return Math.atan2(e.clientY - r.top - r.height / 2, e.clientX - r.left - r.width / 2); }
  ruch(e) {
    const s = this.scr; if (!s) return; const k = this.kat(e); let d = k - s.kat; if (d > Math.PI) d -= 2 * Math.PI; if (d < -Math.PI) d += 2 * Math.PI; s.kat = k;
    const n = performance.now(), dt = Math.max(6, n - s.t) / 1000, dp = d / (2 * Math.PI) * OBROT; s.t = s.ost = n; this.poz = this.zawin(this.poz + dp); s.v += (dp / dt - s.v) * .55; this.glos();
  }
  glos() {
    const s = this.scr, n = ac.currentTime, v = Math.abs(s.v), dir = v < .05 ? 0 : Math.sign(s.v);
    if (dir !== s.dir) {
      if (s.zr) { s.gn.gain.cancelScheduledValues(n); s.gn.gain.setTargetAtTime(0, n, .004); s.zr.stop(n + .03); s.zr = null; }
      if (dir) { const z = ac.createBufferSource(), g = ac.createGain(), b = dir > 0 ? this.buf : this.odw; z.buffer = b; z.loop = true; z.playbackRate.value = ogr(v, .05, 7); g.gain.value = 0; z.connect(g); g.connect(this.we); z.start(n, ogr(dir > 0 ? this.off + this.poz : b.duration - this.off - this.poz, 0, b.duration - .01)); s.zr = z; s.gn = g; }
      s.dir = dir;
    }
    if (s.zr) { s.zr.playbackRate.setTargetAtTime(ogr(v, .05, 7), n, .01); s.gn.gain.setTargetAtTime(ogr(.35 + v * .7, 0, 1), n, .006); }
  }
  pusc() { const s = this.scr; if (!s) return; if (s.zr) { const n = ac.currentTime; s.gn.gain.setTargetAtTime(0, n, .005); s.zr.stop(n + .04); } this.scr = null; this.plyta.classList.remove('trzym'); if (s.bylo) this.wlacz(); odswiez(); }
  rysujOs() {
    const c = this.os, r = Math.min(2, devicePixelRatio || 1), W = c.width = Math.round(c.clientWidth * r), H = c.height = Math.round(c.clientHeight * r), x = c.getContext('2d'); if (!this.cal || !W) return;
    x.fillStyle = KOL[this.id]; const n = Math.floor(W / (3 * r)), k = this.cal.length / n; for (let i = 0; i < n; i++) { let m = 0; for (let j = Math.floor(i * k); j < (i + 1) * k; j += 4) if (this.cal[j] > m) m = this.cal[j]; const h = Math.max(r, m * H * .9); x.globalAlpha = .75; x.fillRect(i * 3 * r, (H - h) / 2, 2 * r, h); }
  }
}
const KOL = { a: '#ff8fab', b: '#ffd08a' };
const T = [new Talerz('a'), new Talerz('b')];

/* ---------- mikser ---------- */
function glosXf(t) { const x = q('#xf').value / 100; return Math.sin(Math.min(1, 2 * (t === T[0] ? 1 - x : x)) * Math.PI / 2); }
function zastosuj() {
  for (const t of T) for (const i of t.el.closest('.pult').querySelectorAll(`.kanal[data-t="${t.id}"] input`)) i.dispatchEvent(new Event('input'));
  q('#xf').dispatchEvent(new Event('input'));
}
function parametr(t, p, v) {
  if (!ac) return; const n = ac.currentTime, eq = v < 0 ? v / 100 * 30 : v / 100 * 7;
  if (p === 'gor') t.gor.gain.setTargetAtTime(eq, n, .015); if (p === 'sro') t.sro.gain.setTargetAtTime(eq, n, .015); if (p === 'dol') t.dol.gain.setTargetAtTime(eq, n, .015);
  if (p === 'fil') { const u = v / 100; t.lp.frequency.setTargetAtTime(u < 0 ? 20000 * Math.pow(.009, -u) : 20000, n, .02); t.hp.frequency.setTargetAtTime(u > 0 ? 10 * Math.pow(420, u) : 10, n, .02); const Q = Math.abs(u) > .02 ? 4 : .8; t.lp.Q.setTargetAtTime(u < 0 ? Q : .8, n, .03); t.hp.Q.setTargetAtTime(u > 0 ? Q : .8, n, .03); }
  if (p === 'vol') t.vol.gain.setTargetAtTime((v / 100) ** 1.6, n, .012);
}
function pokretlo(el) {
  const i = el.querySelector('input'), a = +i.min, b = +i.max, fd = el.classList.contains('fd'), ust = v => { if (!fd && a < 0 && Math.abs(v) < 5) v = 0; i.value = ogr(v, a, b); i.dispatchEvent(new Event('input', { bubbles: true })); };
  i.addEventListener('input', () => el.style.setProperty('--v', (i.value - a) / (b - a))); el.style.setProperty('--v', (i.value - a) / (b - a));
  el.addEventListener('pointerdown', e => {
    if (e.button) return; e.preventDefault(); i.focus({ preventScroll: true }); el.setPointerCapture(e.pointerId); const x0 = e.clientX, y0 = e.clientY, v0 = +i.value, tor = el.querySelector('i').getBoundingClientRect();
    const rusz = m => ust(fd ? b - (m.clientY - tor.top - 14) / (tor.height - 28) * (b - a) : v0 + ((y0 - m.clientY) + (m.clientX - x0) * .6) / 130 * (b - a)), kon2 = () => { el.removeEventListener('pointermove', rusz); el.removeEventListener('pointerup', kon2); el.removeEventListener('pointercancel', kon2); };
    if (fd) rusz(e); el.addEventListener('pointermove', rusz); el.addEventListener('pointerup', kon2); el.addEventListener('pointercancel', kon2);
  });
  el.addEventListener('dblclick', () => ust(+i.defaultValue));
}
qa('.kn,.fd').forEach(pokretlo);
for (const k of qa('.kanal')) { const t = T[k.dataset.t === 'a' ? 0 : 1]; for (const el of k.querySelectorAll('[data-p]')) el.querySelector('input').addEventListener('input', e => parametr(t, el.dataset.p, +e.target.value)); }
let animXf = 0;
function suwXf(cel, ms, gotowe) { // płynny ruch suwaka
  const s = q('#xf'), od = +s.value, t0 = performance.now(), nr = ++animXf; const krok = () => { if (nr !== animXf) return; const u = ogr((performance.now() - t0) / ms, 0, 1); s.value = od + (cel - od) * u; ustawXf(); if (u < 1) setTimeout(krok, 30); else if (gotowe) gotowe(); }; krok();
}
function ustawXf() { if (ac) for (const t of T) t.xf.gain.setTargetAtTime(glosXf(t), ac.currentTime, .01); }
q('#xf').addEventListener('input', e => { if (e.isTrusted) { animXf++; przejscie = null; } ustawXf(); });
q('#gl').addEventListener('input', e => { if (ac) suma.gain.setTargetAtTime(e.target.value / 100, ac.currentTime, .02); });

/* ---------- automatyczne przejścia ---------- */
const lista = [...UTWORY];
function aktywny() { const g = T.filter(t => t.gra && !t.ham); return g.length < 2 ? g[0] || null : glosXf(g[0]) >= glosXf(g[1]) ? g[0] : g[1]; }
function wolny() { const z = T.map(t => t.u); return lista.find(u => !z.includes(u)) || lista[0]; }
function sasiad(k) { const a = aktywny() || (T[0].u ? T[0] : T[1]), i = lista.indexOf(a && a.u); return lista[(i + k + lista.length) % lista.length]; }
async function przejdz(u) {
  wlaczDzwiek(); const a = przejscie && przejscie.a.gra ? przejscie.a : aktywny();
  if (przejscie) { if (przejscie.b.u === u) return; const z = przejscie; przejscie = null; animXf++; z.b.stop(); suwXf(z.a === T[0] ? 0 : 100, 120); }
  if (!a) { const t = T[0]; if (t.u !== u || !t.buf) { if (!await t.wczytaj(u)) return; } if (glosXf(t) < .9) suwXf(50, 200); if (!t.gra) t.wlacz(); przygotuj(); return; }
  if (a.u === u) return; const b = a.drugi, znak = przejscie = { a, b }; odswiez();
  if (b.gra) { b.stop(); } if (b.u !== u || !b.buf) { if (!await b.wczytaj(u)) { if (przejscie === znak) przejscie = null; return; } } else { b.petla = null; b.poz = 0; }
  if (przejscie !== znak || !a.gra) { if (przejscie === znak) przejscie = null; if (!a.gra) { b.poz = 0; suwXf(b === T[0] ? 0 : 100, 200); b.wlacz(); } return; }
  const zgr = b.zgraj(a); b.poz = b.faza || 0;
  suwXf(a === T[0] ? 0 : 100, 180, () => {
    if (przejscie !== znak) return; const takt = (a.u.takt || 4) * a.bit, p = a.teraz(), dosc = takt ? (takt - ((p - a.faza) % takt + takt) % takt) / a.tempo : 0, kiedy = ac.currentTime + (zgr && dosc < 2.6 ? dosc : .05);
    b.wlacz(kiedy); const trwa = zgr ? 8 * a.bit / a.tempo : 2.4;
    setTimeout(() => { if (przejscie !== znak) return; suwXf(b === T[0] ? 0 : 100, trwa * 1000, () => { if (przejscie !== znak) return; a.stop(); a.poz = 0; a.petla = null; przejscie = null; b.wraca = Math.abs(b.tempo - 1) > .001; odswiez(); przygotuj(); }); }, Math.max(0, (kiedy - ac.currentTime) * 1000));
  });
}
function przygotuj() { // następny utwór czeka na wolnym talerzu
  const a = aktywny(); if (!a || !auto) return; const b = a.drugi, u = lista[(lista.indexOf(a.u) + 1) % lista.length]; if (!b.gra && !b.scr && (b.u !== u || !b.buf && b.laduje !== u)) b.wczytaj(u);
}
setInterval(() => {
  if (!ac) return;
  for (const t of T) if (t.wraca && t.gra && !t.scr) { const d = 1 - t.tempo; if (Math.abs(d) < .0006) { t.ustawTempo(1); t.wraca = false; } else t.ustawTempo(t.tempo + Math.sign(d) * Math.min(Math.abs(d), .0011)); }
  const g = T.filter(t => t.gra && !t.ham);
  if (auto && !przejscie && g.length === 1 && !g[0].petla && !g[0].scr && !g[0].drugi.scr) { const a = g[0], zost = (a.dl - a.teraz()) / a.tempo, pr = Math.min(16 * (a.bit || .5) / a.tempo, a.dl * .2); if (zost < pr) przejdz(lista[(lista.indexOf(a.u) + 1) % lista.length]); }
}, 120);

/* ---------- efekty ---------- */
const bitS = () => { const a = aktywny(); return a && a.bit ? a.bit / a.tempo : .5; };
let szumB = null, brawaB = null;
function szum() { if (!szumB) { szumB = ac.createBuffer(1, ac.sampleRate * 2, ac.sampleRate); const d = szumB.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; } const s = ac.createBufferSource(); s.buffer = szumB; s.loop = true; return s; }
function wezel(typ, hz, Q) { const f = ac.createBiquadFilter(); f.type = typ; f.frequency.value = hz; f.Q.value = Q || 1; return f; }
function obw(t, a, trw, g) { const v = ac.createGain(); v.gain.setValueAtTime(0, t); v.gain.linearRampToValueAtTime(g, t + a); v.gain.setValueAtTime(g, t + Math.max(a, trw - .05)); v.gain.linearRampToValueAtTime(0, t + trw); return v; }
const EF = {
  klakson(t) { for (const [d, dl] of [[0, .13], [.17, .1], [.3, .1], [.44, .55]]) { const g = obw(t + d, .008, dl, .16), f = wezel('lowpass', 3600, .7); f.connect(g); g.connect(szyna); g.connect(echoWe); for (const [r, c] of [[1, -6], [1.26, 5], [1.5, -3], [2, 7]]) { const o = ac.createOscillator(); o.type = 'sawtooth'; o.frequency.setValueAtTime(400 * r, t + d); o.frequency.exponentialRampToValueAtTime(466 * r, t + d + .035); o.frequency.setValueAtTime(466 * r, t + d + dl - .06); o.frequency.exponentialRampToValueAtTime(430 * r, t + d + dl); o.detune.value = c; o.connect(f); o.start(t + d); o.stop(t + d + dl + .02); } } },
  brawa(t) {
    if (!brawaB) { const sr = ac.sampleRate, n = Math.floor(sr * 3.4); brawaB = ac.createBuffer(2, n, sr); for (let c = 0; c < 2; c++) { const d = brawaB.getChannelData(c); for (let k = 0; k < 900; k++) { const u = Math.random(), p = Math.floor((.03 + .9 * u) * n), g = (.12 + .5 * Math.random()) * Math.sin(Math.PI * Math.min(1, u * 1.15 + .08)), f = .16 + .3 * Math.random(); let a = 0, b = 0; for (let i = 0; i < sr * .022 && p + i < n; i++) { const z = Math.random() * 2 - 1; a += f * (z - a); b += .06 * (a - b); d[p + i] += (a - b) * g * Math.exp(-i / (sr * .0045)); } } } }
    const s = ac.createBufferSource(), g = ac.createGain(); s.buffer = brawaB; g.gain.value = .85; s.connect(g); g.connect(szyna); s.start(t);
  },
  syrena(t) { const o = ac.createOscillator(), l = ac.createOscillator(), lg = ac.createGain(), g = obw(t, .03, 1.7, .16), f = wezel('lowpass', 2600, 1); o.type = 'square'; o.frequency.value = 820; l.frequency.value = 2.6; lg.gain.value = 330; l.connect(lg); lg.connect(o.frequency); o.connect(f); f.connect(g); g.connect(szyna); g.connect(echoWe); o.start(t); l.start(t); o.stop(t + 1.75); l.stop(t + 1.75); },
  laser(t) { for (const d of [0, .14, .28]) { const o = ac.createOscillator(), g = obw(t + d, .003, .16, .2); o.type = 'sawtooth'; o.frequency.setValueAtTime(3400, t + d); o.frequency.exponentialRampToValueAtTime(130, t + d + .15); const f = wezel('lowpass', 5200, 3); o.connect(f); f.connect(g); g.connect(szyna); g.connect(echoWe); o.start(t + d); o.stop(t + d + .2); } },
  werbel(t) { const b = bitS() / 4; for (let k = 0; k < 16; k++) { const s = szum(), f = wezel('bandpass', 1900 + k * 60, .6), g = ac.createGain(), v = .08 + .34 * (k / 15) ** 1.4, w = t + k * b; g.gain.setValueAtTime(v, w); g.gain.exponentialRampToValueAtTime(.001, w + .1); s.connect(f); f.connect(g); g.connect(szyna); s.start(w, Math.random()); s.stop(w + .12); } EF.bum(t + 16 * b, true); },
  bum(t, bl) { const o = ac.createOscillator(), g = ac.createGain(); o.frequency.setValueAtTime(150, t); o.frequency.exponentialRampToValueAtTime(34, t + .5); g.gain.setValueAtTime(.85, t); g.gain.exponentialRampToValueAtTime(.001, t + 1.3); o.connect(g); g.connect(szyna); o.start(t); o.stop(t + 1.35); const s = szum(), f = wezel(bl ? 'highpass' : 'lowpass', bl ? 4200 : 900, .7), n = ac.createGain(); n.gain.setValueAtTime(bl ? .3 : .5, t); n.gain.exponentialRampToValueAtTime(.001, t + (bl ? 1.4 : .5)); s.connect(f); f.connect(n); n.connect(szyna); s.start(t); s.stop(t + 1.5); },
  scratch(t) { for (const [d, dl, a, b] of [[0, .11, 420, 2300], [.13, .1, 2300, 500], [.27, .07, 600, 2700], [.36, .07, 2700, 700], [.47, .19, 380, 2500]]) { const s = szum(), f = wezel('bandpass', a, 3.2), g = obw(t + d, .012, dl, .8); f.frequency.setValueAtTime(a, t + d); f.frequency.exponentialRampToValueAtTime(b, t + d + dl); const o = ac.createOscillator(), og = ac.createGain(); o.type = 'sawtooth'; o.frequency.setValueAtTime(a / 5, t + d); o.frequency.exponentialRampToValueAtTime(b / 5, t + d + dl); og.gain.value = .5; s.connect(f); o.connect(og); og.connect(f); f.connect(g); g.connect(szyna); s.start(t + d, Math.random()); o.start(t + d); s.stop(t + d + dl + .02); o.stop(t + d + dl + .02); } },
};
for (const p of qa('.pad')) p.addEventListener('click', () => {
  wlaczDzwiek(); p.classList.remove('hit'); void p.offsetWidth; p.classList.add('hit'); const n = p.dataset.e;
  if (n === 'echo') { const on = p.getAttribute('aria-pressed') !== 'true'; p.setAttribute('aria-pressed', on); echoCz.delayTime.setTargetAtTime(ogr(bitS() * .75, .12, 1.2), ac.currentTime, .02); echoWe.gain.setTargetAtTime(on ? .5 : 0, ac.currentTime, .03); return; }
  EF[n](ac.currentTime + .01); budz();
});

/* ---------- przyciski ---------- */
for (const t of T) {
  t.el.querySelector('.play').addEventListener('click', () => t.graj()); t.el.querySelector('.cue').addEventListener('click', () => t.naCue());
  t.el.querySelector('.sync').addEventListener('click', e => { if (!t.buf || !t.drugi.buf) return; if (!t.zgraj(t.drugi)) { t.napis('Za duża różnica tempa'); setTimeout(odswiez, 1800); } else { odswiez(); e.currentTarget.classList.add('mig'); setTimeout(() => t.el.querySelector('.sync').classList.remove('mig'), 350); } });
  t.el.querySelectorAll('.pet button').forEach(b => b.addEventListener('click', () => t.ustawPetle(+b.dataset.n)));
  t.el.querySelector('.tem input').addEventListener('input', e => { t.wraca = false; t.ustawTempo(1 + e.target.value / 1000); });
  t.el.querySelector('.tem').addEventListener('dblclick', () => t.ustawTempo(1));
  const p = t.plyta; p.addEventListener('pointerdown', e => { if (e.button || !t.buf) return; e.preventDefault(); p.setPointerCapture(e.pointerId); t.chwyt(e); });
  p.addEventListener('click', () => { if (!t.buf && !t.laduje) t.graj(); });
  p.addEventListener('pointermove', e => { if (t.scr) t.ruch(e); }); for (const z of ['pointerup', 'pointercancel']) p.addEventListener(z, () => t.pusc());
  p.addEventListener('keydown', e => { const k = { ArrowLeft: -1, ArrowRight: 1 }[e.key]; if (k && t.buf) { e.preventDefault(); t.skocz(t.teraz() + k * (t.bit || .5)); } if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); t.graj(); } });
  const skok = e => { if (!t.buf) return; const r = t.os.getBoundingClientRect(); t.skocz(ogr((e.clientX - r.left) / r.width, 0, .999) * t.dl); }; t.os.addEventListener('click', skok);
}
q('#wgraj').addEventListener('click', () => { if (T.some(t => t.gra)) { przejscie = null; T.forEach(t => { if (t.gra && !t.ham) t.hamuj(); }); } else { const t = T.find(t => t.buf && t.poz > 0) || (T[0].buf && T[0]); if (t) t.graj(); else przejdz(lista[0]); } });
q('#nast').addEventListener('click', () => przejdz(sasiad(1))); q('#poprz').addEventListener('click', () => przejdz(sasiad(-1)));
q('#auto').addEventListener('click', e => { auto = !auto; e.currentTarget.setAttribute('aria-pressed', auto); przygotuj(); });

/* ---------- playlista i własne pliki ---------- */
const ol = q('#utwory');
function rysujListe() {
  ol.textContent = ''; const akt = aktywny();
  lista.forEach((u, i) => {
    const li = document.createElement('li'), b = document.createElement('button'), n = document.createElement('span'), s = document.createElement('span'), t = document.createElement('b'), st = document.createElement('small'), d = document.createElement('span');
    b.type = 'button'; b.className = 'wr'; n.className = 'nr'; n.textContent = i + 1; t.textContent = u.tytul; st.textContent = u.styl; s.append(t, st); d.className = 'bp'; d.textContent = (u.bpm ? String(u.bpm).replace('.', ',') + ' BPM' : 'tempo ?') + ' · ' + (u.dl || u.dlug ? czas(u.dl || u.dlug) : '–:––'); b.append(n, s, d); b.setAttribute('aria-label', 'Zagraj: ' + u.tytul); if (akt && akt.u === u) li.className = 'gra'; b.addEventListener('click', () => przejdz(u)); li.append(b);
    for (const k of T) { const z = document.createElement('button'); z.type = 'button'; z.className = 'ld'; z.dataset.t = k.id; z.textContent = k.id.toUpperCase(); z.setAttribute('aria-label', `Załaduj ${u.tytul} na talerz ${k.id.toUpperCase()}`); z.setAttribute('aria-pressed', k.u === u); z.addEventListener('click', () => { if (k.u === u && k.buf) return; const g = k.gra && !k.ham; if (przejscie) przejscie = null; k.wczytaj(u).then(ok => { if (ok && g) k.wlacz(); rysujListe(); }); rysujListe(); }); li.append(z); }
    ol.append(li);
  });
}
const dlugosc = p => new Promise(ok => { const a = new Audio(), u = URL.createObjectURL(p), k = v => { URL.revokeObjectURL(u); ok(v); }; a.preload = 'metadata'; a.onloadedmetadata = () => k(a.duration); a.onerror = () => k(0); setTimeout(() => k(0), 4000); a.src = u; });
async function dodaj(pliki) {
  wlaczDzwiek(); const kom = q('#kom'); let pierwszy = null;
  for (const p of pliki) {
    if (!/^audio\//.test(p.type) && !/\.(mp3|wav|m4a|aac|ogg|flac)$/i.test(p.name)) { kom.textContent = 'To nie jest plik z muzyką. Wybierzcie MP3 lub WAV.'; continue; }
    kom.textContent = 'Wczytuję: ' + p.name; const ds = await dlugosc(p); if (ds > 720 || !ds && p.size > 3e7) { kom.textContent = 'Ten plik jest za długi. Wybierzcie utwór do 12 minut.'; continue; }
    try { const buf = await dekoduj(await p.arrayBuffer()), u = { plik: p.name, tytul: p.name.replace(/\.[^.]+$/, '').replace(/_/g, ' '), styl: 'Wasz utwór', obj: p, buf: pierwszy ? null : buf, takt: 4 }; Object.assign(u, zbadajTempo(buf)); u.dlug = buf.duration; lista.unshift(u); pierwszy = pierwszy || u; kom.textContent = `Dodano: ${u.tytul}${u.bpm ? ', ' + String(u.bpm).replace('.', ',') + ' BPM' : ''}`; }
    catch (e) { kom.textContent = 'Tego pliku nie da się odtworzyć. Spróbujcie z MP3.'; }
  }
  rysujListe(); if (pierwszy) przejdz(pierwszy);
}
q('#plik').addEventListener('change', e => { dodaj([...e.target.files]); e.target.value = ''; });
for (const z of ['dragover', 'drop']) kon.addEventListener(z, e => { if (!e.dataTransfer || ![...e.dataTransfer.types].includes('Files')) return; e.preventDefault(); if (z === 'drop') dodaj([...e.dataTransfer.files]); });

/* ---------- ekran ---------- */
const mini = document.getElementById('mini');
function odswiez() {
  const a = aktywny(), gra = T.some(t => t.gra && !t.ham);
  for (const t of T) {
    t.el.querySelector('.tyt').textContent = t.u ? t.u.tytul : 'Pusty talerz'; const p = t.el.querySelector('.play'); p.setAttribute('aria-pressed', t.gra && !t.ham); p.setAttribute('aria-label', `Talerz ${t.id.toUpperCase()}: ${t.gra && !t.ham ? 'zatrzymaj' : 'graj'}`);
    t.el.querySelectorAll('.pet button').forEach(b => b.setAttribute('aria-pressed', !!t.petla && t.petla[2] === +b.dataset.n));
    if (t.buf || t.u && t.cal && !t.laduje) t.napis(`${t.bit ? (60 / t.bit * t.tempo).toFixed(1).replace('.', ',') + ' BPM' : 'tempo ?'} · ${czas(t.dl - t.teraz())}`); else if (!t.u) t.napis('Wybierzcie utwór z listy');
  }
  q('#wgraj').setAttribute('aria-pressed', gra); q('#wgraj').setAttribute('aria-label', gra ? 'Zatrzymaj' : 'Graj'); q('#teraz').textContent = a ? a.u.tytul : gra ? '' : 'Naciśnijcie play'; q('#styl').textContent = a ? a.u.styl + (przejscie ? ', miksuję następny' : '') : 'Sześć utworów napisanych dla tej strony';
  if (mini) { mini.hidden = !gra || widac; mini.querySelector('span').textContent = a ? a.u.tytul : ''; }
  qa('#utwory li').forEach((li, i) => { li.className = a && a.u === lista[i] ? 'gra' : ''; li.querySelectorAll('.ld').forEach((z, k) => z.setAttribute('aria-pressed', T[k].u === lista[i])); });
}
const fale = q('#fale'), wid = q('#widmo'), fx = fale.getContext('2d'), wx = wid.getContext('2d'); let szczyty = new Float32Array(32), wd = null;
function wymiar() { const r = Math.min(2, devicePixelRatio || 1); for (const c of [fale, wid]) { c.width = Math.round(c.clientWidth * r); c.height = Math.round(c.clientHeight * r); } for (const t of T) t.rysujOs(); rysuj(); }
function rysujFale() {
  const W = fale.width, H = fale.height, r = Math.min(2, devicePixelRatio || 1), h2 = H / 2, x = fx; x.clearRect(0, 0, W, H); const pps = Math.max(70, W / r / 9) * r;
  T.forEach((t, k) => {
    const y0 = k * h2, sr = y0 + h2 / 2, kol = KOL[t.id];
    if (t.u && t.cal) {
      const p = t.teraz(), skala = pps / t.tempo, n = t.cal.length, d = 3 * r;
      if (t.petla) { x.globalAlpha = .22; x.fillStyle = kol; const a = W / 2 + (t.petla[0] - p) * skala, b = W / 2 + (t.petla[1] - p) * skala; x.fillRect(a, y0, b - a, h2); }
      if (t.bit) { const od = Math.ceil((p - W / 2 / skala - t.faza) / t.bit), dod = (p + W / 2 / skala - t.faza) / t.bit, tk = t.u.takt || 4; for (let b = od; b <= dod; b++) { const X = Math.round(W / 2 + (t.faza + b * t.bit - p) * skala), m = ((b % tk) + tk) % tk === 0; x.globalAlpha = m ? .55 : .2; x.fillStyle = '#fff'; x.fillRect(X, y0 + (m ? 2 : h2 * .3) * 1, r, m ? h2 - 4 : h2 * .4); } }
      const krok = d / skala, start = Math.floor((p - W / 2 / skala) / krok) * krok;
      for (let s = start; s < p + W / 2 / skala; s += krok) { let u = ((s % t.dl) + t.dl) % t.dl; const i = Math.floor((u + t.off) * 100); if (i < 0 || i >= n) continue; const X = W / 2 + (s - p) * skala, a = Math.max(t.cal[i], t.cal[i + 1] || 0) * h2 * .46, b = Math.max(t.nis[i], t.nis[i + 1] || 0) * h2 * .46; x.globalAlpha = .5; x.fillStyle = kol; x.fillRect(X, sr - a, 2 * r, a * 2); x.globalAlpha = 1; x.fillStyle = k ? '#fff1da' : '#ffe3ea'; x.fillRect(X, sr - b * .62, 2 * r, b * 1.24); }
    } else { x.globalAlpha = .35; x.fillStyle = kol; x.fillRect(0, sr - r / 2, W, r); }
  });
  x.globalAlpha = 1; x.fillStyle = '#fff'; x.fillRect(W / 2 - r, 0, 2 * r, H); x.fillStyle = '#000'; x.fillRect(0, h2 - r / 2, W, r);
}
function rysujWidmo() {
  const W = wid.width, H = wid.height, n = 28, sz = W / n, r = Math.min(2, devicePixelRatio || 1); wx.clearRect(0, 0, W, H); if (ac) { wd = wd || new Uint8Array(widmo.frequencyBinCount); widmo.getByteFrequencyData(wd); }
  for (let i = 0; i < n; i++) { let v = 0; if (wd && ac) { const hz = ac.sampleRate / 2 / wd.length, a = Math.max(1, Math.floor(40 * Math.pow(380, i / n) / hz)), b = Math.max(a + 1, Math.ceil(40 * Math.pow(380, (i + 1) / n) / hz)); for (let j = a; j < b; j++) v = Math.max(v, wd[j]); v = Math.pow(v / 255, 1.5); } szczyty[i] = Math.max(v, szczyty[i] - .014); const kl = Math.round(v * 12); for (let k = 0; k < 12; k++) { wx.fillStyle = k < kl ? (k > 9 ? '#fff' : k > 6 ? '#ffd08a' : '#ff8fab') : '#ffffff12'; wx.fillRect(i * sz + r, H - (k + 1) * H / 12 + r, sz - 2 * r, H / 12 - 2 * r); } const s = Math.round(szczyty[i] * 12); if (s > 0) { wx.fillStyle = '#fff'; wx.fillRect(i * sz + r, H - s * H / 12 - r, sz - 2 * r, 2 * r); } }
}
let ostOpis = 0;
function rysuj() {
  if (widac) {
    rysujFale(); rysujWidmo();
    for (const t of T) {
      const p = t.buf ? t.teraz() : 0; t.wir.style.transform = `rotate(${(p / OBROT * 360) % 360}deg)`; if (t.buf) t.el.style.setProperty('--p', p / t.dl);
      let l = 0; if (ac) { t.an.getByteTimeDomainData(t.prob); for (const v of t.prob) l = Math.max(l, Math.abs(v - 128)); } t.vu = Math.max(l / 128, (t.vu || 0) - .035); if (!spokoj) { const s = Math.min(1, t.vu * 1.15).toFixed(2); if (s !== t.sw) { t.sw = s; t.plyta.style.setProperty('--l', s); t.swiatlo.style.opacity = .3 + s * .7; } } q(`.kanal[data-t="${t.id}"] .vu`).style.setProperty('--l', Math.min(1, t.vu * 1.08));
    }
    const a = aktywny(); q('#zegar').textContent = a ? czas(a.teraz()) : czas((T.find(t => t.buf && t.poz) || { poz: 0 }).poz);
    const n = performance.now(); if (n - ostOpis > 250) { ostOpis = n; for (const t of T) if (t.buf && !/Za duża/.test(t.el.querySelector('.inf').textContent)) t.napis(`${t.bit ? (60 / t.bit * t.tempo).toFixed(1).replace('.', ',') + ' BPM' : 'tempo ?'} · ${czas(t.dl - t.teraz())}`); }
  }
}
function petlaRys() {
  klatka = 0; for (const t of T) if (t.scr) { if (performance.now() - t.scr.ost > 35) { t.scr.v *= .5; t.glos(); } }
  rysuj();
  const a = aktywny(); if (a && a.bit) { const b = Math.floor((a.teraz() - a.faza) / a.bit); if (b !== ostBit) { ostBit = b; for (const f of naBit) f(b); } }
  if (T.some(t => t.gra || t.scr) || T.some(t => t.vu > .01)) budz(); else if (szczyty.some(v => v > .01)) budz(); else for (const f of naBit) f(null);
}
function budz() { if (!klatka) klatka = requestAnimationFrame(petlaRys); }
new ResizeObserver(wymiar).observe(fale);
new IntersectionObserver(e => { widac = e[0].isIntersecting; odswiez(); if (widac) { rysuj(); budz(); } }, { rootMargin: '-80px 0px -60px' }).observe(kon.querySelector('.dj'));
if (mini) { mini.querySelector('button').addEventListener('click', () => q('#wgraj').click()); }
T.forEach((t, k) => t.podglad(UTWORY[k]));
q('#startk').addEventListener('click', () => window.konsola.graj());
rysujListe(); odswiez(); if (document.fonts) document.fonts.ready.then(() => odswiez());

window.konsola = { graj: () => { if (!T.some(t => t.gra)) q('#wgraj').click(); }, bit: f => naBit.push(f), stan: () => ({ T, ac, widmo, przejscie, lista }) };
}
