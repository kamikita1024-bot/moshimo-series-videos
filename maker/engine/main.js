// 演出：カットごとに舞台・キャラ・カメラを組み立て、1コマずつ描く
let R3, SCENE, CAMERA, TL, CUR = -1, ACTORS = {}, LIGHTS = {};
const W = 1080, H = 1920;
const RS = window.RENDER_SCALE || 0.75; // 3Dは小さめに描いて画面いっぱいに広げる（速さのため）

function setup(tl) {
  TL = tl;
  R3 = new THREE.WebGLRenderer({ canvas: document.getElementById('c'), antialias: true, preserveDrawingBuffer: true });
  R3.setSize(W * RS, H * RS, false); R3.setPixelRatio(1);
  R3.shadowMap.enabled = true; R3.shadowMap.type = THREE.PCFSoftShadowMap;
  R3.outputColorSpace = THREE.SRGBColorSpace;
  CAMERA = new THREE.PerspectiveCamera(36, W / H, 0.1, 200);
  ovInit(tl.channelName, tl.epLabel);
}

function lightsFor(scene, tone) {
  const T = {
    day: ['#ffffff', '#8fa088', 1.25, '#fff4e0', 1.6, [5, 10, 7]],
    indoor: ['#ffffff', '#a09080', 1.45, '#fff8ee', 1.1, [3, 9, 6]],
    studio: ['#f0f4ff', '#506080', 1.5, '#ffffff', 1.3, [2, 9, 8]],
    sunset: ['#ffd0a0', '#7a4a3a', 1.1, '#ff9a50', 1.6, [-8, 5, 4]],
    night: ['#a9b8e8', '#4a5470', 1.6, '#d0dcff', 1.25, [-2, 9, 8]],
    red: ['#ffb0a0', '#803030', 1.1, '#ff8060', 1.3, [4, 9, 6]],
  }[tone] || null;
  const [sk, gr, hi, dc, di, dp] = T || ['#fff', '#888', 1.2, '#fff', 1.4, [5, 10, 7]];
  const hemi = new THREE.HemisphereLight(sk, gr, hi); scene.add(hemi);
  const d = new THREE.DirectionalLight(dc, di); d.position.set(...dp); d.castShadow = true;
  d.shadow.mapSize.set(1024, 1024); const sc = d.shadow.camera; sc.left = -12; sc.right = 12; sc.top = 12; sc.bottom = -12; sc.near = 0.5; sc.far = 40; d.shadow.bias = -0.0008; d.shadow.radius = 4;
  scene.add(d);
  return { hemi, d };
}

function buildShot(i) {
  const shot = TL.shots[i];
  const set = SETS[shot.set] || SETS.plain;
  SCENE = new THREE.Scene();
  const tone = shot.tone || set.tone;
  SCENE.background = new THREE.Color(shot.sky || set.sky);
  SCENE.fog = new THREE.Fog(SCENE.background, 22, 70);
  LIGHTS = lightsFor(SCENE, tone);
  const g = new THREE.Group(); SCENE.add(g); set.build(g);
  (shot.props || []).forEach(p => { const m = PROPS[p.type](g, p); m.position.set(p.x || 0, p.y || 0, p.z || 0); if (p.ry) m.rotation.y = p.ry; if (p.rx) m.rotation.x = p.rx; if (p.rz) m.rotation.z = p.rz; if (p.s) m.scale.setScalar(p.s); m.userData.spin = p.spin; m.userData.bob = p.bob; m.userData.fly = p.fly; m.userData.base = m.position.clone(); SCENE.userData.props = (SCENE.userData.props || []).concat([m]); });
  ACTORS = {};
  (shot.actors || []).forEach((sa, k) => {
    const c = TL.cast[sa.id]; if (!c) return;
    const a = c.animal ? makeAnimal(c.animal) : makeHuman(c.model);
    if (sa.scale) a.root.scale.multiplyScalar(sa.scale);
    a.root.position.set(sa.x || 0, sa.y || 0, sa.z || 0);
    a.root.rotation.y = (sa.ry || 0) * Math.PI / 180;
    if (sa.item) a.setItem(sa.item, 1); if (sa.item2) a.setItem(sa.item2, 0);
    a.spec = sa; a.phase = k * 1.37;
    a.baseScale = a.root.scale.x;
    SCENE.add(a.root); ACTORS[ACTORS[sa.id] ? sa.id + '#' + k : sa.id] = a;
  });
  ovSetShot(shot, TL.cast);
}

function camFor(shot, lt) {
  const cam = shot.cam || { mode: 'wide' };
  const set = SETS[shot.set] || {};
  const prog = clamp01(lt / shot.dur);
  const push = 1 - (cam.push === undefined ? 0.06 : cam.push) * ease(prog);
  let pos, look;
  if (cam.mode === 'custom') { pos = new THREE.Vector3(...cam.pos); look = new THREE.Vector3(...cam.look); const dir = pos.clone().sub(look); pos = look.clone().add(dir.multiplyScalar(push)); }
  else if ((cam.mode === 'mid' || cam.mode === 'close' || cam.mode === 'full') && ACTORS[cam.on]) {
    const a = ACTORS[cam.on]; const h = a.height * a.root.scale.y;
    const ap = a.root.position;
    const k = cam.mode === 'close' ? 1.75 : cam.mode === 'mid' ? 2.6 : 3.9;
    const ty = cam.mode === 'close' ? h * 0.72 : cam.mode === 'mid' ? h * 0.6 : h * 0.48;
    look = new THREE.Vector3(ap.x + (cam.dx || 0), (cam.ly !== undefined ? cam.ly : ty + (cam.dy || 0)), ap.z);
    const dist = Math.max(2.2, h * k) * (cam.zoom || 1) * push;
    const ang = (cam.angle || 0) * Math.PI / 180;
    pos = new THREE.Vector3(look.x + Math.sin(ang) * dist, look.y + (cam.up !== undefined ? cam.up : h * 0.12), look.z + Math.cos(ang) * dist);
  } else if (cam.mode === 'two' && ACTORS[cam.on] && ACTORS[cam.on2]) {
    const a = ACTORS[cam.on].root.position, b = ACTORS[cam.on2].root.position;
    const h = Math.max(ACTORS[cam.on].height * ACTORS[cam.on].root.scale.y, ACTORS[cam.on2].height * ACTORS[cam.on2].root.scale.y);
    look = new THREE.Vector3((a.x + b.x) / 2, h * 0.62, (a.z + b.z) / 2);
    const dist = (Math.abs(a.x - b.x) * 2.6 + h * 1.7) * push * (cam.zoom || 1);
    pos = new THREE.Vector3(look.x, look.y + h * 0.15, look.z + dist);
  } else {
    const z = cam.z || 10.5, y = cam.y || 2.6;
    look = new THREE.Vector3(cam.x || 0, cam.ly || 1.35, 0);
    pos = new THREE.Vector3(cam.x || 0, y, z * push);
  }
  if (cam.pan) { pos.x += cam.pan * (prog - 0.5); look.x += cam.pan * (prog - 0.5); }
  if (cam.tilt) { look.y += cam.tilt * (prog - 0.5); }
  if (shot.shake) { const s = Math.max(0, 1 - lt / (shot.shakeDur || 0.8)) * 0.12; pos.x += Math.sin(lt * 60) * s; pos.y += Math.cos(lt * 53) * s; }
  CAMERA.position.copy(pos); CAMERA.lookAt(look);
}

function renderFrame(f) {
  const T = f / TL.fps;
  let i = TL.shots.findIndex(s => T >= s.start && T < s.start + s.dur);
  if (i < 0) i = TL.shots.length - 1;
  if (i !== CUR) { buildShot(i); CUR = i; }
  const shot = TL.shots[i]; const lt = T - shot.start;
  for (const id in ACTORS) {
    const a = ACTORS[id], sa = a.spec;
    const talking = shot.say && shot.say.who === id && !shot.say.inner && lt >= shot.say.offset && lt <= shot.say.offset + shot.say.dur;
    let anim = sa.anim, expr = sa.expr;
    if (sa.then && lt > sa.then.at) { anim = sa.then.anim || anim; expr = sa.then.expr || expr; }
    if (sa.from && sa.to) {
      const k = sa.moveDur ? clamp01((lt - (sa.moveAt || 0)) / sa.moveDur) : clamp01(lt / shot.dur);
      const kk = sa.linear ? k : ease(k);
      a.root.position.x = sa.from[0] + (sa.to[0] - sa.from[0]) * kk;
      a.root.position.z = (sa.from[1] || 0) + ((sa.to[1] || 0) - (sa.from[1] || 0)) * kk;
      if (sa.from[2] !== undefined) a.root.position.y = sa.from[2] + (sa.to[2] - sa.from[2]) * kk;
      if (k >= 1 && sa.arrive) anim = sa.arrive;
    }
    if (sa.popIn) { const k = clamp01((lt - sa.popIn) / 0.25); a.root.scale.setScalar(a.baseScale * (k < 1 ? k * 1.1 : 1)); a.root.visible = lt >= sa.popIn; }
    if (sa.spinY) a.root.rotation.y = (sa.ry || 0) * Math.PI / 180 + lt * sa.spinY;
    if (sa.turnTo !== undefined) { const k = ease(clamp01((lt - (sa.turnAt || 0)) / 0.35)); a.root.rotation.y = ((sa.ry || 0) + (sa.turnTo - (sa.ry || 0)) * k) * Math.PI / 180; }
    animateActor(a, { anim, expr, t: lt, T, dur: shot.dur, talking, phase: a.phase });
  }
  (SCENE.userData.props || []).forEach(m => {
    if (m.userData.spin) m.rotation.y = lt * m.userData.spin;
    if (m.userData.bob) m.position.y = m.userData.base.y + Math.sin(T * 3) * m.userData.bob;
    if (m.userData.fly) { const [dx, dy, dz] = m.userData.fly; const k = clamp01(lt / shot.dur); m.position.set(m.userData.base.x + dx * k, m.userData.base.y + dy * k, m.userData.base.z + dz * k); }
  });
  SCENE.traverse(o => { if (o.userData && o.userData.steam !== undefined) { o.position.y = 0.8 + ((T * 0.5 + o.userData.steam * 0.3) % 1.6); o.material.opacity = 0.35 * (1 - ((T * 0.5 + o.userData.steam * 0.3) % 1.6) / 1.6); } });
  camFor(shot, lt);
  R3.render(SCENE, CAMERA);
  ovUpdate(shot, lt);
  return i;
}
window.setup = setup; window.renderFrame = renderFrame;
