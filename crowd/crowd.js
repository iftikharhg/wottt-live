/* The WOTTT crowd: small 3D people who walk into shapes. The homepage changes shape as you scroll (home.js);
   every other page has one shape at the top (page.js). Needs three.min.js, and world.js for the world map. */
window.Crowd = (() => {
  const TAU = Math.PI * 2, GAP = 0.6; // GAP: distance between neighbours; a person is about 0.4 wide
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  const ease = (x) => (x <= 0 ? 0 : x >= 1 ? 1 : x * x * (3 - 2 * x)), mix = (a, b, t) => a + (b - a) * t;

  /* ---- shapes, drawn on a 1000 x 1000 sheet ---- */
  const poly = (g, pts) => { g.beginPath(); pts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.closePath(); g.fill(); };
  const line = (g, w, pts) => { g.lineWidth = w; g.beginPath(); pts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.stroke(); };
  const disc = (g, x, y, r) => { g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); };
  const cut = (g, f) => { g.save(); g.globalCompositeOperation = 'destination-out'; f(); g.restore(); };
  const box = (g, x, y, w, h, r) => { g.beginPath(); g.roundRect ? g.roundRect(x, y, w, h, r) : g.rect(x, y, w, h); g.fill(); };
  const DRAW = {
    plane(g) { g.translate(500, 500); g.rotate(0.62); g.scale(1.6, 1.6); g.beginPath();
      g.moveTo(0, -285); g.bezierCurveTo(30, -262, 36, -215, 36, -165); g.lineTo(36, -70); g.lineTo(278, 78); g.lineTo(278, 122); g.lineTo(36, 62); g.lineTo(30, 196); g.lineTo(104, 250); g.lineTo(104, 282); g.lineTo(0, 258);
      g.lineTo(-104, 282); g.lineTo(-104, 250); g.lineTo(-30, 196); g.lineTo(-36, 62); g.lineTo(-278, 122); g.lineTo(-278, 78); g.lineTo(-36, -70); g.lineTo(-36, -165); g.bezierCurveTo(-36, -215, -30, -262, 0, -285); g.fill(); },
    cap(g) { poly(g, [[500, 160], [970, 360], [500, 560], [30, 360]]); g.beginPath(); g.moveTo(217, 487); g.lineTo(500, 607); g.lineTo(783, 487); g.lineTo(783, 680); g.bezierCurveTo(700, 803, 300, 803, 217, 680); g.closePath(); g.fill();
      line(g, 28, [[883, 410], [883, 683]]); poly(g, [[883, 667], [937, 842], [830, 842]]); },
    bubble(g) { g.beginPath(); g.ellipse(500, 440, 458, 355, 0, 0, TAU); g.fill(); poly(g, [[158, 640], [75, 930], [425, 770]]); cut(g, () => { line(g, 34, [[275, 340], [725, 340]]); line(g, 34, [[355, 540], [645, 540]]); }); },
    steps(g) { const p = [[105, 640], [300, 400], [500, 610], [700, 370], [895, 560]]; line(g, 26, p); cut(g, () => p.forEach(([x, y]) => disc(g, x, y, 116))); p.forEach(([x, y]) => disc(g, x, y, 92)); },
    pins(g) { for (const [x, y, k] of [[190, 470, 0.8], [500, 420, 1.1], [820, 470, 0.8]]) { disc(g, x, y, 140 * k); poly(g, [[x - 128 * k, y + 56 * k], [x + 128 * k, y + 56 * k], [x, y + 340 * k]]); cut(g, () => disc(g, x, y, 55 * k)); } },
    book(g) { for (const s of [-1, 1]) { g.save(); g.translate(500, 0); g.scale(s, 1); g.beginPath(); g.moveTo(14, 285); g.bezierCurveTo(130, 190, 330, 190, 462, 245); g.lineTo(462, 745); g.bezierCurveTo(330, 690, 130, 690, 14, 785); g.closePath(); g.fill(); cut(g, () => { for (const y of [360, 470, 580]) line(g, 26, [[110, y], [370, y - 26]]); }); g.restore(); } },
    page(g) { poly(g, [[215, 90], [620, 90], [785, 255], [785, 910], [215, 910]]); cut(g, () => { line(g, 22, [[610, 80], [610, 265], [795, 265]]); for (const [y, x] of [[400, 690], [520, 690], [640, 690], [760, 520]]) line(g, 32, [[315, y], [x, y]]); }); },
    calendar(g) { box(g, 130, 190, 740, 690, 60); cut(g, () => { line(g, 26, [[130, 370], [870, 370]]); for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) if (r + c) disc(g, 257 + c * 162, 480 + r * 140, 36); }); line(g, 50, [[320, 110], [320, 260]]); line(g, 50, [[680, 110], [680, 260]]); },
    medal(g) { poly(g, [[300, 80], [470, 80], [560, 420], [440, 470]]); poly(g, [[700, 80], [530, 80], [440, 420], [560, 470]]); disc(g, 500, 650, 265); cut(g, () => { const p = []; for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + (i * TAU) / 10, r = i % 2 ? 72 : 165; p.push([500 + Math.cos(a) * r, 650 + Math.sin(a) * r]); } poly(g, p); }); },
    scales(g) { line(g, 40, [[500, 150], [500, 850]]); line(g, 40, [[290, 860], [710, 860]]); line(g, 34, [[150, 270], [850, 270]]); for (const x of [190, 810]) { line(g, 18, [[x, 280], [x - 125, 560]]); line(g, 18, [[x, 280], [x + 125, 560]]); g.beginPath(); g.arc(x, 560, 165, 0, Math.PI); g.fill(); } },
    heart(g) { g.beginPath(); g.moveTo(500, 880); g.bezierCurveTo(60, 590, 60, 180, 310, 160); g.bezierCurveTo(420, 155, 480, 220, 500, 290); g.bezierCurveTo(520, 220, 580, 155, 690, 160); g.bezierCurveTo(940, 180, 940, 590, 500, 880); g.fill(); cut(g, () => { line(g, 74, [[500, 350], [500, 640]]); line(g, 74, [[355, 495], [645, 495]]); }); },
    suitcase(g) { box(g, 95, 320, 810, 540, 70); g.lineWidth = 48; g.beginPath(); g.moveTo(360, 320); g.lineTo(360, 210); g.lineTo(640, 210); g.lineTo(640, 320); g.stroke(); cut(g, () => { line(g, 30, [[270, 320], [270, 860]]); line(g, 30, [[730, 320], [730, 860]]); }); },
    lock(g) { box(g, 210, 440, 580, 440, 60); g.lineWidth = 78; g.beginPath(); g.arc(500, 400, 180, Math.PI, 0); g.stroke(); line(g, 78, [[320, 400], [320, 470]]); line(g, 78, [[680, 400], [680, 470]]); cut(g, () => { disc(g, 500, 610, 62); line(g, 46, [[500, 620], [500, 760]]); }); },
  };
  const words = (text) => (g) => { const rows = text.toUpperCase().split(' '); let px = 420; g.textAlign = 'center'; g.textBaseline = 'middle'; const font = () => { g.font = `800 ${px}px Manrope, Arial, sans-serif`; }; font();
    px = Math.min(rows.length > 1 ? 400 : 640, (px * 960) / Math.max(...rows.map((r) => g.measureText(r).width))); font(); rows.forEach((r, i) => g.fillText(r, 500, 500 + (i - (rows.length - 1) / 2) * px * 0.9)); };

  /* you: where the red figure stands, on the same sheet. tilt: camera height in degrees. */
  const SPEC = {
    plane: { you: [70, 850], tilt: 56, turn: -0.1 }, cap: { you: [905, 940], tilt: 60, turn: 0.08 }, bubble: { you: [40, 985], tilt: 60, turn: -0.08 }, steps: { you: [105, 830], tilt: 52, turn: 0.05 },
    pins: { you: [500, 900], tilt: 58 }, book: { you: [500, 900], tilt: 58, turn: -0.06 }, page: { you: [860, 960], tilt: 58, turn: 0.1 }, calendar: { you: [257, 480], tilt: 58, turn: -0.06 },
    medal: { you: [820, 900], tilt: 58, turn: -0.08 }, scales: { you: [500, 60], tilt: 60 }, heart: { you: [740, 910], tilt: 60, turn: -0.06 }, suitcase: { you: [500, 930], tilt: 58, turn: 0.08 }, lock: { you: [500, 960], tilt: 58, turn: -0.08 },
  };

  function shapes(N) {
    const rnd = (() => { let s = 7; return () => (s = (s * 16807) % 2147483647) / 2147483647; })(), made = {};
    // Fills a drawing with exactly N evenly spaced people and scales it so that neighbours are GAP apart.
    function fill(draw, you, extra) {
      const c = document.createElement('canvas'); c.width = c.height = 1000; const g = c.getContext('2d', { willReadFrequently: true }); g.fillStyle = g.strokeStyle = '#000'; g.lineJoin = g.lineCap = 'round'; draw(g);
      const px = g.getImageData(0, 0, 1000, 1000).data, on = (x, y) => px[((y | 0) * 1000 + (x | 0)) * 4 + 3] > 120;
      const hex = (d) => { const p = []; let r = 0; for (let y = d / 2; y < 1000; y += d * 0.866, r++) for (let x = ((r % 2) * d) / 2; x < 1000; x += d) if (on(x, y)) p.push([x, y]); return p; };
      let lo = 3, hi = 60; for (let i = 0; i < 16; i++) { const m = (lo + hi) / 2; hex(m).length >= N ? (lo = m) : (hi = m); }
      const p = hex(lo), k = GAP / lo; while (p.length > N) p.splice((rnd() * p.length) | 0, 1); while (p.length < N) p.push(p[(rnd() * p.length) | 0].map((v) => v + (rnd() - 0.5) * lo));
      const at = (x, y) => [(x - 500) * k, (y - 500) * k], j = () => (rnd() - 0.5) * GAP * 0.24;
      return { pts: p.map(([x, y]) => { const [a, b] = at(x, y); return [a + j(), b + j()]; }), at, you: at(...you), ...extra };
    }
    const under = (s) => { const x = s.pts.map((p) => p[0]); s.you = [0, Math.max(...s.pts.map((p) => p[1])) + Math.max(5.4, (Math.max(...x) - Math.min(...x)) * 0.12)]; return s; };
    const special = {
      tawaf() { const p = []; let r = 3.9; while (p.length < N) { const n = Math.floor((TAU * r) / GAP); for (let i = 0; i < n && p.length < N; i++) p.push([r + (rnd() - 0.5) * 0.2, (i / n) * TAU + rnd() * 0.05]); r += GAP; } return { ring: p, pts: p.map(([q, a]) => [q * Math.cos(a), -q * Math.sin(a)]), out: r, you: [r * 0.55, r * 0.6], tilt: 50, night: true, kaaba: true }; },
      groups() { const R = 17.5 * Math.sqrt(N / 2500), p = [], spots = []; for (let k = 0; k < 900 && p.length < N; k++) { let x, z, t = 0; do { const a = rnd() * TAU, r = Math.sqrt(rnd()) * R; x = Math.cos(a) * r; z = Math.sin(a) * r; } while (t++ < 40 && spots.some(([a, b]) => Math.hypot(a - x, b - z) < 1.7)); spots.push([x, z]);
        const n = 5 + ((rnd() * 5) | 0), r = 0.42 + n * 0.045; for (let i = 0; i < n && p.length < N; i++) { const a = (i / n) * TAU + rnd() * 0.3; p.push([x + Math.cos(a) * r, z + Math.sin(a) * r, Math.atan2(-Math.cos(a), -Math.sin(a))]); } }
        return { pts: p, you: [0, 1], clear: 1.4, tilt: 48, turn: 0.18 }; },
      class() { const p = []; let r = 5.2; while (p.length < N) { const span = 2.5, n = Math.floor((span * r) / (GAP * 1.15)); for (let i = 0; i <= n && p.length < N; i++) { const a = -span / 2 + (i / n) * span; if (Math.abs(Math.abs(a) - 0.42) * r < 0.75) continue; p.push([Math.sin(a) * r, Math.cos(a) * r - 9, Math.atan2(-Math.sin(a), -Math.cos(a))]); } r += GAP * 1.45; } return { pts: p, you: [0, -8.4], tilt: 46, turn: -0.12 }; },
      world() { const W = window.CrowdWorld, X = (lon) => 500 + (lon / 360) * 980, Y = (lat) => 500 - ((lat - 16) / 360) * 980 * 1.42;
        const f = fill((g) => { W.land.split('.').forEach((h, y) => { const lat = 90 - (y + 8) * 1.8; if (lat > 73) return; [...h].forEach((c, i) => { const v = parseInt(c, 16); for (let b = 0; b < 4; b++) { const lon = (i * 4 + b) * 1.8 - 180; if (v & (8 >> b) && !(lat > 59 && lon > -58 && lon < -10)) g.fillRect(X(lon), Y(lat), 5.2, 7.3); } }); }); }, [X(W.lahore[1]), Y(W.lahore[0])]);
        return { ...f, geo: (lat, lon) => f.at(X(lon), Y(lat)), clear: 1.5, tilt: 68, world: true }; },
    };
    return (name) => (made[name] ??= (() => { const s = special[name]?.() ?? (name.startsWith('word:') ? under(fill(words(name.slice(5)), [500, 500], { tilt: 58 })) : { ...SPEC[name], ...fill(DRAW[name], SPEC[name].you) });
      let a = 1e9, b = -1e9, c = 1e9, d = -1e9; for (const [x, z] of [...s.pts, s.you]) { a = Math.min(a, x); b = Math.max(b, x); c = Math.min(c, z); d = Math.max(d, z); } return Object.assign(s, { w: b - a + 1, d: d - c + 1, cx: (a + b) / 2, cz: (c + d) / 2 }); })());
  }

  /* ---- one crowd on one canvas ----
     count: how many people. lite: simpler figures, for phones. rect(w, h): the free part of the canvas, in pixels.
     you: the label element. frame(): called after every step, to place other labels with at(x, y, z). */
  function create(canvas, { count = 1400, lite = false, rect = (w, h) => ({ x: 0, y: 0, w, h }), you: tag = null, frame = null } = {}) {
    let renderer; try { renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' }); } catch { document.documentElement.classList.add('no3d'); return null; }
    const N = count, shape = shapes(N), rnd = Math.random, scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(26, 1, 0.5, 600); let dpr = Math.min(devicePixelRatio || 1, lite ? 1.5 : 1.75); renderer.setPixelRatio(dpr);

    const body = new THREE.LatheGeometry((lite ? [[0, 0], [0.17, 0.02], [0.21, 0.52], [0.06, 0.7]] : [[0, 0], [0.15, 0], [0.17, 0.16], [0.2, 0.42], [0.21, 0.54], [0.15, 0.64], [0.055, 0.68], [0.05, 0.72]]).map(([x, y]) => new THREE.Vector2(x, y)), lite ? 6 : 9); body.scale(1, 1, 0.74); body.computeVertexNormals();
    const head = lite ? new THREE.IcosahedronGeometry(0.125, 0) : new THREE.SphereGeometry(0.115, 9, 7); head.translate(0, 0.83, 0);
    const lit = () => new THREE.MeshLambertMaterial({ color: '#fff' }), bodies = new THREE.InstancedMesh(body, lit(), N), heads = new THREE.InstancedMesh(head, lit(), N); heads.instanceMatrix = bodies.instanceMatrix;
    const blur = (() => { const c = document.createElement('canvas'); c.width = 64; c.height = 32; const g = c.getContext('2d'), r = g.createRadialGradient(20, 16, 1, 28, 16, 26); r.addColorStop(0, '#000'); r.addColorStop(0.35, '#0009'); r.addColorStop(1, '#0000'); g.fillStyle = r; g.setTransform(1, 0, 0, 0.62, 0, 6); g.fillRect(0, 0, 64, 40); return new THREE.CanvasTexture(c); })();
    const flat = new THREE.PlaneGeometry(1.05, 0.5); flat.rotateX(-Math.PI / 2); flat.translate(0.33, 0.012, 0); flat.rotateY(0.55);
    const shadows = new THREE.InstancedMesh(flat, new THREE.MeshBasicMaterial({ map: blur, transparent: true, opacity: 0.34, depthWrite: false, color: '#012647' }), N);
    for (const m of [shadows, bodies, heads]) { m.frustumCulled = false; scene.add(m); }
    const M = bodies.instanceMatrix.array, SM = shadows.instanceMatrix.array; for (let i = 0; i < N; i++) SM[i * 16] = SM[i * 16 + 5] = SM[i * 16 + 10] = SM[i * 16 + 15] = M[i * 16 + 15] = 1;
    const colours = (l) => l.map((c) => new THREE.Color(c)), pick = (l) => l[(rnd() * l.length) | 0], tmp = new THREE.Color();
    const day = colours(['#012647', '#012647', '#012647', '#0a3c66', '#0269ab', '#0291ea', '#7cc4f2', '#8fa3b5', '#24425f']), skin = colours(['#8a5a3c', '#a87350', '#c08a63', '#6d4630', '#d2a57f', '#2b1c16']), white = colours(['#ffffff', '#f6f3ec', '#eef3f7']), colD = [], colN = [];
    for (let i = 0; i < N; i++) { colD.push(pick(day)); colN.push(pick(white)); bodies.setColorAt(i, colD[i]); heads.setColorAt(i, pick(skin)); }

    /* the visitor */
    const you = new THREE.Group(), red = new THREE.MeshLambertMaterial({ color: '#e8050c', emissive: '#7a0206' }), redC = new THREE.Color('#e8050c'), glow = new THREE.Color('#7a0206'), none = new THREE.Color('#000');
    you.add(new THREE.Mesh(body, red), new THREE.Mesh(head, new THREE.MeshLambertMaterial({ color: '#c08a63' })), new THREE.Mesh(flat, shadows.material));
    const ring = new THREE.Mesh(new THREE.RingGeometry(0.42, 0.5, 40).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: '#e8050c', transparent: true })); ring.position.y = 0.02; you.add(ring); scene.add(you); const Y = { x: -17, z: 17, fx: -17, fz: 17, r: 0, s: 2.3 };

    /* the Kaaba, standing still at the centre of the circles; nothing passes over it */
    let kaaba = null; const buildKaaba = () => { kaaba = new THREE.Group(); const m = (c) => new THREE.MeshLambertMaterial({ color: c }), put = (w, h, d, c, x, y, z) => { const o = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m(c)); o.position.set(x, y, z); kaaba.add(o); };
      put(3.5, 4, 3, '#15171a', 0, 2.15, 0); put(3.54, 0.34, 3.04, '#c9a24a', 0, 3.1, 0); put(3.8, 0.3, 3.3, '#d9dde0', 0, 0.15, 0); put(0.62, 1.15, 0.05, '#c9a24a', 0.75, 1.45, 1.52); kaaba.rotation.y = 0.5; scene.add(kaaba); };
    /* routes from Lahore */
    let routes = null; const cool = new THREE.MeshBasicMaterial({ color: '#0269ab' }), hotM = new THREE.MeshBasicMaterial({ color: '#e8050c' }); let hot = '';
    const buildRoutes = (f) => { routes = new THREE.Group(); const [lx, lz] = f.you; for (const [name, lat, lon] of window.CrowdWorld.places) { const [x, z] = f.geo(lat, lon), d = Math.hypot(x - lx, z - lz), c = new THREE.QuadraticBezierCurve3(new THREE.Vector3(lx, 0.9, lz), new THREE.Vector3((x + lx) / 2, 1.4 + d * 0.42, (z + lz) / 2), new THREE.Vector3(x, 0.3, z)); const m = new THREE.Mesh(new THREE.TubeGeometry(c, 40, f.w * 0.0013, 5), cool); m.name = name; m.userData.n = m.geometry.index.count; routes.add(m); } scene.add(routes); };

    scene.add(new THREE.HemisphereLight('#ffffff', '#9fc3dd', 2.1)); const sun = new THREE.DirectionalLight('#ffffff', 2.2); sun.position.set(-9, 14, 5); scene.add(sun);

    /* walking */
    const P = new Float32Array(N * 2), A = new Float32Array(N * 2), B = new Float32Array(N * 2), T = new Float32Array(N * 3), push = new Float32Array(N * 2), face = new Float32Array(N), orbit = new Float32Array(N * 2), aim = new Float32Array(N);
    for (let i = 0; i < N; i++) T[i * 3 + 2] = rnd() * TAU;
    let now = null, name = '', clock = 0, night = 0, painted = null, W = 1, H = 1, ending = 0; const cam = {}, spot = {};
    // People are matched to places in the same order across the floor, so they flow instead of colliding.
    const order = (get) => { const id = [...Array(N).keys()].sort((a, b) => get(a, 0) - get(b, 0)), o = [], s = Math.max(20, Math.round(Math.sqrt(N))); for (let k = 0; k < N; k += s) o.push(...id.slice(k, k + s).sort((a, b) => get(a, 1) - get(b, 1))); return o; };
    function go(next) {
      if (next === name) return; const f = shape(next), first = !now; name = next; now = f; clock = 0; ending = 0;
      if (f.kaaba && !kaaba) buildKaaba(); if (f.world && !routes) buildRoutes(f);
      if (first) { f.pts.forEach(([x, z], i) => { const a = Math.atan2(z - f.cz, x - f.cx) + (rnd() - 0.5) * 0.9, r = f.w * (0.5 + rnd() * 0.5); P[i * 2] = f.cx + Math.cos(a) * r; P[i * 2 + 1] = f.cz + Math.sin(a) * r; }); Y.x = f.cx - f.w * 0.6; Y.z = f.cz + f.d * 0.7; night = f.night ? 1 : 0; Object.assign(cam, target(f)); Object.assign(spot, rect(W, H)); }
      const from = order((i, k) => P[i * 2 + k]), to = order((i, k) => f.pts[i][k]);
      for (let n = 0; n < N; n++) { const i = from[n], j = to[n]; let [x, z, a] = f.pts[j];
        if (f.clear) { const dx = x - f.you[0], dz = z - f.you[1], d = Math.hypot(dx, dz) || 1; if (d < f.clear) { x = f.you[0] + (dx / d) * (f.clear + d * 0.25); z = f.you[1] + (dz / d) * (f.clear + d * 0.25); } }
        A[i * 2] = P[i * 2]; A[i * 2 + 1] = P[i * 2 + 1]; B[i * 2] = x; B[i * 2 + 1] = z; aim[i] = a ?? 0; if (f.ring) { orbit[i * 2] = f.ring[j][0]; orbit[i * 2 + 1] = f.ring[j][1]; }
        const d = Math.hypot(x - P[i * 2], z - P[i * 2 + 1]); T[i * 3] = rnd() * 0.5; T[i * 3 + 1] = (first ? 1.8 : 1.25) + Math.min(1.5, d * 0.05) + rnd() * 0.35; ending = Math.max(ending, T[i * 3] + T[i * 3 + 1]); }
      Y.fx = Y.x; Y.fz = Y.z; if (calm.matches || frozen) clock = 99; wake();
    }
    const target = (f) => ({ w: f.w, d: f.d, cx: f.cx, cz: f.cz, tilt: f.tilt ?? 56, turn: f.turn ?? 0 });

    const mouse = { x: 0, y: 0, on: false, fx: 1e4, fz: 1e4 }, ray = new THREE.Raycaster(), floor = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0), hit = new THREE.Vector3(), v = new THREE.Vector3();
    if (matchMedia('(hover: hover)').matches) { addEventListener('pointermove', (e) => { const r = canvas.getBoundingClientRect(); mouse.x = ((e.clientX - r.left) / r.width) * 2 - 1; mouse.y = 1 - ((e.clientY - r.top) / r.height) * 2; mouse.on = Math.abs(mouse.x) < 1 && Math.abs(mouse.y) < 1; mouse.t = performance.now(); }, { passive: true }); document.addEventListener('pointerleave', () => { mouse.on = false; }); }
    const at = (x, y, z) => { v.set(x, y, z).project(camera); return [((v.x + 1) / 2) * W, ((1 - v.y) / 2) * H]; };

    let frozen = false; // set on very slow devices: shapes change without walking
    function step(t, dt) {
      clock += dt; const f = now, still = calm.matches || frozen, k = still ? 1 : 1 - Math.exp(-dt * 2.6);
      night += ((f.night ? 1 : 0) - night) * k; shadows.material.opacity = mix(0.34, 0.5, night); shadows.material.color.set(night > 0.5 ? '#000814' : '#012647');
      if ((night > 0.004 && night < 0.996) || painted !== name) { for (let i = 0; i < N; i++) bodies.setColorAt(i, tmp.copy(colD[i]).lerp(colN[i], night)); bodies.instanceColor.needsUpdate = true; if (night < 0.004 || night > 0.996) painted = name; }
      mouse.fx = 1e4; if (mouse.on && !f.ring && !still) { ray.setFromCamera(mouse, camera); if (ray.ray.intersectPlane(floor, hit)) { mouse.fx = hit.x; mouse.fz = hit.z; } }
      const reach = Math.max(2.4, cam.w * 0.075), reach2 = reach * reach;
      for (let i = 0; i < N; i++) {
        const q = ease((clock - T[i * 3]) / T[i * 3 + 1]); let bx = B[i * 2], bz = B[i * 2 + 1];
        if (f.ring) { const r = orbit[i * 2]; if (!still) orbit[i * 2 + 1] += (dt * 0.62) / r; bx = r * Math.cos(orbit[i * 2 + 1]); bz = -r * Math.sin(orbit[i * 2 + 1]); }
        let x = mix(A[i * 2], bx, q), z = mix(A[i * 2 + 1], bz, q); const vx = x - P[i * 2], vz = z - P[i * 2 + 1]; P[i * 2] = x; P[i * 2 + 1] = z;
        const dx = x - mouse.fx, dz = z - mouse.fz, d2 = dx * dx + dz * dz; let wx = 0, wz = 0; if (d2 < reach2) { const d = Math.sqrt(d2) || 0.01, s = (1 - d / reach) * reach * 0.6; wx = (dx / d) * s; wz = (dz / d) * s; }
        const g = Math.min(1, dt * 7); push[i * 2] += (wx - push[i * 2]) * g; push[i * 2 + 1] += (wz - push[i * 2 + 1]) * g;
        const moving = Math.hypot(vx, vz) > 0.25 * dt, want = moving ? Math.atan2(vx, vz) : aim[i]; let da = want - face[i]; da = Math.atan2(Math.sin(da), Math.cos(da)); face[i] += da * (still ? 1 : Math.min(1, dt * 8));
        const c = Math.cos(face[i]), s = Math.sin(face[i]), o = i * 16; x += push[i * 2]; z += push[i * 2 + 1];
        M[o] = c; M[o + 2] = -s; M[o + 5] = 1; M[o + 8] = s; M[o + 10] = c; M[o + 12] = x; M[o + 13] = moving && !still ? Math.abs(Math.sin(t * 9 + T[i * 3 + 2])) * 0.07 : 0; M[o + 14] = z; SM[o + 12] = x; SM[o + 14] = z;
      }
      bodies.instanceMatrix.needsUpdate = shadows.instanceMatrix.needsUpdate = true;

      let [yx, yz] = f.you; if (f.ring) { const a = 5.3 + (still ? 0 : t * 0.045), r = f.out * 0.82; yx = r * Math.cos(a); yz = -r * Math.sin(a); }
      const yq = ease((clock - 0.2) / 2.3), px = Y.x, pz = Y.z; Y.x = mix(Y.fx, yx, yq); Y.z = mix(Y.fz, yz, yq); const walk = Math.hypot(Y.x - px, Y.z - pz) > dt * 0.3; if (walk) Y.r = Math.atan2(Y.x - px, Y.z - pz); else Y.r *= still ? 0 : 0.94;
      you.position.set(Y.x, walk && !still ? Math.abs(Math.sin(t * 8)) * 0.12 : 0, Y.z); you.rotation.y = Y.r; Y.s = mix(Y.s, f.ring ? 1.9 : Math.max(1.9, f.w / 15), k); you.scale.setScalar(Y.s);
      const pulse = still ? 0.2 : (t * 0.6) % 1; ring.scale.setScalar(1 + pulse * 1.3); ring.material.opacity = (1 - pulse) * 0.9; ring.visible = night < 0.5; red.color.copy(redC).lerp(white[0], night); red.emissive.copy(glow).lerp(none, night);
      if (kaaba) { const q = f.kaaba ? ease((clock - 0.5) / 1.6) : 1 - ease(clock / 0.5); kaaba.visible = q > 0.01; kaaba.position.y = (1 - q) * -4.6; }
      if (routes) { routes.visible = !!f.world; if (f.world) routes.children.forEach((r, i) => { r.geometry.setDrawRange(0, Math.floor((r.userData.n * ease((clock - 1.6 - i * 0.05) / 1.3)) / 30) * 30); r.material = r.name === hot ? hotM : cool; r.renderOrder = r.name === hot ? 1 : 0; }); }

      const goal = target(f), want = rect(W, H); for (const n in goal) cam[n] += (goal[n] - cam[n]) * k; for (const n in want) spot[n] += (want[n] - spot[n]) * k;
      const el = (cam.tilt * Math.PI) / 180, az = cam.turn + (still ? 0 : Math.sin(t * 0.13) * 0.05 + (mouse.on ? mouse.x * 0.03 : 0)), unit = Math.min((spot.w * 0.9) / cam.w, (spot.h * 0.9) / (cam.d * Math.sin(el) + 2.4)), dist = H / unit / (2 * Math.tan((camera.fov * Math.PI) / 360));
      camera.position.set(cam.cx + Math.sin(az) * Math.cos(el) * dist, Math.sin(el) * dist, cam.cz + Math.cos(az) * Math.cos(el) * dist); camera.lookAt(cam.cx, 0, cam.cz);
      camera.setViewOffset(W, H, W / 2 - spot.x - spot.w / 2, H / 2 - spot.y - spot.h / 2, W, H); camera.updateMatrixWorld();
      if (tag) { const [a, b] = at(Y.x, Y.s * 1.13, Y.z); tag.style.transform = `translate(${Math.min(W - 32, Math.max(32, a))}px,${b}px) translate(-50%,-100%)`; tag.classList.toggle('is-night', night > 0.5); tag.classList.add('is-on'); }
      frame?.(clock, f);
    }

    /* drawing: full speed while people walk, half speed when they stand, nothing when out of sight */
    let last = 0, t = 0, seen = true, paused = false, due = 0, odd = 0, slow = 0, total = 0; const wake = () => { due = 4; };
    const size = () => { const r = canvas.getBoundingClientRect(); if (!r.width || !r.height) return; W = r.width; H = r.height; renderer.setSize(W, H, false); camera.aspect = W / H; camera.updateProjectionMatrix(); wake(); };
    new ResizeObserver(size).observe(canvas); new IntersectionObserver((e) => { seen = e[e.length - 1].isIntersecting; wake(); }).observe(canvas); calm.addEventListener('change', wake);
    const loop = (ms) => { requestAnimationFrame(loop); const real = (ms - last) / 1000, dt = Math.min(0.05, real); if (document.hidden || !seen || paused || !now) { last = ms; return; }
      if (calm.matches || frozen) { last = ms; if (due-- <= 0) { due = 0; return; } }
      else if (clock > ending + 0.4 && !now.ring && ms - (mouse.t || 0) > 900 && (odd ^= 1)) return;
      last = ms; t += dt; step(t, dt); renderer.render(scene, camera); if (!canvas.classList.contains('is-on')) canvas.classList.add('is-on');
      // A slow phone first gets fewer pixels, then shapes without walking.
      if (!calm.matches && !frozen && real < 0.5) { total += real; if (++slow === 45) { const avg = total / 45; if (avg > 0.045) { if (dpr > 1) { dpr = 1; renderer.setPixelRatio(1); size(); } else if (avg > 0.09) { frozen = true; clock = 99; wake(); } } slow = total = 0; } } };
    size(); requestAnimationFrame(loop);
    return { go, at, wake, step, pause: (p) => { if (paused !== p) { paused = p; wake(); } }, route: (n) => { hot = n; wake(); }, shape, renderer, scene, camera };
  }
  return { create, ease };
})();
