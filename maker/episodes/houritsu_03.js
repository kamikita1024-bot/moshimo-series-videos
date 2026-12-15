// 法律 第3話 もしもあだ名は本人が決める法ができたら
const ANA = { id: 'ana', x: 0, z: -1.1, anim: 'idle' };
const anaCam = { mode: 'mid', on: 'ana', ly: 1.75 };
const MAD = { id: 'madoguchi', x: 0.3, z: -1.5, anim: 'idle' };
module.exports = {
  channel: 'houritsu', no: 3,
  title: 'もしも\nあだ名は本人が\n決める法ができたら',
  a: { shots: [
    { title: true, set: 'classroom', actors: [{ id: 'haruto', x: 0, z: 0.8, anim: 'think' }, { id: 'souta', x: -1.3, z: 0.4, anim: 'idle' }, { id: 'mio', x: 1.3, z: 0.4, anim: 'idle' }], cam: { mode: 'wide', z: 10 } },
    { say: ['ana', '速報です。あだ名は、本人が役所に届け出ることになりました。'], badge: '速報', set: 'news', actors: [ANA], cam: anaCam, sfx: 'chime' },
    { say: ['ana', '届け出たあだ名いがいで呼ぶと、違法です。'], set: 'news', actors: [ANA], card: { type: 'big', text: 'あだ名は\n届け出制', color: '#e0322b', top: 470 }, cam: anaCam },
    { say: ['haruto', 'へぇ〜。オレはなんにしよかな。'], set: 'classroom', actors: [{ id: 'haruto', x: 0, z: 0.8, anim: 'think', expr: 'happy' }], cam: { mode: 'mid', on: 'haruto' } },
    { say: ['narr', 'ところが、ハルトの届け出用紙は、すでに出されていた。'], set: 'cityhall', actors: [MAD], card: { type: 'paper', title: 'あだ名 届け出用紙', rows: [['名前', 'ハルト'], ['あだ名', 'ハルトン・ゴリラ']], top: 430 }, cam: { mode: 'custom', pos: [0, 2.2, 7], look: [0, 1.6, -1] } },
    { say: ['souta', 'ごめん！ ふざけて書いたら、まちがえて出されちゃった…'], set: 'classroom', actors: [{ id: 'souta', x: 0, z: 0.8, anim: 'clap', expr: 'sad' }], cam: { mode: 'mid', on: 'souta' }, fx: ['sweat'] },
    { say: ['haruto', 'ハルトン・ゴリラて！ 一生それで呼ばれるんか！？'], set: 'classroom', actors: [{ id: 'haruto', x: 0, z: 0.8, anim: 'headhold', expr: 'surprised' }], cam: { mode: 'close', on: 'haruto' }, burst: [{ text: 'ゴリラ！？', x: 640, y: 440, w: 330, size: 48 }], sfx: 'shock' },
    { say: ['narr', '受理まで、あと1時間。'], set: 'classroom', actors: [{ id: 'haruto', x: 0, z: 0.8, anim: 'idle', expr: 'surprised' }], card: { type: 'timer', count: '3600,1', top: 480 }, cam: { mode: 'mid', on: 'haruto' }, sfx: 'tick' },
    { say: ['haruto', 'あかん、走るで！'], set: 'classroom', actors: [{ id: 'haruto', from: [0, 0.8], to: [4.5, 0.8], ry: 90, anim: 'run', expr: 'angry', moveAt: 0.5, moveDur: 1.2 }], cam: { mode: 'wide', z: 9 }, sfx: [{ name: 'whoosh', at: 0.5 }] },
    { say: ['mio', 'ハルくん、待って！'], set: 'classroom', actors: [{ id: 'mio', x: 0, z: 0.8, ry: 60, anim: 'point', expr: 'surprised' }], cam: { mode: 'mid', on: 'mio' } },
    { end: { big: 'ハルトのあだ名は\nどうなる…？', box: '後編は明日の朝6時', boxColor: '#ffd43b', small: '予想をコメントで！', read: 'ハルトのあだ名は、どうなる？ 後編は、明日の朝6時！' }, set: 'cityhall', tone: 'red', actors: [MAD], card: { type: 'paper', title: 'あだ名 届け出用紙', rows: [['あだ名', 'ハルトン・ゴリラ']], top: 1240 }, cam: { mode: 'custom', pos: [0, 2.2, 7], look: [0, 1.6, -1] } },
  ] },
  b: { shots: [
    { title: true, set: 'cityhall', actors: [{ id: 'haruto', x: 0, z: 0.2, ry: 180, anim: 'lean' }, MAD], cam: { mode: 'wide', z: 9 } },
    { say: ['recap', '前回、ハルトのあだ名が「ハルトン・ゴリラ」で届け出られてしまった。'], set: 'cityhall', actors: [MAD], card: { type: 'paper', title: 'あだ名 届け出用紙', rows: [['名前', 'ハルト'], ['あだ名', 'ハルトン・ゴリラ']], top: 430 }, cam: { mode: 'custom', pos: [0, 2.2, 7], look: [0, 1.6, -1] } },
    { say: ['haruto', '待ってください！ 書き直させてください！'], set: 'cityhall', actors: [{ id: 'haruto', from: [-4, 0.2], to: [-0.4, 0.2], ry: 70, anim: 'run', arrive: 'lean', moveDur: 0.8, expr: 'surprised' }, MAD], cam: { mode: 'wide', z: 8.5 }, burst: [{ text: 'セーフ！', x: 620, y: 450, w: 320, at: 0.8 }] },
    { say: ['madoguchi', 'では、新しいあだ名を書いてください。'], set: 'cityhall', actors: [{ id: 'madoguchi', x: 0.3, z: -1.5, anim: 'hold', item: 'paper' }], cam: { mode: 'mid', on: 'madoguchi', ly: 1.8 } },
    { say: ['haruto', 'カッコええのがええな…ハルト・ザ・ライトニング…いや、ちゃうな…'], set: 'cityhall', actors: [{ id: 'haruto', x: 0, z: 0.4, anim: 'think', item: 'pen' }], card: { type: 'paper', title: '新しいあだ名', rows: [['候補1', 'ハルト・ザ・ライトニング'], ['候補2', 'ハル王'], ['候補3', '？？？']], top: 430 }, cam: { mode: 'mid', on: 'haruto' }, hold: 0.4 },
    { say: ['narr', 'ハルトは、なにも書けなかった。'], set: 'cityhall', actors: [{ id: 'haruto', x: 0, z: 0.4, anim: 'sad', item: 'pen', expr: 'sad' }], cam: { mode: 'mid', on: 'haruto' }, sfx: 'tick' },
    { say: ['mio', 'ハルくん、がんばって！'], set: 'cityhall', actors: [{ id: 'mio', x: -0.6, z: 1.2, ry: 20, anim: 'fist', expr: 'happy' }, { id: 'souta', x: 0.8, z: 1.0, ry: -10, anim: 'raise', expr: 'happy' }], cam: { mode: 'two', on: 'mio', on2: 'souta' } },
    { say: ['haruto', '…ハルくん。'], set: 'cityhall', actors: [{ id: 'haruto', x: 0, z: 0.4, anim: 'idle', expr: 'surprised' }], cam: { mode: 'close', on: 'haruto' }, burst: [{ text: 'ハッ', x: 660, y: 450, w: 260 }] },
    { say: ['narr', 'いつもみんなが呼んでくれていたのが、いちばんのあだ名だった。'], set: 'cityhall', actors: [], card: { type: 'paper', title: 'あだ名 届け出用紙', rows: [['名前', 'ハルト'], ['あだ名', 'ハルくん']], stamp: '受理', stampAt: 2.0, top: 430 }, cam: { mode: 'custom', pos: [0, 2.2, 7], look: [0, 1.6, -1] }, sfx: [{ name: 'stamp', at: 2.0 }] },
    { say: ['madoguchi', '…ゴリラのほうも、残しておきますか？'], set: 'cityhall', actors: [{ id: 'madoguchi', x: 0.3, z: -1.5, anim: 'idle', expr: 'happy' }], cam: { mode: 'mid', on: 'madoguchi', ly: 1.8 } },
    { say: ['haruto', 'いらんわ！'], set: 'cityhall', actors: [{ id: 'haruto', x: 0, z: 0.4, anim: 'point', expr: 'angry' }], cam: { mode: 'close', on: 'haruto' }, burst: [{ text: 'ズコー', x: 640, y: 430, w: 300, color: '#7a8cff' }], sfx: 'zukko' },
    { end: { big: 'コメントで教えて！', box: 'あなたのあだ名\nどうやってついた？', pill: 'フォローで毎日2話更新', read: 'コメントで教えて！ あなたのあだ名、どうやってついた？' }, set: 'cityhall', actors: [{ id: 'mio', x: -1.2, z: 1, anim: 'wave', expr: 'happy' }, { id: 'haruto', x: 0, z: 1.2, anim: 'raise', item: 'paper', expr: 'happy' }, { id: 'souta', x: 1.2, z: 1, anim: 'wave', expr: 'happy' }], cam: { mode: 'wide', z: 9 } },
  ] },
};
