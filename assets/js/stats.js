// Visitor statistics (Google Analytics 4). Nothing loads and no notice appears while ID is empty.
// No name, phone number, email or form answer is sent: only page views and the events named below.
(() => {
  const ID = '';
  if (!/^G-[A-Z0-9]{6,}$/.test(ID)) return;
  if (!/^(www\.)?wottt\.com\.pk$/.test(location.hostname) || navigator.webdriver) return;

  const KEY = 'wottt-stats';
  const read = () => { try { return localStorage.getItem(KEY); } catch { return null; } };
  const save = (v) => { try { localStorage.setItem(KEY, v); } catch {} };
  const zone = (() => { try { return Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch { return ''; } })();
  // Visitors in Europe are asked first. Elsewhere statistics are on and the notice offers "Turn off".
  const askFirst = /^(Europe\/|Atlantic\/(Azores|Canary|Faroe|Madeira|Reykjavik))/.test(zone);
  const blocked = navigator.globalPrivacyControl === true;
  const isOn = () => !blocked && (askFirst ? read() === 'on' : read() !== 'off');

  let loaded = false;
  function start() {
    if (loaded) { window['ga-disable-' + ID] = false; return; }
    loaded = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag('js', new Date());
    window.gtag('config', ID, { allow_google_signals: false, allow_ad_personalization_signals: false });
    const s = document.createElement('script');
    s.async = true; s.src = 'https://www.googletagmanager.com/gtag/js?id=' + ID;
    document.head.append(s);
  }
  function stop() {
    window['ga-disable-' + ID] = true;
    for (const c of document.cookie.split(';')) {
      const n = c.split('=')[0].trim();
      if (/^_ga/.test(n)) for (const d of ['', ';domain=.wottt.com.pk', ';domain=' + location.hostname]) document.cookie = n + '=;path=/;max-age=0' + d;
    }
  }
  const count = (name, data) => { if (loaded && isOn()) window.gtag('event', name, data || {}); };

  // Runs before Google's own click tracking. The WhatsApp and email drafts of an enquiry hold the client's
  // details in the link itself, so those clicks are counted here and hidden from every later listener.
  window.addEventListener('click', (e) => {
    const at = e.target instanceof Element ? e.target : null;
    if (!at) return;
    if (at.closest('#wottt-webchat')) return count('contact_click', { method: 'chat' });
    const station = at.closest('#flight-deck .station');
    if (station) return count('service_opened_3d', { service: station.textContent.trim().slice(0, 40) });
    const a = at.closest('a[href]');
    if (!a) return;
    const method = /^tel:/i.test(a.href) ? 'phone' : /^mailto:/i.test(a.href) ? 'email' : /^https:\/\/(wa\.me|api\.whatsapp\.com)\//i.test(a.href) ? 'whatsapp' : '';
    if (!method) return;
    const draft = !!a.closest('.wn-review');
    if (draft) e.stopImmediatePropagation();
    count('contact_click', { method, from: draft ? 'enquiry' : 'page' });
  }, true);

  if (isOn()) start();

  // 3D intro: the page's own script queues intro_shown and intro_skipped, possibly before this file arrives.
  const queued = window.wotttStats || [];
  window.wotttStats = { push: (name) => count(name) };
  queued.forEach((name) => count(name));

  const ready = (fn) => (document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', fn, { once: true }) : fn());
  ready(() => {
    const site = document.getElementById('website');
    const above = site && document.getElementById('flight-deck') && site.getBoundingClientRect().top > innerHeight / 2;
    if (!above) { setTimeout(notice, 1200); return privacyButton(); }
    const seen = new IntersectionObserver((list) => {
      if (!list.some((x) => x.isIntersecting)) return;
      seen.disconnect();
      count('website_reached', { seconds: Math.round(performance.now() / 1000) });
      setTimeout(notice, 1200);
    }, { rootMargin: '0px 0px -50% 0px' });
    seen.observe(site);
  });

  function choose(v) { save(v); if (v === 'on') start(); else stop(); }

  function notice() {
    if (blocked || read()) return;
    const box = document.createElement('section');
    box.className = 'wn-stats';
    box.setAttribute('aria-label', 'Visitor statistics');
    box.innerHTML = '<style>.wn-stats{position:fixed;left:16px;bottom:16px;z-index:30;box-sizing:border-box;width:min(400px,calc(100vw - 112px));padding:14px 16px;border-radius:14px;background:#fff;color:#012647;border:1px solid #cfdcea;box-shadow:0 8px 30px #011a3133;font:500 14px/1.45 var(--sans,sans-serif)}.wn-stats p{margin:0 0 10px;color:inherit}.wn-stats a{color:#0269ab;text-decoration:underline}.wn-stats div{display:flex;flex-wrap:wrap;gap:8px}.wn-stats button{min-height:40px;padding:0 16px;border-radius:999px;border:1px solid #012647;background:#fff;color:#012647;font:600 14px/1 var(--sans,sans-serif);cursor:pointer}.wn-stats button:focus-visible{outline:2px solid #0269ab;outline-offset:2px}</style><p>' +
      (askFirst ? 'May we use Google Analytics to count visits and improve this website?' : 'We use Google Analytics to count visits and improve this website.') +
      ' <a href="/privacy/#cookies">Privacy</a></p><div><button type="button" data-v="on">' + (askFirst ? 'Allow' : 'OK') + '</button><button type="button" data-v="off">' + (askFirst ? 'No thanks' : 'Turn off') + '</button></div>';
    box.addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) { choose(b.dataset.v); box.remove(); privacyButton(); } });
    document.body.append(box);
  }

  function privacyButton() {
    const b = document.querySelector('[data-stats-choice]');
    if (!b) return;
    const show = () => { b.textContent = blocked ? 'Off: your browser asks not to be tracked' : isOn() ? 'Turn off visitor statistics' : 'Allow visitor statistics'; };
    b.closest('[hidden]')?.removeAttribute('hidden');
    b.disabled = blocked; show();
    b.onclick = () => { choose(isOn() ? 'off' : 'on'); document.querySelector('.wn-stats')?.remove(); show(); };
  }
})();
