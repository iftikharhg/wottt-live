/* The homepage: the crowd changes shape as each section arrives, and every choice made on the way is written into the enquiry form.
   The page works without 3D: older browsers and data-saving mode get the same sections on plain backgrounds. */
(() => {
  const $ = (q, el = document) => el.querySelector(q), $$ = (q, el = document) => [...el.querySelectorAll(q)];
  const esc = (t) => String(t).replace(/[&<>"']/g, (c) => '&#' + c.charCodeAt(0) + ';');
  const prefill = (el, service, message) => { el.dataset.prefill = JSON.stringify({ form: 'consult-form', values: { service, message } }); };
  let crowd = null;

  /* ---- study finder: name, guide, region, levels, language, starts, courses, status (the same facts as /destinations.js) ---- */
  const COUNTRIES = [
    ["Italy","italy","Europe","Bachelor's|Master's|PhD","English or Italian","Sep|Feb","Mechanical Engineering|Computer Engineering|Architecture","Confirmed"],
    ["Germany","germany","Europe","Bachelor's|Master's|PhD","German or English","Oct|Apr","Mechanical Engineering|Electrical Engineering|Computer Science","Confirmed"],
    ["United Kingdom","united-kingdom","Europe","Master's|Bachelor's","English","Sep|Jan","MBA|Finance & Accounting|Computer Science","Consultation"],
    ["France","france","Europe","Master's|Bachelor's","French or English","Sep","International Business|Management (MSc)|Mechanical Engineering","Consultation"],
    ["Ireland","ireland","Europe","Master's","English","Sep","Computer Science|Data Analytics|Business & Finance","Consultation"],
    ["Cyprus","cyprus","Europe","Bachelor's|Master's","English","Sep|Feb","Medicine|Business Administration|Hospitality & Tourism Management","Consultation"],
    ["Turkey","turkey","Europe","Bachelor's|Master's","Turkish or English","Sep","Medicine|Dentistry|Nursing","Consultation"],
    ["Sweden","sweden","Nordics","Master's|Bachelor's","English","Aug|Jan","Computer Science|Electrical Engineering|Mechanical Engineering","Consultation"],
    ["Finland","finland","Nordics","Master's|Bachelor's","English","Aug|Jan","Computer Science|Software Engineering|Electrical Engineering","Consultation"],
    ["Denmark","denmark","Nordics","Master's","English","Sep|Feb","Mechanical Engineering|Civil Engineering|Business Administration","Consultation"],
    ["Norway","norway","Nordics","Master's","English","Aug","Petroleum Engineering|Renewable Energy|Marine Technology","Consultation"],
    ["Iceland","iceland","Nordics","Master's","English","Aug","Renewable Energy Engineering|Geology & Geophysics|Environmental Science","Consultation"],
    ["Estonia","estonia","Baltics","Bachelor's|Master's","English","Sep","Computer Science|Cyber Security|Business Administration","Planned"],
    ["Latvia","latvia","Baltics","Bachelor's|Master's","English","Sep|Feb","Medicine|Dentistry|Business Administration","Planned"],
    ["Lithuania","lithuania","Baltics","Bachelor's|Master's","English","Sep","Business Management|Computer Science|Medicine","Planned"],
    ["Kazakhstan","kazakhstan","Central Asia","Bachelor's|Master's|MBBS","English or Russian","Sep","Medicine (MBBS)|Nursing|Petroleum Engineering","Planned"],
    ["Uzbekistan","uzbekistan","Central Asia","Bachelor's|MBBS","English or Russian","Sep","Medicine (MBBS)|Nursing|Business Administration","Planned"],
    ["Kyrgyzstan","kyrgyzstan","Central Asia","MBBS|Bachelor's","English or Russian","Sep","Medicine (MBBS)|Dentistry|Pharmacy","Planned"],
    ["Tajikistan","tajikistan","Central Asia","MBBS","Tajik or Russian","Sep","Medicine (MBBS)|Dentistry|Pharmacy","Planned"],
    ["Turkmenistan","turkmenistan","Central Asia","Bachelor's","Confirm with faculty","Sep","Medicine|Oil & Gas Engineering|Chemical Engineering","Planned"],
    ["Azerbaijan","azerbaijan","South Caucasus","Bachelor's|Master's|MBBS","English or Azerbaijani","Sep","Medicine (MBBS)|Dentistry|Nursing","Consultation"],
    ["United States","united-states","North America","Bachelor's|Master's|PhD","English","Aug|Jan","Computer Science|Electrical & Computer Engineering|Mechanical Engineering","Consultation"],
    ["China","china","East Asia","Bachelor's|Master's|MBBS","English or Chinese","Sep|Mar","Medicine (MBBS)|Mechanical Engineering|Civil Engineering","Consultation"]
  ].map(([name, slug, region, levels, language, starts, courses, status]) => ({ name, slug, region, status, levels: levels.split('|'), language, starts: starts.split('|'), courses: courses.split('|') }));
  const finder = $('#finder'), list = $('#countries'), found = $('#found'); let chosen = '';
  finder.region.insertAdjacentHTML('beforeend', [...new Set(COUNTRIES.map((c) => c.region))].map((r) => `<option>${r}</option>`).join(''));
  const STATUS = { Confirmed: 'Confirmed', Consultation: 'By consultation', Planned: 'Planned, ask for the current position' };
  const and = (l) => (l.length > 1 ? l.slice(0, -1).join(', ') + ' and ' + l[l.length - 1] : l[0]);
  function match() {
    const level = finder.level.value, region = finder.region.value, start = finder.start.value;
    const fit = COUNTRIES.filter((c) => (!level || c.levels.includes(level)) && (!region || c.region === region) && (!start || c.starts.includes(start)));
    if (!fit.some((c) => c.name === chosen)) chosen = '';
    $('.count').textContent = !fit.length ? 'No country fits all three. Try another month, or ask a consultant.' : fit.length === 23 ? 'All 23 countries. Pick one.' : fit.length === 1 ? '1 country fits.' : `${fit.length} countries fit. Pick one.`;
    list.innerHTML = fit.map((c) => `<button type="button" aria-pressed="${c.name === chosen}" data-value="${esc(c.name)}">${esc(c.name)}</button>`).join('');
    const c = COUNTRIES.find((x) => x.name === chosen); found.hidden = !c;
    if (c) {
      found.innerHTML = `<h3>${esc(c.name)}</h3><p>${esc(and(c.levels))}, taught in ${esc(c.language)}. Usual starts: ${esc(and(c.starts))}. Courses include ${esc(and(c.courses))}.</p><p class="small">WOTTT service: ${STATUS[c.status]}</p><div class="row"><a class="btn btn--navy" href="#consult">Ask about ${esc(c.name)}</a><a class="link" href="/study-abroad/${c.slug}/">Read the ${esc(c.name)} guide</a></div>`;
      prefill($('.btn', found), 'Study abroad', [`Destination: ${c.name}.`, level && `Level: ${level}.`, start && `Start: ${start}.`].filter(Boolean).join(' '));
    }
  }
  finder.addEventListener('change', match); finder.addEventListener('submit', (e) => e.preventDefault());
  list.addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return; chosen = b.dataset.value === chosen ? '' : b.dataset.value; match(); $$('button', list).find((x) => x.dataset.value === b.dataset.value)?.focus({ preventScroll: true }); });
  match();

  /* ---- one-tap choices for Umrah and travel ---- */
  $$('[data-picks]').forEach((box) => box.addEventListener('click', (e) => {
    const b = e.target.closest('button'); if (!b) return; $$('button', box).forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    if (box.dataset.picks === 'umrah') prefill($('#ask-umrah'), 'Umrah package', `Umrah for ${b.dataset.value} in Makkah and Madinah.`);
    else { prefill($('#ask-trip'), 'Holiday / tourism', `Holiday to ${b.dataset.value}.`); crowd?.route(b.dataset.value); }
  }));

  /* ---- three people in the crowd who speak ---- */
  const voices = $$('.voices blockquote'), names = document.createElement('div'); names.className = 'names';
  names.innerHTML = voices.map((v) => `<button type="button" class="pin">${esc(v.dataset.who)}</button>`).join(''); $('.voices').before(names);
  const pins = $$('.pin', names), say = (n) => { voices.forEach((v, i) => { v.hidden = i !== n; }); pins.forEach((p, i) => p.setAttribute('aria-pressed', String(i === n))); };
  pins.forEach((p, i) => p.addEventListener('click', () => say(i))); say(0);

  /* ---- the scene ---- */
  const root = document.documentElement, body = document.body, stage = $('#stage'), scenes = $$('.scene'), solid = $('.solid'), foot = $('.wn-footer'), logo = $('.wn-header .wn-brand img'), bar = $('.wn-header');
  const FLOOR = { cap: '#eef7fd', tawaf: '#012647', groups: '#eef7fd', class: '#eef7fd', bubble: '#d9effd' }; let here = null, seen = new Set();
  const wide = () => innerWidth > 1023;
  function watch() {
    const line = innerHeight * (wide() ? 0.55 : 0.66); let next = scenes[0]; for (const s of scenes) if (s.getBoundingClientRect().top < line) next = s;
    if (next !== here) {
      here = next; const form = here.dataset.form, night = here.classList.contains('night'); body.style.setProperty('--cw-floor', FLOOR[form] || '#ffffff'); body.classList.toggle('cw-night', night);
      const src = '/assets/wottt-halo.svg' + (night ? '#compact' : '#day'); if (logo.getAttribute('src') !== src) logo.setAttribute('src', src);
      crowd?.go(form); names.classList.toggle('is-on', form === 'groups' && !!crowd);
      if (!seen.has(form)) { seen.add(form); (window.wotttStats ||= []).push('scene_' + (here.id || form).replace(/\W+/g, '_')); }
    }
    // Nothing is drawn while the video section or the footer covers the whole screen.
    const covers = (el) => { const r = el.getBoundingClientRect(); return r.top <= 0 && r.bottom >= innerHeight; }; crowd?.pause(covers(solid) || covers(foot));
  }
  // The part of the screen that the text leaves free.
  const gap = 28; function rect(w, h) {
    if (!wide()) return { x: 0, y: 0, w, h: innerHeight * 0.47 - bar.offsetHeight };
    const r = $('.say', here || scenes[0]).getBoundingClientRect(); return here?.classList.contains('right') ? { x: 12, y: 0, w: r.left - gap - 12, h } : { x: r.right + gap, y: 0, w: w - r.right - gap - 24, h };
  }
  const SPOTS = [[-0.24, -0.2], [0.25, -0.16], [0.12, 0.27]];
  const label = (clock, f) => { if (here?.dataset.form !== 'groups') return; const on = clock > 1.3; pins.forEach((p, i) => { const [x, y] = wide() ? crowd.at(f.w * SPOTS[i][0], 1.5, f.d * SPOTS[i][1]) : [0, 0]; p.style.transform = wide() ? `translate(${x}px,${y}px) translate(-50%,-100%)` : ''; p.style.opacity = on || !wide() ? 1 : 0; }); };

  addEventListener('scroll', watch, { passive: true }); addEventListener('resize', watch);
  const off = () => { root.classList.add('no3d'); watch(); };
  const test = document.createElement('canvas'); if (navigator.connection?.saveData || !(test.getContext('webgl2') || test.getContext('webgl'))) return off();
  const load = (src) => new Promise((ok, no) => { const s = document.createElement('script'); s.src = src + '?v=crowd1'; s.onload = ok; s.onerror = no; document.head.append(s); });
  watch();
  (async () => {
    try { await Promise.all([load('/crowd/three.min.js'), load('/crowd/world.js'), document.fonts?.load('800 100px Manrope', 'WOTTT')]); await load('/crowd/crowd.js'); } catch { return off(); }
    const small = !wide() || (navigator.hardwareConcurrency || 8) < 4;
    crowd = Crowd.create(stage, { count: 2500, lite: small, rect, you: $('#you'), frame: label }); if (!crowd) return off();
    window.crowd = crowd; here = null; watch(); crowd.route('Dubai');
  })();
})();
