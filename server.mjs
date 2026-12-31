// Web keluarga Pelan-Pelan Fasih: menyajikan aplikasi di balik satu kata sandi dan menjembatani Gemini.
// Rahasia hanya dibaca dari environment: GEMINI_API_KEY, FAMILY_PASSWORD, SESSION_SECRET.
import { createServer } from 'node:http';
import { readFileSync, readdirSync } from 'node:fs';
import { createHash, createHmac, scryptSync, timingSafeEqual } from 'node:crypto';
import { processAudio, processText, AudioError, AUDIO_MAX } from './gemini.mjs';

const env = process.env, PORT = +env.PORT || 3000, HOST = env.HOST || '0.0.0.0';
const PASS = (env.FAMILY_PASSWORD || '').trim(), READY = PASS.length >= 8;
const DAILY = +env.DAILY_LIMIT || 600; // batas panggilan Gemini per hari untuk satu keluarga
const AGE = 180 * 86400; // lama satu HP tetap masuk, dalam detik
const KEY = READY ? scryptSync(PASS, env.SESSION_SECRET || 'pelan-pelan-fasih', 32) : null;
const hash = s => createHash('sha256').update(s).digest();
const same = (a, b) => timingSafeEqual(hash(a), hash(b));
const sign = exp => createHmac('sha256', KEY).update(String(exp)).digest('base64url');

/* ---------- file aplikasi: semuanya dimuat sekali, jadi hanya nama yang benar-benar ada yang bisa diminta ---------- */
const TYPES = { html: 'text/html; charset=utf-8', css: 'text/css; charset=utf-8', js: 'text/javascript; charset=utf-8', webp: 'image/webp', mp3: 'audio/mpeg', woff2: 'font/woff2', png: 'image/png', webmanifest: 'application/manifest+json' };
const load = dir => {
  const m = new Map(), root = new URL(dir + '/', import.meta.url);
  for (const f of readdirSync(root, { recursive: true, withFileTypes: true })) if (f.isFile() && !f.name.endsWith('.br')) {
    const full = `${f.parentPath}/${f.name}`, name = '/' + full.slice(new URL(root).pathname.length).replace(/^\/+/, ''), body = readFileSync(full);
    let br; try { br = readFileSync(full + '.br'); } catch {}
    m.set(name, { body, br, type: TYPES[f.name.split('.').pop()] || 'application/octet-stream', tag: `"${hash(body).toString('hex').slice(0, 16)}"` });
  }
  return m;
};
const APP = load('app'), OPEN = load('buka'); // app = perlu masuk dulu, buka = halaman masuk dan ikon
const LOGIN = OPEN.get('/masuk.html').body.toString();

const SAFE = {
  'x-content-type-options': 'nosniff', 'referrer-policy': 'same-origin', 'x-robots-tag': 'noindex, nofollow', 'permissions-policy': 'microphone=(self), camera=(), geolocation=()',
  'strict-transport-security': 'max-age=31536000',
  'content-security-policy': "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; media-src 'self' blob: data:; font-src 'self' data:; connect-src 'self' blob:; frame-ancestors 'none'; base-uri 'none'; form-action 'self'",
};
const json = (res, status, body, h = {}) => { res.writeHead(status, { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store', ...h }); res.end(JSON.stringify(body)); };
const page = (res, status, note = '') => { res.writeHead(status, { 'content-type': TYPES.html, 'cache-control': 'no-store' }); res.end(LOGIN.replace('<!--PESAN-->', () => note)); };

function serve(req, res, f, fixed) {
  const h = { 'content-type': f.type, 'cache-control': fixed ? 'private, max-age=31536000, immutable' : 'private, no-cache', etag: f.tag, 'accept-ranges': 'bytes', vary: 'accept-encoding' };
  if (req.headers['if-none-match'] === f.tag) { res.writeHead(304, h); return res.end(); }
  const r = /^bytes=(\d*)-(\d*)$/.exec(req.headers.range || ''), n = f.body.length; // Safari meminta audio sepotong-sepotong
  if (r && (r[1] || r[2])) {
    const a = r[1] ? +r[1] : Math.max(0, n - +r[2]), b = r[1] && r[2] ? Math.min(+r[2], n - 1) : n - 1;
    if (a > b || a >= n) { res.writeHead(416, { 'content-range': `bytes */${n}` }); return res.end(); }
    res.writeHead(206, { ...h, 'content-range': `bytes ${a}-${b}/${n}`, 'content-length': b - a + 1 });
    return res.end(req.method === 'HEAD' ? undefined : f.body.subarray(a, b + 1));
  }
  const br = f.br && /\bbr\b/.test(req.headers['accept-encoding'] || ''), body = br ? f.br : f.body;
  res.writeHead(200, { ...h, ...(br ? { 'content-encoding': 'br' } : {}), 'content-length': body.length });
  res.end(req.method === 'HEAD' ? undefined : body);
}

/* ---------- masuk ---------- */
function signedIn(req) {
  const c = /(?:^|;\s*)fasih=(\d+)\.([\w-]+)/.exec(req.headers.cookie || '');
  return !!(KEY && c && +c[1] > Date.now() / 1000 && same(c[2], sign(c[1])));
}
const seen = new Map(); // catatan sementara di memori: nama -> waktu-waktu kejadian
function count(name, windowMs, add = true) {
  const now = Date.now(), t = (seen.get(name) || []).filter(x => now - x < windowMs);
  if (add) t.push(now);
  if (seen.size > 5000) seen.clear();
  seen.set(name, t);
  return t.length;
}
const who = req => String(req.headers['x-forwarded-for'] || req.socket.remoteAddress).split(',')[0].trim();
const Q = 15 * 60_000;

async function read(req, max) {
  const parts = []; let size = 0;
  for await (const c of req) { if ((size += c.length) > max) throw new AudioError(413, 'Kirimannya terlalu besar.'); parts.push(c); }
  return Buffer.concat(parts);
}
const drain = req => new Promise(done => { const t = setTimeout(done, 5000); req.on('end', () => { clearTimeout(t); done(); }).on('error', done).resume(); });

async function login(req, res) {
  if (!READY) return page(res, 503, 'Web ini belum siap. FAMILY_PASSWORD di Render perlu diisi, minimal 8 huruf.');
  if (count('salah ' + who(req), Q, false) >= 8 || count('salah semua', Q, false) >= 80) return page(res, 429, 'Terlalu banyak percobaan. Tunggu 15 menit, lalu coba lagi.');
  const given = (new URLSearchParams((await read(req, 4096)).toString()).get('sandi') || '').trim();
  if (!same(given, PASS)) { count('salah ' + who(req), Q); count('salah semua', Q); return page(res, 401, 'Belum cocok. Coba ketik pelan-pelan sekali lagi.'); }
  const exp = Math.floor(Date.now() / 1000) + AGE, secure = req.headers['x-forwarded-proto'] === 'https' ? '; Secure' : '';
  res.writeHead(303, { location: '/', 'cache-control': 'no-store', 'set-cookie': `fasih=${exp}.${sign(exp)}; Path=/; Max-Age=${AGE}; HttpOnly; SameSite=Lax${secure}` });
  res.end();
}

function quota(req) {
  if (count('menit ' + who(req), 60_000) > 20) throw new AudioError(429, 'Terlalu cepat. Tarik napas dulu, lalu coba lagi.');
  if (count('hari', 86_400_000) > DAILY) throw new AudioError(429, 'Jatah latihan dengan AI hari ini sudah habis. Latihan lain tetap bisa dipakai.');
}

createServer(async (req, res) => {
  for (const k in SAFE) res.setHeader(k, SAFE[k]);
  try {
    const path = decodeURIComponent(new URL(req.url, 'http://x').pathname), get = req.method === 'GET' || req.method === 'HEAD';
    if (path === '/sehat') return json(res, 200, { ok: true });
    if (get && path !== '/masuk.html' && OPEN.has(path)) return serve(req, res, OPEN.get(path));
    const o = req.headers.origin; // situs lain tidak boleh memakai web ini atas nama keluarga
    if (!get && o && (o === 'null' || new URL(o).host !== req.headers.host)) throw new AudioError(403, 'Permintaan dari situs lain ditolak.');
    if (req.method === 'POST' && path === '/masuk') return await login(req, res);
    const ok = signedIn(req);
    if (get && path === '/masuk') { if (ok) { res.writeHead(303, { location: '/' }); return res.end(); } return page(res, READY ? 200 : 503, READY ? '' : 'Web ini belum siap. FAMILY_PASSWORD di Render perlu diisi, minimal 8 huruf.'); }
    if (!ok) { if (get && path === '/') { res.writeHead(303, { location: '/masuk', 'cache-control': 'no-store' }); return res.end(); } throw new AudioError(401, 'Masuk dulu dengan kata sandi keluarga.'); }
    if (get && path === '/') return serve(req, res, APP.get('/index.html'));
    if (get && APP.has(path)) return serve(req, res, APP.get(path), true);
    if (get && path === '/api/gemini/status') return json(res, 200, { ready: !!env.GEMINI_API_KEY, text: true });
    if (req.method === 'POST' && path === '/api/gemini/teks') {
      const b = await read(req, 120_000); quota(req);
      let d; try { d = JSON.parse(b); } catch { throw new AudioError(400, 'Data yang dikirim tidak lengkap.'); }
      return json(res, 200, await processText(d?.prompt, !!d?.json));
    }
    if (req.method === 'POST' && path === '/api/gemini/audio') {
      if (!/^multipart\/form-data/i.test(req.headers['content-type'] || '')) throw new AudioError(415, 'Kirim audio sebagai multipart/form-data.');
      quota(req);
      let f; const b = await read(req, AUDIO_MAX + 1e5);
      try { f = await new Response(b, { headers: { 'content-type': req.headers['content-type'] } }).formData(); } catch { throw new AudioError(400, 'Data yang dikirim tidak lengkap.'); }
      const audio = f.get('audio'); if (!audio?.arrayBuffer) throw new AudioError(400, 'Audionya belum ada.');
      let c; try { c = JSON.parse(f.get('context') || '{}'); } catch { throw new AudioError(400, 'Konteks bukan JSON yang benar.'); }
      return json(res, 200, await processAudio(Buffer.from(await audio.arrayBuffer()), String(f.get('mode')), c || {}));
    }
    throw new AudioError(404, 'Tidak ditemukan.');
  } catch (e) {
    const known = e instanceof AudioError, bad = e instanceof URIError || e?.code === 'ERR_INVALID_URL';
    if (!known && !bad) console.error(e);
    if (!req.complete) await drain(req); // tunggu unggahan selesai supaya pesannya sampai ke browser
    if (!res.headersSent) json(res, known ? e.status : bad ? 400 : 500, { error: known ? e.message : 'Server aplikasi sedang bermasalah.' }, { connection: 'close' });
  }
}).listen(PORT, HOST, () => console.log(`Siap di port ${PORT} (Gemini: ${env.GEMINI_API_KEY ? 'siap' : 'GEMINI_API_KEY belum diisi'}, kata sandi: ${READY ? 'siap' : 'FAMILY_PASSWORD belum diisi atau kurang dari 8 huruf'})`));
