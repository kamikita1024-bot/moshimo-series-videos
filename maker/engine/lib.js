// 共通の小道具：色・形・文字のテクスチャ
const MATS = {};
function mat(color, opts) {
  const k = color + (opts ? JSON.stringify(opts) : '');
  if (!MATS[k]) MATS[k] = new THREE.MeshLambertMaterial(Object.assign({ color, flatShading: true }, opts || {}));
  return MATS[k];
}
function basic(color, opts) {
  const k = 'b' + color + (opts ? JSON.stringify(opts) : '');
  if (!MATS[k]) MATS[k] = new THREE.MeshBasicMaterial(Object.assign({ color }, opts || {}));
  return MATS[k];
}
function mesh(geo, color, x, y, z, parent, opts) {
  const m = new THREE.Mesh(geo, typeof color === 'string' ? mat(color, opts) : color);
  m.position.set(x || 0, y || 0, z || 0);
  m.castShadow = true; m.receiveShadow = true;
  if (parent) parent.add(m);
  return m;
}
const box = (w, h, d, c, x, y, z, p, o) => mesh(new THREE.BoxGeometry(w, h, d), c, x, y, z, p, o);
const cyl = (rt, rb, h, seg, c, x, y, z, p) => mesh(new THREE.CylinderGeometry(rt, rb, h, seg), c, x, y, z, p);
const cone = (r, h, seg, c, x, y, z, p) => mesh(new THREE.ConeGeometry(r, h, seg), c, x, y, z, p);
const ico = (r, det, c, x, y, z, p) => mesh(new THREE.IcosahedronGeometry(r, det), c, x, y, z, p);
const sph = (r, ws, hs, c, x, y, z, p) => mesh(new THREE.SphereGeometry(r, ws, hs), c, x, y, z, p);
function group(parent, x, y, z) { const g = new THREE.Group(); g.position.set(x || 0, y || 0, z || 0); if (parent) parent.add(g); return g; }

const FONT = '"Noto Sans CJK JP", "Noto Sans JP", sans-serif';
const TEX = {};
function textTexture(text, o) {
  o = Object.assign({ w: 512, h: 256, bg: '#ffffff', fg: '#222222', size: 110, weight: 900, border: 0, borderColor: '#222', lines: null, align: 'center' }, o || {});
  const k = JSON.stringify([text, o]);
  if (TEX[k]) return TEX[k];
  const c = document.createElement('canvas'); c.width = o.w; c.height = o.h;
  const g = c.getContext('2d');
  if (o.bg) { g.fillStyle = o.bg; g.fillRect(0, 0, o.w, o.h); }
  if (o.border) { g.strokeStyle = o.borderColor; g.lineWidth = o.border; g.strokeRect(o.border / 2, o.border / 2, o.w - o.border, o.h - o.border); }
  g.fillStyle = o.fg; g.textAlign = o.align; g.textBaseline = 'middle';
  const lines = String(text).split('\n');
  let size = o.size;
  g.font = `${o.weight} ${size}px ${FONT}`;
  const widest = Math.max(...lines.map(l => g.measureText(l).width));
  if (widest > o.w * 0.88) size = Math.floor(size * o.w * 0.88 / widest);
  if (lines.length * size * 1.2 > o.h * 0.88) size = Math.floor(o.h * 0.88 / (lines.length * 1.2));
  g.font = `${o.weight} ${size}px ${FONT}`;
  const lh = size * 1.2;
  lines.forEach((ln, i) => g.fillText(ln, o.align === 'left' ? 30 : o.w / 2, o.h / 2 + (i - (lines.length - 1) / 2) * lh));
  const t = new THREE.CanvasTexture(c); t.anisotropy = 4; t.colorSpace = THREE.SRGBColorSpace;
  TEX[k] = t; return t;
}
function textPlane(text, w, h, o, parent, x, y, z) {
  const ratio = w / h;
  const tw = 512, th = Math.round(512 / ratio);
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: textTexture(text, Object.assign({ w: tw, h: th, size: Math.min(th * 0.62, (o && o.size) || 999) }, o)) }));
  m.position.set(x || 0, y || 0, z || 0);
  if (parent) parent.add(m);
  return m;
}
function rng(seed) { let a = seed >>> 0; return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const ease = t => t < 0 ? 0 : t > 1 ? 1 : t * t * (3 - 2 * t);
const clamp01 = t => Math.max(0, Math.min(1, t));
