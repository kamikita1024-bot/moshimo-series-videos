// 時代 第4話 もしも恐竜時代に宅配便が届いたら
const tr = (o) => Object.assign({ id: 'trex', x: 1.6, z: -2.5, ry: -20, anim: 'idle' }, o);
const lowCam = { mode: 'custom', pos: [-1.2, 1.8, 9.5], look: [0.6, 3.2, -1] };
module.exports = {
  channel: 'jidai', no: 4,
  title: 'もしも恐竜時代に\n宅配便が届いたら',
  a: { shots: [
    { title: true, set: 'cretaceous', actors: [{ id: 'sato', x: -1, z: 1.5, anim: 'hold2', item: 'box', expr: 'happy' }, tr({})], cam: lowCam },
    { say: ['hakase', 'しまった！ 宅配便の伝票を、装置に入れてしもうた！'], set: 'lab', actors: [{ id: 'hakase', x: 0.6, z: 0.5, anim: 'headhold', expr: 'surprised' }], props: [{ type: 'item', name: 'paper', x: 0.2, y: 2.4, z: 0, fly: [-1.5, -0.3, -1.5], spin: 6 }], cam: { mode: 'mid', on: 'hakase', dx: -0.4 }, sfx: 'whoosh' },
    { say: ['narr', '配達員のサトウさんが着いたのは、なんと6600万年前。'], telop: '6600万年前・白亜紀', set: 'cretaceous', actors: [{ id: 'sato', x: 0, z: 1.5, anim: 'hold2', item: 'box', expr: 'surprised', popIn: 0.1 }], cam: { mode: 'full', on: 'sato' }, flash: true, sfx: 'whoosh' },
    { say: ['sato', 'えーっと、お届け先は…ティラノサウルス様？'], set: 'cretaceous', actors: [{ id: 'sato', x: 0, z: 1.5, anim: 'hold', item: 'paper', expr: 'normal' }], card: { type: 'paper', title: '伝票', rows: [['お届け先', 'ティラノサウルス様'], ['お届け日', '6600万年前']], top: 420 }, cam: { mode: 'mid', on: 'sato' }, burst: [{ text: '？', x: 720, y: 1000, w: 220, size: 90, at: 1.2 }] },
    { dur: 2.4, set: 'cretaceous', shake: true, shakeDur: 2.4, actors: [{ id: 'sato', x: -0.8, z: 2, ry: 160, anim: 'shock', item: 'box', expr: 'surprised' }, { id: 'trex', from: [1.5, -9], to: [1.5, -4], anim: 'stomp', ry: -10 }], cam: { mode: 'wide', z: 13, y: 3.2, ly: 2.2 }, burst: [{ text: 'ドシン', x: 90, y: 520, w: 300 }, { text: 'ドシン', x: 660, y: 700, w: 300, at: 0.6 }], sfx: [{ name: 'stomp', at: 0.05 }, { name: 'stomp', at: 1.2 }] },
    { say: ['trex', 'ガオー！（はーい、ぼくです）'], set: 'cretaceous', actors: [tr({ x: 0.5, z: -1.5, ry: 0, expr: 'happy' })], cam: { mode: 'custom', pos: [0.5, 3.2, 10], look: [0.5, 3.1, -1.5] }, sfx: [{ name: 'boom', at: 0.1, gain: 0.5 }] },
    { say: ['sato', 'お、お荷物です！ ハンコお願いします！'], set: 'cretaceous', actors: [{ id: 'sato', x: -0.8, z: 1.5, ry: 25, anim: 'hold', item: 'stamp', expr: 'surprised' }, tr({})], cam: lowCam, fx: ['sweat'] },
    { say: ['narr', 'ティラノは、ハンコを受け取ろうとした。しかし…'], set: 'cretaceous', actors: [tr({ x: 0.5, z: -1.5, ry: 0, anim: 'reach' })], cam: { mode: 'custom', pos: [0.5, 2.8, 6.5], look: [0.5, 2.4, -1] } },
    { dur: 2.2, set: 'cretaceous', actors: [tr({ x: 0.5, z: -1.5, ry: 0, anim: 'reach' }), { id: 'sato', x: 0.5, z: 0.6, ry: 180, anim: 'hold', item: 'stamp' }], cam: { mode: 'custom', pos: [3.8, 2.6, 6], look: [0.5, 2.0, -0.6] }, burst: [{ text: 'とどか\nない！', x: 640, y: 420, w: 330, color: '#ff5a5a' }], sfx: 'shock' },
    { say: ['trex', 'ガオ…（腕が…短すぎる…）', 'ガオー'], set: 'cretaceous', actors: [tr({ x: 0.5, z: -1.5, ry: 0, anim: 'sad' })], cam: { mode: 'custom', pos: [0.5, 3.2, 10], look: [0.5, 3.1, -1.5] } },
    { end: { big: '荷物は\n受け取れる…？', box: '後編は明日の朝6時', boxColor: '#ffd43b', small: '予想をコメントで！', read: '荷物は、受け取れる？ 後編は、明日の朝6時！' }, set: 'cretaceous', tone: 'red', actors: [tr({ anim: 'reach' }), { id: 'sato', x: -0.8, z: 1.5, ry: 25, anim: 'hold', item: 'stamp', expr: 'surprised' }], cam: lowCam },
  ] },
  b: { shots: [
    { title: true, set: 'cretaceous', actors: [{ id: 'sato', x: -1, z: 1.5, anim: 'hold', item: 'stamp' }, tr({ anim: 'reach' })], cam: lowCam },
    { say: ['recap', '前回、ティラノに荷物を届けたが、腕が短くてハンコが押せない。'], set: 'cretaceous', actors: [tr({ x: 0.5, z: -1.5, ry: 0, anim: 'reach' })], cam: { mode: 'custom', pos: [0.5, 2.8, 6.5], look: [0.5, 2.4, -1] } },
    { say: ['sato', 'サインでもいいんですけど…'], set: 'cretaceous', actors: [{ id: 'sato', x: -0.8, z: 1.5, ry: 25, anim: 'hold', item: 'pen', expr: 'sad' }, tr({ anim: 'reach' })], cam: { mode: 'mid', on: 'sato' } },
    { say: ['trex', 'ガオッ！（そうだ！）', 'ガオッ'], set: 'cretaceous', actors: [tr({ x: 0.5, z: -1.5, ry: 0, anim: 'happy' })], cam: { mode: 'custom', pos: [0.5, 3.2, 10], look: [0.5, 3.1, -1.5] }, burst: [{ text: 'ひらめき！', x: 650, y: 400, w: 320, size: 46 }], sfx: 'ding' },
    { dur: 2.4, set: 'cretaceous', actors: [tr({ x: 0.5, z: -1.5, ry: 0, anim: 'stampfoot' })], props: [{ type: 'item', name: 'paper', x: 0.1, y: 0.02, z: -0.6, rx: -1.57, s: 2.5 }], cam: { mode: 'custom', pos: [0.5, 3.0, 4.0], look: [0.3, 0.6, -1] }, shake: true, burst: [{ text: 'ドーン！', x: 600, y: 480, w: 360, at: 0.55, size: 60 }], sfx: [{ name: 'boom', at: 0.55 }] },
    { say: ['narr', '伝票より大きな、足あとハンコが押された。'], set: 'cretaceous', actors: [], card: { type: 'paper', title: '伝票', rows: [['お届け先', 'ティラノサウルス様'], ['受け取り', '']], stamp: '足あと', stampAt: 0.2, top: 420 }, cam: { mode: 'custom', pos: [0, 3, 9], look: [0, 1.5, 0] }, sfx: [{ name: 'stamp', at: 0.2 }] },
    { say: ['sato', '…はい、受け取りOKです！'], set: 'cretaceous', actors: [{ id: 'sato', x: 0, z: 1.5, anim: 'raise', item: 'paper', expr: 'happy' }], cam: { mode: 'mid', on: 'sato' } },
    { say: ['narr', 'ティラノがワクワクしながら箱を開けると——'], set: 'cretaceous', actors: [tr({ x: 0.5, z: -1.8, ry: 0, anim: 'happy' })], props: [{ type: 'bigbox', x: 0.5, z: 0.4, open: false }], cam: { mode: 'custom', pos: [0.5, 2.8, 7], look: [0.5, 1.8, -0.5] }, sfx: 'drumroll' },
    { dur: 2.2, set: 'cretaceous', actors: [tr({ x: 0.5, z: -1.8, ry: 0, anim: 'idle', expr: 'surprised' })], props: [{ type: 'bigbox', x: 0.5, z: 0.4, open: true }, { type: 'item', name: 'mago', x: 0.5, y: 0.9, z: 0.4, s: 1.6, bob: 0.1 }], card: { type: 'big', text: '中身：孫の手', top: 470 }, cam: { mode: 'custom', pos: [0.5, 2.4, 5.5], look: [0.5, 1.6, 0] }, sfx: 'tada' },
    { say: ['trex', 'ガオー！（これで背中がかける！）', 'ガオー'], set: 'cretaceous', actors: [tr({ x: 0.5, z: -1.5, ry: 0, anim: 'happy' })], props: [{ type: 'item', name: 'mago', x: 1.4, y: 2.4, z: -1.8, s: 2.2, rz: 0.6, bob: 0.25 }], fx: ['hearts'], cam: { mode: 'custom', pos: [0.5, 2.8, 7.5], look: [0.5, 2.6, -1.5] } },
    { say: ['hakase', 'あっ！ わしが注文した孫の手が〜！'], set: 'lab', actors: [{ id: 'hakase', x: 0.6, z: 0.5, anim: 'headhold', expr: 'surprised' }], cam: { mode: 'mid', on: 'hakase', dx: -0.4 }, burst: [{ text: 'ガーン', x: 80, y: 460, w: 300, color: '#7a8cff' }], sfx: 'shock' },
    { end: { big: 'コメントで教えて！', box: 'ティラノに\n送りたいものは？', pill: 'フォローで毎日2話更新', read: 'コメントで教えて！ ティラノに送りたいものは？' }, set: 'cretaceous', actors: [{ id: 'sato', x: -1, z: 1.5, anim: 'wave', expr: 'happy' }, tr({ anim: 'happy' })], cam: lowCam },
  ] },
};
