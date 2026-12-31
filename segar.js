/* Halaman lama yang tersimpan di browser diganti versi terbaru dengan sendirinya, hanya saat baru dibuka dan belum disentuh. */
(async () => {
  const tanda = t => (t.match(/(?:src|href)="[^"]+\.(?:js|css)[^"]*"/g) || []).join(), alamat = location.pathname;
  let sentuh = false; addEventListener('pointerdown', () => { sentuh = true; }, { once: true, capture: true });
  try {
    if (!/^https?:$/.test(location.protocol)) return;
    const punya = [...document.querySelectorAll('script[src],link[rel=stylesheet],link[rel=preload]')].map(e => e.getAttribute('src') || e.getAttribute('href')), r = await fetch(alamat, { cache: 'reload' });
    if (!r.ok) return;
    const baru = (tanda(await r.text()).match(/"[^"]+"/g) || []).map(x => x.slice(1, -1)).filter(x => /\.(js|css)/.test(x));
    if (!baru.length || baru.every(x => punya.includes(x)) || sentuh || sessionStorage.getItem('segar') === baru.join()) return;
    sessionStorage.setItem('segar', baru.join()); location.reload();
  } catch {}
})();
