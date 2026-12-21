// 時代 第9話 もしも戦国武将が文化祭の実行委員になったら（炎丸は第6話の架空の武将）
const H = (o) => Object.assign({ id: 'homura_s', x: 0, z: 0.8, anim: 'idle' }, o);
const C1 = (o) => Object.assign({ id: 'cls1', x: -1.6, z: 0.2, ry: 20, anim: 'tired' }, o);
const C2 = (o) => Object.assign({ id: 'cls2', x: 1.6, z: 0.2, ry: -20, anim: 'hold', item: 'phone' }, o);
const C3 = (o) => Object.assign({ id: 'cls3', x: 0.4, z: -0.8, anim: 'sad' }, o);
const PLAN = { type: 'paper', title: '炎丸の作戦図', rows: [['本陣', 'おばけ'], ['先鋒', 'こんにゃく'], ['しんがり', '落ち武者']], top: 430 };
module.exports = {
  channel: 'jidai', no: 9,
  title: 'もしも戦国武将が\n文化祭の\n実行委員になったら',
  a: { shots: [
    { title: true, set: 'festival', actors: [H({ anim: 'point', expr: 'angry' }), C1({}), C2({})], cam: { mode: 'wide', z: 9 } },
    { say: ['hakase', '戦国武将を、今の高校の文化祭へ送るぞい！'], set: 'lab', actors: [{ id: 'hakase', x: 0.6, z: 0.5, anim: 'point', expr: 'happy' }], cam: { mode: 'mid', on: 'hakase', dx: -0.4 }, burst: [{ text: 'ほら貝\nセット！', x: 80, y: 480, w: 300 }], sfx: 'sparkle' },
    { say: ['narr', '文化祭まで、あと1週間。2年B組は、やる気ゼロだった。'], telop: '現代・高校', set: 'classroom', actors: [C1({}), C2({}), C3({})], cam: { mode: 'wide', z: 9 } },
    { say: ['cls1', '出し物、もう、休憩所でよくない？'], set: 'classroom', actors: [C1({ x: 0, z: 0.8, ry: 0 })], cam: { mode: 'mid', on: 'cls1' } },
    { say: ['narr', 'そこへ、実行委員として、戦国武将がやってきた。'], set: 'classroom', actors: [H({ popIn: 0.6, anim: 'armscross', expr: 'angry' })], cam: { mode: 'full', on: 'homura_s' }, flash: true, sfx: [{ name: 'horagai', at: 0.4 }] },
    { say: ['homura_s', '出し物は、天下統一である！'], set: 'classroom', actors: [H({ anim: 'fist', expr: 'angry' })], cam: { mode: 'mid', on: 'homura_s' }, burst: [{ text: 'ドーン', x: 640, y: 440, w: 300 }], shake: true, sfx: 'boom' },
    { say: ['narr', '炎丸は、陣形を組んで、お化け屋敷を作り始めた。'], set: 'festival', actors: [H({ anim: 'point', expr: 'happy' })], card: PLAN, cam: { mode: 'mid', on: 'homura_s' } },
    { say: ['homura_s', '者ども、かかれーっ！'], set: 'festival', actors: [H({ x: -1.0, ry: 30, anim: 'point', expr: 'angry' }), C1({ x: 0.9, z: 0.3, ry: -20 }), C2({ x: 2.0, z: -0.2 })], cam: { mode: 'wide', z: 8 }, sfx: 'horagai' },
    { say: ['narr', 'だが、だれもついてこなかった。'], set: 'festival', actors: [H({ x: -1.0, ry: 30, anim: 'point', expr: 'surprised' }), C1({ x: 0.9, z: 0.3, ry: -20 }), C2({ x: 2.0, z: -0.2 })], cam: { mode: 'wide', z: 8 }, sfx: 'zukko' },
    { say: ['narr', 'そして、文化祭の前の日。'], telop: '文化祭 前日', set: 'festival_red', actors: [H({ anim: 'headhold', expr: 'sad' })], card: { type: 'big', text: 'まだ\n3割しか\nできてない', color: '#e0322b', top: 440 }, cam: { mode: 'full', on: 'homura_s' }, shake: true, sfx: 'shock' },
    { say: ['homura_s', 'む、無念…！'], set: 'festival_red', actors: [H({ anim: 'headhold', expr: 'sad' })], cam: { mode: 'close', on: 'homura_s' }, fx: ['sweat'] },
    { end: { big: '文化祭は\nまにあう…？', box: '後編は明日の朝6時', boxColor: '#ffd43b', small: '予想をコメントで！', read: '文化祭は、まにあう？ 後編は、明日の朝6時！' }, set: 'festival_red', actors: [H({ anim: 'sad', expr: 'sad' })], cam: { mode: 'full', on: 'homura_s' } },
  ] },
  b: { shots: [
    { title: true, set: 'festival', actors: [H({ anim: 'sad', expr: 'sad' }), C1({}), C2({})], cam: { mode: 'wide', z: 9 } },
    { say: ['recap', '前回、文化祭の実行委員になった炎丸。でも、だれもついてこず、前の日になっても3割しかできていなかった。'], set: 'festival_red', actors: [H({ anim: 'headhold', expr: 'sad' })], cam: { mode: 'full', on: 'homura_s' } },
    { say: ['homura_s', '…わしが、まちがっておった。ひとりで天下は、取れぬ。'], set: 'festival', actors: [H({ anim: 'sad', expr: 'sad' })], cam: { mode: 'mid', on: 'homura_s' } },
    { say: ['narr', '炎丸は、ひとりずつ、頭を下げに行った。'], set: 'festival', actors: [H({ x: -0.7, ry: 40, anim: 'bow' }), C2({ x: 0.8, z: 0.6, ry: -40, item: null, anim: 'idle', expr: 'surprised' })], cam: { mode: 'two', on: 'homura_s', on2: 'cls2' } },
    { say: ['homura_s', 'そなたの絵は、天下一じゃ。看板を、たのむ。'], set: 'festival', actors: [H({ x: -0.7, ry: 40, anim: 'point', expr: 'happy' }), C2({ x: 0.8, z: 0.6, ry: -40, item: null, anim: 'idle', expr: 'blush' })], cam: { mode: 'two', on: 'homura_s', on2: 'cls2' } },
    { say: ['homura_s', 'そなたの声は、よく通る。呼びこみを、たのむ。'], set: 'festival', actors: [H({ x: -0.7, ry: 40, anim: 'point', expr: 'happy' }), C1({ x: 0.8, z: 0.6, ry: -40, anim: 'cheer', expr: 'happy' })], cam: { mode: 'two', on: 'homura_s', on2: 'cls1' } },
    { say: ['narr', 'バラバラだったクラスが、ひとつになっていく。'], set: 'festival', actors: [C1({ x: -1.6, anim: 'hold', item: 'flag', expr: 'happy' }), C2({ x: 0, z: 0.6, ry: 0, anim: 'clap', item: null, expr: 'happy' }), C3({ x: 1.6, z: 0.2, anim: 'cheer', expr: 'happy' }), H({ x: 0, z: -1.0, anim: 'armscross', expr: 'happy' })], fx: ['sparkle'], cam: { mode: 'wide', z: 9 } },
    { say: ['narr', '文化祭の当日。お化け屋敷には、長い行列ができた。'], telop: '文化祭 当日', set: 'festival', actors: [C1({ x: -1.2, z: 0.6, anim: 'cheer', expr: 'happy' }), C3({ x: 1.2, z: 0.6, anim: 'cheer', expr: 'happy' })], card: { type: 'big', text: '行列\n100人', color: '#e0322b', top: 460 }, fx: ['confetti'], cam: { mode: 'wide', z: 8 }, sfx: 'tada' },
    { say: ['homura_s', '皆の者…大儀で、あった…！', 'みなのもの。たいぎで、あった！'], set: 'festival', actors: [H({ anim: 'fist', expr: 'sad' })], cam: { mode: 'close', on: 'homura_s' }, burst: [{ text: 'うおおお', x: 620, y: 430, w: 330, color: '#5aa0ff' }], fx: ['sweat'] },
    { say: ['cls1', 'えっ、泣いてるし！'], tag: 'クラスのみんな', set: 'festival', actors: [C1({ x: -1.0, z: 0.8, ry: 20, anim: 'point', expr: 'happy' }), C2({ x: 1.0, z: 0.8, ry: -20, anim: 'clap', item: null, expr: 'happy' })], cam: { mode: 'two', on: 'cls1', on2: 'cls2' } },
    { end: { big: 'コメントで教えて！', box: '文化祭、本気出す派？\nだるい派？', pill: 'フォローで毎日2話更新', read: 'コメントで教えて！ 文化祭、本気出す派？ だるい派？' }, set: 'festival', actors: [H({ anim: 'cheer', expr: 'happy' }), C1({ anim: 'cheer', expr: 'happy' }), C2({ anim: 'cheer', item: null, expr: 'happy' })], fx: ['confetti'], cam: { mode: 'wide', z: 9 } },
  ] },
};
