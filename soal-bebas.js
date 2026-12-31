/* Ngobrol bebas tanpa kunci API: soal dirakit di tempat dari frasa dan rekaman Arif, tidak diulang sampai semuanya habis,
   dan topik berikutnya mengikuti isi jawaban. Nomor soal tetap sama, jadi obrolan yang tersimpan bisa dilanjutkan.
   1000 + frasa*10 + jenis (0 tiru, 1 arti, 2 betul/salah, 3 rumpang, 4 bilang) · 20000 + pembuka*10 + lanjutan · 30000 topik */
window.SOAL_BEBAS = (() => {
'use strict';
const S = window.SERATUS || [], K = window.SUARA_ARIF || {};
const TAMBAH = [ // kalimat dari Fase 1 pelajaran, rekamannya sama
  ['kenalan', 'I am from Indonesia.', 'Aku dari Indonesia.'], ['kenalan', 'You are my friend.', 'Kamu temanku.'], ['kenalan', 'He is a teacher.', 'Dia seorang guru.'], ['kampus', 'She is a student.', 'Dia seorang mahasiswa.'], ['kenalan', 'They are my friends.', 'Mereka teman-temanku.'],
  ['rasa', 'She is happy today.', 'Dia senang hari ini.'], ['rasa', 'We are ready.', 'Kami siap.'], ['rasa', 'I am tired.', 'Aku capek.'], ['kampung', 'I wake up at five.', 'Aku bangun jam lima.'], ['makan', 'I drink coffee in the morning.', 'Aku minum kopi di pagi hari.'], ['kerja', 'I work at home.', 'Aku bekerja di rumah.'],
  ['kampus', 'She studies at night.', 'Dia belajar di malam hari.'], ['kampung', 'We sleep at ten.', 'Kami tidur jam sepuluh.'], ['makan', 'Can I have some water, please?', 'Boleh minta air?'], ['makan', 'Can I have the menu, please?', 'Boleh minta menunya?'], ['makan', 'I would like a cup of tea.', 'Aku mau secangkir teh.'],
  ['gaul', 'Can you help me, please?', 'Bisa tolong bantu aku?'], ['gaul', 'Thank you very much.', 'Terima kasih banyak.'], ['kota', 'It is half past seven.', 'Sekarang jam setengah delapan.'], ['kampus', 'The class starts at nine.', 'Kelasnya mulai jam sembilan.'], ['liburan', 'My room number is thirteen.', 'Nomor kamarku tiga belas.'],
  ['liburan', 'The ticket is thirty dollars.', 'Tiketnya tiga puluh dolar.'], ['kerja', 'See you on Monday.', 'Sampai jumpa hari Senin.'], ['ielts', 'Sorry, can you say that again?', 'Maaf, bisa diulang?'], ['ielts', 'Can you speak more slowly, please?', 'Bisa bicara lebih pelan?'], ['ielts', 'What does that mean?', 'Itu artinya apa?'],
  ['kampus', 'I am still learning English.', 'Aku masih belajar bahasa Inggris.'], ['kerja', 'Give me a moment, please.', 'Beri aku waktu sebentar.'], ['gaul', "I don't know.", 'Aku tidak tahu.'], ['makan', "I don't like coffee.", 'Aku tidak suka kopi.'], ['kota', 'Where do you live?', 'Kamu tinggal di mana?'], ['kerja', "I don't have time today.", 'Aku tidak punya waktu hari ini.'],
];
const ada = new Set(), F = [...S.flatMap(([t, , L]) => L.map(q => [t, q[2], q[3]])), ...TAMBAH].map(f => ada.has(f[1]) ? null : (ada.add(f[1]), f)); // urutan tetap supaya nomornya tetap
const P = [ // pembuka: tema, pertanyaan, contoh jawaban, artinya
  ['makan', 'What did you eat today?', 'I had fried rice.', 'Aku makan nasi goreng.'], ['kerja', 'What do you do after work?', 'I play with my kids.', 'Aku main sama anak-anak.'], ['kenalan', 'Who do you live with?', 'I live with my family.', 'Aku tinggal sama keluarga.'],
  ['kerja', 'What is your dream job?', 'I want to be a lecturer.', 'Aku mau jadi dosen.'], ['gaul', 'What did you do last night?', 'I watched a movie.', 'Aku nonton film.'], ['kenalan', 'Tell me about your best friend.', 'He is funny and kind.', 'Dia lucu dan baik.'],
  ['rasa', 'What are you afraid of?', "I'm afraid of snakes.", 'Aku takut ular.'], ['rasa', 'What would you do with one million dollars?', 'I would buy a house.', 'Aku mau beli rumah.'], ['kampung', 'What is your hometown like?', 'It is small and quiet.', 'Kecil dan tenang.'],
  ['gaul', 'What are you watching these days?', 'I am watching a comedy.', 'Aku lagi nonton komedi.'], ['gaul', 'Cat or dog?', 'Cat, because it is cute.', 'Kucing, karena lucu.'], ['kampus', 'What did you learn today?', 'I learned a new word.', 'Aku belajar kata baru.'],
  ...S.flatMap(([t, , L]) => L.filter(q => q[0] === 'bebas' && /^\[\[[^\]]+\]\]$/.test(q[1])).map(q => [t, q[1].slice(2, -2), q[2], q[3]])),
];
const N = [ // lanjutan: cocok untuk jawaban apa saja
  ['Why?', 'Because I like it.', 'Karena aku suka.'], ['Tell me more!', 'It is really fun.', 'Seru banget.'], ['Really? Why?', 'Because it makes me happy.', 'Karena bikin aku senang.'], ['And then?', 'Then I went home.', 'Terus aku pulang.'],
  ['Can you give me an example?', 'For example, last week.', 'Contohnya, minggu lalu.'], ['How do you feel about that?', 'I feel good about it.', 'Aku senang soal itu.'],
];
const KATA = { makan: /makan|minum|kopi|nasi|masak|lapar|kuliner|food|eat|ate|cook|coffee|tea|rice|drink|hungry|restaurant/, kampus: /kampus|kuliah|belajar|dosen|tugas|skripsi|campus|college|universit|study|student|class|learn|lecture|book/, kampung: /kampung|desa|sawah|rumah|ibu|orang tua|village|home|farm|river|mother|mom|parents/, kota: /kota|macet|kereta|motor|jalan raya|city|traffic|train|bus|road|town/, kerja: /kerja|kantor|bos|rapat|usaha|work|job|office|boss|meeting|business|money/, liburan: /libur|wisata|pantai|gunung|pesawat|hotel|holiday|travel|beach|mountain|trip|vacation|japan|bali/, rasa: /sedih|senang|takut|capek|lelah|perasaan|happy|sad|afraid|tired|feel|nervous|scared|love/, gaul: /film|musik|nonton|teman|game|movie|music|friend|watch|play|netflix/, ielts: /ielts|ujian|tes\b|exam|test/, kenalan: /keluarga|anak|istri|suami|family|kids|wife|husband|brother|sister/ };
const TOPIK = [['makan', 'Makanan'], ['kampus', 'Kampus'], ['kerja', 'Kerja'], ['liburan', 'Liburan'], ['rasa', 'Perasaan'], ['kampung', 'Kampung']];
const cari = t => { t = ' ' + t.toLowerCase(); let b = '', x = 0; for (const k in KATA) { const n = (t.match(new RegExp(KATA[k].source, 'g')) || []).length; if (n > x) { x = n; b = k; } } return b; };
/* angka acak yang selalu sama untuk nomor soal yang sama */
const dadu = n => { let a = n * 2654435761 >>> 0; return m => { a = Math.imul(a ^ a >>> 15, 2246822519) >>> 0; a = (a + 0x9E3779B9) >>> 0; return ((a ^ a >>> 13) >>> 0) % m; }; };
const polos = w => w.replace(/[^A-Za-z']/g, ''), sela = f => f[1].split(' ').map((w, i) => [polos(w), i]).filter(([w], i) => w.length > 2 && (i || !/^[A-Z]/.test(w)) && !/^[A-Z]/.test(w) && !/'/.test(w));
const KOSA = [...new Set(F.filter(Boolean).flatMap(f => sela(f).map(x => x[0].toLowerCase())))];
const ambil = (L, n, d, tolak) => { const o = []; for (let i = 0; o.length < n && i < 400; i++) { const x = L[d(L.length)]; if (!tolak(x) && !o.includes(x)) o.push(x); } return o; };
const rekam = L => L.filter(t => K[t]).length ? L.filter(t => K[t]) : L;
const sah = n => { n = +n; if (n >= 30000) return n === 30000; if (n >= 20000) return !!P[(n - 20000) / 10 | 0] && (n - 20000) % 10 <= N.length; const f = F[(n - 1000) / 10 | 0], j = (n - 1000) % 10; return n >= 1000 && !!f && j < 5 && (j !== 3 || f[1].split(' ').length > 2 && sela(f).length > 0) && (!(j === 1 || j === 2) || !/^[A-Z]\w+[.!]$/.test(f[1])); };
function buat(n) {
  n = +n; if (!sah(n)) return null;
  const d = dadu(n), pilih = L => L[d(L.length)];
  if (n === 30000) return { no: n, tema: '', jenis: 'topik', say: 'Halo lagi! Mau ngobrol apa hari ini?', p: null, lain: [], opsi: null, contoh: TOPIK.map(x => x[1]), mic: 'id' };
  if (n >= 20000) {
    const o = P[(n - 20000) / 10 | 0], k = (n - 20000) % 10;
    if (k) return { no: n, tema: o[0], jenis: 'bebas', lanjut: true, say: `[[${N[k - 1][0]}]]`, p: [N[k - 1][1], N[k - 1][2]], lain: [], opsi: null, contoh: [N[k - 1][1]] };
    return { no: n, tema: o[0], jenis: 'bebas', say: `[[${o[1]}]]`, p: [o[2], o[3]], lain: [], opsi: null, contoh: [o[2]] };
  }
  const f = F[(n - 1000) / 10 | 0], j = (n - 1000) % 10, q = { no: n, tema: f[0], p: [f[1], f[2]], lain: [], opsi: null, contoh: null };
  if (j === 0) return { ...q, jenis: 'tiru', say: `${pilih(rekam(['Tirukan.', 'Tirukan aku, ya.']))} [[${f[1]}]]` };
  const lain = ambil(F.filter(Boolean), 2, d, x => x[2] === f[2] || x[1] === f[1]);
  if (j === 1) return { ...q, jenis: 'dengar', say: `Artinya apa? [[${f[1]}]]`, opsi: [f[2], ...lain.map(x => x[2])] };
  if (j === 2) { const benar = d(2) === 0; return { ...q, jenis: 'cek', say: `Betul atau salah? [[${f[1]}]]`, kartu: 'Artinya: ' + (benar ? f[2] : lain[0][2]), opsi: benar ? ['Betul', 'Salah'] : ['Salah', 'Betul'] }; }
  if (j === 4) return { ...q, jenis: 'tebak', say: pilih(rekam(['Bahasa Inggrisnya?', 'Coba bilang.', 'Bilangnya?'])), kartu: f[2] };
  const [w, i] = pilih(sela(f)), kata = f[1].split(' '), awal = pilih(rekam(['Lengkapi.', 'Lengkapi, ya.'])), isi = f[1].toLowerCase().split(' ').map(polos);
  kata[i] = kata[i].replace(w, '____');
  return { ...q, jenis: 'isi', say: `${awal} [[${kata.join(' ')}]]`, suara: [awal, f[1]], opsi: [w, ...ambil(KOSA.filter(x => Math.abs(x.length - w.length) < 3), 2, d, x => isi.includes(x) || x === w.toLowerCase())] };
}
const semua = [], buka = P.map((o, i) => 20000 + i * 10); F.forEach((f, i) => { for (let j = 0; j < 5; j++) if (sah(1000 + i * 10 + j)) semua.push(1000 + i * 10 + j); });
const kocok = L => L.map(x => [Math.random(), x]).sort((a, b) => a[0] - b[0]).map(x => x[1]);
/* pilih yang belum pernah muncul dulu, lalu yang temanya cocok */
const stok = (L, lihat, tema, tolak, berat = 1) => { const X = kocok(L.filter(n => !tolak.has(n))), nilai = n => (lihat.has(n) ? 4 : 0) + (tema && buat(n).tema !== tema ? berat : 0); return X.sort((a, b) => nilai(a) - nilai(b)); };
const dasar = n => n >= 20000 ? n - n % 10 : n < 20000 ? 'f' + ((n - 1000) / 10 | 0) : n;
function rencana(lihat, tema, panjang = 12, sudah = [], topik = false) {
  const o = [], pakai = new Set(sudah.map(dasar)), jenis = () => o.length ? buat(o.at(-1)).jenis : '', satu = (L, beda) => { const X = stok(L, lihat, tema, new Set(), topik && L === buka ? 5 : 1).filter(n => !pakai.has(dasar(n))), n = X.find(n => !beda || buat(n).jenis !== jenis()) ?? X[0]; pakai.add(dasar(n)); o.push(n); return n; };
  const rakit = () => { for (let i = 0, m = Math.random() < .5 ? 3 : 2; i < m && o.length < panjang; i++) satu(semua, true); };
  if (sudah.length && !topik) rakit(); // baru saja menjawab pertanyaan bebas: lanjut ke soal rakitan dulu
  while (o.length < panjang) { const b = satu(buka); if (o.length < panjang) o.push(b + 1 + Math.floor(Math.random() * N.length)); rakit(); }
  return o;
}
const mulai = lihat => Math.random() < .35 ? [30000, ...rencana(lihat, '', 11)] : rencana(lihat, '');
/* sisa sesi diganti mengikuti topik yang baru saja disebut */
const arahkan = (seri, n, teks, lihat) => { const q = buat(seri[n]); if (q.lanjut) return seri; const t = q.jenis === 'topik' ? (TOPIK.find(x => teks.toLowerCase().includes(x[1].toLowerCase())) || [])[0] || cari(teks) : cari(teks), ikut = seri[n + 1] >= 20000 && seri[n + 1] % 10 ? 1 : 0; if (!t) return seri; const sisa = seri.length - n - 1 - ikut; return sisa < 1 ? seri : [...seri.slice(0, n + 1 + ikut), ...rencana(lihat, t, sisa, seri.slice(0, n + 1), q.jenis === 'topik')]; };
/* kesalahan yang paling sering, dibetulkan tanpa AI. Hanya pola yang hampir pasti keliru. */
const KERJA = 'like|want|need|work|live|eat|drink|love|play|cook|speak|read|sleep', LALU = { go: 'went', eat: 'ate', see: 'saw', buy: 'bought', watch: 'watched', study: 'studied', work: 'worked', cook: 'cooked', play: 'played', sleep: 'slept', drink: 'drank', meet: 'met', have: 'had', make: 'made', visit: 'visited' };
const ATUR = [
  [/\bi(?: am|'m) agree\b/i, 'I agree', 'Agree sudah kata kerja, jadi tanpa am.'], [/\bi very (like|love|want)\b/i, 'I really $1', 'Pakai really, bukan very.'], [/\b(he|she) have\b/i, '$1 has', 'He dan she berpasangan dengan has.'],
  [new RegExp(`\\b(?<!does |did |can |will |would |should |make |makes |let |help |see )(he|she) (${KERJA})\\b`, 'i'), '$1 $2s', 'He dan she: kata kerjanya ditambah s.'], [new RegExp(`\\bi(?: am|'m) (${KERJA})\\b`, 'i'), 'I $1', 'Langsung kata kerjanya, tanpa am.'],
  [/^(i|yes i|because i) (tired|happy|hungry|sad|busy|sleepy|bored|nervous|afraid|ready|scared)\b/i, "$1 am $2", 'Rasa dan keadaan butuh am.'], [/\bpeople is\b/i, 'people are', 'People itu banyak orang, jadi are.'], [/\bi have (\w+) years(?: old)?$/i, 'I am $1 years old', 'Umur memakai I am.'],
  [new RegExp(`\\bi (?:no|not) (${KERJA}|have|know)\\b`, 'i'), "I don't $1", "Kata kerja memakai don't."], [/\bi from\b/i, "I'm from", 'Sebelum from butuh am.'], [/\b(go|went|going) to home\b/i, '$1 home', 'Home tidak perlu to.'], [/\bin (monday|tuesday|wednesday|thursday|friday|saturday|sunday)\b/i, 'on $1', 'Nama hari memakai on.'],
  [/\bdiscuss about\b/i, 'discuss', 'Discuss tidak perlu about.'], [/\bmore better\b/i, 'better', 'Better sudah berarti lebih baik.'], [/\bevery days\b/i, 'every day', 'Every diikuti benda tunggal.'],
];
const rapikan = t => { t = t.trim().replace(/\b(i)(?=\b(?!\.))/g, 'I').replace(/\s+/g, ' '); return t[0].toUpperCase() + t.slice(1) + (/[.!?]$/.test(t) ? '' : '.'); };
function koreksi(t) {
  let x = ' ' + t.trim().replace(/\s+/g, ' '), ket = ''; x = x.trim();
  for (const [a, b, k] of ATUR) if (a.test(x)) { x = x.replace(a, b); ket ||= k; }
  if (/\b(yesterday|last (night|week|month|year))\b/i.test(x)) { const y = x.replace(new RegExp(`\\b(i|we|they) (${Object.keys(LALU).join('|')})\\b`, 'gi'), (m, s, v) => `${s} ${LALU[v.toLowerCase()]}`); if (y !== x) { x = y; ket ||= 'Kejadian lampau memakai bentuk lampau.'; } }
  return ket ? { en: rapikan(x), id: ket } : null;
}
const ID = /\b(aku|saya|kamu|yang|dan|di|ke|tidak|nggak|enggak|mau|sama|karena|suka|lagi|sudah|belum|itu|ini|makan|kerja|rumah)\b/i;
return { buat, sah, mulai, rencana, arahkan, koreksi, cari, indonesia: t => ID.test(t), jumlah: semua.length + P.length * (1 + N.length), semua, buka, nL: N.length };
})();
