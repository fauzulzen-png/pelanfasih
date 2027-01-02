/* Kartu Istilah dan Bagan Grammar. Memakai alat bantu dari santai.js; menyimpan hanya di kunci pelanfasih.kartu.v1. */
(() => {
'use strict';
const A = window.SANTAI, E = window.EDISI, B = window.BAGAN; if (!A || !E || !B) return;
const { h, ic, judul, pasangLayar, tombolIkon, tombolSimpan } = A, { acak } = B;
const KUNCI = 'pelanfasih.kartu.v1', GB = { a0: '4dccb3cc1aa2', a1: 'f6b883f1eed2', a2: '3bfcb1339bf9', a3: '4964c60d5dd9', a4: '6ce2694e5c72', b0: '8095ce8a1181', b1: 'fddf2fa9f6c6', c1: '31ea7c655236', c2: 'ac380eeb159a', c3: '5540977ca34c', c5: '13a7f1d27b85', c8: '1239acb08a4a', d0: 'f55a90345d50', d1: '673f7c37416d', e1: 'a1a59619adba', e2: 'e70f8f24c98f', e3: 'f3ace581500f', e4: '6e6427b37964', k0: '8cbc62fa1e82', k1: '121ba718d0f8', p0: '91aa8cc8ff03', p1: 'ae2ee0837f84', q0: 'b5493a364b0a', q1: '7865994317e1' };
const foto = k => `img/${GB[k]}.webp`, SAMPING = ['a1', 'k0', 'e4', 'd1', 'a4', 'q0', 'e3', 'b0', 'a3', 'k1', 'p1', 'a2'];
const obj = x => x && typeof x === 'object' && !Array.isArray(x) ? x : {};
const baca = () => { try { const d = obj(JSON.parse(localStorage.getItem(KUNCI))); return { e: obj(d.e), g: obj(d.g) }; } catch { return { e: {}, g: {} }; } };
const simpan = f => { const d = baca(); f(d); try { localStorage.setItem(KUNCI, JSON.stringify(d)); } catch {} };
const K = s => { const a = s.split('|'); return { en: a[0], jenis: a[1], arti: a[2], x: [[a[3], a[4]], [a[5], a[6]]], tip: a[7], q: a[8], b: a[9], s: a.slice(10) }; };
const P = E.map(d => ({ ...d, k: d.k.map(K) })), SEMUA = P.flatMap(d => d.k), TOTAL = SEMUA.length;
const sorot = t => t.split('*').map((x, i) => i % 2 ? h('mark', {}, x) : x), polos = t => t.replace(/\*/g, ''), isian = q => q.split('____').flatMap((x, i) => i ? [h('span', { class: 'celahK', 'aria-label': 'titik-titik' }), x] : [x]);
const sudut = () => h('i', { class: 'sudutK', 'aria-hidden': 'true' }), nomor = n => String(n).padStart(2, '0');
const hud = (kelas, ...isi) => h('section', { class: 'hudK ' + kelas }, sudut(), h('i', { class: 'pindaiK', 'aria-hidden': 'true' }), ...isi);
const tab = () => location.hash.startsWith('#bagan') ? 'bagan' : 'kartu';
const pergi = x => { if (location.hash === x) rute(); else location.hash = x; };
const terkumpul = d => P.reduce((n, e) => n + Math.min(e.k.length, +obj(d.e[e.id]).s || 0), 0);

/* ---------- halaman depan: dua tab ---------- */
function utama(t) {
  const d = baca();
  pasangLayar('kartu', [h('a', { class: 'ib', href: './', 'aria-label': 'Kembali ke Pelan-Pelan Fasih' }, ic('arrow-left')), judul('Kartu dan Bagan', 'Istilah baru dan grammar bergambar')],
    h('div', { class: 'isi', id: 'utamaK' },
      h('div', { class: 'tabK', role: 'group', 'aria-label': 'Pilih bagian', 'data-t': t }, h('i', {}), [['kartu', 'Kartu Istilah'], ['bagan', 'Bagan Grammar']].map(([v, n]) => h('button', { type: 'button', 'aria-pressed': String(t === v), onclick: () => pergi('#' + v) }, n))),
      t === 'kartu' ? depanKartu(d) : depanBagan(d)));
}
function depanKartu(d) {
  const n = terkumpul(d), e = P.find(x => !(+obj(d.e[x.id]).s >= 6)) || P[0], m = obj(d.e[e.id]), i = P.indexOf(e);
  return h('div', {},
    hud('meja', h('img', { src: foto(e.g), alt: '' }), h('div', {}, h('p', { class: 'labelK' }, `Edisi ${nomor(i + 1)} dari ${P.length}`), h('h2', {}, e.t), h('p', { class: 'redup' }, e.d), h('button', { type: 'button', class: 'btn go', id: 'lanjutK', onclick: () => pergi('#edisi-' + e.id) }, ic('play'), m.i || m.n ? 'Lanjut' : 'Buka')),
      h('div', { class: 'ukur', role: 'img', 'aria-label': `${n} dari ${TOTAL} istilah terkumpul` }, h('i', { style: `--p:${n / TOTAL}` }), h('span', {}, h('b', {}, n), ` / ${TOTAL} istilah`))),
    h('button', { type: 'button', class: 'btn quiet penuh', id: 'campurK', onclick: () => pergi('#campur') }, ic('sparkles'), 'Kuis campur 10 soal'),
    h('div', { class: 'rakK' }, P.map((x, j) => { const s = +obj(d.e[x.id]).s || 0; return h('button', { type: 'button', class: 'ediK', 'data-edisi': x.id, style: `--n:${j % 8}`, 'aria-label': `${x.t}, ${s} dari 6 terkumpul`, onclick: () => pergi('#edisi-' + x.id) }, h('small', {}, nomor(j + 1)), h('img', { src: foto(x.g), alt: '', loading: 'lazy' }), h('b', {}, x.t), h('i', { class: 'enam' }, x.k.map((_, q) => h('i', { class: q < s ? 'on' : '' })))); })));
}
function depanBagan(d) {
  return h('div', {},
    hud('meja', h('img', { src: foto('a3'), alt: '' }), h('div', {}, h('p', { class: 'labelK' }, '10 bagan, bisa disentuh semua'), h('h2', {}, 'Sentuh, lihat polanya'), h('button', { type: 'button', class: 'btn go', id: 'lanjutB', onclick: () => pergi('#bagan-mesin') }, ic('play'), 'Mesin Tenses'))),
    h('div', { class: 'rakK rakB' }, B.daftar.map((x, j) => { const g = obj(d.g[x.id]); return h('button', { type: 'button', class: 'ediK', 'data-bagan': x.id, style: `--n:${j % 8}`, onclick: () => pergi('#bagan-' + x.id) }, h('small', {}, nomor(j + 1)), h('span', { class: 'ikonB' }, x.i), h('b', {}, x.t), h('small', { class: 'ketE' }, g.p ? `${g.p} jawaban pas` : x.d)); })),
    h('div', { class: 'rujuk' }, h('a', { href: 'rencana.html' }, h('span', {}, '28 pola grammar', h('small', {}, 'Soal per pola di Latihan Hari Ini')), ic('chevron-right'))));
}

/* ---------- satu edisi: sampul lalu enam kartu yang digeser ---------- */
function edisi(e) {
  const no = P.indexOf(e), m = obj(baca().e[e.id]), rel = h('div', { class: 'relK', tabindex: '0', role: 'group', 'aria-label': `Kartu ${e.t}. Geser ke samping.` }), titik = h('div', { class: 'titikK', 'aria-hidden': 'true' }, Array.from({ length: 7 }, () => h('i', {})));
  let kini = -1;
  const ke = n => rel.scrollTo({ left: n * rel.clientWidth, behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' });
  const mundur = tombolIkon('arrow-left', 'Kartu sebelumnya', () => ke(kini - 1)), maju = h('button', { type: 'button', class: 'btn go', id: 'majuK', onclick: () => kini >= 6 ? kuisEdisi(e) : ke(kini + 1) });
  const tanda = n => { if (n === kini || n < 0 || n > 6) return; kini = n; [...rel.children].forEach((x, i) => { x.classList.toggle('tampil', i === n); x.inert = i !== n; }); [...titik.children].forEach((x, i) => x.classList.toggle('on', i <= n)); mundur.disabled = !n; maju.replaceChildren(n ? n === 6 ? 'Kuis, yuk' : 'Geser' : 'Buka kartunya', ic(n === 6 ? 'play' : 'chevron-right')); if (n) simpan(d => { d.e[e.id] = { ...obj(d.e[e.id]), i: n }; }); };
  rel.append(h('article', { class: 'halK sampul' }, hud('', h('p', { class: 'labelK' }, `Edisi ${nomor(no + 1)}`), h('h2', {}, e.t), h('p', { class: 'redup' }, e.d), h('div', { class: 'tokoh' }, h('i', { class: 'cincin' }), h('i', { class: 'cincin dua' }), h('img', { src: foto(e.g), alt: '' })), h('p', { class: 'redup' }, '6 istilah, lalu kuis singkat'))),
    ...e.k.map((k, i) => h('article', { class: 'halK', 'aria-label': `Kartu ${i + 1}: ${k.en}` }, hud('kartuI', h('div', { class: 'barisL' }, h('span', { class: 'labelK' }, `Kartu ${i + 1} · ${k.jenis}`), tombolSimpan({ en: k.en, id: k.arti })),
      h('h2', { lang: 'en' }, k.en), h('p', { class: 'pilA' }, k.arti),
      h('div', { class: 'contohK' }, k.x.map(([a, b]) => h('p', {}, h('span', { lang: 'en' }, sorot(a)), h('small', {}, b)))),
      h('div', { class: 'kakiK' }, h('p', { class: 'tipK' }, ic('lightbulb'), h('span', {}, k.tip)), h('img', { src: foto(SAMPING[(no * 5 + i) % SAMPING.length]), alt: '' }))))));
  let tunggu; rel.addEventListener('scroll', () => { clearTimeout(tunggu); tunggu = setTimeout(() => tanda(Math.round(rel.scrollLeft / rel.clientWidth)), 60); }, { passive: true });
  rel.addEventListener('keydown', x => { if (x.key === 'ArrowRight') { x.preventDefault(); ke(kini + 1); } if (x.key === 'ArrowLeft') { x.preventDefault(); ke(kini - 1); } });
  pasangLayar('kartu', [h('button', { type: 'button', class: 'ib', 'aria-label': 'Kembali ke daftar', onclick: () => pergi('#kartu') }, ic('arrow-left')), judul(e.t, `Edisi ${no + 1} dari ${P.length}`)], rel, h('div', { class: 'kendaliK' }, mundur, titik, maju));
  const n = m.i > 0 && m.i < 6 ? m.i : 0; rel.scrollLeft = n * rel.clientWidth; tanda(n);
}

/* ---------- kuis dan kunci jawaban ---------- */
const soalIsi = k => ({ jenis: 'Isi titik-titik', q: k.q, en: 1, b: k.b, s: k.s, k: `${k.en} = ${k.arti}.`, kartu: k });
const lain = (k, f) => acak(SEMUA.filter(x => f(x) !== f(k))).slice(0, 2).map(f);
const soalArti = k => ({ jenis: 'Apa artinya?', q: k.en, en: 1, b: k.arti, s: lain(k, x => x.arti), k: polos(k.x[0][0]) + ' ' + k.x[0][1], kartu: k, tegak: 1 });
const soalBalik = k => ({ jenis: 'Bahasa Inggrisnya?', q: k.arti, b: k.en, s: lain(k, x => x.en), k: polos(k.x[1][0]) + ' ' + k.x[1][1], kartu: k, tegak: 1, enP: 1 });
const kuisEdisi = e => { const [a, b] = acak(e.k); kuis(e.t, [...acak(e.k.map(soalIsi)), soalArti(a), soalBalik(b)], e); };
const kuisCampur = () => kuis('Kuis Campur', acak(SEMUA).slice(0, 10).map((k, i) => [soalIsi, soalArti, soalBalik][i % 3](k)), null);
function kuis(nama, S, e) {
  let n = 0; const hasil = [];
  const kembali = h('button', { type: 'button', class: 'ib', 'aria-label': 'Keluar dari kuis', onclick: () => e ? edisi(e) : pergi('#kartu') }, ic('arrow-left'));
  function tampil() {
    const s = S[n], ket = h('p', { class: 'ketK', role: 'status' }), lanjut = h('button', { type: 'button', class: 'btn go', id: 'lanjutQ', hidden: true, onclick: () => { n++; n < S.length ? tampil() : kunci(); } }, n + 1 < S.length ? 'Lanjut' : 'Lihat kunci', ic('chevron-right'));
    const celah = isian(s.q), P0 = acak([s.b, ...s.s]).map((o, i) => h('button', { type: 'button', class: 'opsiK', 'data-o': o, style: `--n:${i}`, lang: s.en && !s.tegak || s.enP ? 'en' : null, onclick: x => {
      const ok = o === s.b; hasil.push([s, o, ok]); for (const b of P0) { b.disabled = true; if (b.dataset.o === s.b) b.classList.add('tepat'); } if (!ok) x.currentTarget.classList.add('luput');
      const c = celah.find(y => y.nodeType === 1); if (c) { c.textContent = s.b; c.classList.add('terisi'); } ket.replaceChildren(h('b', {}, ok ? 'Pas! ' : 'Belum, tidak apa-apa. '), s.k); lanjut.hidden = false; lanjut.focus({ preventScroll: true });
    } }, h('b', {}, 'ABC'[i]), h('span', {}, o)));
    pasangLayar('kartu', [kembali, judul(nama, `Soal ${n + 1} dari ${S.length}`)], h('div', { class: 'isi', id: 'kuisK' }, h('div', { class: 'ruasK', 'aria-hidden': 'true' }, S.map((_, i) => h('i', { class: i < n ? hasil[i][2] ? 'ok' : 'no' : i === n ? 'kini' : '' }))),
      hud('tanyaK', h('p', { class: 'labelK' }, s.jenis), h('p', { class: 'kalimatK', lang: s.en ? 'en' : null }, celah)), h('div', { class: 'opsiW' }, P0), ket, h('div', { class: 'ujungK' }, lanjut)));
  }
  function kunci() {
    const ok = hasil.filter(x => x[2]).length, T = new Set(hasil.filter(x => !x[2]).map(x => x[0].kartu.en)), dapat = e ? e.k.filter(k => !T.has(k.en)).length : 0;
    if (e) simpan(d => { const m = obj(d.e[e.id]); d.e[e.id] = { ...m, i: 6, s: Math.max(+m.s || 0, dapat), n: (+m.n || 0) + 1 }; });
    const sedang = e && P[P.indexOf(e) + 1];
    pasangLayar('kartu', [kembali, judul('Kunci Jawaban', nama)], h('div', { class: 'isi', id: 'kunciK' },
      hud('nilaiK', h('div', { class: 'cincinN', style: `--p:${ok / S.length}`, role: 'img', 'aria-label': `${ok} dari ${S.length} pas` }, h('b', {}, ok), h('small', {}, `dari ${S.length}`)), h('div', {}, h('h2', {}, ok === S.length ? 'Sempurna!' : ok >= S.length * .6 ? 'Mantap!' : 'Sudah berani coba!'), h('p', { class: 'redup' }, ok === S.length ? 'Coba pakai satu istilah hari ini.' : 'Yang belum pas ada di bawah. Santai saja.')), h('img', { src: foto(ok === S.length ? 'c2' : ok >= S.length * .6 ? 'c1' : 'e3'), alt: '' })),
      h('div', { class: 'duaK' }, h('button', { type: 'button', class: 'btn quiet', id: 'ulangK', onclick: () => e ? kuisEdisi(e) : kuisCampur() }, ic('rotate-ccw'), 'Ulangi'), e ? sedang ? h('button', { type: 'button', class: 'btn go', id: 'berikutK', onclick: () => pergi('#edisi-' + sedang.id) }, 'Edisi berikut', ic('chevron-right')) : null : h('button', { type: 'button', class: 'btn go', onclick: () => pergi('#kartu') }, 'Ke daftar')),
      h('ol', { class: 'kunciL' }, hasil.map(([s, o, b], i) => h('li', { class: b ? 'ok' : 'no', style: `--n:${i}` }, h('span', { class: 'tandaK' }, ic(b ? 'check' : 'x')), h('div', {}, h('p', {}, s.q.replace('____', s.b)), s.tegak ? h('p', { class: 'jwb' }, s.b) : null, b ? null : h('small', {}, `Jawabanmu: ${o}`), h('small', {}, s.k)), tombolSimpan({ en: s.kartu.en, id: s.kartu.arti }))))));
  }
  tampil();
}

/* ---------- satu bagan, ditambah uji cepat tanpa habis ---------- */
function bagan(b) {
  const no = B.daftar.indexOf(b), lanjut = B.daftar[(no + 1) % B.daftar.length], W = h('div', { class: 'baganK b-' + b.id }), Q = h('div', { class: 'ujiK' });
  let runtun = 0;
  function soal() {
    const s = b.soal(), ket = h('p', { class: 'ketK', role: 'status' }, 'Pilih satu. Soalnya selalu baru.'), celah = isian(s.q), L = acak([s.b, ...s.s]), panjang = L.some(x => x.length > 16 || x.split(' ').some(y => y.length > 8));
    const O = L.map((o, i) => h('button', { type: 'button', class: 'opsiK', 'data-o': o, style: `--n:${i}`, lang: 'en', onclick: x => {
      const ok = o === s.b; runtun = ok ? runtun + 1 : 0; for (const y of O) { y.disabled = true; if (y.dataset.o === s.b) y.classList.add('tepat'); } if (!ok) x.currentTarget.classList.add('luput');
      const c = celah.find(y => y.nodeType === 1); if (c && s.b !== '(kosong)') { c.textContent = s.b; c.classList.add('terisi'); }
      if (ok) simpan(d => { const g = obj(d.g[b.id]); d.g[b.id] = { p: (+g.p || 0) + 1 }; });
      ket.replaceChildren(h('b', {}, ok ? runtun > 2 ? `Pas! ${runtun} beruntun. ` : 'Pas! ' : 'Belum, tidak apa-apa. '), s.k); Q.append(h('div', { class: 'ujungK' }, h('button', { type: 'button', class: 'btn go', id: 'soalB', onclick: soal }, 'Soal baru', ic('chevron-right'))));
    } }, h('b', {}, 'ABC'[i]), h('span', {}, o)));
    Q.replaceChildren(...[h('p', { class: 'labelK' }, 'Uji cepat'), s.lihat ? h('div', { class: 'lihatK' }, s.lihat()) : null, h('p', { class: 'kalimatK', lang: 'en' }, celah), h('div', { class: 'opsiW' + (panjang ? '' : ' mendatar') }, O), ket].filter(Boolean));
  }
  b.gambar(W); soal();
  pasangLayar('kartu', [h('button', { type: 'button', class: 'ib', 'aria-label': 'Kembali ke daftar bagan', onclick: () => pergi('#bagan') }, ic('arrow-left')), judul(b.t, `Bagan ${no + 1} dari ${B.daftar.length}`)],
    h('div', { class: 'isi', id: 'baganK' }, hud('', W), hud('', Q), h('button', { type: 'button', class: 'btn quiet penuh', id: 'baganL', onclick: () => pergi('#bagan-' + lanjut.id) }, `Berikutnya: ${lanjut.t}`)));
}

function rute() {
  const x = location.hash.slice(1), e = x.startsWith('edisi-') && P.find(d => d.id === x.slice(6)), b = x.startsWith('bagan-') && B.daftar.find(d => d.id === x.slice(6));
  if (e) edisi(e); else if (b) bagan(b); else if (x === 'campur') kuisCampur(); else utama(tab());
  document.getElementById('layar').focus({ preventScroll: true });
}
addEventListener('hashchange', rute); rute();
window.KARTU = { P };
})();
