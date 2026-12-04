/* 3D глобус: Қазақстан және үш жүздің аумағы (Three.js r128) */
window.ZHUZ_POLY = {
  /* шамамен, XVIII ғасырдағы көшіп-қону аймақтары [бойлық, ендік] */
  kishi: [[44, 53], [61.5, 54], [61.5, 47.2], [62.8, 46.3], [64.4, 44.9], [64.4, 39], [44, 39]],
  orta: [[61.5, 56], [89, 56], [89, 47.8], [82, 46.4], [79.5, 46.6], [74, 46.9], [70, 45.3], [64.4, 44.9], [62.8, 46.3], [61.5, 47.2]],
  uly: [[64.4, 44.9], [70, 45.3], [74, 46.9], [79.5, 46.6], [82, 46.4], [89, 47.8], [89, 39], [64.4, 39]]
};
window.makeZhuzGlobe = function (host, opts = {}) {
  if (!window.THREE) return null;
  const T = THREE, D = Math.PI / 180, R = 1;
  const COL = opts.colors || { uly: 0xe23a24, orta: 0xf78c14, kishi: 0x1e8cf0 };
  const NAMES = opts.names || { uly: "ҰЛЫ ЖҮЗ", orta: "ОРТА ЖҮЗ", kishi: "КІШІ ЖҮЗ" };
  const renderer = new T.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(2, devicePixelRatio || 1));
  host.appendChild(renderer.domElement);
  const scene = new T.Scene();
  const cam = new T.PerspectiveCamera(opts.fov || 32, 1, .1, 100);
  const world = new T.Group(); scene.add(world);
  scene.add(new T.AmbientLight(0xffffff, 1.0));
  const dl = new T.DirectionalLight(0xffffff, .55); dl.position.set(-3, 3, 5); scene.add(dl);
  const v3 = (lat, lon, r = R) => { const p = (90 - lat) * D, t = (lon + 180) * D; return new T.Vector3(-r * Math.sin(p) * Math.cos(t), r * Math.cos(p), r * Math.sin(p) * Math.sin(t)); };
  const toLL = v => { const n = v.clone().normalize(); const lat = 90 - Math.acos(n.y) / D; let lon = Math.atan2(n.z, -n.x) / D - 180; if (lon < -180) lon += 360; return [lon, lat]; };

  const core = new T.Mesh(new T.SphereGeometry(R * .985, 64, 64), new T.MeshPhongMaterial({ color: opts.core || 0xd3e9ff, shininess: opts.shine || 90, specular: opts.spec ?? 0xffffff, transparent: true, opacity: .95 }));
  world.add(core);
  const atm = document.createElement("canvas"); atm.width = atm.height = 256; const ag = atm.getContext("2d");
  const gr = ag.createRadialGradient(128, 128, 80, 128, 128, 128); gr.addColorStop(0, "rgba(120,200,255,0)"); gr.addColorStop(.75, opts.halo || "rgba(120,200,255,.35)"); gr.addColorStop(1, "rgba(120,200,255,0)");
  ag.fillStyle = gr; ag.fillRect(0, 0, 256, 256);
  const halo = new T.Sprite(new T.SpriteMaterial({ map: new T.CanvasTexture(atm), depthWrite: false })); halo.scale.set(opts.haloS || 3.1, opts.haloS || 3.1, 1); scene.add(halo);
  const dc = document.createElement("canvas"); dc.width = dc.height = 64; const dg = dc.getContext("2d");
  dg.beginPath(); dg.arc(32, 32, 28, 0, 7); dg.fillStyle = "#fff"; dg.fill(); const dotTex = new T.CanvasTexture(dc);
  const N = 6000, wp = [];
  for (let i = 0; i < N; i++) { const y = 1 - (i / (N - 1)) * 2, r = Math.sqrt(1 - y * y), th = i * 2.39996; wp.push(Math.cos(th) * r * R * 1.002, y * R * 1.002, Math.sin(th) * r * R * 1.002); }
  const wg = new T.BufferGeometry(); wg.setAttribute("position", new T.Float32BufferAttribute(wp, 3));
  world.add(new T.Points(wg, new T.PointsMaterial({ size: .018, map: dotTex, color: opts.dot || 0x6f9fd6, transparent: true, opacity: .6, depthWrite: false, alphaTest: .3 })));

  const inPoly = (P, x, y) => { let c = false; for (let i = 0, j = P.length - 1; i < P.length; j = i++) { const [xi, yi] = P[i], [xj, yj] = P[j]; if ((yi > y) !== (yj > y) && x < (xj - xi) * (y - yi) / (yj - yi) + xi) c = !c; } return c; };
  const KZ = opts.kz || [];
  const zOf = (lo, la) => Object.keys(ZHUZ_POLY).find(k => inPoly(ZHUZ_POLY[k], lo, la)) || null;
  const BASE = opts.base || [.12, .55, .94]; const kp = [], kc = [], kz = [];
  for (let la = 40.6; la < 55.6; la += .38) for (let lo = 46.4; lo < 87.5; lo += .5) if (inPoly(KZ, lo, la)) { const v = v3(la, lo, R * 1.012); kp.push(v.x, v.y, v.z); kc.push(...BASE); kz.push(zOf(lo, la)); }
  const kg = new T.BufferGeometry(); kg.setAttribute("position", new T.Float32BufferAttribute(kp, 3)); kg.setAttribute("color", new T.Float32BufferAttribute(kc, 3));
  world.add(new T.Points(kg, new T.PointsMaterial({ size: .026, map: dotTex, vertexColors: true, transparent: true, depthWrite: false, alphaTest: .3 })));
  const ol = KZ.map(([lo, la]) => v3(la, lo, R * 1.014)); ol.push(ol[0]);
  world.add(new T.Line(new T.BufferGeometry().setFromPoints(ol), new T.LineBasicMaterial({ color: opts.line || 0x0b2545, transparent: true, opacity: .9 })));

  function label(text, color = "#152042", bg = "rgba(255,255,255,.92)", fs = 44) {
    const c = document.createElement("canvas"), g = c.getContext("2d"); g.font = `800 ${fs}px Montserrat, Inter, sans-serif`;
    const w = g.measureText(text).width + 40; c.width = w; c.height = fs + 30; g.font = `800 ${fs}px Montserrat, Inter, sans-serif`;
    g.fillStyle = bg; const r = 22; g.beginPath(); g.moveTo(r, 0); g.arcTo(w, 0, w, c.height, r); g.arcTo(w, c.height, 0, c.height, r); g.arcTo(0, c.height, 0, 0, r); g.arcTo(0, 0, w, 0, r); g.fill();
    g.fillStyle = color; g.textBaseline = "middle"; g.fillText(text, 20, c.height / 2 + 2);
    const s = new T.Sprite(new T.SpriteMaterial({ map: new T.CanvasTexture(c), depthTest: false, transparent: true })); const k = opts.lk || .00055; s.scale.set(w * k, c.height * k, 1); s.renderOrder = 10; return s;
  }
  const kzl = label("ҚАЗАҚСТАН", "#ffffff", opts.kzBg || "rgba(11,37,69,.92)"); kzl.position.copy(v3(48, 67, R * 1.09)); world.add(kzl); const ctry = [];
  ["Ресей:57.5:62", "Қытай:43:91", "Өзбекстан:39.5:63", "Қырғызстан:41:75.5", "Түрікменстан:38.5:56"].forEach(s => { const [n, la, lo] = s.split(":"); const l = label(n, "#152042", "rgba(255,255,255,.85)", 32); l.position.copy(v3(+la, +lo, R * 1.05)); world.add(l); ctry.push(l); });
  const cities = [];
  [["Түркістан", 43.3, 68.25], ["Тараз", 42.9, 71.4], ["Алматы", 43.25, 76.9], ["Қарағанды", 49.8, 73.1], ["Семей", 50.4, 80.25], ["Қостанай", 53.2, 63.6], ["Орал", 51.2, 51.4], ["Атырау", 47.1, 51.9], ["Ақтөбе", 50.3, 57.2]].forEach(([n, la, lo]) => {
    const l = label("● " + n, "#152042", "rgba(255,255,255,.8)", 26); l.position.copy(v3(la, lo, R * 1.03)); l.material.opacity = 0; world.add(l); cities.push(l);
  });
  const zl = {}, ZPOS = { uly: [44.2, 74], orta: [49.3, 71.5], kishi: [48.3, 55] };
  for (const k in ZPOS) { const l = label(NAMES[k], "#ffffff", "#" + COL[k].toString(16).padStart(6, "0"), 40); l.position.copy(v3(...ZPOS[k], R * 1.07)); l.material.opacity = 0; world.add(l); zl[k] = l; }

  const on = { uly: 0, orta: 0, kishi: 0 }, tgt = { uly: 0, orta: 0, kishi: 0 }; let sel = null, zoom = 0, zoomT = 0;
  const c0 = v3(47.5, 67).normalize();
  const D0 = opts.dist || 4.1, D1 = opts.near || 2.35;
  let drag = null, userY = 0, userX = 0, moved = 0;
  host.addEventListener("pointerdown", e => { drag = { x: e.clientX, y: e.clientY, uy: userY, ux: userX }; moved = 0; });
  addEventListener("pointerup", e => { if (drag && moved < 6 && host.contains(e.target)) pick(e); drag = null; });
  addEventListener("pointermove", e => { if (!drag) return; moved = Math.hypot(e.clientX - drag.x, e.clientY - drag.y); userY = drag.uy + (e.clientX - drag.x) * .006; userX = Math.max(-.8, Math.min(.8, drag.ux + (e.clientY - drag.y) * .004)); });
  const ray = new T.Raycaster(), mp = new T.Vector2();
  function pick(e) {
    const r = renderer.domElement.getBoundingClientRect(); mp.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
    ray.setFromCamera(mp, cam); const hit = ray.intersectObject(core)[0];
    let z = null;
    if (hit) { const p = world.worldToLocal(hit.point.clone()); const [lo, la] = toLL(p); if (inPoly(KZ, lo, la)) z = zOf(lo, la); }
    opts.onPick && opts.onPick(z);
  }
  function show(k, s = true) { zoomT = 1; if (k === "all") { Object.keys(tgt).forEach(x => tgt[x] = 1); sel = null; } else { tgt[k] = 1; if (s) sel = k; } }
  function clear() { Object.keys(tgt).forEach(x => tgt[x] = 0); sel = null; zoomT = 0; }
  function resize() { const w = host.clientWidth, h = host.clientHeight; if (!w || !h) return; renderer.setSize(w, h, false); renderer.domElement.style.width = w + "px"; renderer.domElement.style.height = h + "px"; cam.aspect = w / h; cam.updateProjectionMatrix(); }
  new ResizeObserver(resize).observe(host); resize();
  const col = kg.attributes.color, rgb = k => [(COL[k] >> 16 & 255) / 255, (COL[k] >> 8 & 255) / 255, (COL[k] & 255) / 255];
  const RGB = { uly: rgb("uly"), orta: rgb("orta"), kishi: rgb("kishi") };
  function frame(t) {
    requestAnimationFrame(frame);
    if (opts.isActive && !opts.isActive()) return;
    const tt = t / 1000;
    zoom += (zoomT - zoom) * .05;
    for (const k in on) { on[k] += (tgt[k] - on[k]) * .06; zl[k].material.opacity = on[k]; }
    cities.forEach(c => c.material.opacity = zoom * .95); kzl.material.opacity = 1 - zoom; ctry.forEach(c => c.material.opacity = 1 - zoom * .6);
    const sway = (opts.sway ?? .12) * (1 - zoom);
    world.rotation.y = Math.sin(tt * .25) * sway + userY;
    world.rotation.x = Math.sin(tt * .18) * .03 * (1 - zoom) + userX;
    cam.position.copy(c0.clone().multiplyScalar(D0 + (D1 - D0) * zoom)); cam.lookAt(0, 0, 0);
    for (let i = 0; i < kz.length; i++) {
      const k = kz[i]; const a = k ? on[k] : 0; const pulse = k && sel === k ? .82 + .18 * Math.sin(tt * 3 + i * .3) : 1; const c = k ? RGB[k] : BASE;
      col.setXYZ(i, (BASE[0] + (c[0] - BASE[0]) * a) * pulse, (BASE[1] + (c[1] - BASE[1]) * a) * pulse, (BASE[2] + (c[2] - BASE[2]) * a) * pulse);
    }
    col.needsUpdate = true;
    renderer.render(scene, cam);
  }
  requestAnimationFrame(frame);
  return { show, clear };
};
