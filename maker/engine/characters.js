// キャラクター（ローポリの人と動物）と、手に持つ小物
const SKIN = '#f2c9a0';

function makeItem(name) {
  const g = new THREE.Group();
  switch (name) {
    case 'phone': box(0.2, 0.36, 0.04, '#222', 0, 0, 0, g); box(0.17, 0.31, 0.01, basic('#7fd3ff'), 0, 0, 0.025, g); break;
    case 'phone_dead': box(0.2, 0.36, 0.04, '#222', 0, 0, 0, g); box(0.17, 0.31, 0.01, basic('#111'), 0, 0, 0.025, g); break;
    case 'bowl': cyl(0.26, 0.16, 0.18, 10, '#c0392b', 0, 0, 0, g); cyl(0.24, 0.24, 0.02, 10, '#f4d27a', 0, 0.08, 0, g); box(0.06, 0.06, 0.06, '#e88', 0.08, 0.1, 0.05, g); break;
    case 'pole': box(1.6, 0.06, 0.06, '#8a5a2b', 0, 0.1, 0, g); { const b = makeItem('bowl'); b.position.set(0.75, -0.15, 0); g.add(b); box(0.02, 0.25, 0.02, '#ccc', 0.75, 0, 0, g); box(0.3, 0.3, 0.3, '#d8b27a', -0.75, -0.2, 0, g); } break;
    case 'baton': cyl(0.05, 0.05, 0.4, 8, '#e33', 0, 0, 0, g); break;
    case 'baton_blue': cyl(0.05, 0.05, 0.4, 8, '#36c', 0, 0, 0, g); break;
    case 'mirror': cyl(0.28, 0.28, 0.04, 14, '#c9a43a', 0, 0, 0, g).rotation.x = Math.PI / 2; cyl(0.22, 0.22, 0.02, 14, basic('#fff6c8'), 0, 0, 0.03, g).rotation.x = Math.PI / 2; break;
    case 'pen': cyl(0.025, 0.025, 0.3, 6, '#335', 0, 0, 0, g); break;
    case 'stamp': cyl(0.08, 0.08, 0.12, 8, '#7a4b2a', 0, 0.06, 0, g); cyl(0.09, 0.09, 0.05, 8, '#c33', 0, -0.03, 0, g); break;
    case 'letter': case 'paper': box(0.32, 0.42, 0.01, '#fdfdf5', 0, 0, 0, g); break;
    case 'envelope': box(0.4, 0.26, 0.02, '#f7e7c4', 0, 0, 0, g); box(0.08, 0.08, 0.025, '#d33', 0, 0, 0.005, g); break;
    case 'mic': cyl(0.035, 0.03, 0.26, 8, '#333', 0, -0.05, 0, g); sph(0.07, 8, 6, '#999', 0, 0.12, 0, g); break;
    case 'fan': { const f = cone(0.3, 0.02, 10, '#e8a0b8', 0, 0.12, 0, g); f.rotation.x = Math.PI / 2; f.scale.set(1, 1, 0.5); box(0.03, 0.2, 0.02, '#7a4b2a', 0, -0.02, 0, g); } break;
    case 'bone': box(0.3, 0.07, 0.07, '#f5f0e0', 0, 0, 0, g); [-0.15, 0.15].forEach(x => sph(0.06, 6, 4, '#f5f0e0', x, 0, 0, g)); break;
    case 'cattoy': cyl(0.015, 0.015, 0.5, 5, '#a87', 0, 0.1, 0, g); sph(0.08, 6, 4, '#f6e27a', 0, 0.38, 0, g); break;
    case 'box': box(0.45, 0.35, 0.35, '#c99a5b', 0, 0, 0, g); box(0.46, 0.05, 0.36, '#e0c08a', 0, 0.1, 0, g); break;
    case 'mago': box(0.04, 0.7, 0.04, '#b5895a', 0, 0.2, 0, g); box(0.12, 0.05, 0.06, '#b5895a', 0, 0.56, 0.02, g); break;
    case 'ball_red': sph(0.12, 8, 6, '#e33', 0, 0, 0, g); break;
    case 'notebook': box(0.4, 0.04, 0.3, '#5a8fd8', 0, 0, 0, g); break;
    case 'koban': { const k = cyl(0.13, 0.13, 0.03, 12, '#e6b422', 0, 0, 0, g); k.rotation.x = Math.PI / 2; k.scale.set(0.75, 1, 1.3); } break;
    case 'nikuman': sph(0.13, 10, 6, '#fbf6ea', 0, 0, 0, g); cone(0.05, 0.06, 6, '#f0e6d0', 0, 0.12, 0, g); break;
    case 'dogu': cyl(0.16, 0.11, 0.32, 8, '#b5734a', 0, 0, 0, g); [0.06, -0.04].forEach(y => cyl(0.165, 0.165, 0.025, 8, '#8a5232', 0, y, 0, g)); break;
    case 'dogu_fancy': cyl(0.16, 0.11, 0.32, 8, '#b5734a', 0, 0, 0, g); for (let i = 0; i < 6; i++) { const f = cone(0.05, 0.16, 4, ['#ff4f7b', '#ffd43b', '#3fc1ff'][i % 3], Math.cos(i) * 0.15, 0.2, Math.sin(i) * 0.15, g); f.rotation.z = Math.cos(i) * 0.6; } break;
    case 'testpaper': box(0.36, 0.46, 0.01, '#fdfdf5', 0, 0, 0, g); [0.12, 0.04, -0.04, -0.12].forEach(y => box(0.26, 0.015, 0.012, '#888', 0, y, 0.002, g)); break;
    case 'book': box(0.34, 0.44, 0.06, '#8a3a3a', 0, 0, 0, g); box(0.3, 0.4, 0.065, '#f4ecd8', 0.02, 0, 0, g); break;
    case 'present': box(0.4, 0.34, 0.34, '#e0322b', 0, 0, 0, g); box(0.41, 0.35, 0.08, '#ffd43b', 0, 0, 0, g); box(0.08, 0.35, 0.35, '#ffd43b', 0, 0, 0, g); [-0.08, 0.08].forEach(x => { const b = box(0.15, 0.09, 0.06, '#ffd43b', x, 0.22, 0, g); b.rotation.z = x * 5; }); break;
    case 'cake': cyl(0.27, 0.27, 0.03, 14, '#e6c34a', 0, -0.11, 0, g); cyl(0.23, 0.23, 0.18, 14, '#fffaf0', 0, 0, 0, g); cyl(0.235, 0.235, 0.04, 14, '#ff9fb0', 0, 0, 0, g); for (let i = 0; i < 6; i++) ico(0.05, 0, '#e0322b', Math.cos(i * 1.047) * 0.15, 0.12, Math.sin(i * 1.047) * 0.15, g); break;
    case 'chicken': { const m = ico(0.15, 1, '#b5682e', 0, 0.12, 0, g); m.scale.set(0.9, 1.2, 0.9); cyl(0.035, 0.035, 0.24, 6, '#f5f0e0', 0, -0.12, 0, g); } break;
    case 'drawset': box(0.5, 0.36, 0.02, '#ffffff', 0, 0.05, 0, g); ['#e33', '#39f', '#3c6'].forEach((c, i) => box(0.04, 0.3, 0.04, c, -0.1 + i * 0.1, 0.05, 0.04, g)); break;
    case 'flag': box(0.03, 0.8, 0.03, '#888', 0, 0.2, 0, g); box(0.4, 0.28, 0.01, '#e33', 0.2, 0.45, 0, g); break;
    case 'chopsticks': box(0.02, 0.4, 0.02, '#a0522d', -0.02, 0, 0, g); box(0.02, 0.4, 0.02, '#a0522d', 0.02, 0, 0, g); break;
    default: break;
  }
  return g;
}

function hairBits(h, style, color, R) {
  const dome = (k = 1.07, tilt = -0.45, theta = 0.56) => {
    const m = mesh(new THREE.SphereGeometry(R, 10, 7, 0, Math.PI * 2, 0, Math.PI * theta), color, 0, 0, 0, h);
    m.rotation.x = tilt; m.scale.set(1.12 * k, 1.0 * k, 1.04 * k); return m;
  };
  switch (style) {
    case 'spiky':
      dome();
      for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2;
        const c = cone(0.12, 0.34, 4, color, Math.cos(a) * 0.28, 0.42 + Math.sin(a) * 0.04, Math.sin(a) * 0.22 - 0.08, h);
        c.rotation.set(Math.sin(a) * -0.5, 0, Math.cos(a) * -0.6);
      }
      cone(0.14, 0.42, 4, color, 0, 0.56, -0.05, h);
      break;
    case 'short': dome(1.08, -0.35, 0.5); break;
    case 'bowl': dome(1.1, -0.2, 0.52); break;
    case 'bob':
      dome(1.08, -0.3, 0.55);
      box(0.16, 0.6, 0.62, color, 0.5, -0.12, -0.05, h); box(0.16, 0.6, 0.62, color, -0.5, -0.12, -0.05, h);
      box(1.0, 0.7, 0.2, color, 0, -0.1, -0.4, h); break;
    case 'long':
      dome(1.08, -0.3, 0.55);
      box(0.16, 0.95, 0.6, color, 0.5, -0.3, -0.06, h); box(0.16, 0.95, 0.6, color, -0.5, -0.3, -0.06, h);
      box(1.0, 1.1, 0.2, color, 0, -0.3, -0.42, h); break;
    case 'hime':
      dome(1.08, -0.25, 0.55);
      box(0.9, 0.14, 0.3, color, 0, 0.33, 0.28, h);
      box(0.16, 1.2, 0.5, color, 0.52, -0.42, -0.05, h); box(0.16, 1.2, 0.5, color, -0.52, -0.42, -0.05, h);
      box(1.05, 2.0, 0.2, color, 0, -0.8, -0.42, h); break;
    case 'white':
      dome(1.08, -0.6, 0.45);
      ico(0.2, 0, color, 0.5, 0.02, -0.05, h); ico(0.2, 0, color, -0.5, 0.02, -0.05, h);
      ico(0.16, 0, color, 0.42, 0.25, -0.15, h); ico(0.16, 0, color, -0.42, 0.25, -0.15, h); break;
    case 'topknot':
      dome(1.06, -0.55, 0.5);
      { const k = cyl(0.06, 0.06, 0.42, 6, color, 0, 0.52, 0, h); k.rotation.x = Math.PI / 2; } break;
    case 'bun': dome(1.08, -0.3, 0.55); ico(0.2, 0, color, 0, 0.42, -0.3, h); break;
    case 'ponytail': dome(1.08, -0.3, 0.55); box(0.18, 0.55, 0.18, color, 0, -0.05, -0.55, h); break;
    case 'mizura': // 卑弥呼：長い黒髪＋金の冠
      dome(1.08, -0.3, 0.55);
      box(1.0, 1.3, 0.2, color, 0, -0.45, -0.42, h);
      box(0.16, 1.0, 0.5, color, 0.52, -0.35, -0.08, h); box(0.16, 1.0, 0.5, color, -0.52, -0.35, -0.08, h); break;
    case 'regent': // 昭和のリーゼント
      dome(1.07, -0.45, 0.5);
      { const r = sph(0.36, 10, 7, color, 0, 0.5, 0.3, h); r.scale.set(1.25, 0.75, 1.55); const t = sph(0.22, 8, 6, color, 0, 0.47, 0.72, h); t.scale.set(1.3, 0.7, 1.0); } break;
    case 'none': break;
    case 'bald': break;
    default: dome();
  }
}

function makeHuman(p) {
  p = Object.assign({ skin: SKIN, hair: { style: 'short', color: '#2b2633' }, top: { style: 'shirt', color: '#5b8bd8' }, bottom: '#3a3f55', shoes: '#333', acc: [], scale: 1 }, p);
  const root = new THREE.Group();
  const body = group(root);
  const legs = [], arms = [];
  const top = p.top, tc = top.color;
  // 脚
  [-0.15, 0.15].forEach((x, i) => {
    const piv = group(body, x, 0.55, 0);
    const legColor = top.style === 'tunic' || top.style === 'happi' ? p.skin : p.bottom;
    box(0.22, 0.46, 0.24, legColor, 0, -0.25, 0, piv);
    box(0.24, 0.1, 0.3, p.shoes, 0, -0.5, 0.03, piv);
    legs.push(piv);
  });
  // 胴
  const torso = group(body, 0, 0.9, 0);
  box(0.66, 0.72, 0.42, tc, 0, 0, 0, torso);
  const S = top.style;
  if (S === 'tunic') { [0.18, 0, -0.18].forEach(y => box(0.67, 0.05, 0.43, '#8a5a35', 0, y, 0, torso)); box(0.7, 0.24, 0.46, tc, 0, -0.42, 0, torso); }
  if (S === 'happi') { box(0.7, 0.2, 0.46, '#223', 0, -0.4, 0, torso); box(0.08, 0.7, 0.43, '#fff', 0, 0, 0.001, torso); }
  if (S === 'labcoat') { box(0.7, 0.36, 0.45, '#f4f4f4', 0, -0.48, 0, torso); box(0.16, 0.55, 0.01, '#8fb7ff', 0, 0.05, 0.215, torso); box(0.07, 0.07, 0.02, '#3aa0ff', 0, -0.05, 0.23, torso); }
  if (S === 'gakuran') { box(0.2, 0.1, 0.44, '#1a1d2e', 0, 0.33, 0, torso); [0.18, 0.02, -0.14].forEach(y => box(0.05, 0.05, 0.02, '#e6c34a', 0, y, 0.22, torso)); }
  if (S === 'sailor') { box(0.68, 0.14, 0.44, '#fff', 0, 0.3, 0, torso); box(0.66, 0.1, 0.43, tc, 0, 0.3, 0.001, torso); box(0.78, 0.3, 0.5, p.bottom, 0, -0.48, 0, torso); }
  if (S === 'suit') { box(0.2, 0.5, 0.01, '#fff', 0, 0.1, 0.215, torso); box(0.06, 0.4, 0.02, '#c33', 0, 0.08, 0.22, torso); }
  if (S === 'kimono') { box(1.0, 0.75, 0.7, tc, 0, -0.62, 0, torso); box(0.9, 0.06, 0.6, '#f2d24c', 0, -0.25, 0, torso); box(0.3, 0.72, 0.01, top.color2 || '#f6e6f0', 0, 0, 0.215, torso); }
  if (S === 'robe') { box(0.9, 0.7, 0.6, tc, 0, -0.6, 0, torso); box(0.68, 0.08, 0.44, '#c0392b', 0, -0.2, 0, torso); [-0.12, 0, 0.12].forEach(x => ico(0.05, 0, '#2ecc71', x, 0.25, 0.22, torso)); }
  if (S === 'armor') { [0.2, 0.05, -0.1, -0.25].forEach(y => box(0.68, 0.05, 0.44, '#222', 0, y, 0, torso)); box(0.3, 0.2, 0.5, tc, 0.45, 0.25, 0, torso); box(0.3, 0.2, 0.5, tc, -0.45, 0.25, 0, torso); box(0.8, 0.28, 0.55, tc, 0, -0.45, 0, torso); [-0.42, -0.5].forEach(y => box(0.81, 0.03, 0.56, '#222', 0, y, 0, torso)); }
  if (S === 'police') { box(0.68, 0.06, 0.43, '#111', 0, -0.3, 0, torso); box(0.1, 0.1, 0.02, '#e6c34a', -0.15, 0.15, 0.22, torso); }
  if (S === 'delivery') { box(0.68, 0.12, 0.43, '#fff', 0, 0.05, 0, torso); }
  if (S === 'dress') { box(0.8, 0.35, 0.5, tc, 0, -0.48, 0, torso); }
  if (S === 'pajama') { [0.2, 0, -0.2].forEach(y => box(0.67, 0.04, 0.43, '#fff', 0, y, 0, torso)); }
  if (S === 'staff') { }
  if (S === 'hakama') { box(0.9, 0.72, 0.62, top.color2 || '#7a1f3a', 0, -0.62, 0, torso); box(0.3, 0.72, 0.01, '#fff', 0, 0, 0.215, torso); }
  if (S === 'longcoat') { box(0.74, 0.7, 0.48, tc, 0, -0.62, 0, torso); box(0.2, 0.12, 0.44, '#111', 0, 0.33, 0, torso); box(0.04, 1.3, 0.02, '#e6c34a', 0, -0.25, 0.24, torso); }
  if (S === 'robot') { box(0.4, 0.3, 0.02, basic('#2b3d5a'), 0, 0.1, 0.215, torso); ['#3c3', '#fc3', '#39f'].forEach((c, i) => box(0.07, 0.07, 0.02, basic(c), -0.12 + i * 0.12, 0.1, 0.225, torso)); }
  // 腕
  [-1, 1].forEach(s => {
    const piv = group(body, s * 0.43, 1.2, 0);
    const sleeve = (S === 'kimono') ? 0.36 : 0.18;
    box(sleeve, 0.54, (S === 'kimono') ? 0.36 : 0.18, (S === 'tunic' || S === 'happi') ? p.skin : (top.arm || tc), 0, -0.27, 0, piv);
    box(0.17, 0.14, 0.17, p.skin, 0, -0.6, 0, piv);
    const hand = group(piv, 0, -0.64, 0.05);
    arms.push({ piv, hand });
  });
  // 頭
  const headPiv = group(body, 0, 1.27, 0);
  const head = group(headPiv, 0, 0.46, 0);
  const R = 0.48;
  const hm = ico(R, 1, p.skin, 0, 0, 0, head); hm.scale.set(1.12, 1.0, 1.02);
  const face = group(head, 0, 0, 0.47);
  const eyes = [], pupils = [], brows = [];
  [-0.17, 0.17].forEach(x => {
    const e = box(0.16, 0.18, 0.05, basic('#ffffff'), x, 0.0, 0.0, face); e.castShadow = false;
    const pu = box(0.09, 0.11, 0.03, basic('#111111'), 0, -0.01, 0.03, e); pu.castShadow = false;
    eyes.push(e); pupils.push(pu);
    const b = box(0.17, 0.04, 0.04, (p.hair && p.hair.color) || '#333', x, 0.15, 0.0, face); brows.push(b);
  });
  const mouth = box(0.13, 0.07, 0.05, basic('#c0392b'), 0, -0.18, -0.005, face); mouth.castShadow = false;
  const blush = [-0.3, 0.3].map(x => { const b = box(0.11, 0.05, 0.03, basic('#f4a0a8'), x, -0.08, -0.03, face); b.castShadow = false; return b; });
  if (p.hair && p.hair.style !== 'bald') hairBits(head, p.hair.style, p.hair.color, R);
  if (p.hair && p.hair.style === 'bald') { [-0.5, 0.5].forEach(x => ico(0.13, 0, '#ddd', x, 0.05, -0.05, head)); }
  // 小物（頭）
  (p.acc || []).forEach(a => {
    const [k, c] = a.split(':');
    if (k === 'headband' || k === 'hachimaki') { const r = mesh(new THREE.CylinderGeometry(0.565, 0.565, 0.1, 12, 1, true), mat(c || '#d33', { side: THREE.DoubleSide }), 0, 0.27, -0.02, head); r.scale.set(1.08, 1, 1); }
    if (k === 'crown') { const r = mesh(new THREE.CylinderGeometry(0.57, 0.57, 0.1, 12, 1, true), mat('#e6b422', { side: THREE.DoubleSide }), 0, 0.22, 0, head); r.scale.set(1.08, 1, 1); ico(0.08, 0, '#2ecc71', 0, 0.24, 0.56, head); }
    if (k === 'glasses') { [-0.17, 0.17].forEach(x => { const f = box(0.22, 0.2, 0.02, mat('#222'), x, 0, 0.53, head); f.material = new THREE.MeshBasicMaterial({ color: '#222', wireframe: true }); }); }
    if (k === 'kabuto') { const d = mesh(new THREE.SphereGeometry(0.56, 10, 6, 0, Math.PI * 2, 0, Math.PI * 0.5), c || '#222', 0, 0.2, 0, head); d.scale.set(1.12, 1, 1.05); box(1.35, 0.07, 0.55, c || '#222', 0, 0.22, -0.25, head).rotation.x = -0.2; const L = box(0.06, 0.45, 0.04, '#e6b422', -0.14, 0.72, 0.42, head); L.rotation.z = 0.45; const Rr = box(0.06, 0.45, 0.04, '#e6b422', 0.14, 0.72, 0.42, head); Rr.rotation.z = -0.45; }
    if (k === 'santa') { const r = mesh(new THREE.CylinderGeometry(0.56, 0.58, 0.16, 12), '#ffffff', 0, 0.27, -0.03, head); r.scale.set(1.08, 1, 1.02); const hc = cone(0.52, 0.72, 10, c || '#d8262c', 0.06, 0.68, -0.06, head); hc.rotation.z = -0.22; sph(0.12, 8, 6, '#ffffff', 0.2, 1.04, -0.06, head); }
    if (k === 'antlers') { [-1, 1].forEach(s => { const q = group(head, s * 0.26, 0.45, -0.02); q.rotation.z = -s * 0.35; box(0.07, 0.6, 0.07, '#8a5a35', 0, 0.28, 0, q); const u = box(0.06, 0.28, 0.06, '#8a5a35', s * 0.13, 0.3, 0, q); u.rotation.z = -s * 0.9; const v = box(0.06, 0.22, 0.06, '#8a5a35', -s * 0.09, 0.45, 0, q); v.rotation.z = s * 0.8; }); sph(0.09, 10, 8, basic('#ff2d2d'), 0, -0.08, 0.53, head); }
    if (k === 'cap') { const d = mesh(new THREE.SphereGeometry(0.55, 10, 6, 0, Math.PI * 2, 0, Math.PI * 0.45), c || '#2a7', 0, 0.06, 0, head); d.scale.set(1.12, 1, 1.05); box(0.6, 0.04, 0.3, c || '#2a7', 0, 0.12, 0.6, head); }
    if (k === 'police') { const d = cyl(0.55, 0.5, 0.32, 10, '#1b2a4a', 0, 0.38, 0, head); d.scale.set(1.12, 1, 1.05); box(0.62, 0.04, 0.28, '#111', 0, 0.24, 0.55, head); box(0.12, 0.12, 0.02, '#e6c34a', 0, 0.42, 0.6, head); }
    if (k === 'headset') { const r = mesh(new THREE.TorusGeometry(0.58, 0.03, 4, 12, Math.PI), '#222', 0, 0.05, 0, head); box(0.08, 0.16, 0.16, '#222', 0.6, 0, 0, head); box(0.03, 0.03, 0.3, '#222', 0.55, -0.2, 0.2, head); }
    if (k === 'coolsheet') { box(0.4, 0.14, 0.04, basic('#cfeaff'), 0, 0.22, 0.47, head); }
    if (k === 'ribbon') { box(0.24, 0.12, 0.05, c || '#d33', 0, 0.3, 0.22, torso); }
    if (k === 'tie') { box(0.08, 0.4, 0.03, c || '#d33', 0, 0.06, 0.225, torso); }
    if (k === 'beard') { box(0.5, 0.22, 0.12, c || '#eee', 0, -0.3, 0.42, head); }
    if (k === 'flower') { ico(0.09, 0, c || '#f6a', 0.36, 0.3, 0.3, head); }
    if (k === 'eboshi') { const e = box(0.62, 0.75, 0.62, c || '#1c1616', 0, 0.75, -0.08, head); e.rotation.x = -0.15; }
    if (k === 'antenna') { box(0.04, 0.35, 0.04, '#888', 0, 0.65, 0, head); sph(0.08, 8, 6, basic('#ff4f4f'), 0, 0.85, 0, head); }
    if (k === 'hairbow') { box(0.5, 0.26, 0.12, c || '#d33', 0, 0.35, -0.42, head); }
    if (k === 'bag') { box(0.4, 0.45, 0.3, c || '#2a9d8f', 0, 0.05, -0.38, torso); }
  });
  root.scale.setScalar(p.scale);
  const items = {};
  const actor = {
    root, body, head, headPiv, legs, arms, eyes, pupils, brows, mouth, blush, torso, kind: 'human', height: 2.3 * p.scale,
    setItem(name, hand = 1) {
      if (items[hand]) { arms[hand].hand.remove(items[hand]); items[hand] = null; }
      if (!name) return;
      const it = makeItem(name);
      arms[hand].hand.add(it); items[hand] = it;
      if (name === 'pole') { it.position.set(0.3, 0.6, 0); }
    },
    setExpr(e) { actor.expr = e; },
  };
  return actor;
}

// ---- 動物 ----
function makeAnimal(kind) {
  const root = new THREE.Group(); const body = group(root);
  const legs = []; let jaw = null; let headG = null; let height = 1;
  const leg = (x, z, h, w, c) => { const piv = group(body, x, h, z); box(w, h, w, c, 0, -h / 2, 0, piv); legs.push(piv); return piv; };
  const eyesOn = (g, x, y, z, s = 1) => [-1, 1].forEach(k => { const e = box(0.12 * s, 0.14 * s, 0.04, basic('#fff'), k * x, y, z, g); box(0.07 * s, 0.09 * s, 0.03, basic('#111'), 0, 0, 0.02, e); });
  if (kind === 'trex') {
    const C = '#5aa85a', D = '#3f7f3f';
    leg(-0.45, 0, 1.3, 0.45, C); leg(0.45, 0, 1.3, 0.45, C);
    box(1.4, 1.4, 1.2, C, 0, 2.0, 0, body); box(1.0, 0.9, 0.2, '#cde8a0', 0, 1.9, 0.6, body);
    const tail = box(0.6, 0.6, 2.4, C, 0, 1.6, -1.6, body); tail.rotation.x = 0.25;
    headG = group(body, 0, 3.0, 0.4);
    box(1.3, 0.8, 1.5, C, 0, 0.3, 0.3, headG);
    jaw = group(headG, 0, -0.05, -0.2); box(1.1, 0.3, 1.3, D, 0, -0.1, 0.6, jaw);
    for (let i = 0; i < 5; i++) cone(0.06, 0.14, 4, '#fff', -0.45 + i * 0.22, 0.02, 1.2, jaw).rotation.x = Math.PI;
    eyesOn(headG, 0.45, 0.55, 1.06, 1.6);
    const arms = [-1, 1].map(s => { const p = group(body, s * 0.62, 2.1, 0.5); box(0.18, 0.4, 0.18, C, 0, -0.18, 0.1, p).rotation.x = -0.6; return p; });
    height = 4; return finishAnimal({ root, body, legs, jaw, head: headG, kind, height, tinyArms: arms });
  }
  if (kind === 'mammoth') {
    const C = '#8b5a3c';
    [[-0.6, 0.6], [0.6, 0.6], [-0.6, -0.6], [0.6, -0.6]].forEach(([x, z]) => leg(x, z, 1.2, 0.5, C));
    box(1.8, 1.6, 2.2, C, 0, 2.0, 0, body); ico(0.9, 0, C, 0, 2.9, 0.3, body);
    headG = group(body, 0, 2.4, 1.2); ico(0.75, 0, C, 0, 0.2, 0.1, headG);
    jaw = group(headG, 0, -0.2, 0.6); [0, 1, 2].forEach(i => box(0.3 - i * 0.04, 0.45, 0.3 - i * 0.04, C, 0, -0.2 - i * 0.42, 0.1 + i * 0.12, jaw));
    [-1, 1].forEach(s => { const t = cone(0.1, 1.2, 6, '#f5efe0', s * 0.45, -0.4, 0.7, headG); t.rotation.x = 2.2; });
    [-1, 1].forEach(s => box(0.15, 0.8, 0.7, C, s * 0.8, 0.2, -0.1, headG));
    eyesOn(headG, 0.33, 0.35, 0.72, 1.4);
    height = 3.6; return finishAnimal({ root, body, legs, jaw, head: headG, kind, height });
  }
  if (kind === 'shiba' || kind === 'cat') {
    const C = kind === 'shiba' ? '#d98b3a' : '#9a9aa6', W = '#f8f0e0';
    [[-0.2, 0.25], [0.2, 0.25], [-0.2, -0.25], [0.2, -0.25]].forEach(([x, z]) => leg(x, z, 0.32, 0.14, C));
    box(0.55, 0.38, 0.8, C, 0, 0.5, 0, body); box(0.4, 0.2, 0.3, W, 0, 0.42, 0.3, body);
    headG = group(body, 0, 0.85, 0.45); box(0.55, 0.48, 0.48, C, 0, 0, 0, headG); box(0.28, 0.18, 0.18, W, 0, -0.1, 0.27, headG);
    box(0.08, 0.06, 0.04, basic('#111'), 0, -0.04, 0.37, headG);
    [-1, 1].forEach(s => cone(0.1, 0.22, 4, C, s * 0.18, 0.32, 0, headG));
    eyesOn(headG, 0.13, 0.07, 0.25, 0.8);
    jaw = box(0.1, 0.04, 0.03, basic('#c0392b'), 0, -0.17, 0.36, headG);
    const tail = kind === 'shiba' ? ico(0.13, 0, C, 0, 0.75, -0.42, body) : box(0.08, 0.5, 0.08, C, 0, 0.8, -0.42, body);
    height = 1.1; return finishAnimal({ root, body, legs, jaw, head: headG, kind, height, tail });
  }
  if (kind === 'capybara') {
    const C = '#9b6b43';
    [[-0.25, 0.35], [0.25, 0.35], [-0.25, -0.35], [0.25, -0.35]].forEach(([x, z]) => leg(x, z, 0.25, 0.16, C));
    box(0.8, 0.6, 1.1, C, 0, 0.55, 0, body);
    headG = group(body, 0, 0.75, 0.62); box(0.55, 0.5, 0.7, C, 0, 0, 0.1, headG); box(0.45, 0.25, 0.05, '#5a3c25', 0, -0.05, 0.46, headG);
    [-1, 1].forEach(s => box(0.12, 0.1, 0.06, C, s * 0.22, 0.28, -0.1, headG));
    eyesOn(headG, 0.17, 0.12, 0.46, 0.75); box(0.12, 0.06, 0.03, basic('#2a1a10'), 0, -0.02, 0.48, headG);
    ico(0.12, 0, '#f2c94c', 0, 0.36, 0.05, headG); // ゆず
    height = 1.1; return finishAnimal({ root, body, legs, jaw: null, head: headG, kind, height, sleepy: true });
  }
  if (kind === 'swallow') {
    box(0.3, 0.2, 0.5, '#1d2a4a', 0, 0, 0, body); box(0.2, 0.12, 0.2, '#f4f0e8', 0, -0.06, 0.15, body);
    const wings = [-1, 1].map(s => { const p = group(body, s * 0.15, 0.05, 0); box(0.6, 0.04, 0.25, '#1d2a4a', s * 0.3, 0, 0, p); return p; });
    height = 0.4; return finishAnimal({ root, body, legs, jaw: null, head: body, kind, height, wings });
  }
  return finishAnimal({ root, body, legs, kind, height });
}
function finishAnimal(a) { a.setItem = () => { }; a.setExpr = e => { a.expr = e; }; return a; }

// ---- 動き ----
function animateActor(a, st) {
  // st: {anim, t (shot local), T (global), dur, talking, expr, phase}
  const t = st.T + (st.phase || 0), lt = st.t;
  const anim = st.anim || 'idle';
  const B = a.body;
  B.position.set(0, 0, 0); B.rotation.set(0, 0, 0);
  if (a.kind !== 'human') return animateAnimal(a, st);
  const [aL, aR] = a.arms; const [lL, lR] = a.legs;
  aL.piv.rotation.set(0, 0, 0.08); aR.piv.rotation.set(0, 0, -0.08);
  lL.rotation.set(0, 0, 0); lR.rotation.set(0, 0, 0);
  a.headPiv.rotation.set(0, 0, 0);
  const breathe = Math.sin(t * 2.2) * 0.02;
  B.position.y = breathe;
  aL.piv.rotation.z = 0.08 + Math.sin(t * 2.2) * 0.03; aR.piv.rotation.z = -0.08 - Math.sin(t * 2.2) * 0.03;
  const sw = (f, amp) => Math.sin(t * f) * amp;
  switch (anim) {
    case 'cheer': aL.piv.rotation.z = 2.7 + sw(9, 0.25); aR.piv.rotation.z = -2.7 - sw(9, 0.25); B.position.y = Math.abs(Math.sin(t * 6)) * 0.12; break;
    case 'hop': B.position.y = Math.abs(Math.sin(t * 7)) * 0.25; aL.piv.rotation.z = 0.9; aR.piv.rotation.z = -0.9; break;
    case 'run': case 'walk': {
      const f = anim === 'run' ? 14 : 7, A = anim === 'run' ? 0.9 : 0.5;
      lL.rotation.x = sw(f, A); lR.rotation.x = -sw(f, A); aL.piv.rotation.x = -sw(f, A); aR.piv.rotation.x = sw(f, A);
      B.position.y = Math.abs(Math.sin(t * f)) * (anim === 'run' ? 0.1 : 0.04); if (anim === 'run') B.rotation.x = 0.18; break;
    }
    case 'panic': aL.piv.rotation.z = 2.4 + sw(18, 0.4); aR.piv.rotation.z = -2.4 + sw(18, 0.4); B.position.x = sw(30, 0.03); break;
    case 'shock': B.position.y = lt < 0.15 ? lt * 1.2 : Math.max(0, 0.18 - (lt - 0.15) * 1.2); aL.piv.rotation.z = 1.2; aR.piv.rotation.z = -1.2; a.headPiv.rotation.x = -0.15; break;
    case 'point': aR.piv.rotation.x = -1.5; aR.piv.rotation.z = -0.1; break;
    case 'hold': aR.piv.rotation.x = -1.1; break;
    case 'hold2': aR.piv.rotation.x = -1.1; aL.piv.rotation.x = -1.1; aR.piv.rotation.z = 0.25; aL.piv.rotation.z = -0.25; break;
    case 'raise': aR.piv.rotation.z = -2.9; aR.piv.rotation.x = sw(3, 0.05); break;
    case 'wave': aR.piv.rotation.z = -2.6 + sw(10, 0.35); break;
    case 'bow': B.rotation.x = 0.7 * ease(Math.min(1, lt / 0.6)); aL.piv.rotation.x = 0.2; aR.piv.rotation.x = 0.2; break;
    case 'sad': a.headPiv.rotation.x = 0.35; aL.piv.rotation.z = 0.02; aR.piv.rotation.z = -0.02; B.position.y = -0.03; break;
    case 'think': aR.piv.rotation.x = -2.2; aR.piv.rotation.z = 0.5; a.headPiv.rotation.z = 0.12; break;
    case 'headhold': aL.piv.rotation.z = 2.5; aR.piv.rotation.z = -2.5; aL.piv.rotation.x = -0.5; aR.piv.rotation.x = -0.5; a.headPiv.rotation.z = sw(4, 0.12); break;
    case 'fist': aR.piv.rotation.x = -0.6; aR.piv.rotation.z = -1.9; B.position.y = Math.max(0, Math.sin(lt * 5)) * 0.06; break;
    case 'chest': aR.piv.rotation.x = -1.2; aR.piv.rotation.z = 0.6; break;
    case 'armscross': aR.piv.rotation.x = -1.3; aL.piv.rotation.x = -1.3; aR.piv.rotation.z = 0.7; aL.piv.rotation.z = -0.7; break;
    case 'clap': aR.piv.rotation.x = -1.2; aL.piv.rotation.x = -1.2; aR.piv.rotation.z = 0.35 + Math.abs(sw(10, 0.25)); aL.piv.rotation.z = -0.35 - Math.abs(sw(10, 0.25)); break;
    case 'sit': lL.rotation.x = -1.57; lR.rotation.x = -1.57; B.position.y = -0.5; break;
    case 'sitdesk': lL.rotation.x = -1.57; lR.rotation.x = -1.57; B.position.y = -0.5; aR.piv.rotation.x = -1.0; aL.piv.rotation.x = -1.0; break;
    case 'write': lL.rotation.x = -1.57; lR.rotation.x = -1.57; B.position.y = -0.5; aR.piv.rotation.x = -1.1 + sw(16, 0.08); aL.piv.rotation.x = -1.0; a.headPiv.rotation.x = 0.3; break;
    case 'lie': B.rotation.x = -Math.PI / 2; B.position.set(0, 0.35, 0.9); break;
    case 'tired': B.rotation.x = 0.25; a.headPiv.rotation.x = 0.2; aL.piv.rotation.z = 0.05; aR.piv.rotation.z = -0.05; B.position.y = Math.sin(t * 3) * 0.02; lL.rotation.x = -0.2; break;
    case 'lean': B.rotation.x = -0.12; aR.piv.rotation.x = -1.3; aL.piv.rotation.x = -1.3; break;
    case 'stamp': aR.piv.rotation.x = -1.2 + Math.max(0, Math.sin(lt * 6)) * 0.5; break;
    case 'flex': aR.piv.rotation.z = -1.6; aR.piv.rotation.x = -0.4; aL.piv.rotation.z = 1.6; aL.piv.rotation.x = -0.4; break;
    case 'shoulder': aR.piv.rotation.z = -2.6; aR.piv.rotation.x = 0.4; break;
    case 'sing': aR.piv.rotation.x = -2.0; aR.piv.rotation.z = 0.55; a.headPiv.rotation.x = -0.15 + sw(3, 0.05); aL.piv.rotation.z = 0.6 + sw(3, 0.1); break;
    case 'drum': aR.piv.rotation.x = -1.0 + Math.abs(sw(9, 0.6)); aL.piv.rotation.x = -1.0 + Math.abs(Math.sin(t * 9 + 1.5) * 0.6); break;
    case 'idle': default: break;
  }
  // 表情
  const e = st.expr || 'normal';
  const ey = e === 'happy' ? 0.28 : e === 'sleep' ? 0.18 : e === 'surprised' ? 1.35 : e === 'sad' ? 0.75 : 1;
  const blink = (e === 'normal' || e === 'angry' || e === 'blush') && ((t + (st.phase || 0)) % 3.7) < 0.12 ? 0.15 : 1;
  a.eyes.forEach((eye, i) => { eye.scale.set(e === 'surprised' ? 1.3 : 1, ey * blink, 1); });
  a.pupils.forEach(p => { p.visible = !(e === 'happy' || e === 'sleep'); p.material = e === 'happy' || e === 'sleep' ? basic('#111111') : basic('#111111'); });
  if (e === 'happy' || e === 'sleep') a.eyes.forEach(eye => eye.material = basic('#111111')); else a.eyes.forEach(eye => eye.material = basic('#ffffff'));
  a.brows.forEach((b, i) => { const s = i === 0 ? 1 : -1; b.rotation.z = e === 'angry' ? s * -0.4 : e === 'sad' ? s * 0.35 : 0; b.position.y = e === 'surprised' ? 0.21 : 0.15; });
  let mo = e === 'surprised' ? 2.4 : e === 'happy' ? 1.6 : e === 'sad' ? 0.6 : 1;
  if (st.talking) mo = 0.8 + Math.abs(Math.sin(lt * 17)) * 1.8 * (0.6 + 0.4 * Math.sin(lt * 5.3));
  a.mouth.scale.set(e === 'happy' ? 1.5 : 1, mo, 1);
  a.blush.forEach(b => b.scale.set(e === 'blush' ? 1.6 : 1, e === 'blush' ? 1.8 : 1, 1));
  a.blush.forEach(b => b.material = basic(e === 'blush' ? '#ff6f86' : '#f4a0a8'));
  if (st.talking && anim === 'idle') a.headPiv.rotation.x = Math.sin(lt * 6) * 0.04;
}

function animateAnimal(a, st) {
  const t = st.T + (st.phase || 0), lt = st.t, anim = st.anim || 'idle';
  const B = a.body; B.position.y = Math.sin(t * 2) * 0.02;
  if (a.head) a.head.rotation.set(0, 0, 0);
  a.legs.forEach((l, i) => l.rotation.x = 0);
  if (anim === 'walk' || anim === 'run' || anim === 'stomp') {
    const f = anim === 'run' ? 12 : 5; a.legs.forEach((l, i) => l.rotation.x = Math.sin(t * f + i * Math.PI) * 0.5);
    B.position.y = Math.abs(Math.sin(t * f)) * 0.08;
  }
  if (anim === 'sad' && a.head) a.head.rotation.x = 0.35;
  if (anim === 'reach' && a.tinyArms) a.tinyArms.forEach(p => p.rotation.x = -0.4 + Math.sin(t * 20) * 0.15);
  if (anim === 'happy') B.position.y = Math.abs(Math.sin(t * 6)) * 0.15;
  if (anim === 'stampfoot') { a.legs[1].rotation.x = -0.6 + ease(clamp01((lt - 0.3) / 0.25)) * 0.6; }
  if (anim === 'sleep' && a.head) a.head.rotation.x = 0.2;
  if (anim === 'bathe') B.position.y = -0.45 + Math.sin(t * 1.5) * 0.02;
  if (a.wings) a.wings.forEach((w, i) => w.rotation.z = Math.sin(t * 18) * 0.7 * (i ? 1 : -1));
  if (a.tail && a.kind === 'shiba') a.tail.position.x = Math.sin(t * 12) * 0.05;
  if (a.jaw) {
    const open = st.talking ? Math.abs(Math.sin(lt * 9)) : 0;
    if (a.kind === 'trex') a.jaw.rotation.x = open * 0.5;
    else if (a.kind === 'mammoth') a.jaw.rotation.x = -open * 0.6;
    else a.jaw.scale.y = 1 + open * 3;
  }
}
