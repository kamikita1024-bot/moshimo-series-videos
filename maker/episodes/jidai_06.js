// 時代 第6話 もしも戦国武将が運動会に出たら（武将は架空の人物）
const Ho = (o) => Object.assign({ id: 'homura', x: -1.0, z: 0.8, ry: 30, anim: 'idle' }, o);
const Hy = (o) => Object.assign({ id: 'hyo', x: 1.0, z: 0.8, ry: -30, anim: 'idle' }, o);
const balls = [0, 1, 2, 3, 4, 5].map(i => ({ type: 'item', name: 'ball_red', x: -1.2 + i * 0.35, y: 1.2, z: 0.6, fly: [0.6 - i * 0.1, 2.0 + (i % 3) * 0.3, -1.5] }));
module.exports = {
  channel: 'jidai', no: 6,
  title: 'もしも戦国武将が\n運動会に出たら',
  a: { shots: [
    { title: true, set: 'schoolyard', actors: [Ho({ anim: 'raise', item: 'baton' }), Hy({ anim: 'armscross' })], cam: { mode: 'wide', z: 10 } },
    { say: ['hakase', '今日は小学校の運動会に、戦国時代をまぜるぞい！'], set: 'lab', actors: [{ id: 'hakase', x: 0.6, z: 0.5, anim: 'cheer', expr: 'happy' }], cam: { mode: 'mid', on: 'hakase', dx: -0.4 }, sfx: [{ name: 'sparkle', at: 1.0 }] },
    { say: ['narr', '運動会に、戦国武将たちがやってきた。'], telop: 'ひがし小学校 運動会', set: 'schoolyard', actors: [Ho({ popIn: 0.2 }), Hy({ popIn: 0.5 })], cam: { mode: 'wide', z: 10 }, flash: true, sfx: [{ name: 'horagai', at: 0.1 }] },
    { say: ['homura', 'いざ、出陣じゃー！'], set: 'schoolyard', actors: [Ho({ x: 0, z: 1, ry: 0, anim: 'raise', item: 'baton', expr: 'angry' })], cam: { mode: 'mid', on: 'homura' }, burst: [{ text: 'おー！', x: 660, y: 470, w: 280 }] },
    { say: ['narr', '玉入れでは、弓矢の構えで玉を連射。'], set: 'schoolyard', actors: [Ho({ x: -1.2, z: 1, ry: 20, anim: 'point', expr: 'angry' })], props: [{ type: 'basketpole', x: 0.8, z: -1, color: '#e33' }].concat(balls), cam: { mode: 'wide', z: 9, ly: 1.8 }, sfx: [{ name: 'pop', at: 0.2 }, { name: 'pop', at: 0.5 }, { name: 'pop', at: 0.8 }, { name: 'pop', at: 1.1 }] },
    { say: ['narr', '綱引きでは、ほら貝の合図で全軍突撃。'], set: 'schoolyard', actors: [Ho({ x: -1.4, z: 0.8, ry: 90, anim: 'lean', expr: 'angry' }), Hy({ x: 1.4, z: 0.8, ry: -90, anim: 'lean', expr: 'angry' })], props: [{ type: 'item', name: 'baton', x: 0, y: 1.0, z: 0.85, rz: 1.57, s: 7 }], cam: { mode: 'wide', z: 9 }, sfx: 'horagai' },
    { say: ['mom', '…ちょっと、本気すぎない？'], set: 'schoolyard', actors: [{ id: 'mom', x: -0.5, z: 0.8, ry: 15, anim: 'sad', expr: 'sad' }, { id: 'mom2', x: 0.7, z: 0.6, ry: -15, anim: 'sad', expr: 'sad' }], cam: { mode: 'two', on: 'mom', on2: 'mom2' }, burst: [{ text: 'ドン引き', x: 620, y: 440, w: 320, color: '#7a8cff' }] },
    { say: ['hyo', '勝負は、最後のリレーで決めようぞ！'], set: 'schoolyard', actors: [Hy({ x: 0, z: 1, ry: 0, anim: 'point', expr: 'angry' })], cam: { mode: 'mid', on: 'hyo' } },
    { say: ['homura', 'のぞむところじゃ！'], set: 'schoolyard', actors: [Ho({ anim: 'fist', expr: 'angry' }), Hy({ anim: 'armscross', expr: 'angry' })], cam: { mode: 'two', on: 'homura', on2: 'hyo' }, burst: [{ text: 'バチバチ', x: 390, y: 460, w: 300, color: '#ffd43b' }] },
    { say: ['narr', '得点は、赤も青も同点。'], set: 'schoolyard', actors: [], card: { type: 'big', text: '赤 120 − 120 青', top: 470 }, cam: { mode: 'custom', pos: [0, 2.4, 2], look: [0, 2.2, -7] }, sfx: 'drumroll' },
    { end: { big: '最後のリレーで\n勝つのは…？', box: '後編は明日の朝6時', boxColor: '#ffd43b', small: '予想をコメントで！', read: '最後のリレーで勝つのは？ 後編は、明日の朝6時！' }, set: 'schoolyard', tone: 'red', actors: [Ho({ anim: 'fist', expr: 'angry' }), Hy({ anim: 'armscross', expr: 'angry' })], cam: { mode: 'two', on: 'homura', on2: 'hyo' } },
  ] },
  b: { shots: [
    { title: true, set: 'schoolyard', actors: [Ho({ anim: 'raise', item: 'baton' }), Hy({ anim: 'raise', item: 'baton_blue' })], cam: { mode: 'wide', z: 10 } },
    { say: ['recap', '前回、運動会に戦国武将が登場。赤組と青組は同点のまま、最後のリレーへ。'], set: 'schoolyard', actors: [], card: { type: 'big', text: '赤 120 − 120 青', top: 470 }, cam: { mode: 'custom', pos: [0, 2.4, 2], look: [0, 2.2, -7] } },
    { dur: 1.8, set: 'schoolyard', actors: [Ho({ x: -0.6, z: 0.8, ry: -90, anim: 'tired', item: 'baton' }), Hy({ x: 0.6, z: -0.1, ry: -90, anim: 'tired', item: 'baton_blue' })], cam: { mode: 'wide', z: 9 }, burst: [{ text: 'パーン！', x: 620, y: 440, w: 320 }], sfx: 'pistol' },
    { say: ['narr', 'よろいが重くて、武将たちは…おそい。'], set: 'schoolyard', actors: [Ho({ from: [2, 0.8], to: [0.3, 0.8], ry: -90, anim: 'walk', item: 'baton', expr: 'sad' }), Hy({ from: [2.3, -0.1], to: [0.8, -0.1], ry: -90, anim: 'walk', item: 'baton_blue', expr: 'sad' })], cam: { mode: 'wide', z: 9 }, sfx: [{ name: 'stamp', at: 0.3 }, { name: 'stamp', at: 0.9 }, { name: 'stamp', at: 1.5 }] },
    { say: ['homura', 'ぐぬぬ…馬さえあれば…！'], set: 'schoolyard', actors: [Ho({ x: 0, z: 1, ry: 0, anim: 'tired', item: 'baton', expr: 'sad' })], cam: { mode: 'mid', on: 'homura', dy: -0.3 }, fx: ['sweat'] },
    { say: ['yuta', '大将！ バトンを！'], set: 'schoolyard', actors: [{ id: 'yuta', x: 0, z: 1, ry: 20, anim: 'raise', expr: 'happy' }], cam: { mode: 'mid', on: 'yuta' } },
    { say: ['narr', '武将たちは、子どもたちにバトンをつないだ。'], set: 'schoolyard', actors: [Ho({ x: 0.3, z: 0.8, ry: -90, anim: 'hold' }), { id: 'yuta', from: [-0.6, 0.8], to: [-4, 0.8], ry: -90, anim: 'run', item: 'baton', moveAt: 1.0, moveDur: 2.0, expr: 'happy' }, Hy({ x: 0.8, z: -0.1, ry: -90, anim: 'hold' }), { id: 'kid2', from: [-0.2, -0.1], to: [-3.6, -0.1], ry: -90, anim: 'run', item: 'baton_blue', moveAt: 1.1, moveDur: 2.0, expr: 'happy' }], cam: { mode: 'wide', z: 9 }, sfx: [{ name: 'cheer', at: 0.8 }] },
    { dur: 2.2, set: 'schoolyard', actors: [{ id: 'yuta', from: [1.5, 0.8], to: [-1.0, 0.8], ry: -90, anim: 'run', item: 'baton' }, { id: 'kid2', from: [1.5, -0.1], to: [-1.0, -0.1], ry: -90, anim: 'run', item: 'baton_blue' }], props: [{ type: 'item', name: 'baton', x: 0, y: 0.03, z: 0.4, rz: 1.57, rx: 1.57, s: 0.01 }], cam: { mode: 'wide', z: 8 }, burst: [{ text: '同着！', x: 360, y: 460, w: 360, at: 1.2, size: 64 }], fx: ['confetti'], sfx: [{ name: 'cheer', at: 1.0 }, { name: 'pop', at: 1.2 }] },
    { say: ['narr', '結果は、まさかの引き分け。'], set: 'schoolyard', actors: [{ id: 'yuta', x: -0.6, z: 0.8, anim: 'cheer', expr: 'happy' }, { id: 'kid2', x: 0.6, z: 0.8, anim: 'cheer', expr: 'happy' }], card: { type: 'big', text: '引き分け！', color: '#e0322b', top: 480 }, fx: ['confetti'], cam: { mode: 'two', on: 'yuta', on2: 'kid2' }, sfx: 'tada' },
    { say: ['homura', '天下統一より…運動会のほうが楽しいのう。'], set: 'schoolyard', actors: [Ho({ x: -0.5, z: 0.8, ry: 15, anim: 'sit', expr: 'happy' })], cam: { mode: 'mid', on: 'homura', ly: 1.0 } },
    { say: ['hyo', 'まことに。来年もまた、出陣じゃな！'], set: 'schoolyard', actors: [Ho({ x: -0.7, z: 0.8, ry: 25, anim: 'raise', expr: 'happy' }), Hy({ x: 0.7, z: 0.8, ry: -25, anim: 'raise', expr: 'happy' })], cam: { mode: 'two', on: 'homura', on2: 'hyo' } },
    { end: { big: 'コメントで教えて！', box: '運動会でいちばん\n好きな種目は？', pill: 'フォローで毎日2話更新', read: 'コメントで教えて！ 運動会でいちばん好きな種目は？' }, set: 'schoolyard', actors: [Ho({ anim: 'wave', expr: 'happy' }), Hy({ anim: 'wave', expr: 'happy' })], cam: { mode: 'two', on: 'homura', on2: 'hyo' } },
  ] },
};
