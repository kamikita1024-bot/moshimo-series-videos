// 舞台（背景セット）。SETS[名前] = { sky, tone, cam, build(g) }
function P(g, type, x, y, z, o, ry) { const m = PROPS[type](g, o || {}); m.position.set(x, y, z); if (ry) m.rotation.y = ry; return m; }
function ground(g, color, w = 80, d = 80) { const m = box(w, 0.1, d, color, 0, -0.05, 0, g); m.castShadow = false; return m; }

function gymBuild(g, text) {
  ground(g, '#c99a5c'); P(g, 'curtain', 0, 0, -4.2, {}); box(30, 1.0, 3, '#a0703a', 0, 0.5, -2.6, g);
  P(g, 'podium', 0, 1.0, -1.6, { color: '#7a4a2a', text }); box(6, 0.6, 0.05, basic('#fff'), 0, 4.5, -4.0, g);
}
const SETS = {
  lab: { sky: '#dfe6f0', tone: 'indoor', build(g) {
    ground(g, '#c8ccd6'); P(g, 'wall', 0, 0, -3.5, { color: '#e4e8f0', w: 30, h: 8 });
    [-3.2, 3.2].forEach(x => box(0.12, 7, 0.12, '#b8bfcc', x, 3.5, -3.3, g));
    P(g, 'ring', -1.3, 0, -1.5); P(g, 'console', 1.8, 0, -1.6); P(g, 'shelf', 3.6, 0, -3.0);
  } },
  jomon: { sky: '#8fd0ff', tone: 'day', build(g) {
    ground(g, '#a6dd7a'); box(14, 0.11, 7, '#ecd9a0', 0, -0.04, 1, g).castShadow = false;
    P(g, 'mountain', -6, 0, -22, { r: 9, h: 8 }); P(g, 'mountain', 8, 0, -25, { r: 10, h: 9, color: '#a9d3b4' });
    P(g, 'tree', -3.5, 0, -4); P(g, 'tree', 3.6, 0, -5); P(g, 'tree', -5.5, 0, -8); P(g, 'tree', 6, 0, -9); P(g, 'tree', 1, 0, -11);
    P(g, 'tent', -1.5, 0, -4.5); P(g, 'tent', 2.2, 0, -6.5, { color: '#cfa560' }); P(g, 'fire', 1.6, 0, -1.2);
  } },
  tokyo: { sky: '#9fd6ff', tone: 'day', build(g) {
    ground(g, '#c9c9c9'); P(g, 'road', 0, 0, -2.5, { w: 40, d: 3.5 });
    [['#f0b8a8', 6], ['#b8d0f0', 9], ['#f2e2a8', 7], ['#c8e6c9', 10], ['#e0c8f0', 8]].forEach(([c, h], i) => P(g, 'building', -8 + i * 4, 0, -8, { color: c, h, w: 3.5 }));
    P(g, 'lamp', -2.6, 0, -1); P(g, 'lamp', 3.4, 0, -1);
  } },
  slope: { sky: '#9fd6ff', tone: 'day', build(g) {
    ground(g, '#a6dd7a'); P(g, 'river', 0, 0, -3, { w: 40, d: 3 }); P(g, 'bridge', 0, 0, -3, { len: 4 });
    P(g, 'barrier', 0, 0, -1.2); P(g, 'sign', 1.6, 0, -1.2, { text: '工事中', bg: '#f5c518' }); P(g, 'conebar', -1.4, 0, -1); P(g, 'conebar', 1.1, 0, -0.9);
    P(g, 'slope', 0, 0, -5, { w: 10, len: 14, angle: 0.45, color: '#b5e08a' }); for (let i = 0; i < 5; i++) P(g, 'roundtree', -4 + i * 2, Math.sin(0.45) * (2 + i * 1.5), -5 - (2 + i * 1.5) * Math.cos(0.45), {});
    P(g, 'house', -5, 4.4, -12, {}); P(g, 'house', 4, 5.2, -14, { color: '#dfe8f5', roof: '#3d6fb5' });
  } },
  apartment: { sky: '#9fd6ff', tone: 'day', build(g) {
    ground(g, '#cfcfcf'); P(g, 'wall', 0, 0, -1.5, { color: '#f0e6d6', w: 30, h: 8 });
    P(g, 'door', 1.2, 0, -1.38, { text: '101', color: '#6d8fb5' }); P(g, 'plant', 2.4, 0, -1.0); P(g, 'window', -1.6, 1.6, -1.38, {});
  } },
  studio: { sky: '#1f2a44', tone: 'studio', build(g) {
    ground(g, '#2b3350'); P(g, 'wall', 0, 0, -4, { color: '#2f6fd6', w: 30, h: 9 });
    for (let x = -12; x < 12; x += 2.5) box(1.2, 9, 0.05, basic('#4a86e8'), x, 4.5, -3.88, g);
    P(g, 'weatherboard', 1.4, 2.4, -3.6, { icon: 'sun' }); P(g, 'newsdesk', -1.3, 0, -0.8, { w: 2.2, stripe: '#ffd43b' });
    P(g, 'studiolight', -3.4, 0, -2); P(g, 'studiolight', 3.6, 0, -2);
  } },
  studio_rain: { sky: '#1f2a44', tone: 'studio', build(g) { SETS.studio.build(g); P(g, 'weatherboard', 1.4, 2.4, -3.55, { icon: 'rain' }); } },
  morning: { sky: '#bfe6ff', tone: 'day', build(g) {
    ground(g, '#a6dd7a'); [['#f1e3c8', '#b5533c'], ['#dfe8f5', '#3d6fb5'], ['#f6dede', '#7a5c4a']].forEach(([c, r], i) => P(g, 'house', -4.5 + i * 4.5, 0, -6, { color: c, roof: r }));
    P(g, 'roundtree', -2.3, 0, -3); P(g, 'roundtree', 2.5, 0, -3.5);
  } },
  sunset: { sky: '#ff9a5c', tone: 'sunset', build(g) {
    ground(g, '#c79a5c'); P(g, 'mountain', 0, 0, -20, { r: 12, h: 6, color: '#a0624a' }); P(g, 'tent', -3, 0, -6, {}); P(g, 'tree', 3, 0, -5, { color: '#5c8a3c' });
    const s = cyl(1.2, 1.2, 0.05, 20, basic('#ffdb6e'), 2, 4, -18, g); s.rotation.x = Math.PI / 2;
  } },
  cretaceous: { sky: '#ffd9a0', tone: 'day', build(g) {
    ground(g, '#8cc56a'); P(g, 'volcano', -5, 0, -22, { r: 7, h: 9 }); P(g, 'mountain', 9, 0, -24, { r: 9, h: 7, color: '#8db58a' });
    P(g, 'palm', -3.5, 0, -4); P(g, 'palm', 4, 0, -6); P(g, 'fern', -1.8, 0, -2.5); P(g, 'fern', 2.6, 0, -2); P(g, 'fern', 0.5, 0, -6); P(g, 'rock', -2.6, 0, 0.5, { r: 0.4 });
  } },
  heian: { sky: '#f4e6c8', tone: 'indoor', build(g) {
    ground(g, '#b08a5a'); P(g, 'tatami', 0, 0, 0); P(g, 'shoji', 0, 0, -3, { w: 14 });
    P(g, 'sudare', -2.5, 2.7, -2.6, { w: 2.4 }); P(g, 'sudare', 2.5, 2.7, -2.6, { w: 2.4 }); P(g, 'lowtable', 1.6, 0, -1.2); P(g, 'lantern', -3, 0, -1.8);
  } },
  heian_night: { sky: '#1c2340', tone: 'night', build(g) { SETS.heian.build(g); P(g, 'moon', 2.5, 4.6, -2.9, { r: 0.6 }); } },
  schoolyard: { sky: '#9fd6ff', tone: 'day', build(g) {
    ground(g, '#d9b98a'); P(g, 'school', 0, 0, -14); P(g, 'track', 0, 0, 0.5, { w: 30, goal: 99 });
    P(g, 'sportstent', -4.5, 0, -5, { color2: '#e33' }); P(g, 'sportstent', 4.5, 0, -5, { color2: '#36c' }); P(g, 'flags', 0, 3.6, -4, { w: 14 });
    P(g, 'scoreboard', 0, 0, -7, { text: '赤 120　青 120' });
  } },
  jomon_red: { sky: '#e9806a', tone: 'red', build(g) { SETS.jomon.build(g); } },
  // ---- もしも法律！ ----
  news: { sky: '#1f2a44', tone: 'studio', build(g) {
    ground(g, '#24305a'); P(g, 'wall', 0, 0, -3, { color: '#2a5bc4', w: 30, h: 9 });
    box(30, 0.5, 0.06, basic('#ffd43b'), 0, 1.2, -2.85, g); box(30, 1.8, 0.05, basic('#3b73df'), 0, 3.5, -2.88, g);
    P(g, 'newsdesk', 0, 0, -0.3, { w: 3.2, stripe: '#ffd43b', color: '#ffffff' });
  } },
  classroom: { sky: '#f2eee6', tone: 'indoor', build(g) {
    ground(g, '#c9a77a'); P(g, 'wall', 0, 0, -4.2, { color: '#ece4d4', w: 30, h: 8 }); P(g, 'lockers', 0, 0, -3.8, { n: 12 });
    box(30, 0.3, 0.1, '#b9a37f', 0, 3.2, -4.05, g); P(g, 'window', -5.5, 2.4, -4.05, { w: 2.4, h: 1.2 }); P(g, 'clock', 3.5, 3.8, -4.05);
    [[-2.3, -1.6], [0, -1.6], [2.3, -1.6], [-2.3, 0.6], [2.3, 0.6]].forEach(([x, z]) => P(g, 'desk', x, 0, z));
  } },
  classroom_front: { sky: '#f2eee6', tone: 'indoor', build(g) {
    ground(g, '#c9a77a'); P(g, 'wall', 0, 0, -4.2, { color: '#ece4d4', w: 30, h: 8 }); P(g, 'blackboard', 0, 2.3, -4.05, { w: 6, text: '' });
    P(g, 'window', -5.5, 2.4, -4.05, { w: 2.4, h: 1.2 }); P(g, 'clock', 4, 3.8, -4.05);
  } },
  room: { sky: '#f6efe3', tone: 'indoor', build(g) {
    ground(g, '#c9a77a'); P(g, 'wall', 0, 0, -3, { color: '#dfe9f2', w: 30, h: 8 });
    P(g, 'bed', -2.8, 0, -1.6); P(g, 'desk', 2.3, 0, -2.3); P(g, 'chair', 2.3, 0, -1.6, {}, Math.PI); P(g, 'window', 0, 2.3, -2.9, { w: 1.8, h: 1.3 });
    const pst = P(g, 'poster', 3.6, 2.6, -2.88, { text: 'GAME', bg: '#ff6fd8', fg: '#fff' }); P(g, 'tv', -0.3, 0, -2.5, {});
  } },
  room_night: { sky: '#1c2340', tone: 'night', build(g) {
    ground(g, '#8a7458'); P(g, 'wall', 0, 0, -3, { color: '#a8b8d6', w: 30, h: 8 });
    P(g, 'bed', -2.8, 0, -1.6); P(g, 'desk', 2.3, 0, -2.3); P(g, 'window', 0, 2.3, -2.9, { w: 1.8, h: 1.3, glass: '#1a2a55' }); P(g, 'clock', 2.3, 3.6, -2.88);
  } },
  houses_night: { sky: '#162040', tone: 'night', build(g) {
    ground(g, '#3c4a3a'); P(g, 'house', -2.2, 0, -4, { color: '#c9c0b0', roof: '#5a3c2a', lit: true }); P(g, 'house', 2.6, 0, -4.5, { color: '#b8c4d8', roof: '#2d4a7a', lit: true });
    P(g, 'moon', -3, 6, -12, { r: 0.7 }); P(g, 'lamp', 0.3, 0, -1.5);
  } },
  cityhall: { sky: '#eef1f4', tone: 'indoor', build(g) {
    ground(g, '#d9d4cc'); P(g, 'wall', 0, 0, -3.5, { color: '#f2f0ea', w: 30, h: 8 });
    P(g, 'counter', 0, 0, -0.9, { w: 8 }); P(g, 'sign', -2.6, 2.2, -3.4, { text: '受付', post: false, w: 1.6, h: 0.7, bg: '#2f6fd6', fg: '#fff', ph: 0 });
    P(g, 'clock', 3, 3.6, -3.38); P(g, 'plant', -3.5, 0, -2.8); P(g, 'shelf', 3.2, 0, -3.1);
  } },
  square: { sky: '#9fd6ff', tone: 'day', build(g) {
    ground(g, '#cfc6b4'); [['#f0b8a8', 6], ['#b8d0f0', 8], ['#f2e2a8', 7]].forEach(([c, h], i) => P(g, 'building', -5 + i * 5, 0, -9, { color: c, h, w: 4 }));
    P(g, 'roundtree', -4, 0, -3); P(g, 'roundtree', 4, 0, -3.5);
  } },
  onsen: { sky: '#c9e7f5', tone: 'day', build(g) {
    ground(g, '#9a9a8a'); P(g, 'fence', 0, 0, -4, { w: 16 }); P(g, 'pond', 0, 0, -0.8, { r: 2.4 }); P(g, 'steam', 0, 0.2, -0.6, {}); P(g, 'roundtree', -4, 0, -3.2, { color: '#d96b5a' });
  } },
  shop: { sky: '#f6efe3', tone: 'indoor', build(g) {
    ground(g, '#e7dccb'); P(g, 'wall', 0, 0, -3, { color: '#fbe9ef', w: 30, h: 8 }); P(g, 'rack', -2.2, 0, -2.2); P(g, 'rack', 2.4, 0, -2.4); P(g, 'sign', 0, 2.6, -2.9, { text: 'SALE', post: false, ph: 0, bg: '#ff6f86', fg: '#fff' });
  } },
  hallway_night: { sky: '#151a30', tone: 'night', build(g) {
    ground(g, '#5a4a3a'); P(g, 'wall', 0, 0, -2.5, { color: '#6b7a9a', w: 30, h: 8 }); P(g, 'door', -2, 0, -2.38, { color: '#5a4030' }); P(g, 'door', 2, 0, -2.38, { color: '#5a4030' });
  } },
  konbini: { sky: '#eef6f4', tone: 'indoor', build(g) {
    ground(g, '#e8ebe6'); P(g, 'wall', 0, 0, -3.5, { color: '#f7fbfa', w: 30, h: 8 }); box(30, 0.5, 0.06, basic('#2fa36b'), 0, 3.2, -3.35, g); box(30, 0.2, 0.06, basic('#ff8a2d'), 0, 2.85, -3.35, g);
    P(g, 'counter', 0, 0, -0.9, { w: 5 }); box(0.55, 0.4, 0.45, '#333', -1.2, 1.35, -0.9, g); box(0.45, 0.28, 0.02, basic('#7fd3ff'), -1.2, 1.4, -0.66, g);
    P(g, 'rack', -3.6, 0, -2.6); P(g, 'shelf', 3.8, 0, -3.1); P(g, 'sign', -1.6, 2.0, -3.35, { text: 'おでん', post: false, w: 1.2, h: 0.5, ph: 0, bg: '#ff8a2d', fg: '#fff' });
  } },
  konbini_night: { sky: '#0f1730', tone: 'night', build(g) { SETS.konbini.build(g); } },
  // ---- クリスマス ----
  cakeshop_xmas: { sky: '#fdf1ea', tone: 'indoor', build(g) {
    ground(g, '#e7dccb'); P(g, 'wall', 0, 0, -3.5, { color: '#fbe3df', w: 30, h: 8 }); box(30, 0.5, 0.06, basic('#c62f35'), 0, 3.5, -3.35, g);
    P(g, 'lights', 0, 3.1, -3.2, {}); P(g, 'sign', 0, 2.1, -3.35, { text: 'クリスマスケーキ', post: false, w: 3, h: 0.7, ph: 0, bg: '#2f8f4f', fg: '#fff' });
    P(g, 'counter', 0, 0, -0.9, { w: 5 }); P(g, 'xmastree', -2.7, 0, -2.4); P(g, 'xmastree', 3.0, 0, -2.5);
  } },
  street_xmas: { sky: '#141c3c', tone: 'indoor', build(g) {
    ground(g, '#dfe6f2'); [['#7a86a8', 7], ['#8a7898', 9], ['#6f8a9a', 8], ['#8a8078', 10], ['#76809e', 7]].forEach(([c, h], i) => { P(g, 'building', -8 + i * 4, 0, -9, { color: c, h, w: 3.5, win: '#ffe9a6' }); P(g, 'snowcap', -8 + i * 4, h + 0.05, -9, { w: 3.6, d: 3.1 }); });
    P(g, 'xmastree', 0, 0, -2.8, {}).scale.setScalar(1.7); P(g, 'lights', 0, 5.2, -5, { w: 18, n: 32 }); P(g, 'lamp', -3.2, 0, -1.5); P(g, 'lamp', 3.4, 0, -1.5);
  } },
  room_xmas: { sky: '#1c2340', tone: 'indoor', build(g) {
    SETS.room_night.build(g); P(g, 'lights', 0, 3.9, -2.8, {}); P(g, 'xmastree', 1.1, 0, -2.1, {});
  } },
  classroom_xmas: { sky: '#f2eee6', tone: 'indoor', build(g) {
    SETS.classroom.build(g); P(g, 'lights', 0, 3.7, -3.5, { w: 16, n: 30 }); P(g, 'xmastree', 1.2, 0, -3.0, {});
  } },
  gym: { sky: '#3a2a20', tone: 'indoor', build(g) { gymBuild(g, '生徒会'); } },
  gym_grad: { sky: '#3a2a20', tone: 'indoor', build(g) { gymBuild(g, '卒業式'); P(g, 'flags', 0, 4.0, -3.9, { w: 10 }); P(g, 'plant', -3.2, 1.0, -2.0); P(g, 'plant', 3.2, 1.0, -2.0); } },
  festival: { sky: '#f2eee6', tone: 'indoor', build(g) {
    SETS.classroom.build(g); P(g, 'flags', 0, 3.4, -3.6, { w: 12 }); P(g, 'banner', -4, 0, -3.2, { text: '文化祭', bg: '#fff', fg: '#c33' });
  } },
  festival_red: { sky: '#e9806a', tone: 'red', build(g) { SETS.festival.build(g); } },
  stage: { sky: '#3a1020', tone: 'studio', build(g) { ground(g, '#a0703a'); P(g, 'curtain', 0, 0, -3.5, {}); } },
  sky: { sky: '#9fd6ff', tone: 'day', build(g) { ground(g, '#a6dd7a'); P(g, 'roundtree', -3, 0, -8); } },
  plain: { sky: '#ffe9a6', tone: 'day', build(g) { ground(g, '#ffe9a6'); } },
};
