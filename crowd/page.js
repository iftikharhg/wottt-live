/* Puts one crowd shape at the top of a page: <div class="cw-scene" data-crowd="cap">. The page is complete without it;
   the 3D files load after the page itself, and not at all when the visitor's browser asks to save data. */
(() => {
  const box = document.querySelector('.cw-scene'); if (!box) return;
  const off = () => document.documentElement.classList.add('no3d');
  const test = document.createElement('canvas'); if (navigator.connection?.saveData || !(test.getContext('webgl2') || test.getContext('webgl'))) return off();
  const load = (src) => new Promise((ok, no) => { const s = document.createElement('script'); s.src = src + '?v=crowd1'; s.onload = ok; s.onerror = no; document.head.append(s); });
  const start = async () => {
    const form = box.dataset.crowd, small = innerWidth < 1024;
    try { await Promise.all([load('/crowd/three.min.js'), form === 'world' && load('/crowd/world.js'), document.fonts?.load('800 100px Manrope', 'WOTTT')]); await load('/crowd/crowd.js'); } catch { return off(); }
    const crowd = Crowd.create(box.querySelector('canvas'), { count: small ? 900 : 1500, lite: small, you: box.querySelector('.cw-you') });
    if (crowd) { crowd.go(form); window.crowd = crowd; }
  };
  if (document.readyState === 'complete') start(); else addEventListener('load', start, { once: true });
})();
