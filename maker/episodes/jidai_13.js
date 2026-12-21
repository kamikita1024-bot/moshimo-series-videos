// 時代 第13話 もしも明治時代の女学生が今のテストを受けたら（人物は架空）
const A = (o) => Object.assign({ id: 'akari', x: -0.8, z: 0.8, ry: 25, anim: 'idle' }, o);
const HN = (o) => Object.assign({ id: 'hana', x: 0.9, z: 0.6, ry: -25, anim: 'idle' }, o);
const MEMO = { type: 'paper', title: 'ハナのメモ', rows: [['こまったら', 'いっしょに調べる'], ['大事なこと', 'あきらめない']], top: 430 };
module.exports = {
  channel: 'jidai', no: 13,
  title: 'もしも明治時代の女学生が\n今のテストを受けたら',
  a: { shots: [
    { title: true, set: 'room', actors: [A({ anim: 'tired', expr: 'sad' }), HN({ anim: 'hold', item: 'book', expr: 'happy' })], cam: { mode: 'wide', z: 8 } },
    { say: ['hakase', '明治時代の女学生を、今の時代へ送るぞい！'], set: 'lab', actors: [{ id: 'hakase', x: 0.6, z: 0.5, anim: 'point', expr: 'happy' }], cam: { mode: 'mid', on: 'hakase', dx: -0.4 }, sfx: 'sparkle' },
    { say: ['narr', '期末テストの前の日。あかりは、勉強が大きらいだった。'], telop: '現代・テスト前日', set: 'room', actors: [A({ x: 0, z: 0.8, ry: 0, anim: 'tired', expr: 'sad' })], cam: { mode: 'mid', on: 'akari' } },
    { say: ['akari', 'テストなんて、なくなればいいのに〜。'], set: 'room', actors: [A({ x: 0, z: 0.8, ry: 0, anim: 'headhold', expr: 'sad' })], cam: { mode: 'close', on: 'akari' } },
    { say: ['narr', 'そのとき、はかま姿の女の子があらわれた。'], set: 'room', actors: [A({ x: -0.9, anim: 'shock', expr: 'surprised' }), HN({ popIn: 0.5 })], flash: true, cam: { mode: 'wide', z: 8 }, sfx: [{ name: 'whoosh', at: 0.1 }, { name: 'sparkle', at: 0.5 }] },
    { say: ['hana', 'ここは…どこですの？ まあ！ これは、教科書…！？'], set: 'room', actors: [HN({ x: 0, z: 0.6, ry: 0, anim: 'hold', item: 'book', expr: 'surprised' })], cam: { mode: 'mid', on: 'hana' }, fx: ['sparkle'] },
    { say: ['hana', 'わたくしの時代は、学校に通えるだけで、夢でしたのよ。'], set: 'room', actors: [HN({ x: 0, z: 0.6, ry: 0, anim: 'hold', item: 'book', expr: 'happy' })], cam: { mode: 'mid', on: 'hana' } },
    { say: ['narr', 'ハナさんは、あかりの教科書を、宝物のように読み始めた。'], set: 'room', actors: [HN({ x: 0.5, z: 0.6, ry: -20, anim: 'hold2', item: 'book', expr: 'happy' }), A({ x: -1.0, z: 0.9, anim: 'idle', expr: 'surprised' })], fx: ['sparkle'], cam: { mode: 'two', on: 'akari', on2: 'hana' } },
    { say: { who: 'akari', text: '…なんで、そんなに、楽しそうなの？', inner: true }, set: 'room', actors: [A({ x: 0, z: 0.8, ry: 0, anim: 'think', expr: 'normal' })], cam: { mode: 'close', on: 'akari' } },
    { end: { big: 'テストは\nどうなる…？', box: '後編は明日の朝6時', boxColor: '#ffd43b', small: '予想をコメントで！', read: 'テストは、どうなる？ 後編は、明日の朝6時！' }, set: 'room', actors: [A({ anim: 'think', expr: 'normal' }), HN({ anim: 'hold2', item: 'book', expr: 'happy' })], cam: { mode: 'two', on: 'akari', on2: 'hana' } },
  ] },
  b: { shots: [
    { title: true, set: 'room', actors: [A({ anim: 'think' }), HN({ anim: 'hold2', item: 'book', expr: 'happy' })], cam: { mode: 'wide', z: 8 } },
    { say: ['recap', '前回、テスト前の日に、明治時代の女学生、ハナさんがやってきた。ハナさんは、あかりの教科書を、宝物のように読み始めた。'], set: 'room', actors: [A({ anim: 'think' }), HN({ anim: 'hold2', item: 'book', expr: 'happy' })], cam: { mode: 'two', on: 'akari', on2: 'hana' } },
    { say: ['hana', 'あかりさん、ここ、教えてくださる？'], set: 'room', actors: [HN({ x: 0, z: 0.6, ry: 0, anim: 'point', item: 'book', expr: 'happy' })], cam: { mode: 'mid', on: 'hana' } },
    { say: ['akari', 'え、わたしも、わかんない…。'], set: 'room', actors: [A({ x: 0, z: 0.8, ry: 0, anim: 'headhold', expr: 'sad' })], cam: { mode: 'mid', on: 'akari' }, fx: ['sweat'] },
    { say: ['narr', '2人は、夜おそくまで、いっしょに調べた。'], set: 'room_night', tone: 'indoor', actors: [A({ anim: 'hold', item: 'book', expr: 'normal' }), HN({ anim: 'hold', item: 'notebook', expr: 'happy' })], card: { type: 'clock', text: '23:30', top: 470 }, cam: { mode: 'two', on: 'akari', on2: 'hana' } },
    { say: ['hana', 'わからないことが、わかるって、たのしいですわね。'], set: 'room_night', tone: 'indoor', actors: [HN({ x: 0, z: 0.6, ry: 0, anim: 'clap', expr: 'happy' })], fx: ['sparkle'], cam: { mode: 'mid', on: 'hana' } },
    { say: ['narr', 'ハナさんは、あかりのノートに、メモをのこした。'], set: 'room_night', tone: 'indoor', actors: [HN({ x: 0, z: 0.6, ry: 0, anim: 'hold', item: 'pen', expr: 'happy' })], card: MEMO, cam: { mode: 'mid', on: 'hana' }, hold: 1.2 },
    { say: { who: 'akari_s', text: '最後の問題…むずかしい。でも…', inner: true }, telop: 'テスト当日', set: 'classroom', actors: [{ id: 'akari_s', x: 0, z: 0.8, anim: 'write', expr: 'sad' }], cam: { mode: 'mid', on: 'akari_s' }, sfx: 'tick' },
    { say: { who: 'akari_s', text: 'さいごまで、あきらめない！', inner: true }, set: 'classroom', actors: [{ id: 'akari_s', x: 0, z: 0.8, anim: 'fist', expr: 'angry' }], card: MEMO, cam: { mode: 'close', on: 'akari_s' }, burst: [{ text: 'よし！', x: 660, y: 450, w: 280 }] },
    { say: ['narr', 'あかりは、はじめて、最後の問題まで、ぜんぶ書いた。'], set: 'classroom', actors: [{ id: 'akari_s', x: 0, z: 0.8, anim: 'raise', item: 'testpaper', expr: 'happy' }], card: { type: 'big', text: '最後まで\n書けた！', color: '#e0322b', top: 460 }, fx: ['confetti'], cam: { mode: 'mid', on: 'akari_s' }, sfx: 'tada' },
    { say: ['narr', '答案を見せると、ハナさんは、にっこり笑って、消えていった。'], set: 'room', actors: [A({ anim: 'hold', item: 'testpaper', expr: 'happy' }), HN({ anim: 'wave', expr: 'happy' })], flash: true, fx: ['sparkle'], cam: { mode: 'two', on: 'akari', on2: 'hana' }, sfx: 'sparkle' },
    { say: ['akari', 'ありがとう、ハナさん。'], set: 'room', actors: [A({ x: 0, z: 0.8, ry: 0, anim: 'hold', item: 'testpaper', expr: 'happy' })], fx: ['hearts'], cam: { mode: 'close', on: 'akari' } },
    { end: { big: 'コメントで教えて！', box: '勉強のやる気\nどうやって出してる？', pill: 'フォローで毎日2話更新', read: 'コメントで教えて！ 勉強のやる気、どうやって出してる？' }, set: 'room', actors: [A({ anim: 'wave', item: 'testpaper', expr: 'happy' })], cam: { mode: 'mid', on: 'akari' } },
  ] },
};
