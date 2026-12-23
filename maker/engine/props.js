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
  // ---- お正月（ny1_）----
  ny1_torii(p, o) {
    const g = group(p); const R = o.color || '#d8432f', w = o.w || 4.4;
    [-1, 1].forEach(s => { cyl(0.17, 0.19, 3.3, 10, R, s * (w / 2 - 0.6), 1.65, 0, g); cyl(0.24, 0.24, 0.3, 10, '#2a2a2a', s * (w / 2 - 0.6), 0.15, 0, g); });
    box(w, 0.24, 0.34, '#2a2a2a', 0, 3.42, 0, g); box(w - 0.3, 0.22, 0.3, R, 0, 3.2, 0, g); box(w - 0.8, 0.17, 0.2, R, 0, 2.62, 0, g); box(0.14, 0.5, 0.14, R, 0, 2.9, 0, g);
    return g;
  },
  ny1_haiden(p, o) {
    const g = group(p);
    box(6.4, 0.5, 4, '#b9b0a0', 0, 0.25, 0, g); box(5.2, 2.3, 3, '#f3ead6', 0, 1.65, -0.2, g);
    [-2.5, -0.9, 0.9, 2.5].forEach(x => box(0.22, 2.3, 0.22, '#a4462c', x, 1.65, 1.35, g)); box(5.4, 0.22, 0.24, '#a4462c', 0, 2.75, 1.35, g);
    [-1, 1].forEach(s => { const r = box(6.8, 0.2, 2.7, '#3d4c45', 0, 3.55, s * 1.05 - 0.2, g); r.rotation.x = s * 0.55; });
    box(6.9, 0.25, 0.3, '#2f3a35', 0, 4.25, -0.2, g);
    const rope = cyl(0.13, 0.13, 3.6, 8, '#dcc27a', 0, 2.45, 1.5, g); rope.rotation.z = Math.PI / 2;
    [-1.3, -0.45, 0.45, 1.3].forEach(x => { box(0.12, 0.2, 0.02, '#fff', x, 2.2, 1.6, g); box(0.12, 0.2, 0.02, '#fff', x + 0.06, 2.0, 1.6, g); });
    sph(0.2, 10, 8, '#e6b422', 0, 2.25, 1.62, g); box(0.07, 1.2, 0.07, '#d33', 0, 1.5, 1.62, g); box(0.06, 1.2, 0.06, '#fff', 0.07, 1.5, 1.62, g);
    box(2.4, 0.18, 0.6, '#9a9286', 0, 0.09, 2.2, g);
    return g;
  },
  ny1_saisen(p, o) {
    const g = group(p); box(1.7, 0.75, 0.8, '#7a4a2a', 0, 0.38, 0, g);
    for (let x = -0.7; x <= 0.71; x += 0.2) box(0.08, 0.04, 0.78, '#5a3420', x, 0.78, 0, g);
    textPlane('賽銭', 0.9, 0.35, { bg: '#7a4a2a', fg: '#fff' }, g, 0, 0.42, 0.41); return g;
  },
  ny1_musubi(p, o) {
    const g = group(p); const w = o.w || 2.4, r = rng(o.seed || 5);
    [-1, 1].forEach(s => box(0.1, 1.9, 0.1, '#7a5230', s * w / 2, 0.95, 0, g)); box(w + 0.3, 0.1, 0.14, '#5a3c22', 0, 1.92, 0, g);
    [1.0, 1.3, 1.6].forEach((y, k) => { box(w, 0.025, 0.025, '#555', 0, y, 0, g); const n = o.n || 11; for (let i = 0; i < n; i++) { const x = -w / 2 + 0.15 + (i + r() * 0.5) * (w - 0.3) / n; const m = box(0.07, 0.16, 0.03, '#fdfdf5', x, y - 0.05, 0.02, g); m.rotation.z = (r() - 0.5) * 0.6; } });
    return g;
  },
  ny1_juyo(p, o) {
    const g = group(p); box(2.6, 1.0, 0.8, '#9a5a32', 0, 0.5, 0, g); box(2.7, 0.08, 0.9, '#5a3420', 0, 1.02, 0, g);
    [-1.25, 1.25].forEach(x => box(0.1, 2.4, 0.1, '#5a3420', x, 1.2, -0.3, g)); const rf = box(3.0, 0.12, 1.3, '#3d4c45', 0, 2.45, -0.1, g); rf.rotation.x = 0.2;
    textPlane('おみくじ', 1.3, 0.3, { bg: '#fff', fg: '#c0392b' }, g, 0, 2.3, -0.24);
    const kb = cyl(0.17, 0.17, 0.55, 6, '#c0392b', -0.6, 1.33, 0, g); cyl(0.05, 0.05, 0.12, 6, '#e6c34a', -0.6, 1.66, 0, g);
    box(0.5, 0.2, 0.3, '#fdfdf5', 0.6, 1.15, 0, g); return g;
  },
  ny1_toro(p, o) {
    const g = group(p); const c = '#a9a59c'; box(0.6, 0.2, 0.6, c, 0, 0.1, 0, g); cyl(0.13, 0.16, 1.0, 6, c, 0, 0.7, 0, g); box(0.55, 0.15, 0.55, c, 0, 1.25, 0, g);
    box(0.42, 0.4, 0.42, c, 0, 1.52, 0, g); box(0.26, 0.22, 0.44, basic('#fff1c9'), 0, 1.52, 0, g); cone(0.5, 0.35, 4, c, 0, 1.9, 0, g).rotation.y = Math.PI / 4; ico(0.08, 0, c, 0, 2.12, 0, g); return g;
  },
  ny1_jinmaku(p, o) {
    const g = group(p); const w = o.w || 6;
    for (let x = -w / 2; x <= w / 2 + 0.01; x += w / 4) box(0.08, 2.1, 0.08, '#5a3420', x, 1.05, 0, g);
    box(w, 1.5, 0.04, '#f4f1ea', 0, 1.2, 0, g); [1.72, 0.68].forEach(y => box(w, 0.18, 0.05, '#2a2a2a', 0, y, 0, g));
    [-w / 4, w / 4].forEach(x => { const a = cyl(0.36, 0.36, 0.02, 16, '#2a2a2a', x, 1.2, 0.04, g); a.rotation.x = Math.PI / 2; const b = cyl(0.24, 0.24, 0.02, 16, '#f4f1ea', x, 1.2, 0.05, g); b.rotation.x = Math.PI / 2; const c = cyl(0.1, 0.1, 0.02, 12, '#c0392b', x, 1.2, 0.06, g); c.rotation.x = Math.PI / 2; });
    return g;
  },
  ny1_shogi(p, o) {
    const g = group(p); box(0.6, 0.05, 0.42, '#3a2a20', 0, 0.5, 0, g);
    [-1, 1].forEach(s => { const l = box(0.05, 0.62, 0.05, '#5a3420', s * 0.22, 0.25, 0, g); l.rotation.x = 0.6; const m = box(0.05, 0.62, 0.05, '#5a3420', s * 0.22, 0.25, 0, g); m.rotation.x = -0.6; });
    return g;
  },
  ny1_fuji(p, o) {
    const g = group(p); const r = o.r || 9, h = o.h || 8;
    cone(r, h, 9, o.color || '#5f86c8', 0, h / 2, 0, g); cone(r * 0.37, h * 0.37, 9, '#ffffff', 0, h - h * 0.37 / 2 + 0.02, 0, g); return g;
  },
  ny1_sun(p, o) { const s = cyl(o.r || 1.6, o.r || 1.6, 0.05, 24, basic(o.color || '#ff7a3a'), 0, 0, 0, p); s.rotation.x = Math.PI / 2; return s; },
  ny1_cloud(p, o) { const g = group(p); [[0, 0, 0.7], [0.7, -0.1, 0.55], [-0.7, -0.1, 0.55], [0.3, 0.35, 0.5]].forEach(([x, y, r]) => sph(r, 8, 6, o.color || '#ffffff', x, y, 0, g)); return g; },
  ny1_taka(p, o) {
    const g = group(p); const b = sph(0.38, 10, 8, '#7a5232', 0, 0, 0, g); b.scale.set(0.8, 0.8, 1.3);
    sph(0.22, 10, 8, '#efe6d6', 0, 0.22, 0.42, g); const k = cone(0.07, 0.2, 5, '#f2c12e', 0, 0.18, 0.7, g); k.rotation.x = Math.PI / 2;
    [-1, 1].forEach(s => { const w = box(1.3, 0.05, 0.5, '#5e3e24', s * 0.75, 0.08, 0, g); w.rotation.z = s * 0.25; });
    box(0.35, 0.05, 0.4, '#5e3e24', 0, 0, -0.6, g); [-0.08, 0.08].forEach(x => box(0.07, 0.07, 0.03, basic('#111'), x, 0.28, 0.62, g)); return g;
  },
  ny1_nasu(p, o) {
    const g = group(p); const pu = o.color || '#5b2a82', gr = '#3e8a3a';
    const b = sph(0.62, 14, 10, pu, 0, 0.68, 0, g); b.scale.set(1, 1.15, 0.95);
    for (let i = 0; i < 7; i++) { const a = i / 7 * Math.PI * 2; const l = cone(0.16, 0.45, 4, gr, Math.sin(a) * 0.45, 1.25, Math.cos(a) * 0.42, g); l.rotation.set(Math.cos(a) * 2.4, 0, -Math.sin(a) * 2.4); }
    const cap = cone(0.6, 0.22, 10, gr, 0, 2.26, -0.02, g); for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2 + 0.3; const l = cone(0.12, 0.38, 4, gr, Math.sin(a) * 0.5, 2.1, Math.cos(a) * 0.48, g); l.rotation.set(Math.cos(a) * 2.5, 0, -Math.sin(a) * 2.5); }
    cyl(0.07, 0.1, 0.35, 6, '#4f7a2a', 0, 2.5, -0.02, g); return g;
  },
  ny1_kagami(p, o) {
    const g = group(p); box(0.5, 0.12, 0.5, '#e8d6a0', 0, 0.06, 0, g); const a = sph(0.24, 12, 8, '#fbf8ef', 0, 0.2, 0, g); a.scale.set(1, 0.5, 1);
    const b = sph(0.18, 12, 8, '#fbf8ef', 0, 0.34, 0, g); b.scale.set(1, 0.55, 1); sph(0.09, 8, 6, '#ff9a1f', 0, 0.47, 0, g); return g;
  },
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
  // ---- nye2（年末スペシャル：年越し）----
  nye2_soba(p, o) { // 年越しそば（どんぶり・麺・えび天・ねぎ）
    const g = group(p); cyl(0.3, 0.2, 0.22, 12, o.color || '#2a1d1a', 0, 0.11, 0, g); cyl(0.31, 0.31, 0.03, 12, '#b5333a', 0, 0.215, 0, g);
    cyl(0.27, 0.27, 0.02, 12, basic('#8a5a2a'), 0, 0.2, 0, g); for (let i = 0; i < 7; i++) box(0.42, 0.018, 0.03, '#a89070', 0, 0.215, -0.15 + i * 0.05, g).rotation.y = (i % 2 ? 0.25 : -0.2);
    if (o.ebi !== false) { const e = box(0.32, 0.08, 0.09, '#e0a040', 0.02, 0.25, 0.04, g); e.rotation.y = 0.5; box(0.05, 0.06, 0.07, '#e0402a', 0.17, 0.25, -0.05, g); }
    [[-0.12, -0.08], [-0.08, 0.1], [0.1, 0.12]].forEach(([x, z]) => box(0.05, 0.02, 0.05, '#6fc04a', x, 0.23, z, g)); return g;
  },
  nye2_tvtext(p, o) { return textPlane(o.text || '', o.w || 1.4, o.h || 0.76, { bg: o.bg || '#1d2a6a', fg: o.fg || '#ffffff' }, p, 0, 0, 0); },
  boneplate(p, o) { const g = group(p); for (let i = 0; i < 4; i++) { const b = makeItem('bone'); b.position.set(-0.45 + i * 0.3, 0.86, (i % 2) * 0.1); g.add(b); } return g; },
  curtain(p, o) { const g = group(p); for (let x = -8; x < 8; x += 0.5) box(0.5, 7, 0.2 + (Math.abs(x * 2) % 2) * 0.1, '#b3263a', x, 3.5, 0, g); return g; },
  // ---- ny2（正月スペシャル：お年玉）----
  ny2_mikan(p, o) { // みかんのかご
    const g = group(p); cyl(0.26, 0.2, 0.1, 10, '#b5834a', 0, 0.05, 0, g);
    [[0, 0.15, 0], [0.13, 0.14, 0.06], [-0.12, 0.14, 0.07], [0.03, 0.14, -0.13], [0.02, 0.27, 0.02]].forEach(([x, y, z]) => { const m = sph(0.1, 10, 8, '#ff9a1f', x, y, z, g); m.scale.y = 0.85; box(0.03, 0.02, 0.03, '#3c8a3c', x, y + 0.09, z, g); });
    return g;
  },
  ny2_kotatsu(p, o) { // こたつ（ふとん＋天板＋みかん）
    const g = group(p); const w = o.w || 1.9, d = o.d || 1.3;
    box(w + 0.35, 0.42, d + 0.35, o.color || '#c8453a', 0, 0.21, 0, g); box(w + 0.37, 0.06, d + 0.37, o.color2 || '#e8b04a', 0, 0.1, 0, g);
    box(w, 0.07, d, '#8a5a35', 0, 0.46, 0, g);
    if (o.mikan !== false) { const m = PROPS.ny2_mikan(g, {}); m.position.set(o.mx || 0.45, 0.5, -0.15); }
    return g;
  },
  ny2_kagami(p, o) { // 鏡もち（三方の上）
    const g = group(p); box(0.62, 0.32, 0.62, '#e0c48a', 0, 0.16, 0, g); box(0.66, 0.05, 0.66, '#d4b070', 0, 0.34, 0, g); box(0.5, 0.02, 0.5, '#ffffff', 0, 0.375, 0, g).rotation.y = Math.PI / 4;
    const m1 = sph(0.27, 14, 10, '#fbf8ee', 0, 0.48, 0, g); m1.scale.y = 0.5; const m2 = sph(0.2, 14, 10, '#fbf8ee', 0, 0.63, 0, g); m2.scale.y = 0.55;
    sph(0.09, 10, 8, '#ff8a1a', 0, 0.75, 0, g); box(0.1, 0.02, 0.05, '#3c8a3c', 0.04, 0.83, 0, g).rotation.z = 0.4;
    return g;
  },
  ny2_kakejiku(p, o) { // かけじく（o.text を縦書き）
    const g = group(p); const h = o.h || 2.0, w = o.w || 0.7; cyl(0.03, 0.03, w + 0.15, 6, '#5a3420', 0, h / 2, 0.03, g).rotation.z = Math.PI / 2; cyl(0.03, 0.03, w + 0.15, 6, '#5a3420', 0, -h / 2, 0.03, g).rotation.z = Math.PI / 2;
    box(w + 0.08, h, 0.02, '#a8b89a', 0, 0, 0, g); textPlane(String(o.text || '謹賀新年').split('').join('\n'), w, h - 0.2, { bg: '#fbf6e9', fg: '#222', weight: 700 }, g, 0, 0, 0.015);
    return g;
  },
  ny2_pochi(p, o) { // お年玉袋（ぽち袋）
    const g = group(p); const c = o.color || '#e8455a'; box(0.26, 0.4, 0.02, c, 0, 0, 0, g); box(0.26, 0.04, 0.025, '#f2d24c', 0, -0.06, 0, g);
    textPlane(o.text || 'お年玉', 0.1, 0.24, { bg: '#ffffff', fg: '#c0392b', weight: 900 }, g, 0, 0.06, 0.013).geometry.rotateZ(0);
    return g;
  },
  ny2_bill(p, o) { // 1万円札
    const g = group(p); box(0.5, 0.26, 0.005, '#e9e2c8', 0, 0, 0, g); textPlane('10000', 0.22, 0.08, { bg: '#e9e2c8', fg: '#6a5a3a' }, g, -0.1, 0.07, 0.004); cyl(0.06, 0.06, 0.004, 10, basic('#c9b98a'), 0.13, 0, 0.004, g).rotation.x = Math.PI / 2; return g;
  },
  ny2_donguri(p, o) { // どんぐりの山（o.n 個、o.r の広さ）
    const g = group(p); const n = o.n || 14, r = o.r || 0.45; let s = o.seed || 3; const rnd = () => (s = (s * 9301 + 49297) % 233280) / 233280;
    for (let i = 0; i < n; i++) { const a = rnd() * Math.PI * 2, rr = Math.sqrt(rnd()) * r, x = Math.cos(a) * rr, z = Math.sin(a) * rr, y = o.flat ? 0 : Math.max(0, (r - rr) * 0.35);
      const k = group(g, x, y, z); k.rotation.set(rnd() * 1.4, rnd() * 3, rnd() * 1.4); const b = sph(0.07, 8, 6, '#9a5a2a', 0, 0.07, 0, k); b.scale.set(0.85, 1.15, 0.85); const c = sph(0.062, 8, 4, '#6a4a2a', 0, 0.13, 0, k); c.scale.y = 0.6; box(0.015, 0.04, 0.015, '#4a3020', 0, 0.18, 0, k); }
    return g;
  },
  ny2_kadomatsu(p, o) { // 門松
    const g = group(p); cyl(0.36, 0.42, 0.55, 10, '#c9a86a', 0, 0.27, 0, g); [[0, 1.5], [-0.14, 1.15], [0.14, 1.25]].forEach(([x, h]) => { cyl(0.07, 0.07, h, 6, '#6fae4a', x, 0.3 + h / 2, 0, g); cyl(0.075, 0.075, 0.02, 6, '#e8f0c0', x, 0.3 + h, 0, g); });
    [-0.3, 0.3].forEach(x => cone(0.25, 0.5, 6, '#2f7a3a', x, 0.7, 0.05, g)); return g;
  },
  // ---- nye1（年末スペシャル：大掃除）----
  nye1_broom(p, o) { // すす払いの笹竹
    const g = group(p); const L = o.len || 2.6; cyl(0.04, 0.05, L, 6, '#b9a24a', 0, L / 2, 0, g);
    [0.55, 0.8, 1.05].forEach(y => cyl(0.055, 0.055, 0.04, 6, '#8a7a30', 0, L * y, 0, g));
    for (let i = 0; i < 9; i++) { const a = i * 0.7, r = 0.12 + (i % 3) * 0.07; const l = cone(0.13, 0.55, 4, i % 2 ? '#5f9e4a' : '#4f8a3c', Math.cos(a) * r, L + 0.05 + (i % 3) * 0.15, Math.sin(a) * r, g); l.rotation.set(Math.sin(a) * 0.7, 0, -Math.cos(a) * 0.7); }
    return g;
  },
  nye1_controller(p, o) { // ゲームのコントローラー（o.broken でボタンが1つ取れてヒビ）
    const g = group(p); const c = o.color || '#3a3f4a';
    box(0.5, 0.1, 0.24, c, 0, 0, 0, g); [-0.24, 0.24].forEach(x => { const h = cyl(0.09, 0.07, 0.24, 8, c, x, -0.02, 0.1, g); h.rotation.x = Math.PI / 2 - 0.5; });
    box(0.05, 0.02, 0.15, '#222', -0.15, 0.06, 0, g); box(0.15, 0.02, 0.05, '#222', -0.15, 0.06, 0, g);
    [['#e33', 0.2, 0], ['#3c6', 0.13, -0.06], ['#39f', 0.13, 0.06], ['#fc3', 0.06, 0]].forEach(([bc, x, z], i) => { if (o.broken && i === 0) return; cyl(0.025, 0.025, 0.03, 8, basic(bc), x, 0.06, z, g); });
    if (o.broken) { cyl(0.028, 0.028, 0.012, 8, basic('#111'), 0.2, 0.052, 0, g); const k = box(0.16, 0.012, 0.012, basic('#ddd'), 0.12, 0.055, 0.07, g); k.rotation.y = 0.6; }
    return g;
  },
  nye1_clutter(p, o) { // 散らかった物の山（服・プリント・箱・空きカン）
    const g = group(p); const w = o.w || 6, d = o.d || 3, n = o.n || 26; let s = o.seed || 7; const rnd = () => (s = (s * 9301 + 49297) % 233280) / 233280;
    const cols = ['#e57373', '#64b5f6', '#ffd54f', '#81c784', '#ba68c8', '#ff8a65', '#9e9e9e', '#4a5a7a'];
    for (let i = 0; i < n; i++) {
      const x = (rnd() - 0.5) * w, z = (rnd() - 0.5) * d, t = Math.floor(rnd() * 5), c = cols[Math.floor(rnd() * cols.length)];
      let m;
      if (t === 0) m = box(0.55, 0.12, 0.45, c, x, 0.06, z, g); // 服
      else if (t === 1) m = box(0.3, 0.01, 0.42, '#fdfdf5', x, 0.01 + rnd() * 0.05, z, g); // プリント
      else if (t === 2) { const h = 0.25 + rnd() * 0.3; m = box(0.45, h, 0.4, '#c99a5b', x, h / 2, z, g); } // 段ボール
      else if (t === 3) m = cyl(0.06, 0.06, 0.18, 8, c, x, 0.09, z, g); // カン
      else { m = box(0.5, 0.06, 0.5, '#f2e2b8', x, 0.03, z, g); } // ピザの箱
      m.rotation.y = rnd() * 3;
    }
    return g;
  },
  nye1_trashbag(p, o) { const g = group(p); const n = o.n || 3; for (let i = 0; i < n; i++) { const x = (i - (n - 1) / 2) * 0.62, z = (i % 2) * 0.25; const b = ico(0.32, 1, o.color || '#dfe8ee', x, 0.3, z, g); b.scale.set(1, 1.15, 1); cone(0.09, 0.2, 6, o.color || '#dfe8ee', x, 0.72, z, g); } return g; },
  nye1_photo(p, o) { // 写真立て（ふたりの写真）
    const g = group(p); box(0.5, 0.4, 0.04, '#8a5a35', 0, 0.2, 0, g); box(0.42, 0.32, 0.045, basic('#bfe4ff'), 0, 0.2, 0.005, g);
    [[-0.08, '#ffd54f'], [0.08, '#5b8bd8']].forEach(([x, c]) => { box(0.08, 0.1, 0.05, basic(c), x, 0.12, 0.01, g); sph(0.045, 8, 6, basic('#f2c9a0'), x, 0.23, 0.02, g); });
    const b = box(0.04, 0.3, 0.04, '#8a5a35', 0, 0.12, -0.1, g); b.rotation.x = 0.4; return g;
  },
};
