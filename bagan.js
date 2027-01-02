/* 10 bagan grammar interaktif. Setiap bagan: { id, t, d, i, gambar(wadah, alat), soal() }.
   soal() mengembalikan { q, b, s: [salah, salah], k } dan dibuat baru setiap dipanggil. */
window.BAGAN = (() => {
'use strict';
const acak = L => L.map(x => [Math.random(), x]).sort((a, b) => a[0] - b[0]).map(x => x[1]), satu = L => L[Math.floor(Math.random() * L.length)], besar = t => t[0].toUpperCase() + t.slice(1);
const el = (tag, kelas, isi, p = {}) => { const e = document.createElement(tag); if (kelas) e.className = kelas; if (tag === 'button') e.type = 'button'; for (const k in p) k === 'klik' ? e.addEventListener('click', p[k]) : k.startsWith('--') ? e.style.setProperty(k, p[k]) : e.setAttribute(k, p[k]); for (const x of [isi].flat(9)) if (x != null && x !== false) e.append(x); return e; };
const svg = (isi, kotak, kelas) => { const d = document.createElement('div'); d.innerHTML = `<svg class="${kelas || ''}" viewBox="${kotak}" aria-hidden="true">${isi}</svg>`; return d.firstChild; };
/* deretan tombol pilihan; satu yang menyala */
function pilihan(label, L, kini, ubah, kelas = '') {
  const w = el('div', 'deretB ' + kelas, null, { role: 'group', 'aria-label': label });
  for (const [v, t] of L) w.append(el('button', 'pil', t, { 'data-v': v, 'aria-pressed': String(v === kini), klik: e => { for (const b of w.children) b.setAttribute('aria-pressed', String(b === e.currentTarget)); ubah(v); } }));
  return w;
}
const blok = (L) => el('p', 'rakit', L.map((x, i) => el('span', 'blok ' + x[1], [x[0], x[2] ? el('small', '', x[2]) : null], { '--n': i, lang: 'en' })));
const keluar = (w, ...isi) => { w.replaceChildren(...isi.filter(Boolean)); w.classList.remove('nyala'); void w.offsetWidth; w.classList.add('nyala'); };

/* ---------- 1. mesin 12 tenses ---------- */
const SUBJ = [['I', 'Aku', 1], ['You', 'Kamu', 0], ['He', 'Dia', 3], ['Arif', 'Arif', 3], ['We', 'Kami', 0], ['They', 'Mereka', 0]];
const KERJA = [['eat', 'eats', 'eating', 'ate', 'eaten', 'breakfast', 'sarapan'], ['write', 'writes', 'writing', 'wrote', 'written', 'a letter', 'menulis surat'], ['drink', 'drinks', 'drinking', 'drank', 'drunk', 'coffee', 'minum kopi'], ['play', 'plays', 'playing', 'played', 'played', 'football', 'main bola'], ['study', 'studies', 'studying', 'studied', 'studied', 'English', 'belajar bahasa Inggris'], ['watch', 'watches', 'watching', 'watched', 'watched', 'a movie', 'menonton film'], ['cook', 'cooks', 'cooking', 'cooked', 'cooked', 'rice', 'memasak nasi'], ['drive', 'drives', 'driving', 'drove', 'driven', 'a car', 'menyetir mobil'], ['sing', 'sings', 'singing', 'sang', 'sung', 'a song', 'menyanyi'], ['clean', 'cleans', 'cleaning', 'cleaned', 'cleaned', 'the room', 'membersihkan kamar']];
const MASA = [['lalu', 'Lampau'], ['kini', 'Sekarang'], ['nanti', 'Nanti']], BENTUK = [['simple', 'Simple'], ['cont', 'Continuous'], ['perf', 'Perfect'], ['pc', 'Perfect Cont.']];
const NAMAT = { kini: 'Present', lalu: 'Past', nanti: 'Future' }, NAMAB = { simple: 'Simple', cont: 'Continuous', perf: 'Perfect', pc: 'Perfect Continuous' };
const PAKAI = { 'kini-simple': ['Kebiasaan dan fakta.', 'every day'], 'kini-cont': ['Sedang terjadi sekarang.', 'now'], 'kini-perf': ['Sudah terjadi, hasilnya masih terasa sampai sekarang.', 'this week'], 'kini-pc': ['Mulai tadi dan masih berjalan sampai sekarang.', 'for an hour'], 'lalu-simple': ['Selesai di waktu lampau.', 'yesterday'], 'lalu-cont': ['Sedang berjalan di satu titik lampau.', 'at eight last night'], 'lalu-perf': ['Sudah selesai sebelum kejadian lampau lain.', 'before noon'], 'lalu-pc': ['Sudah berjalan beberapa lama, sampai satu titik lampau.', 'for an hour by then'], 'nanti-simple': ['Akan terjadi: janji atau keputusan.', 'tomorrow'], 'nanti-cont': ['Akan sedang berjalan di satu titik nanti.', 'at eight tomorrow'], 'nanti-perf': ['Akan sudah selesai sebelum satu titik nanti.', 'by noon tomorrow'], 'nanti-pc': ['Akan sudah berjalan beberapa lama pada satu titik nanti.', 'for an hour by then'] };
const RUMUS = { 'kini-simple': 'kata kerja, atau + s', 'kini-cont': 'am / is / are + -ing', 'kini-perf': 'have / has + V3', 'kini-pc': 'have / has + been + -ing', 'lalu-simple': 'V2', 'lalu-cont': 'was / were + -ing', 'lalu-perf': 'had + V3', 'lalu-pc': 'had + been + -ing', 'nanti-simple': 'will + kata kerja', 'nanti-cont': 'will + be + -ing', 'nanti-perf': 'will + have + V3', 'nanti-pc': 'will + have + been + -ing' };
/* bantu = kata bantu, isi = kata sisanya sampai kata kerja utama */
function urai(s, k, m, b) {
  const o = s[2], be = m === 'lalu' ? (o === 0 ? 'were' : 'was') : o === 1 ? 'am' : o === 3 ? 'is' : 'are', hv = m === 'lalu' ? 'had' : o === 3 ? 'has' : 'have';
  if (m === 'nanti') return { bantu: 'will', isi: { simple: [k[0]], cont: ['be', k[2]], perf: ['have', k[4]], pc: ['have', 'been', k[2]] }[b] };
  if (b === 'simple') return { bantu: '', do: m === 'lalu' ? 'did' : o === 3 ? 'does' : 'do', dasar: k[0], isi: [m === 'lalu' ? k[3] : o === 3 ? k[1] : k[0]] };
  return { bantu: b === 'cont' ? be : hv, isi: { cont: [k[2]], perf: [k[4]], pc: ['been', k[2]] }[b] };
}
function kalimat(s, k, m, b, r) {
  const u = urai(s, k, m, b), w = PAKAI[m + '-' + b][1], L = [], S0 = r === '?' && s[0] !== 'I' && s[0] !== 'Arif' ? s[0].toLowerCase() : s[0], isi = (a) => a.forEach((x, i) => L.push([x, i === a.length - 1 ? 'kk' : 'bt', i === a.length - 1 ? 'kata kerja' : '']));
  const bantu = u.bantu || u.do, inti = u.bantu ? u.isi : r === '+' ? u.isi : [u.dasar];
  if (r === '?') L.push([besar(bantu), 'bt', 'bantu'], [S0, 'sb', 'siapa']);
  else { L.push([S0, 'sb', 'siapa']); if (u.bantu || r === '-') L.push([bantu, 'bt', 'bantu']); if (r === '-') L.push(['not', 'tk', 'tidak']); }
  isi(inti); L.push([k[5], 'ob', 'apa'], [w + (r === '?' ? '?' : '.'), 'wk', 'kapan']);
  return L;
}
function artiK(s, k, m, b, r) {
  const A = s[1], V = k[6], q = r === '?', n = r === '-', x = { 'kini-simple': [`${n ? 'tidak ' : ''}${V} setiap hari`], 'kini-cont': [`${n ? 'tidak ' : ''}sedang ${V} sekarang`], 'kini-perf': [`${n ? 'belum' : 'sudah'} ${V} minggu ini`], 'kini-pc': [`${n ? 'tidak' : 'sudah'} ${V} selama satu jam ini`], 'lalu-simple': [`${n ? 'tidak ' : ''}${V} kemarin`], 'lalu-cont': [`${n ? 'tidak ' : ''}sedang ${V} jam delapan tadi malam`], 'lalu-perf': [`${n ? 'belum' : 'sudah'} ${V} sebelum tengah hari`], 'lalu-pc': [`${n ? 'belum' : 'sudah'} ${V} selama satu jam waktu itu`], 'nanti-simple': [`${n ? 'tidak ' : ''}akan ${V} besok`], 'nanti-cont': [`${n ? 'tidak ' : ''}akan sedang ${V} jam delapan besok`], 'nanti-perf': [`akan ${n ? 'belum' : 'sudah'} selesai ${V} besok tengah hari`], 'nanti-pc': [`akan ${n ? 'belum' : 'sudah'} ${V} selama satu jam waktu itu`] }[m + '-' + b][0];
  return q ? `Apakah ${A === 'Arif' ? A : A.toLowerCase()} ${x}?` : `${A} ${x}.`;
}
function garis(m, b) {
  const X = { lalu: 70, kini: 160, nanti: 250 }[m], tanda = m === 'kini' ? '' : `<path class="tn" d="M${X} 30V66"/>`;
  const isi = b === 'simple' ? (m === 'kini' ? [70, 100, 130, 160, 190, 220, 250].map((x, i) => `<circle class="ti" style="--n:${i}" cx="${x}" cy="48" r="6"/>`).join('') : `<circle class="ti" cx="${X}" cy="48" r="9"/>`)
    : b === 'cont' ? `<path class="bt2" pathLength="100" d="M${X - 34} 48q8.5-15 17 0t17 0t17 0t17 0"/>`
    : b === 'perf' ? `<circle class="ti" cx="${X - 50}" cy="48" r="8"/><path class="pn" pathLength="100" d="M${X - 50} 36Q${X - 25} 8 ${X - 3} 34"/><path class="pn" pathLength="100" d="M${X - 13} 28l10 7 4-12"/>`
    : `<path class="bt2" pathLength="100" d="M${X - 62} 48q7.75-15 15.5 0t15.5 0t15.5 0t15.5 0"/><circle class="ti" cx="${X}" cy="48" r="6"/>`;
  return svg(`<path class="sb0" d="M14 48H306"/><path class="sb0" d="M298 41l9 7-9 7"/><path class="kn" d="M160 24V72"/><text x="160" y="88">sekarang</text><text x="40" y="88">dulu</text><text x="282" y="88">nanti</text>${tanda}${isi}`, '0 0 320 96', 'waktuG');
}
function mesin(w) {
  const s = { s: SUBJ[0], k: KERJA[0], m: 'kini', b: 'simple', r: '+' }, hasil = el('div', 'hasilB', null, { 'aria-live': 'polite' }), petak = el('div', 'petak', null, { role: 'group', 'aria-label': 'Pilih tense' });
  petak.append(el('span', 'kep', ''), ...MASA.map(x => el('span', 'kep', x[1])));
  for (const [b, tb] of BENTUK) { petak.append(el('span', 'kep kiriK', tb)); for (const [m] of MASA) petak.append(el('button', 'sel', svg(mini(b), '0 0 40 20'), { 'data-t': m + '-' + b, 'aria-label': `${NAMAT[m]} ${NAMAB[b]}`, klik: () => { s.m = m; s.b = b; isi(); } })); }
  function isi() {
    const id = s.m + '-' + s.b; for (const b of petak.querySelectorAll('button')) b.setAttribute('aria-pressed', String(b.dataset.t === id));
    keluar(hasil, el('div', 'namaT', [el('b', '', `${NAMAT[s.m]} ${NAMAB[s.b]}`), el('span', '', RUMUS[id])]), garis(s.m, s.b), blok(kalimat(s.s, s.k, s.m, s.b, s.r)), el('p', 'artiB', artiK(s.s, s.k, s.m, s.b, s.r)), el('p', 'ketB', PAKAI[id][0]));
  }
  w.append(petak, hasil, pilihan('Siapa', SUBJ.map(x => [x[0], x[0]]), 'I', v => { s.s = SUBJ.find(x => x[0] === v); isi(); }, 'rata'), pilihan('Kata kerja', KERJA.map(x => [x[0], x[0]]), 'eat', v => { s.k = KERJA.find(x => x[0] === v); isi(); }, 'geser'), pilihan('Jenis kalimat', [['+', 'Biasa'], ['-', 'Tidak'], ['?', 'Tanya']], '+', v => { s.r = v; isi(); }, 'rata')); isi();
}
const mini = b => ({ simple: '<circle cx="20" cy="10" r="4"/>', cont: '<path d="M6 10q3.5-8 7 0t7 0t7 0t7 0"/>', perf: '<circle cx="9" cy="12" r="3"/><path d="M11 7q9-8 18 3m-6-1 6 2 1-6"/>', pc: '<path d="M4 10q3-7 6 0t6 0t6 0t6 0"/><circle cx="33" cy="10" r="3"/>' })[b];
function soalMesin() {
  const s = satu(SUBJ), k = satu(KERJA), m = satu(MASA)[0], b = satu(BENTUK)[0], u = urai(s, k, m, b), id = m + '-' + b, gab = (...a) => a.filter(Boolean).join(' '), betul = gab(u.bantu, ...u.isi), tukar = { am: 'is', is: 'are', are: 'is', was: 'were', were: 'was', has: 'have', have: 'has' };
  let sal;
  if (b === 'simple') sal = m === 'kini' ? [s[2] === 3 ? k[0] : k[1], k[2]] : m === 'lalu' ? [k[0], k[2]] : ['will ' + k[1], 'will ' + k[2]];
  else if (m === 'nanti') sal = { cont: ['will be ' + k[0], 'will ' + k[2]], perf: ['will has ' + k[4], 'will have ' + k[2]], pc: ['will has been ' + k[2], 'will have been ' + k[0]] }[b];
  else sal = [tukar[u.bantu] ? gab(tukar[u.bantu], ...u.isi) : gab('had', ...u.isi.slice(0, -1), k[1]), gab(u.bantu, ...u.isi.slice(0, -1), k[0])];
  return { q: `${s[0]} ____ ${k[5]} ${PAKAI[id][1]}.`, b: betul, s: sal, k: `${NAMAT[m]} ${NAMAB[b]}: ${RUMUS[id]}. ${artiK(s, k, m, b, '+')}` };
}

/* ---------- 2. pasangan subjek ---------- */
const KOLOM = [['be', 'am, is, are'], ['was', 'was, were'], ['do', 'do, does'], ['have', 'have, has'], ['my', 'milik'], ['me', 'objek']];
const BARIS = { I: ['am', 'was', 'do', 'have', 'my', 'me'], You: ['are', 'were', 'do', 'have', 'your', 'you'], He: ['is', 'was', 'does', 'has', 'his', 'him'], She: ['is', 'was', 'does', 'has', 'her', 'her'], It: ['is', 'was', 'does', 'has', 'its', 'it'], We: ['are', 'were', 'do', 'have', 'our', 'us'], They: ['are', 'were', 'do', 'have', 'their', 'them'] };
const kcl = s => s === 'I' ? s : s.toLowerCase();
const CONTOH = [(s, x) => `${s} ${x} here now.`, (s, x) => `${s} ${x} here yesterday.`, (s, x) => `${besar(x)} ${kcl(s)} need help?`, (s, x) => `${s} ${x} a new home.`, (s, x) => `${s} ${BARIS[s][3]} a home. This is ${x} home.`, (s, x) => `${s} ${BARIS[s][0]} here. ${s === 'You' ? 'I can' : 'Can you'} see ${x}${s === 'You' ? '.' : '?'}`];
const ARTIC = [s => `${s} di sini sekarang.`, s => `${s} di sini kemarin.`, s => `Apakah ${s.toLowerCase()} butuh bantuan?`, s => `${s} punya rumah baru.`, s => `${s} punya rumah. Ini rumahnya ${s.toLowerCase()}.`, s => s === 'Kamu' ? 'Kamu di sini. Aku bisa melihatmu.' : `${s} di sini. Bisa lihat ${s.toLowerCase()}?`], ORANG = { I: 'Aku', You: 'Kamu', He: 'Dia (laki-laki)', She: 'Dia (perempuan)', It: 'Itu (benda atau hewan)', We: 'Kami', They: 'Mereka' };
function subjek(w) {
  const hasil = el('div', 'hasilB', null, { 'aria-live': 'polite' }), T = el('div', 'tabelB', null, { role: 'group', 'aria-label': 'Tabel pasangan subjek' });
  T.append(el('span', 'kep', ''), ...KOLOM.map(k => el('span', 'kep', k[1])));
  for (const s in BARIS) { T.append(el('span', 'kep kiriK', s)); BARIS[s].forEach((x, i) => T.append(el('button', 'sel w' + (['am', 'my', 'me'].includes(x) ? 3 : ['is', 'was', 'does', 'has'].includes(x) ? 1 : 2), x, { lang: 'en', 'data-b': s, 'data-k': i, 'aria-label': `${s}: ${x}`, klik: () => isi(s, i) }))); }
  function isi(s, i) { for (const b of T.querySelectorAll('button')) { b.setAttribute('aria-pressed', String(b.dataset.b === s && +b.dataset.k === i)); b.classList.toggle('jalur', b.dataset.b === s || +b.dataset.k === i); } const x = BARIS[s][i], [a, z] = pecah(CONTOH[i](s, x), x, i); keluar(hasil, el('p', 'besarB', [a, el('mark', '', i === 2 ? besar(x) : x), z], { lang: 'en' }), el('p', 'artiB', ARTIC[i](ORANG[s].replace(/ \(.*/, ''))), el('p', 'ketB', `${s} = ${ORANG[s]}`)); }
  const pecah = (t, x, i) => { const p = i === 2 ? 0 : i >= 4 ? t.lastIndexOf(i === 4 ? x + ' home' : x) : t.indexOf(x + ' ', s0(t)); return [t.slice(0, p), t.slice(p + x.length)]; }, s0 = t => t.indexOf(' ');
  w.append(T, hasil); isi('I', 0);
}
function soalSubjek() {
  const s = satu(Object.keys(BARIS)), i = Math.floor(Math.random() * 6), x = BARIS[s][i], lain = { 0: ['am', 'is', 'are'], 1: ['was', 'were', 'be'], 2: ['do', 'does', 'is'], 3: ['have', 'has', 'having'], 4: ['my', 'your', 'his', 'our', 'their'].filter(y => y !== BARIS[s][4]), 5: ['me', 'him', 'us', 'them'].filter(y => y !== x) }[i];
  const t = CONTOH[i](s, '\u0001').replace(/\u0001/i, '____'), b = i === 2 ? besar(x) : x;
  return { q: t, b, s: acak(lain.filter(y => y !== x)).slice(0, 2).map(y => i === 2 ? besar(y) : y), k: `${s} berpasangan dengan ${x}. ${ARTIC[i](ORANG[s].replace(/ \(.*/, ''))}` };
}

/* ---------- 3. pohon a, an, the ---------- */
const POHON = { q1: ['Sudah jelas yang mana?', 'the', 'q2'], q2: ['Satu, dan bisa dihitung?', 'q3', 'kosong'], q3: ['Bunyi depannya vokal?', 'an', 'a'] };
const DAUN = { the: ['the', 'Please close the door.', 'Tolong tutup pintunya.', 'Kamu dan aku tahu pintu yang mana.'], an: ['an', 'I need an hour.', 'Aku butuh satu jam.', 'Yang dihitung bunyinya: hour dibaca "auer".'], a: ['a', 'He works at a university.', 'Dia bekerja di sebuah universitas.', 'University diawali bunyi "yu", jadi pakai a.'], kosong: ['tanpa artikel', 'I drink water.', 'Aku minum air.', 'Benda banyak atau yang tidak bisa dihitung tidak butuh a.'] };
function pohon(w) {
  const jejak = el('div', 'pohonB', null, { 'aria-live': 'polite' }), jalan = [];
  function isi() {
    const kini = jalan.length ? jalan.at(-1)[2] : 'q1', N = [];
    jalan.forEach(([q, j], i) => N.push(el('button', 'simpul lewatB', [el('span', '', POHON[q][0]), el('b', '', j ? 'Ya' : 'Tidak')], { 'aria-label': 'Ubah jawaban: ' + POHON[q][0], klik: () => { jalan.length = i; isi(); } })));
    if (POHON[kini]) N.push(el('div', 'simpul aktifB', [el('span', '', POHON[kini][0]), el('div', 'yaTidak', [el('button', 'pil', 'Ya', { klik: () => { jalan.push([kini, 1, POHON[kini][1]]); isi(); } }), el('button', 'pil', 'Tidak', { klik: () => { jalan.push([kini, 0, POHON[kini][2]]); isi(); } })])]));
    else { const d = DAUN[kini]; N.push(el('div', 'simpul daunB', [el('strong', '', d[0], { lang: 'en' }), el('p', 'besarB', d[1], { lang: 'en' }), el('p', 'artiB', d[2]), el('p', 'ketB', d[3])]), el('button', 'pil', 'Ulang dari atas', { klik: () => { jalan.length = 0; isi(); } })); }
    jejak.replaceChildren(...N);
  }
  w.append(el('p', 'ketB', 'Pikirkan satu benda, lalu jawab pertanyaannya.'), jejak); isi();
}
const ARTIKEL = [['I eat ____ egg every morning.', 'an', 'Egg diawali bunyi vokal.'], ['She is ____ doctor.', 'a', 'Pekerjaan satu orang butuh a atau an.'], ['I have a dog. ____ dog is brown.', 'The', 'Anjingnya sudah disebut, jadi sudah jelas.'], ['It takes ____ hour.', 'an', 'Hour dibaca tanpa bunyi h.'], ['He wears ____ uniform.', 'a', 'Uniform diawali bunyi "yu".'], ['____ sun is hot today.', 'The', 'Matahari cuma satu, jadi sudah jelas.'], ['I bought ____ umbrella.', 'an', 'Umbrella diawali bunyi vokal.'], ['This is ____ useful book.', 'a', 'Useful diawali bunyi "yu".'], ['Where is ____ bathroom?', 'the', 'Maksudnya kamar mandi di tempat itu.'], ['He is ____ honest man.', 'an', 'Honest dibaca tanpa bunyi h.'], ['I saw ____ elephant at the zoo.', 'an', 'Elephant diawali bunyi vokal.'], ['I need ____ new phone.', 'a', 'Yang dihitung bunyi kata tepat sesudahnya: new.']];
/* jawaban a/an: pengecohnya pasangan a/an dan tanpa artikel, karena "the" sering juga masuk akal */
const soalArtikel = () => { const [q, b, k] = satu(ARTIKEL), c = x => /^____/.test(q) ? besar(x) : x; return { q, b, s: b.toLowerCase() === 'the' ? [c('a'), c('an')] : [b === 'a' ? 'an' : 'a', '(kosong)'], k }; };

/* ---------- 4. letak ---------- */
const LETAK = { in: ['di dalam', 160, 112, 1], on: ['di atas, menempel', 160, 52, 1], above: ['di atas, tidak menempel', 160, 20, 1], under: ['di bawah', 160, 176, 1], 'next to': ['di sebelah', 250, 128, 1], 'in front of': ['di depan', 160, 136, 1.35], behind: ['di belakang', 196, 62, .85], between: ['di antara dua benda', 160, 128, 1] };
function letak(w) {
  let kini = 'in'; const g = svg(`<defs><linearGradient id="bk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5CB8FF"/><stop offset="1" stop-color="#1667C6"/></linearGradient><radialGradient id="bl" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#FFC1DB"/><stop offset=".55" stop-color="#FF5C9F"/><stop offset="1" stop-color="#B3165F"/></radialGradient></defs><ellipse class="lt" cx="160" cy="164" rx="130" ry="12"/><g class="bolaB"><circle r="20" fill="url(#bl)"/></g><g class="kotakB"><path d="M110 74h100v80H110z" fill="url(#bk)"/><path class="jendela" d="M128 92h64v44h-64z"/><path d="M110 74l10-10h100l-10 10z" fill="#A9DCFF"/><path d="M210 74l10-10v80l-10 10z" fill="#0E4C99"/></g><g class="duaB"><path d="M50 84h70v70H50zM200 84h70v70h-70z" fill="url(#bk)"/><path d="M50 84l8-8h70l-8 8zM200 84l8-8h70l-8 8z" fill="#A9DCFF"/><path d="M120 84l8-8v70l-8 8zM270 84l8-8v70l-8 8z" fill="#0E4C99"/></g>`, '0 0 320 200', 'letakG'), hasil = el('div', 'hasilB', null, { 'aria-live': 'polite' });
  const set = v => { kini = v; aturLetak(g, v); keluar(hasil, el('p', 'besarB', ['The ball is ', el('mark', '', v), v === 'between' ? ' the boxes.' : ' the box.'], { lang: 'en' }), el('p', 'artiB', `Bolanya ${LETAK[v][0].replace(', menempel', ' kotak, menempel').replace(', tidak menempel', ' kotak, tidak menempel')}${/menempel|dua/.test(LETAK[v][0]) ? '' : ' kotak'}.`)); };
  w.append(g, hasil, pilihan('Letak bola', Object.keys(LETAK).map(x => [x, x]), 'in', set)); set('in');
}
function aturLetak(g, v) {
  const [, x, y, s] = LETAK[v], b = g.querySelector('.bolaB'), k = g.querySelector('.kotakB'); b.style.transform = `translate(${x}px,${y}px) scale(${s})`; g.dataset.v = v.replace(/ /g, '');
  if (v === 'behind' || v === 'between') g.insertBefore(b, k); else g.append(b);
}
const soalLetak = () => { const v = satu(Object.keys(LETAK)), dekat = { on: ['above'], above: ['on'], 'next to': ['between'], between: ['next to'], in: ['in front of'], 'in front of': ['in', 'next to'], behind: ['above', 'on'], under: [] }[v]; return { lihat: () => { const t = el('div', ''); letak(t); const g = t.querySelector('svg'); aturLetak(g, v); return g; }, q: `The ball is ____ ${v === 'between' ? 'the boxes' : 'the box'}.`, b: v, s: acak(Object.keys(LETAK).filter(x => x !== v && !dekat.includes(x))).slice(0, 2), k: `${v} = ${LETAK[v][0]}.` }; };

/* ---------- 5. corong waktu ---------- */
const WAKTU = { in: ['in', 'Luas', 'bulan, tahun, musim, bagian hari', ['June', '2027', 'the morning', 'the evening', 'the dry season', 'March']], on: ['on', 'Sedang', 'hari dan tanggal', ['Monday', 'May 2nd', 'my birthday', 'Sunday morning', 'New Year\'s Day', 'Friday']], at: ['at', 'Titik', 'jam dan saat tertentu', ['seven o\'clock', 'noon', 'night', 'midnight', '5:30', 'lunchtime']] };
function corong(w) {
  const hasil = el('div', 'hasilB', null, { 'aria-live': 'polite' }), C = el('div', 'corongB', Object.keys(WAKTU).map(k => el('div', 'tingkat t-' + k, [el('b', '', k, { lang: 'en' }), el('span', '', [WAKTU[k][1], el('small', '', WAKTU[k][2])])], { 'data-k': k })));
  const buat = v => { const k = Object.keys(WAKTU).find(x => WAKTU[x][3].includes(v)); for (const t of C.children) t.classList.toggle('kena', t.dataset.k === k); keluar(hasil, el('p', 'besarB', ['See you ', el('mark', '', k), ` ${v}.`], { lang: 'en' }), el('p', 'ketB', `${WAKTU[k][2][0].toUpperCase() + WAKTU[k][2].slice(1)} memakai ${k}.`)); };
  const P = acak(Object.values(WAKTU).flatMap(x => x[3].slice(0, 4))); w.append(C, hasil, el('p', 'ketB', 'Ketuk satu waktu, lihat jatuh ke mana.'), pilihan('Waktu', P.map(x => [x, x]), P[0], buat)); buat(P[0]);
}
const soalWaktu = () => { const k = satu(Object.keys(WAKTU)), v = satu(WAKTU[k][3]); return { q: `See you ____ ${v}.`, b: k, s: Object.keys(WAKTU).filter(x => x !== k), k: `${besar(WAKTU[k][2])} memakai ${k}.` }; };

/* ---------- 6. rel kalimat ---------- */
const GERBONG = [['sb', 'Siapa'], ['kk', 'Melakukan'], ['ob', 'Apa'], ['cr', 'Bagaimana'], ['tp', 'Di mana'], ['wk', 'Kapan']];
const REL = [[['I', 'drink', 'coffee', 'slowly', 'at home', 'every morning'], 'Aku minum kopi pelan-pelan di rumah setiap pagi.'], [['He', 'plays', 'football', 'well', 'at school', 'on Sundays'], 'Dia bermain bola dengan baik di sekolah setiap Minggu.'], [['We', 'study', 'English', 'together', 'in the library', 'at night'], 'Kami belajar bahasa Inggris bersama di perpustakaan pada malam hari.'], [['They', 'cooked', 'rice', 'quickly', 'in the kitchen', 'yesterday'], 'Mereka memasak nasi dengan cepat di dapur kemarin.'], [['Arif', 'reads', 'books', 'quietly', 'in his room', 'after dinner'], 'Arif membaca buku dengan tenang di kamarnya setelah makan malam.'], [['My father', 'drives', 'the car', 'carefully', 'in the city', 'every day'], 'Ayahku menyetir mobil dengan hati-hati di kota setiap hari.']];
function rel(w) {
  let n = 0, pasang = 0; const jalur = el('div', 'relB'), stok = el('div', 'deretB'), hasil = el('p', 'artiB', '', { role: 'status' });
  function isi() {
    pasang = 0; const [K, id] = REL[n]; jalur.replaceChildren(...GERBONG.map(([c, t]) => el('div', 'gerbong ' + c, [el('small', '', t), el('b', '', '', { lang: 'en' })]))); hasil.textContent = 'Ketuk kata sesuai urutannya: siapa dulu.';
    stok.replaceChildren(...acak(K.map((x, i) => [x, i])).map(([x, i]) => el('button', 'pil', x, { lang: 'en', klik: e => { const b = e.currentTarget; if (i !== pasang) { b.classList.remove('goyang'); void b.offsetWidth; b.classList.add('goyang'); hasil.textContent = `Sekarang cari "${GERBONG[pasang][1]}".`; return; } const g = jalur.children[i]; g.classList.add('terisi'); g.querySelector('b').textContent = x; b.disabled = true; pasang++; if (pasang === 6) { jalur.classList.add('jalanB'); hasil.replaceChildren(el('b', '', 'Pas! '), id); stok.replaceChildren(el('button', 'pil', 'Kalimat berikutnya', { klik: () => { n = (n + 1) % REL.length; jalur.classList.remove('jalanB'); isi(); } })); } else hasil.textContent = `Bagus. Sekarang "${GERBONG[pasang][1]}".`; } })));
  }
  w.append(jalur, hasil, stok); isi();
}
const soalRel = () => { const [K, id] = satu(REL), j = L => L.map(i => K[i]).join(' '), b = t => besar(t.replace(/^(I|Arif)\b|^\w/, x => x)) + '.'; return { q: 'Urutan mana yang pas?', b: b(j([0, 1, 2, 3, 4, 5])), s: [b(j([0, 2, 1, 3, 4, 5])), b(j([1, 0, 2, 4, 3, 5]).replace(/ (They|He|We|My)\b/, x => x.toLowerCase()))], k: `Siapa, melakukan, apa, bagaimana, di mana, kapan. ${id}` }; };

/* ---------- 7. V1 V2 V3 ---------- */
const VERBA = { 'Sama semua': [['cut', 'cut', 'cut', 'memotong'], ['put', 'put', 'put', 'menaruh'], ['hit', 'hit', 'hit', 'memukul'], ['let', 'let', 'let', 'membiarkan'], ['cost', 'cost', 'cost', 'berharga'], ['shut', 'shut', 'shut', 'menutup']], 'V2 dan V3 kembar': [['buy', 'bought', 'bought', 'membeli'], ['bring', 'brought', 'brought', 'membawa'], ['think', 'thought', 'thought', 'berpikir'], ['teach', 'taught', 'taught', 'mengajar'], ['find', 'found', 'found', 'menemukan'], ['make', 'made', 'made', 'membuat'], ['tell', 'told', 'told', 'memberi tahu'], ['sleep', 'slept', 'slept', 'tidur'], ['feel', 'felt', 'felt', 'merasa'], ['leave', 'left', 'left', 'pergi'], ['meet', 'met', 'met', 'bertemu'], ['pay', 'paid', 'paid', 'membayar']], 'Balik ke awal': [['come', 'came', 'come', 'datang'], ['become', 'became', 'become', 'menjadi'], ['run', 'ran', 'run', 'lari']], 'Beda semua': [['go', 'went', 'gone', 'pergi'], ['eat', 'ate', 'eaten', 'makan'], ['see', 'saw', 'seen', 'melihat'], ['take', 'took', 'taken', 'mengambil'], ['give', 'gave', 'given', 'memberi'], ['write', 'wrote', 'written', 'menulis'], ['speak', 'spoke', 'spoken', 'berbicara'], ['know', 'knew', 'known', 'tahu'], ['drink', 'drank', 'drunk', 'minum'], ['sing', 'sang', 'sung', 'menyanyi'], ['begin', 'began', 'begun', 'mulai'], ['forget', 'forgot', 'forgotten', 'lupa']] };
function verba(w) {
  const T = el('div', 'verbaB'), G = Object.keys(VERBA); let tutup = false, kini = G[1];
  const isi = () => T.replaceChildren(el('div', 'vbK', ['Arti', 'V1', 'V2', 'V3'].map(x => el('span', '', x))), ...VERBA[kini].map((v, n) => el('button', 'vbB' + (tutup ? ' tutupV' : ''), [el('small', '', v[3]), ...v.slice(0, 3).map((x, i) => el('b', x === v[0] ? 'v1' : i === 2 && x !== v[1] ? 'v3' : '', x, { lang: 'en' }))], { '--n': n, 'aria-label': tutup ? `Buka jawaban ${v[0]}` : v.slice(0, 3).join(', '), klik: e => e.currentTarget.classList.toggle('bukaV') })));
  const mode = el('button', 'pil', 'Tutup V2 dan V3, aku mau tebak', { 'aria-pressed': 'false', klik: () => { tutup = !tutup; mode.setAttribute('aria-pressed', String(tutup)); isi(); } });
  w.append(pilihan('Kelompok pola', G.map(x => [x, x]), kini, v => { kini = v; isi(); }), T, el('div', 'deretB', mode), el('p', 'ketB', 'V2 untuk masa lampau. V3 untuk have, has, had.')); isi();
}
const soalVerba = () => { const v = satu(Object.values(VERBA).flat()), i = satu([1, 2]), e = v[0].endsWith('e') ? 'd' : 'ed', calon = [v[3 - i], v[0] + e, v[0].replace(/e$/, '') + 'ing', v[0] + 's'].filter((x, n, A) => x !== v[i] && A.indexOf(x) === n); return { q: i === 1 ? `Yesterday: ${v[0]} → ____` : `I have: ${v[0]} → ____`, b: v[i], s: calon.slice(0, 2), k: `${v.slice(0, 3).join(', ')}: ${v[3]}.` }; };

/* ---------- 8. meter modal ---------- */
const MODAL = [['could', 'boleh dicoba', 'You could try the bus.', 'Kamu bisa coba naik bus.', 18], ['should', 'sebaiknya', 'You should rest.', 'Kamu sebaiknya istirahat.', 48], ['have to', 'harus, karena keadaan atau aturan', 'You have to pay first.', 'Kamu harus bayar dulu.', 76], ['must', 'wajib', 'You must stop at a red light.', 'Kamu wajib berhenti di lampu merah.', 96]];
function modal(w) {
  const g = svg(`<defs><linearGradient id="mt"><stop offset="0" stop-color="#5CC8FF"/><stop offset=".55" stop-color="#B98CFF"/><stop offset="1" stop-color="#FF4F97"/></linearGradient></defs><path class="busur" d="M40 130A100 100 0 0 1 240 130"/><path class="busur2" d="M40 130A100 100 0 0 1 240 130" pathLength="100"/>${Array.from({ length: 21 }, (_, i) => `<path class="skl" d="M140 ${i % 5 ? 42 : 46}V50" transform="rotate(${-90 + i * 9} 140 130)"/>`).join('')}<g class="jarum"><path d="M136 130L140 52l4 78z"/></g><circle cx="140" cy="130" r="9" class="poros"/>`, '20 20 240 122', 'meterG'), hasil = el('div', 'hasilB', null, { 'aria-live': 'polite' });
  const set = v => { const m = MODAL.find(x => x[0] === v); g.style.setProperty('--p', m[4]); keluar(hasil, el('p', 'besarB', [m[2].split(v)[0], el('mark', '', v), m[2].split(v)[1]], { lang: 'en' }), el('p', 'artiB', m[3]), el('p', 'ketB', `${v} = ${m[1]}`)); };
  w.append(el('p', 'ketB', 'Seberapa kuat dorongannya?'), g, hasil, pilihan('Kata bantu', MODAL.map(x => [x[0], x[0]]), 'should', set), el('div', 'catatB', [el('b', '', "Awas, dua ini beda:"), el('span', '', "mustn't = dilarang"), el('span', '', "don't have to = tidak perlu")])); set('should');
}
const MODALQ = [['You look tired. You ____ rest.', 'should', ["shouldn't", "can't"], 'Should untuk saran: sebaiknya.'], ['Smoking is not allowed. You ____ smoke here.', "mustn't", ['should', "don't have to"], "Mustn't artinya dilarang."], ['It is free. You ____ pay.', "don't have to", ['must', 'have to'], "Don't have to artinya tidak perlu."], ['She can ____ two languages.', 'speak', ['speaks', 'to speak'], 'Sesudah can, kata kerjanya polos.'], ['____ I open the window, please?', 'Can', ['Must', 'Am'], 'Can untuk meminta izin.'], ['He ____ to wake up at five because his bus leaves at six.', 'has', ['must', 'should'], 'Sesudah must dan should tidak ada to. Yang pakai to: has to.'], ['When I was five, I ____ swim.', 'could', ['can', 'must to'], 'Could adalah bentuk lampau can.'], ['You should ____ more water.', 'drink', ['to drink', 'drinking'], 'Sesudah should, kata kerjanya polos.'], ['You ____ stop at a red light. It is the law.', 'must', ["don't have to", "mustn't"], 'Must untuk kewajiban.'], ['Sorry, I ____ come. I am sick.', "can't", ['can', 'should'], "Can't artinya tidak bisa."]];
const soalModal = () => { const [q, b, s, k] = satu(MODALQ); return { q, b, s, k }; };

/* ---------- 9. tangga perbandingan ---------- */
const BANDING = { 'Kata pendek': [['tall', 'taller', 'tallest', 'tinggi'], ['cheap', 'cheaper', 'cheapest', 'murah'], ['fast', 'faster', 'fastest', 'cepat']], 'Huruf dobel': [['big', 'bigger', 'biggest', 'besar'], ['hot', 'hotter', 'hottest', 'panas'], ['thin', 'thinner', 'thinnest', 'tipis']], 'Akhiran y': [['easy', 'easier', 'easiest', 'mudah'], ['happy', 'happier', 'happiest', 'bahagia'], ['busy', 'busier', 'busiest', 'sibuk']], 'Kata panjang': [['expensive', 'more expensive', 'most expensive', 'mahal'], ['beautiful', 'more beautiful', 'most beautiful', 'indah'], ['important', 'more important', 'most important', 'penting']], 'Tak beraturan': [['good', 'better', 'best', 'bagus'], ['bad', 'worse', 'worst', 'buruk'], ['far', 'farther', 'farthest', 'jauh']] };
const POLAB = { 'Kata pendek': '+er, +est', 'Huruf dobel': 'huruf akhir dobel, lalu +er, +est', 'Akhiran y': 'y jadi i, lalu +er, +est', 'Kata panjang': 'more, most', 'Tak beraturan': 'hafalkan bentuknya' };
function banding(w) {
  let g = 'Kata pendek', n = 0; const T = el('div', 'tanggaB', null, { 'aria-live': 'polite' }), ket = el('p', 'ketB'), kata = el('div', '');
  const isi = () => { const k = BANDING[g][n]; T.replaceChildren(...[[k[0], k[3]], [k[1] + ' than', 'lebih ' + k[3]], ['the ' + k[2], 'paling ' + k[3]]].map(([a, b], i) => el('div', 'batangB', [el('i', ''), el('b', '', a, { lang: 'en' }), el('small', '', b)], { '--n': i }))); ket.textContent = `${g}: ${POLAB[g]}.`; }, daftar = () => kata.replaceChildren(pilihan('Kata sifat', BANDING[g].map((x, i) => [i, x[0]]), n, v => { n = v; isi(); }));
  w.append(pilihan('Jenis kata', Object.keys(BANDING).map(x => [x, x]), g, v => { g = v; n = 0; daftar(); isi(); }), T, ket, kata); daftar(); isi();
}
const soalBanding = () => { const g = satu(Object.keys(BANDING)), k = satu(BANDING[g]), i = satu([1, 2]), p = g === 'Kata panjang', rusak = p ? k[0] + 'er' : 'more ' + k[i === 1 ? 1 : 0]; return { q: i === 1 ? 'This one is ____ than that one.' : 'This is the ____ one of all.', b: k[i], s: [i === 1 ? k[2] : k[1], i === 1 ? rusak : p ? k[0] + 'est' : 'most ' + k[2]], k: `${k[0]}, ${k[1]}, ${k[2]}. Polanya: ${POLAB[g]}.` }; };

/* ---------- 10. timbangan jumlah ---------- */
const BENDA = [['book', 'books', 1, 'buku'], ['friend', 'friends', 1, 'teman'], ['chair', 'chairs', 1, 'kursi'], ['question', 'questions', 1, 'pertanyaan'], ['water', 'water', 0, 'air'], ['money', 'money', 0, 'uang'], ['time', 'time', 0, 'waktu'], ['rice', 'rice', 0, 'nasi'], ['coffee', 'coffee', 0, 'kopi']];
function jumlah(w) {
  const T = el('div', 'timbangB', null, { 'aria-live': 'polite' });
  const isi = v => { const b = BENDA.find(x => x[0] === v), h = b[2]; T.replaceChildren(el('div', 'sisi ' + (h ? 'menang' : ''), [el('b', '', 'Bisa dihitung'), el('span', '', 'many · a few · pakai -s', { lang: 'en' })]), el('div', 'sisi ' + (h ? '' : 'menang'), [el('b', '', 'Tidak dihitung'), el('span', '', 'much · a little · tanpa -s', { lang: 'en' })]), el('div', 'contohT', [[`How ${h ? 'many' : 'much'} ${b[1]} do you have?`, `Berapa banyak ${b[3]} yang kamu punya?`], [`I have ${h ? 'a few' : 'a little'} ${b[1]}.`, `Aku punya sedikit ${b[3]}.`], [`I have a lot of ${b[1]}.`, `Aku punya banyak ${b[3]}.`], [`I don't have any ${b[1]}.`, `Aku tidak punya ${b[3]}.`]].map(([a, c], i) => el('p', '', [el('b', '', a, { lang: 'en' }), el('small', '', c)], { '--n': i })))); };
  w.append(pilihan('Benda', BENDA.map(x => [x[0], x[0]]), 'book', isi), T, el('p', 'ketB', 'A lot of dan any aman dipakai untuk keduanya.')); isi('book');
}
const soalJumlah = () => { const b = satu(BENDA), h = b[2]; return Math.random() < .5 ? { q: `How ____ ${b[1]} do you need?`, b: h ? 'many' : 'much', s: [h ? 'much' : 'many', 'a few'], k: `${besar(b[3])} ${h ? 'bisa dihitung, pakai many' : 'tidak dihitung, pakai much'}.` } : { q: `I only have ____ ${b[1]}.`, b: h ? 'a few' : 'a little', s: [h ? 'a little' : 'a few', h ? 'much' : 'many'], k: `${besar(b[3])} ${h ? 'bisa dihitung, pakai a few' : 'tidak dihitung, pakai a little'}.` }; };

return { acak, el, daftar: [
  { id: 'mesin', t: 'Mesin 12 Tenses', d: 'Rakit kalimat apa saja', i: '6f1d453e9d97', gambar: mesin, soal: soalMesin },
  { id: 'subjek', t: 'Pasangan Subjek', d: 'am, do, has, my, me', i: 'ef4514923635', gambar: subjek, soal: soalSubjek },
  { id: 'rel', t: 'Rel Kalimat', d: 'Urutan kata yang pas', i: '82694fc0b520', gambar: rel, soal: soalRel },
  { id: 'artikel', t: 'Pohon a, an, the', d: 'Jawab ya atau tidak', i: 'f0430ab9fda8', gambar: pohon, soal: soalArtikel },
  { id: 'letak', t: 'Peta Letak', d: 'in, on, under, behind', i: '119b6d6729e3', gambar: letak, soal: soalLetak },
  { id: 'waktu', t: 'Corong Waktu', d: 'in, on, at', i: '5e3675fbed0f', gambar: corong, soal: soalWaktu },
  { id: 'verba', t: 'V1 V2 V3', d: '33 kata tak beraturan', i: '6c1c318f1054', gambar: verba, soal: soalVerba },
  { id: 'modal', t: 'Meter Modal', d: 'could, should, must', i: '5acd82072449', gambar: modal, soal: soalModal },
  { id: 'banding', t: 'Tangga Banding', d: 'tall, taller, tallest', i: 'a9f24956bbdb', gambar: banding, soal: soalBanding },
  { id: 'jumlah', t: 'Timbangan Jumlah', d: 'much, many, a few', i: 'caf94bcc550e', gambar: jumlah, soal: soalJumlah },
], uji: { SUBJ, KERJA, MASA, BENTUK, kalimat, artiK, VERBA } };
})();
