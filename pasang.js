/* Ikon Arif di Beranda untuk memasang aplikasi. Hilang sendiri kalau aplikasinya sudah terpasang. */
(() => {
  'use strict';
  if (!/^https?:$/.test(location.protocol) || matchMedia('(display-mode: standalone)').matches || navigator.standalone) return;
  const top = document.getElementById('top'), app = document.getElementById('app'); if (!top || !app) return;
  const tenang = matchMedia('(prefers-reduced-motion:reduce)').matches, MUKA = ['f3ace581500f', '6e6427b37964', 'e70f8f24c98f'];
  const gaya = document.createElement('style');
  gaya.textContent = `#pasangA{position:fixed;z-index:6;width:46px;height:46px;padding:0;border:0;background:none;cursor:pointer;perspective:260px;touch-action:manipulation;-webkit-tap-highlight-color:transparent}#pasangA[hidden]{display:none}
#pasangA .ub{position:absolute;inset:1px;border-radius:14px;background:radial-gradient(90% 80% at 25% 0,#c4ecff,transparent 70%),linear-gradient(165deg,#45b2ff,#1f84f5 50%,#ff7db4);box-shadow:inset 0 1px 0 rgb(255 255 255/.9),inset 0 0 0 1px rgb(255 255 255/.35),0 3px 0 #1459ad,0 9px 14px -4px rgb(8 36 80/.5);transform:rotateX(var(--rx,0deg)) rotateY(var(--ry,0deg));transform-style:preserve-3d;transition:transform .25s ease-out,box-shadow .12s}
#pasangA:active .ub{transform:translateY(3px) scale(.95);box-shadow:inset 0 1px 0 rgb(255 255 255/.9),0 1px 0 #1459ad}
#pasangA .mk{position:absolute;left:0;right:0;bottom:0;height:56px;overflow:hidden;border-radius:0 0 14px 14px;transform:translateZ(14px)}#pasangA img{position:absolute;left:50%;bottom:-3px;width:50px;max-width:none;opacity:0;transform:translateX(-50%);transition:opacity .25s;pointer-events:none}#pasangA img.on{opacity:1}
#pasangA .pn{position:absolute;right:-5px;bottom:-4px;width:20px;height:20px;border-radius:50%;background:#e0216f;box-shadow:0 0 0 2px #fff,0 3px 6px rgb(8 36 80/.4);transform:translateZ(22px)}#pasangA .pn svg{width:12px;height:12px;margin:4px;display:block;fill:none;stroke:#fff;stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round;animation:panahA 1.5s ease-in-out infinite}
#pasangA .rk{position:absolute;inset:1px;border-radius:14px;box-shadow:0 0 0 2px rgb(255 125 180/.8);animation:riakA 2.8s ease-out infinite}
#pasangA.lompat .ub{animation:lompatA .75s cubic-bezier(.3,1.4,.5,1)}
#pasangT{position:fixed;z-index:6;max-width:210px;padding:8px 14px;border-radius:16px;font-size:15px;line-height:1.25;text-align:center;color:#0b2447;background:rgb(255 255 255/.94);box-shadow:0 10px 24px -8px rgb(8 36 80/.5);pointer-events:none;opacity:0;transform:translate(-50%,-6px) scale(.94);transition:.3s;transform-origin:50% 0}#pasangT.on{opacity:1;transform:translate(-50%,0)}#pasangT::before{content:'';position:absolute;left:50%;top:-5px;width:12px;height:12px;margin-left:-6px;border-radius:3px;background:inherit;transform:rotate(45deg)}
#pasangA:focus-visible{outline:3px solid #ff5c9f;outline-offset:4px;border-radius:14px}
@keyframes panahA{50%{transform:translateY(2px)}}@keyframes riakA{0%,35%{transform:scale(1);opacity:0}40%{opacity:.9}100%{transform:scale(1.45);opacity:0}}@keyframes lompatA{30%{transform:translateY(-9px) rotateY(180deg) scale(1.06)}60%{transform:translateY(0) rotateY(360deg) scale(1.04,.94)}100%{transform:rotateY(360deg)}}
@media(prefers-reduced-motion:reduce){#pasangA *,#pasangT{animation:none!important;transition:none!important}}`;
  document.head.append(gaya);
  const A = document.createElement('button'), T = document.createElement('div');
  A.id = 'pasangA'; A.type = 'button'; A.hidden = true; A.setAttribute('aria-label', 'Pasang aplikasi di HP'); T.id = 'pasangT'; T.setAttribute('role', 'status');
  A.innerHTML = `<i class="rk"></i><span class="ub"><span class="mk">${MUKA.map((m, i) => `<img src="img/${m}.webp" alt=""${i ? '' : ' class="on"'}>`).join('')}</span><span class="pn"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 2v10M4 8.500l4 4 4-4"/></svg></span></span>`;
  document.body.append(A, T);
  const ub = A.querySelector('.ub'), foto = [...A.querySelectorAll('img')]; let minta = null, usai = false, jam;
  const muka = n => foto.forEach((x, i) => x.classList.toggle('on', i === n)), lompat = () => { if (tenang) return; A.classList.remove('lompat'); void A.offsetWidth; A.classList.add('lompat'); };
  const kata = (t, ms = 4200) => { T.textContent = t; const r = A.getBoundingClientRect(); T.style.top = r.bottom + 12 + 'px'; T.style.left = Math.max(112, Math.min(innerWidth - 112, r.left + r.width / 2)) + 'px'; T.classList.add('on'); clearTimeout(jam); jam = setTimeout(() => T.classList.remove('on'), ms); };
  /* duduk di celah antara nama aplikasi dan tombol atas */
  function taruh() {
    const tombol = top.querySelector('button,a[class]'), semua = [...top.querySelectorAll('button')].filter(b => b.offsetParent), b = semua[0] || tombol; let tulisan = 0;
    if (usai || document.body.dataset.p !== 'beranda' || app.inert || !b) { A.hidden = true; T.classList.remove('on'); return; }
    const w = document.createTreeWalker(top, NodeFilter.SHOW_TEXT); while (w.nextNode()) if (w.currentNode.data.trim() && !w.currentNode.parentElement.closest('button')) { const g = document.createRange(); g.selectNodeContents(w.currentNode); tulisan = Math.max(tulisan, g.getBoundingClientRect().right); }
    const kiri = b.getBoundingClientRect(), celah = kiri.left - tulisan; A.hidden = celah < 54; if (A.hidden) return;
    A.style.left = (celah > 130 ? kiri.left - 64 : tulisan + (celah - 46) / 2) + 'px'; A.style.top = kiri.top + (kiri.height - 46) / 2 + 'px';
  }
  let antre = 0; const nanti = () => { if (!antre) antre = requestAnimationFrame(() => { antre = 0; taruh(); }); };
  new MutationObserver(nanti).observe(top, { childList: true, subtree: true }); new MutationObserver(nanti).observe(app, { attributes: true, attributeFilter: ['inert'] }); new MutationObserver(nanti).observe(document.body, { attributes: true, attributeFilter: ['data-p'] });
  addEventListener('resize', nanti); document.fonts?.ready.then(nanti); nanti();
  addEventListener('beforeinstallprompt', e => { e.preventDefault(); minta = e; });
  const tamat = () => { muka(1); lompat(); kata('Terpasang! Cari ikon Fasih di layar HP kamu.', 6000); setTimeout(() => { usai = true; taruh(); }, 6000); };
  addEventListener('appinstalled', tamat);
  navigator.getInstalledRelatedApps?.().then(L => { if (L.length) { usai = true; taruh(); } }).catch(() => {});
  A.addEventListener('click', async () => {
    muka(1); lompat();
    if (!minta) { kata('Sebentar, ya…', 1500); setTimeout(() => { location.href = 'unduh.html'; }, tenang ? 0 : 450); return; }
    const m = minta; minta = null; m.prompt(); const r = await m.userChoice; if (r.outcome !== 'accepted') { muka(2); kata('Tidak apa-apa. Ketuk aku lagi kapan saja.'); } else kata('Sedang dipasang…', 6000);
  });
  if (!tenang) {
    addEventListener('pointermove', e => { if (A.hidden) return; const r = A.getBoundingClientRect(), b = v => Math.max(-24, Math.min(24, v / 7)); ub.style.setProperty('--ry', b(e.clientX - r.left - 23) + 'deg'); ub.style.setProperty('--rx', -b(e.clientY - r.top - 23) + 'deg'); }, { passive: true });
    let n = 0; setInterval(() => { if (A.hidden || document.hidden) return; n++; muka(n % 3 === 2 ? 2 : n % 3); if (n % 2) lompat(); }, 4200);
  }
  setTimeout(() => { try { const k = 'pelanfasih.pasang.sapa', h = new Date().toDateString(); if (A.hidden || localStorage.getItem(k) === h) return; localStorage.setItem(k, h); } catch {} kata('Pasang aku di layar HP kamu!'); }, 2600);
})();
