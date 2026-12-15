// 法律 第6話 もしも告白は100日前に届け出る法ができたら
const ANA = { id: 'ana', x: 0, z: -1.1, anim: 'idle' };
const anaCam = { mode: 'mid', on: 'ana', ly: 1.75 };
const MIO = (o) => Object.assign({ id: 'mio_staff', x: 0.3, z: -1.5, anim: 'idle' }, o);
const HAR = (o) => Object.assign({ id: 'haruto', x: 0, z: 0.3, ry: 180, anim: 'idle' }, o);
const counterCam = { mode: 'custom', pos: [1.8, 2.4, 3.8], look: [0.2, 1.7, -0.8] };
module.exports = {
  channel: 'houritsu', no: 6,
  title: 'もしも\n告白は100日前に\n届け出る法ができたら',
  a: { shots: [
    { title: true, set: 'cityhall', actors: [{ id: 'haruto', x: 0, z: 1, anim: 'hold', item: 'envelope', expr: 'blush' }], cam: { mode: 'wide', z: 8 } },
    { say: ['ana', '速報です。告白をするときは、100日前までに役所へ届け出ることになりました。'], badge: '速報', set: 'news', actors: [ANA], cam: anaCam, sfx: 'chime' },
    { say: ['ana', '届け出のない告白は、違法です。'], set: 'news', actors: [ANA], card: { type: 'big', text: '告白は\n100日前に届け出', color: '#e0322b', top: 470 }, cam: anaCam },
    { say: ['haruto', '100日前…。卒業式まで、ちょうど100日や。'], set: 'classroom_front', actors: [{ id: 'haruto', x: 0, z: 0.8, anim: 'think', expr: 'normal' }], card: { type: 'big', text: '卒業式まで\nあと100日', color: '#2f6fd6', top: 470 }, cam: { mode: 'mid', on: 'haruto' } },
    { say: ['haruto', 'よし、出しに行くで！'], set: 'classroom_front', actors: [{ id: 'haruto', x: 0, z: 0.8, anim: 'hold', item: 'envelope', expr: 'angry' }], cam: { mode: 'close', on: 'haruto' }, burst: [{ text: 'ギュッ', x: 660, y: 460, w: 260 }] },
    { say: ['narr', 'ハルトは、勇気を出して役所へ向かった。'], set: 'square', actors: [{ id: 'haruto', from: [-3, 1], to: [0.5, 1], ry: 80, anim: 'walk', item: 'envelope', expr: 'angry' }], props: [{ type: 'sign', x: 2.2, z: -0.5, text: '町役場', bg: '#2f6fd6', fg: '#fff' }], cam: { mode: 'wide', z: 9 } },
    { say: ['haruto', 'これ、お願いします！'], set: 'cityhall', actors: [HAR({ anim: 'hold', item: 'envelope', expr: 'happy' }), MIO({ anim: 'idle', expr: 'normal', ry: 0 })], cam: counterCam },
    { say: ['mio_staff', 'はい、お預かりします。'], tag: '窓口の人', set: 'cityhall', actors: [MIO({ anim: 'hold', item: 'envelope' })], cam: { mode: 'mid', on: 'mio_staff', ly: 1.8 } },
    { say: ['haruto', 'ミ、ミオ！？ なんでここに！？'], set: 'cityhall', actors: [{ id: 'haruto', x: 0, z: 0.6, anim: 'shock', expr: 'surprised' }], cam: { mode: 'close', on: 'haruto' }, burst: [{ text: '！？', x: 680, y: 450, w: 260, size: 80 }], sfx: 'shock' },
    { say: ['mio_staff', '冬休みの、お手伝い。…じゃあ、中を確かめるね。'], set: 'cityhall', actors: [MIO({ anim: 'hold2', item: 'envelope', expr: 'happy' })], cam: { mode: 'mid', on: 'mio_staff', ly: 1.8 }, burst: [{ text: 'ドキッ', x: 640, y: 440, w: 300, color: '#ff7aa8', at: 2.0 }], sfx: [{ name: 'heart', at: 2.0 }] },
    { end: { big: '告白の相手が\nバレる…！？', box: '後編は明日の朝6時', boxColor: '#ffd43b', small: '予想をコメントで！', read: '告白の相手が、バレる？ 後編は、明日の朝6時！' }, set: 'cityhall', tone: 'red', actors: [HAR({ anim: 'panic', expr: 'surprised' }), MIO({ anim: 'hold2', item: 'envelope' })], cam: counterCam },
  ] },
  b: { shots: [
    { title: true, set: 'cityhall', actors: [MIO({ anim: 'hold2', item: 'envelope' }), HAR({})], cam: counterCam },
    { say: ['recap', '前回、告白の届けを出しに役所へ行くと、窓口にいたのはミオだった。'], set: 'cityhall', actors: [MIO({ anim: 'hold2', item: 'envelope' })], cam: { mode: 'mid', on: 'mio_staff', ly: 1.8 } },
    { dur: 2.4, set: 'cityhall', actors: [MIO({ anim: 'hold2', item: 'letter', expr: 'surprised' })], card: { type: 'paper', title: '告白 届け出用紙', rows: [['届け出る人', 'ハルト'], ['告白する相手', 'ミオ']], top: 430 }, cam: { mode: 'mid', on: 'mio_staff', ly: 1.8 }, sfx: 'heart' },
    { dur: 2.0, say: { who: 'haruto', text: '……。', silent: true }, set: 'cityhall', actors: [{ id: 'haruto', x: 0, z: 0.6, anim: 'idle', expr: 'blush' }], cam: { mode: 'close', on: 'haruto' }, props: [{ type: 'steam', x: 0, y: 1.9, z: 0.4 }] },
    { say: ['mio_staff', '……ハンコ、押します。'], set: 'cityhall', actors: [MIO({ anim: 'stamp', item: 'stamp', expr: 'blush' })], card: { type: 'paper', title: '告白 届け出用紙', rows: [['届け出る人', 'ハルト'], ['告白する相手', 'ミオ']], stamp: '受理', stampAt: 1.4, top: 430 }, cam: { mode: 'mid', on: 'mio_staff', ly: 1.8 }, sfx: [{ name: 'stamp', at: 1.4 }] },
    { say: ['narr', 'ミオは、引き出しから、もう一枚の紙を取り出した。'], set: 'cityhall', actors: [MIO({ anim: 'hold', item: 'paper', expr: 'blush' })], cam: { mode: 'mid', on: 'mio_staff', ly: 1.8 } },
    { say: ['mio_staff', 'じつは、わたしのも…。'], set: 'cityhall', actors: [MIO({ anim: 'hold2', item: 'paper', expr: 'blush' })], card: { type: 'paper', title: '告白 届け出用紙', rows: [['届け出る人', 'ミオ'], ['告白する相手', 'ハルト']], top: 430 }, cam: { mode: 'mid', on: 'mio_staff', ly: 1.8 }, fx: ['hearts'] },
    { say: ['narr', '日付は、ちょうど100日前。ハルトから手紙をもらった、あの日だった。'], set: 'classroom', actors: [{ id: 'mio', x: 0, z: 0.8, anim: 'hold', item: 'letter', expr: 'happy' }], card: { type: 'paper', title: '告白 届け出用紙', rows: [['届け出る人', 'ミオ'], ['受付日', '100日前（手紙の日）']], top: 430 }, cam: { mode: 'mid', on: 'mio' }, flash: true },
    { say: ['haruto', '…ってことは！？'], set: 'cityhall', actors: [{ id: 'haruto', x: 0, z: 0.6, anim: 'shock', expr: 'surprised' }], cam: { mode: 'close', on: 'haruto' }, burst: [{ text: 'ハッ', x: 660, y: 450, w: 260 }] },
    { say: ['mio_staff', '100日、待ってたんだからね。'], set: 'cityhall', actors: [MIO({ anim: 'idle', expr: 'blush' })], cam: { mode: 'close', on: 'mio_staff', ly: 1.95 }, fx: ['hearts'], sfx: 'heart' },
    { say: ['ana', '続報です。今日、町の役所で、届け出が2枚同時に受理されました。'], badge: '続報', set: 'news', actors: [ANA], card: { type: 'big', text: '2枚同時に受理', color: '#e0507a', top: 470 }, cam: anaCam, fx: ['hearts'], sfx: 'chime' },
    { end: { big: 'コメントで教えて！', box: '告白するなら\n直接？手紙？メッセージ？', pill: 'フォローで毎日2話更新', read: 'コメントで教えて！ 告白するなら、直接？ 手紙？ メッセージ？' }, set: 'cityhall', actors: [{ id: 'haruto', x: -0.7, z: 1, ry: 25, anim: 'idle', expr: 'blush' }, { id: 'mio_staff', x: 0.7, z: 1, ry: -25, anim: 'idle', expr: 'blush' }], fx: ['hearts'], cam: { mode: 'two', on: 'haruto', on2: 'mio_staff' } },
  ] },
};
