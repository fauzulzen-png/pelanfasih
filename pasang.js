/* Ikon Arif di Beranda untuk memasang aplikasi. Hilang sendiri kalau aplikasinya sudah terpasang. */
(() => {
  'use strict';
  if (!/^https?:$/.test(location.protocol) || matchMedia('(display-mode: standalone)').matches || navigator.standalone) return;
  const top = document.getElementById('top'), app = document.getElementById('app'); if (!top || !app) return;
  const tenang = matchMedia('(prefers-reduced-motion:reduce)').matches, MUKA = ['f3ace581500f', '6e6427b37964', 'e70f8f24c98f'];
  const gaya = document.createElement('style');
  gaya.textContent = `#pasangA{position:fixed;z-index:6;width:44px;height:44px;padding:0;border:0;background:none;cursor:pointer;perspective:260px;touch-action:manipulation;-webkit-tap-highlight-color:transparent}#pasangA[hidden]{display:none}
#pasangA .ub{position:absolute;inset:5px;border-radius:11px;background:radial-gradient(90% 80% at 25% 0,#c4ecff,transparent 70%),linear-gradient(165deg,#45b2ff,#1f84f5 50%,#ff7db4);box-shadow:inset 0 1px 0 rgb(255 255 255/.9),inset 0 0 0 1px rgb(255 255 255/.35),0 2px 0 #1459ad,0 5px 9px -3px rgb(8 36 80/.45);transform:rotateX(var(--rx,0deg)) rotateY(var(--ry,0deg));transform-style:preserve-3d;transition:transform .25s ease-out,box-shadow .12s}
#pasangA:active .ub{transform:translateY(3px) scale(.95);box-shadow:inset 0 1px 0 rgb(255 255 255/.9),0 1px 0 #1459ad}
#pasangA .mk{position:absolute;left:0;right:0;bottom:0;height:41px;overflow:hidden;border-radius:0 0 11px 11px;transform:translateZ(14px)}#pasangA img{position:absolute;left:50%;bottom:-2px;width:36px;max-width:none;opacity:0;transform:translateX(-50%);transition:opacity .25s;pointer-events:none}#pasangA img.on{opacity:1}
#pasangA .pn{position:absolute;right:-5px;bottom:-4px;width:15px;height:15px;border-radius:50%;background:#e0216f;box-shadow:0 0 0 1.5px #fff,0 2px 4px rgb(8 36 80/.4);transform:translateZ(22px)}#pasangA .pn svg{width:9px;height:9px;margin:3px;display:block;fill:none;stroke:#fff;stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round;animation:panahA 1.5s ease-in-out infinite}
#pasangA.lompat .ub{animation:lompatA .75s cubic-bezier(.3,1.4,.5,1)}
#pasangT{position:fixed;z-index:6;width:212px;padding:6px;border-radius:20px;font-size:16px;line-height:1.2;color:#0b2447;background:linear-gradient(rgb(255 255 255/.98),rgb(255 255 255/.95));-webkit-backdrop-filter:blur(22px) saturate(1.7);backdrop-filter:blur(22px) saturate(1.7);box-shadow:inset 0 1px 0 #fff,0 16px 34px -10px rgb(8 36 80/.5);visibility:hidden;opacity:0;transform:translateY(-10px) scale(.9);transform-origin:var(--ox,50%) 0;transition:opacity .18s,transform .28s cubic-bezier(.3,1.3,.5,1),visibility 0s .18s}#pasangT.on{visibility:visible;opacity:1;transform:none;transition-delay:0s}
#pasangT button{display:flex;align-items:center;gap:11px;width:100%;min-height:44px;padding:0 12px;border:0;border-radius:14px;background:none;font:inherit;color:inherit;text-align:left;cursor:pointer}#pasangT button:active,#pasangT button:hover{background:rgb(47 151 255/.14)}#pasangT button+button{position:relative}#pasangT button+button::before{content:"";position:absolute;left:42px;right:12px;top:0;height:1px;background:rgb(8 36 80/.12)}#pasangT svg{width:19px;height:19px;flex:none;fill:none;stroke:#0062e6;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}#pasangT p{margin:0;padding:10px 12px}#pasangT :focus-visible{outline:3px solid #ff5c9f;outline-offset:-3px}
#pasangA:focus-visible{outline:3px solid #ff5c9f;outline-offset:4px;border-radius:14px}
@keyframes panahA{50%{transform:translateY(2px)}}@keyframes lompatA{30%{transform:translateY(-5px) rotateY(180deg) scale(1.06)}60%{transform:translateY(0) rotateY(360deg) scale(1.04,.94)}100%{transform:rotateY(360deg)}}
@media(prefers-reduced-motion:reduce){#pasangA *,#pasangT{animation:none!important;transition:none!important}}`;
  document.head.append(gaya);
  const A = document.createElement('button'), T = document.createElement('div');
  A.id = 'pasangA'; A.type = 'button'; A.hidden = true; A.setAttribute('aria-label', 'Menu pasang aplikasi'); A.setAttribute('aria-expanded', 'false'); T.id = 'pasangT'; T.setAttribute('aria-live', 'polite');
  A.innerHTML = `<span class="ub"><span class="mk">${MUKA.map((m, i) => `<img src="img/${m}.webp" alt=""${i ? '' : ' class="on"'}>`).join('')}</span><span class="pn"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 2v10M4 8.500l4 4 4-4"/></svg></span></span>`;
  document.body.append(A, T);
  const ub = A.querySelector('.ub'), foto = [...A.querySelectorAll('img')]; let minta = null, usai = false, jam;
  const muka = n => foto.forEach((x, i) => x.classList.toggle('on', i === n)), lompat = () => { if (tenang) return; A.classList.remove('lompat'); void A.offsetWidth; A.classList.add('lompat'); };
  const tutup = () => { T.classList.remove('on'); A.setAttribute('aria-expanded', 'false'); clearTimeout(jam); };
  const buka = (...isi) => { T.replaceChildren(...isi); const r = A.getBoundingClientRect(), x = Math.max(10, Math.min(innerWidth - 222, r.left + 22 - 106)); T.style.top = r.bottom + 6 + 'px'; T.style.left = x + 'px'; T.style.setProperty('--ox', r.left + 22 - x + 'px'); T.classList.add('on'); A.setAttribute('aria-expanded', 'true'); clearTimeout(jam); };
  const kata = (t, ms = 3000) => { const p = document.createElement('p'); p.textContent = t; buka(p); jam = setTimeout(tutup, ms); };
  const baris = (t, d, f) => { const b = document.createElement('button'); b.type = 'button'; b.innerHTML = `<svg viewBox="0 0 20 20" aria-hidden="true"><path d="${d}"/></svg><span>${t}</span>`; b.addEventListener('click', f); return b; };
  /* duduk di celah antara nama aplikasi dan tombol atas */
  function taruh() {
    const tombol = top.querySelector('button,a[class]'), semua = [...top.querySelectorAll('button')].filter(b => b.offsetParent), b = semua[0] || tombol; let tulisan = 0;
    if (usai || document.body.dataset.p !== 'beranda' || app.inert || !b) { A.hidden = true; tutup(); return; }
    const w = document.createTreeWalker(top, NodeFilter.SHOW_TEXT); while (w.nextNode()) if (w.currentNode.data.trim() && !w.currentNode.parentElement.closest('button')) { const g = document.createRange(); g.selectNodeContents(w.currentNode); tulisan = Math.max(tulisan, g.getBoundingClientRect().right); }
    const kiri = b.getBoundingClientRect(), celah = kiri.left - tulisan; A.hidden = celah < 48; if (A.hidden) return;
    A.style.left = (celah > 130 ? kiri.left - 54 : tulisan + (celah - 44) / 2) + 'px'; A.style.top = kiri.top + (kiri.height - 44) / 2 + 'px';
  }
  let antre = 0; const nanti = () => { if (!antre) antre = requestAnimationFrame(() => { antre = 0; taruh(); }); };
  new MutationObserver(nanti).observe(top, { childList: true, subtree: true }); new MutationObserver(nanti).observe(app, { attributes: true, attributeFilter: ['inert'] }); new MutationObserver(nanti).observe(document.body, { attributes: true, attributeFilter: ['data-p'] });
  addEventListener('resize', nanti); document.fonts?.ready.then(nanti); nanti();
  addEventListener('beforeinstallprompt', e => { e.preventDefault(); minta = e; });
  const tamat = () => { muka(1); lompat(); kata('Terpasang! Cari ikon Fasih di layar HP.', 6000); setTimeout(() => { usai = true; taruh(); }, 6000); };
  addEventListener('appinstalled', tamat);
  navigator.getInstalledRelatedApps?.().then(L => { if (L.length) { usai = true; taruh(); } }).catch(() => {});
  async function pasang() {
    if (!minta) { location.href = 'unduh.html'; return; }
    const m = minta; minta = null; tutup(); m.prompt(); const r = await m.userChoice; if (r.outcome === 'accepted') kata('Sedang dipasang…', 6000); else muka(0);
  }
  const alamat = new URL('unduh.html', location.href.split('#')[0]).href;
  async function bagikan() { tutup(); try { if (navigator.share) await navigator.share({ title: 'Pelan-Pelan Fasih', text: 'Belajar Bahasa Inggris buat orang yang pemalu', url: alamat }); else { await navigator.clipboard.writeText(alamat); kata('Link tersalin.'); } } catch {} }
  A.addEventListener('click', () => {
    if (T.classList.contains('on')) { tutup(); muka(0); return; }
    muka(1); lompat(); buka(baris('Pasang aplikasi', 'M10 3v9M6.500 9l3.500 3.500L13.500 9M3.500 13.500V16a1 1 0 0 0 1 1h11a1 1 0 0 0 1-1v-2.500', pasang), baris('Bagikan ke keluarga', 'M10 12V3M6.500 6.500L10 3l3.500 3.500M6 9H4.500v8h11V9H14', bagikan));
  });
  addEventListener('pointerdown', e => { if (!T.contains(e.target) && !A.contains(e.target)) tutup(); }, true);
  addEventListener('keydown', e => { if (e.key === 'Escape' && T.classList.contains('on')) { tutup(); A.focus(); } });
  if (!tenang) {
    addEventListener('pointermove', e => { if (A.hidden) return; const r = A.getBoundingClientRect(), b = v => Math.max(-24, Math.min(24, v / 7)); ub.style.setProperty('--ry', b(e.clientX - r.left - 22) + 'deg'); ub.style.setProperty('--rx', -b(e.clientY - r.top - 22) + 'deg'); }, { passive: true });
    let n = 0; setInterval(() => { if (!A.hidden && !document.hidden && !T.classList.contains('on')) muka(++n % 2); }, 5000);
  }
})();
