// 背景の小物。PROPS[名前](親, オプション) で置く
const PROPS = {
  tree(p, o) { const g = group(p); box(0.25, 1.2, 0.25, '#8a5a35', 0, 0.6, 0, g); cone(0.9, 1.8, 6, o.color || '#5cc05c', 0, 1.9, 0, g); cone(0.7, 1.4, 6, o.color || '#6fd46f', 0, 2.6, 0, g); return g; },
  xmastree(p, o) {
    const g = group(p); box(0.25, 0.5, 0.25, '#7a4a2a', 0, 0.25, 0, g);
    [[1.05, 1.1, 0.95], [0.82, 1.0, 1.6], [0.55, 0.9, 2.2]].forEach(([r, h, y]) => cone(r, h, 9, '#2f8f4f', 0, y, 0, g));
    [[0.95, 0.55], [0.75, 1.25], [0.5, 1.9]].forEach(([r, y], k) => { const n = 9 - k * 2; for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2 + k; sph(0.075, 8, 6, basic(['#ff4f4f', '#ffd43b', '#6fd0ff', '#ffffff'][(i + k) % 4]), Math.cos(a) * r, y, Math.sin(a) * r, g); } });
    ico(0.2, 0, basic('#ffe14d'), 0, 2.75, 0, g); return g;
  },
  lights(p, o) { const g = group(p); const n = o.n || 26, w = o.w || 14; for (let i = 0; i < n; i++) sph(0.08, 6, 5, basic(['#ffd43b', '#ff5a5a', '#6fe08a', '#6fd0ff'][i % 4]), -w / 2 + i * w / (n - 1), -Math.abs(Math.sin(i * 0.55)) * 0.35, 0, g); box(w, 0.02, 0.02, '#355', 0, 0.02, 0, g); return g; },
  snowcap(p, o) { return box(o.w || 3, 0.15, o.d || 3, '#ffffff', 0, 0, 0, p); },
  roundtree(p, o) { const g = group(p); box(0.22, 1.0, 0.22, '#8a5a35', 0, 0.5, 0, g); ico(0.8, 0, o.color || '#6cc46c', 0, 1.6, 0, g); return g; },
  tent(p, o) { const g = group(p); cone(1.3, 2.0, 7, o.color || '#d9b26a', 0, 1.0, 0, g); box(0.5, 0.8, 0.1, '#5a3a20', 0, 0.4, 1.0, g).rotation.x = -0.5; return g; },
  mountain(p, o) { const g = group(p); cone(o.r || 6, o.h || 5, 5, o.color || '#9fc9a8', 0, (o.h || 5) / 2, 0, g); return g; },
  rock(p, o) { return ico(o.r || 0.5, 0, o.color || '#9a9a9a', 0, (o.r || 0.5) * 0.6, 0, p); },
  fire(p, o) { const g = group(p); [0, 1, 2].forEach(i => { const b = box(0.1, 0.5, 0.1, '#6b4226', 0, 0.1, 0, g); b.rotation.set(1.2, i * 2.1, 0); }); cone(0.22, 0.6, 5, basic('#ff9a2e'), 0, 0.35, 0, g); cone(0.12, 0.4, 5, basic('#ffe066'), 0, 0.3, 0.05, g); return g; },
  building(p, o) {
    const g = group(p); const w = o.w || 3, h = o.h || 6, d = o.d || 3;
    box(w, h, d, o.color || '#c9d6e3', 0, h / 2, 0, g);
    for (let y = 1; y < h - 0.5; y += 1.2) for (let x = -w / 2 + 0.6; x < w / 2 - 0.3; x += 0.9) box(0.5, 0.6, 0.05, basic(o.win || '#8fc3e8'), x, y, d / 2 + 0.01, g);
    return g;
  },
  house(p, o) { const g = group(p); const c = o.color || '#f1e3c8'; box(3, 2.4, 3, c, 0, 1.2, 0, g); const r = cone(2.5, 1.4, 4, o.roof || '#b5533c', 0, 3.1, 0, g); r.rotation.y = Math.PI / 4; box(0.9, 1.5, 0.05, '#7a5230', 0, 0.75, 1.52, g); if (o.window !== false) box(0.8, 0.7, 0.05, basic(o.lit ? '#ffe9a6' : '#8fc3e8'), 0.9, 1.6, 1.52, g); return g; },
  road(p, o) { const g = group(p); box(o.w || 30, 0.02, o.d || 4, '#6b6f78', 0, 0.01, 0, g); for (let x = -14; x < 15; x += 2) box(1, 0.03, 0.15, '#f4f4f4', x, 0.02, 0, g); return g; },
  lamp(p, o) { const g = group(p); cyl(0.06, 0.08, 3.2, 6, '#555', 0, 1.6, 0, g); box(0.5, 0.15, 0.25, '#555', 0.2, 3.2, 0, g); box(0.3, 0.05, 0.2, basic('#fff3b0'), 0.25, 3.12, 0, g); return g; },
  sign(p, o) { const g = group(p); if (o.post !== false) box(0.08, o.ph || 1.2, 0.08, '#777', 0, (o.ph || 1.2) / 2, 0, g); const b = box(o.w || 1.2, o.h || 0.6, 0.06, o.bg || '#fff', 0, (o.ph || 1.2) + (o.h || 0.6) / 2 - 0.05, 0, g); textPlane(o.text || '', (o.w || 1.2) * 0.95, (o.h || 0.6) * 0.9, { bg: o.bg || '#fff', fg: o.fg || '#222' }, g, 0, (o.ph || 1.2) + (o.h || 0.6) / 2 - 0.05, 0.035); return g; },
  barrier(p, o) { const g = group(p); [-0.9, 0.9].forEach(x => box(0.1, 0.9, 0.1, '#ddd', x, 0.45, 0, g)); for (let i = 0; i < 6; i++) box(0.3, 0.25, 0.08, i % 2 ? '#f5c518' : '#222', -0.75 + i * 0.3, 0.75, 0, g); return g; },
  conebar(p, o) { const g = group(p); cone(0.2, 0.6, 8, '#ff6b2b', 0, 0.3, 0, g); box(0.42, 0.04, 0.42, '#ff6b2b', 0, 0.02, 0, g); return g; },
  slope(p, o) { const g = group(p); const s = box(o.w || 6, 0.3, o.len || 10, o.color || '#8a9a6a', 0, 0, 0, g); s.rotation.x = -(o.angle || 0.35); s.position.y = Math.sin(o.angle || 0.35) * (o.len || 10) / 2; s.position.z = -Math.cos(o.angle || 0.35) * (o.len || 10) / 2; return g; },
  river(p, o) { const g = group(p); box(o.w || 30, 0.05, o.d || 3, basic('#5fb7e8'), 0, 0.03, 0, g); return g; },
  bridge(p, o) { const g = group(p); box(2.2, 0.25, o.len || 4, '#a07040', 0, 0.4, 0, g); [-1.05, 1.05].forEach(x => box(0.08, 0.5, o.len || 4, '#7a5230', x, 0.75, 0, g)); return g; },
  door(p, o) { const g = group(p); box(1.1, 2.1, 0.12, o.color || '#7a5230', 0, 1.05, 0, g); sph(0.06, 6, 4, '#e6c34a', 0.4, 1.0, 0.08, g); if (o.text) textPlane(o.text, 0.5, 0.2, { bg: '#fff' }, g, 0, 1.75, 0.07); return g; },
  wall(p, o) { return box(o.w || 20, o.h || 6, 0.2, o.color || '#e7e1d6', 0, (o.h || 6) / 2, 0, p); },
  floor(p, o) { return box(o.w || 20, 0.1, o.d || 14, o.color || '#c9a77a', 0, -0.05, 0, p); },
  window(p, o) { const g = group(p); box(o.w || 1.6, o.h || 1.2, 0.08, '#fff', 0, 0, 0, g); box((o.w || 1.6) - 0.15, (o.h || 1.2) - 0.15, 0.09, basic(o.glass || '#bfe4ff'), 0, 0, 0.01, g); box(0.06, o.h || 1.2, 0.1, '#fff', 0, 0, 0.02, g); return g; },
  desk(p, o) { const g = group(p); box(1.2, 0.08, 0.7, '#d8b27a', 0, 0.78, 0, g); [[-0.5, -0.28], [0.5, -0.28], [-0.5, 0.28], [0.5, 0.28]].forEach(([x, z]) => box(0.06, 0.78, 0.06, '#888', x, 0.39, z, g)); box(1.1, 0.3, 0.05, '#aaa', 0, 0.55, -0.32, g); return g; },
  chair(p, o) { const g = group(p); box(0.5, 0.06, 0.5, '#d8b27a', 0, 0.45, 0, g); box(0.5, 0.5, 0.06, '#d8b27a', 0, 0.75, -0.22, g); [[-0.2, -0.2], [0.2, -0.2], [-0.2, 0.2], [0.2, 0.2]].forEach(([x, z]) => box(0.05, 0.45, 0.05, '#888', x, 0.22, z, g)); return g; },
  lockers(p, o) { const g = group(p); const n = o.n || 8; for (let i = 0; i < n; i++) { box(0.95, 2.0, 0.6, '#b9bec7', (i - (n - 1) / 2) * 1.0, 1.0, 0, g); box(0.3, 0.05, 0.02, '#777', (i - (n - 1) / 2) * 1.0, 1.4, 0.31, g); } return g; },
  blackboard(p, o) { const g = group(p); box(o.w || 5, 1.8, 0.1, '#2f5d46', 0, 0, 0, g); box((o.w || 5) + 0.2, 0.1, 0.25, '#a07040', 0, -0.95, 0.1, g); if (o.text) textPlane(o.text, (o.w || 5) * 0.8, 1.2, { bg: '#2f5d46', fg: '#f4f4f4', weight: 700 }, g, 0, 0, 0.06); return g; },
  bed(p, o) { const g = group(p); box(1.4, 0.5, 2.4, '#a07040', 0, 0.25, 0, g); box(1.3, 0.25, 2.3, o.color || '#9fd0ff', 0, 0.6, 0.02, g); box(0.9, 0.18, 0.45, '#fff', 0, 0.78, -0.85, g); return g; },
  futon(p, o) { const g = group(p); box(1.3, 0.15, 2.3, '#fff', 0, 0.08, 0, g); box(1.25, 0.2, 1.6, o.color || '#ffb3c1', 0, 0.25, 0.3, g); box(0.8, 0.15, 0.4, '#fff', 0, 0.2, -0.85, g); return g; },
  tv(p, o) { const g = group(p); box(1.6, 0.95, 0.1, '#222', 0, 1.3, 0, g); box(1.45, 0.82, 0.02, basic(o.screen || '#4c7fd9'), 0, 1.3, 0.06, g); box(1.2, 0.7, 0.5, '#8a5a35', 0, 0.35, 0, g); return g; },
  poster(p, o) { return textPlane(o.text || '★', o.w || 0.8, o.h || 1.0, { bg: o.bg || '#ffd43b', fg: o.fg || '#222' }, p, 0, 0, 0); },
  clock(p, o) { const g = group(p); const c = cyl(0.4, 0.4, 0.08, 16, '#fff', 0, 0, 0, g); c.rotation.x = Math.PI / 2; const h1 = box(0.04, 0.25, 0.02, '#222', 0, 0.1, 0.05, g); const h2 = box(0.04, 0.33, 0.02, '#222', 0.08, 0.02, 0.06, g); h2.rotation.z = -1.2; return g; },
  plant(p, o) { const g = group(p); cyl(0.22, 0.17, 0.4, 8, '#c56a3a', 0, 0.2, 0, g); ico(0.38, 0, '#4caf50', 0, 0.65, 0, g); return g; },
  counter(p, o) { const g = group(p); box(o.w || 5, 1.1, 0.7, '#e9e3d6', 0, 0.55, 0, g); box((o.w || 5) + 0.1, 0.08, 0.8, '#b08a5a', 0, 1.12, 0, g); return g; },
  shelf(p, o) { const g = group(p); box(1.6, 2.2, 0.5, '#a07040', 0, 1.1, 0, g); [0.5, 1.1, 1.7].forEach((y, i) => { for (let k = 0; k < 4; k++) box(0.25, 0.35, 0.35, ['#e74c3c', '#3498db', '#f1c40f', '#2ecc71'][(k + i) % 4], -0.5 + k * 0.33, y + 0.2, 0.05, g); }); return g; },
  ring(p, o) { const g = group(p); const n = 12; for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2; const b = box(0.55, 0.42, 0.4, '#7b4fd6', Math.cos(a) * 1.3, Math.sin(a) * 1.3, 0, g); b.rotation.z = a; } const c = mesh(new THREE.CircleGeometry(1.15, 6), basic(o.glow || '#c9b3ff'), 0, 0, 0, g); box(0.9, 0.9, 0.02, basic('#efe6ff'), 0, 0, 0.02, g).rotation.z = 0.3; g.position.y = 1.9; return g; },
  console(p, o) { const g = group(p); box(1.4, 0.9, 0.7, '#9aa4b5', 0, 0.45, 0, g); ['#e33', '#3c3', '#fc3', '#39f'].forEach((c, i) => cyl(0.07, 0.07, 0.05, 8, basic(c), -0.45 + i * 0.3, 0.92, 0.1, g)); box(0.8, 0.45, 0.05, basic('#2b3d5a'), 0, 1.15, -0.2, g); return g; },
  camera(p, o) { const g = group(p); [-1, 0, 1].forEach(k => { const l = box(0.05, 1.4, 0.05, '#333', k * 0.25, 0.65, 0, g); l.rotation.z = k * 0.2; }); box(0.5, 0.4, 0.7, '#333', 0, 1.5, 0, g); cyl(0.15, 0.15, 0.3, 10, '#222', 0, 1.5, 0.45, g).rotation.x = Math.PI / 2; return g; },
  studiolight(p, o) { const g = group(p); box(0.06, 2.4, 0.06, '#333', 0, 1.2, 0, g); box(0.5, 0.4, 0.3, '#333', 0, 2.5, 0, g); box(0.4, 0.3, 0.02, basic('#fff8d8'), 0, 2.5, 0.16, g); return g; },
  newsdesk(p, o) { const g = group(p); box(o.w || 3, 1.0, 0.9, o.color || '#f4f4f4', 0, 0.5, 0, g); box((o.w || 3) + 0.05, 0.25, 0.92, o.stripe || '#2f6fd6', 0, 0.75, 0, g); return g; },
  weatherboard(p, o) {
    const g = group(p); box(3.4, 2.4, 0.1, '#2c7be5', 0, 0, 0, g);
    const land = [[-0.3, 0.3, 0.7, 0.4], [0.2, -0.1, 0.5, 0.9], [-0.7, -0.6, 0.4, 0.35]];
    land.forEach(([x, y, w, h], i) => { const b = box(w, h, 0.02, basic('#7bd389'), x, y, 0.06, g); b.rotation.z = i * 0.5; });
    if (o.icon === 'sun') { const s = cyl(0.35, 0.35, 0.03, 12, basic('#ffcf33'), 0.9, 0.6, 0.08, g); s.rotation.x = Math.PI / 2; }
    if (o.icon === 'rain') { box(0.7, 0.35, 0.03, basic('#dfe6ee'), 0.9, 0.6, 0.08, g); for (let i = 0; i < 3; i++) box(0.05, 0.2, 0.02, basic('#3aa0ff'), 0.7 + i * 0.2, 0.3, 0.09, g); }
    return g;
  },
  tatami(p, o) { const g = group(p); for (let x = -4; x < 4; x += 2) for (let z = -3; z < 3; z += 1) { box(1.95, 0.05, 0.95, '#c7d99a', x + 1, 0.0, z + 0.5, g); } return g; },
  shoji(p, o) { const g = group(p); const w = o.w || 6; box(w, 2.6, 0.1, '#7a5230', 0, 1.3, 0, g); for (let x = -w / 2 + 0.5; x < w / 2; x += 1.0) box(0.9, 2.3, 0.11, basic('#fbf6e9'), x, 1.3, 0.01, g); for (let y = 0.4; y < 2.5; y += 0.45) box(w, 0.03, 0.12, '#7a5230', 0, y, 0.02, g); return g; },
  sudare(p, o) { const g = group(p); for (let y = 0; y < 1.6; y += 0.08) box(o.w || 3, 0.05, 0.03, '#c9a86a', 0, -y, 0, g); return g; },
  lowtable(p, o) { const g = group(p); box(1.4, 0.08, 0.8, '#5a3420', 0, 0.38, 0, g); [[-0.6, -0.3], [0.6, -0.3], [-0.6, 0.3], [0.6, 0.3]].forEach(([x, z]) => box(0.08, 0.38, 0.08, '#5a3420', x, 0.19, z, g)); return g; },
  lantern(p, o) { const g = group(p); box(0.1, 1.0, 0.1, '#5a3420', 0, 0.5, 0, g); box(0.45, 0.55, 0.45, basic('#fff1c9'), 0, 1.2, 0, g); return g; },
  moon(p, o) { const m = cyl(o.r || 0.8, o.r || 0.8, 0.05, 20, basic('#fff6c8'), 0, 0, 0, p); m.rotation.x = Math.PI / 2; return m; },
  fern(p, o) { const g = group(p); for (let i = 0; i < 6; i++) { const l = box(0.18, 1.2, 0.04, o.color || '#4f9d4f', 0, 0.5, 0, g); l.rotation.set(0.6, i, 0); l.position.set(Math.sin(i) * 0.3, 0.5, Math.cos(i) * 0.3); } return g; },
  palm(p, o) { const g = group(p); for (let i = 0; i < 5; i++) box(0.3 - i * 0.03, 0.7, 0.3 - i * 0.03, '#9b7a4a', i * 0.05, 0.35 + i * 0.68, 0, g); for (let i = 0; i < 6; i++) { const l = box(0.25, 0.04, 1.6, '#3f9b4f', 0.2, 3.5, 0, g); l.rotation.set(0.5, i * 1.05, 0); l.translateZ(0.7); } return g; },
  volcano(p, o) { const g = group(p); cone(o.r || 5, o.h || 6, 7, '#7a5c4a', 0, (o.h || 6) / 2, 0, g); cone(1.0, 0.8, 7, basic('#ff5a1f'), 0, (o.h || 6) - 0.2, 0, g); return g; },
  track(p, o) { const g = group(p); for (let i = 0; i < 4; i++) box(o.w || 16, 0.02, 0.08, '#fff', 0, 0.02, i * 0.9 - 1.35, g); box(0.12, 0.02, 3, '#fff', o.goal || 0, 0.025, 0, g); return g; },
  sportstent(p, o) { const g = group(p); box(3, 0.1, 2, o.color || '#fff', 0, 2.2, 0, g); const r = box(3.1, 0.3, 2.1, o.color2 || '#e33', 0, 2.0, 0, g); [[-1.4, -0.9], [1.4, -0.9], [-1.4, 0.9], [1.4, 0.9]].forEach(([x, z]) => box(0.07, 2.2, 0.07, '#ccc', x, 1.1, z, g)); return g; },
  scoreboard(p, o) { const g = group(p); box(3, 1.8, 0.15, '#2b2b2b', 0, 2.2, 0, g); [-1, 1].forEach(x => box(0.1, 1.4, 0.1, '#777', x, 0.7, 0, g)); textPlane(o.text || '赤 120　青 120', 2.8, 1.4, { bg: '#2b2b2b', fg: '#ffd43b' }, g, 0, 2.2, 0.08); return g; },
  basketpole(p, o) { const g = group(p); box(0.08, 3, 0.08, '#ddd', 0, 1.5, 0, g); const b = cyl(0.4, 0.25, 0.4, 10, o.color || '#e33', 0, 3.1, 0, g); return g; },
  flags(p, o) { const g = group(p); const n = 14, w = o.w || 12; for (let i = 0; i < n; i++) { const f = cone(0.18, 0.35, 3, ['#e33', '#fc3', '#3c6', '#39f'][i % 4], -w / 2 + i * w / (n - 1), 0, 0, g); f.rotation.z = Math.PI; } box(w, 0.02, 0.02, '#999', 0, 0.17, 0, g); return g; },
  school(p, o) { const g = group(p); box(14, 5, 3, '#efe7d8', 0, 2.5, 0, g); for (let x = -6; x <= 6; x += 1.5) for (let y = 1.2; y < 5; y += 1.6) box(1.0, 0.8, 0.05, basic('#9fd0f0'), x, y, 1.52, g); cyl(0.4, 0.4, 0.05, 12, '#fff', 0, 4.4, 1.6, g).rotation.x = Math.PI / 2; return g; },
  karaoke(p, o) { const g = group(p); box(1.2, 1.3, 0.8, '#3b3f8f', 0, 0.65, 0, g); box(1.0, 0.65, 0.03, basic(o.screen || '#ff6fd8'), 0, 0.85, 0.41, g); textPlane(o.text || '♪', 0.8, 0.5, { bg: o.screen || '#ff6fd8', fg: '#fff' }, g, 0, 0.85, 0.43); [-0.4, 0.4].forEach(x => cyl(0.12, 0.12, 0.05, 10, '#222', x, 0.25, 0.41, g).rotation.x = Math.PI / 2); return g; },
  micstand(p, o) { const g = group(p); cyl(0.25, 0.25, 0.05, 10, '#333', 0, 0.03, 0, g); box(0.04, 1.5, 0.04, '#555', 0, 0.75, 0, g); sph(0.08, 8, 6, '#999', 0, 1.55, 0.05, g); return g; },
  podium(p, o) { const g = group(p); box(1.2, 1.1, 0.7, o.color || '#2f6fd6', 0, 0.55, 0, g); if (o.text) textPlane(o.text, 1.0, 0.5, { bg: '#fff', fg: '#222' }, g, 0, 0.6, 0.36); return g; },
  banner(p, o) { const g = group(p); box(0.06, 2.6, 0.06, '#888', 0, 1.3, 0, g); textPlane(o.text || '', 0.6, 1.8, { bg: o.bg || '#fff', fg: o.fg || '#c33' }, g, 0.33, 1.6, 0); return g; },
  pond(p, o) { const g = group(p); const r = o.r || 2.2; cyl(r, r, 0.3, 10, basic('#8fd6e8'), 0, 0.05, 0, g); for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; ico(0.45, 0, '#8d8d8d', Math.cos(a) * (r + 0.2), 0.2, Math.sin(a) * (r + 0.2), g); } return g; },
  steam(p, o) { const g = group(p); for (let i = 0; i < 6; i++) { const s = sph(0.3, 6, 4, basic('#ffffff', { transparent: true, opacity: 0.35 }), (i - 2.5) * 0.5, 0.8 + (i % 2) * 0.4, 0, g); s.userData.steam = i; } return g; },
  fence(p, o) { const g = group(p); const w = o.w || 10; for (let x = -w / 2; x <= w / 2; x += 0.22) box(0.18, 2, 0.1, '#b9a36a', x, 1, 0, g); return g; },
  rack(p, o) { const g = group(p); box(2, 0.05, 0.05, '#888', 0, 1.8, 0, g); [-1, 1].forEach(x => box(0.05, 1.8, 0.05, '#888', x, 0.9, 0, g)); for (let i = 0; i < 6; i++) box(0.3, 0.8, 0.12, ['#e57373', '#64b5f6', '#ffd54f', '#81c784', '#ba68c8', '#ff8a65'][i], -0.75 + i * 0.3, 1.35, 0, g); return g; },
  kotatsu(p, o) { const g = group(p); box(1.3, 0.4, 1.3, '#e05050', 0, 0.2, 0, g); box(1.1, 0.06, 1.1, '#a07040', 0, 0.43, 0, g); ico(0.12, 0, '#f6a623', 0, 0.55, 0, g); return g; },
  table(p, o) { const g = group(p); box(o.w || 1.6, 0.08, o.d || 0.9, o.color || '#a07040', 0, 0.8, 0, g); [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([x, z]) => box(0.07, 0.8, 0.07, '#7a5230', x * ((o.w || 1.6) / 2 - 0.1), 0.4, z * ((o.d || 0.9) / 2 - 0.1), g)); return g; },
  item(p, o) { const it = makeItem(o.name); it.scale.setScalar(o.s || 1); p.add(it); return it; },
  bigbox(p, o) { const g = group(p); box(1.0, 0.8, 0.8, '#c99a5b', 0, 0.4, 0, g); box(1.02, 0.08, 0.82, '#e0c08a', 0, 0.8, 0, g); if (o.open) { const f = box(1.0, 0.05, 0.4, '#c99a5b', 0, 0.85, -0.55, g); f.rotation.x = -0.8; } return g; },
  label(p, o) { return textPlane(o.text || '', o.w || 1.5, o.h || 0.5, { bg: o.bg || '#fff', fg: o.fg || '#222' }, p, 0, 0, 0); },
  stairs(p, o) { const g = group(p); for (let i = 0; i < 8; i++) box(1.6, 0.25, 0.4, '#bbb', 0, 0.125 + i * 0.25, -i * 0.4, g); return g; },
  boneplate(p, o) { const g = group(p); for (let i = 0; i < 4; i++) { const b = makeItem('bone'); b.position.set(-0.45 + i * 0.3, 0.86, (i % 2) * 0.1); g.add(b); } return g; },
  curtain(p, o) { const g = group(p); for (let x = -8; x < 8; x += 0.5) box(0.5, 7, 0.2 + (Math.abs(x * 2) % 2) * 0.1, '#b3263a', x, 3.5, 0, g); return g; },
};
