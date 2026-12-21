// 時代 第10話 もしも江戸時代の元カレがバイト先に来たら（人物は架空）
const S = (o) => Object.assign({ id: 'saki', x: 0, z: -1.5, ry: 0, anim: 'idle' }, o);
const G = (o) => Object.assign({ id: 'gennosuke', x: 0, z: 0.35, ry: 180, anim: 'idle' }, o);
const regCam = { mode: 'custom', pos: [10.5, 2.4, -0.55], look: [0, 1.6, -0.55], push: 0.03 };
const KOBAN = { type: 'item', name: 'koban', x: 0.3, y: 1.25, z: -0.75, s: 1.8, rx: -1.2 };
module.exports = {
  channel: 'jidai', no: 10,
  title: 'もしも江戸時代の元カレが\nバイト先に来たら',
  a: { shots: [
    { title: true, set: 'konbini_night', tone: 'indoor', actors: [S({ anim: 'idle', expr: 'surprised' }), G({ anim: 'hold', item: 'koban' })], cam: regCam },
    { say: ['hakase', '今日は、江戸の人を、今の夜の街へ送ってみるぞい！'], set: 'lab', actors: [{ id: 'hakase', x: 0.6, z: 0.5, anim: 'point', expr: 'happy' }], cam: { mode: 'mid', on: 'hakase', dx: -0.4 }, sfx: 'sparkle' },
    { say: ['narr', '深夜2時。コンビニでバイト中の、大学生のさき。'], telop: '現代・深夜2時', set: 'konbini_night', tone: 'indoor', actors: [S({ anim: 'tired', expr: 'sleep' })], cam: { mode: 'mid', on: 'saki', ly: 1.85, zoom: 1.15 }, fx: ['zzz'] },
    { say: ['narr', 'そこへ、ちょんまげの客が入ってきた。'], set: 'konbini_night', tone: 'indoor', actors: [S({ expr: 'surprised' }), G({ from: [3.5, 1.2], to: [0.2, 0.4], ry: -110, anim: 'walk', arrive: 'idle' })], cam: { mode: 'wide', z: 8 }, sfx: 'door' },
    { say: ['saki', 'い、いらっしゃいませ…？'], set: 'konbini_night', tone: 'indoor', actors: [S({ anim: 'shock', expr: 'surprised' })], cam: { mode: 'mid', on: 'saki', ly: 1.85, zoom: 1.15 } },
    { say: ['gennosuke', 'やっと…やっと会えた。三百年、待ったぞ。'], set: 'konbini_night', tone: 'indoor', actors: [G({ x: 0, z: 0.6, ry: 0, expr: 'happy' })], cam: { mode: 'mid', on: 'gennosuke' }, fx: ['sparkle'] },
    { say: ['gennosuke', 'お主は、わしの許嫁、お咲じゃ。', 'おぬしは、わしのいいなずけ、おさきじゃ。'], set: 'konbini_night', tone: 'indoor', actors: [G({ x: 0, z: 0.6, ry: 0, anim: 'point', expr: 'blush' })], cam: { mode: 'close', on: 'gennosuke' }, burst: [{ text: '前世の\n恋人！？', x: 620, y: 430, w: 330, color: '#ff7aa8' }], sfx: 'heart' },
    { say: { who: 'saki', text: '前世…？ わたしの…？', inner: true }, set: 'konbini_night', tone: 'indoor', actors: [S({ anim: 'think', expr: 'surprised' })], cam: { mode: 'close', on: 'saki', ly: 2.0, zoom: 1.2 } },
    { say: ['gennosuke', 'これで、お主を、迎えに来た。'], set: 'konbini_night', tone: 'indoor', actors: [S({ expr: 'surprised' }), G({ anim: 'hold', item: 'koban', expr: 'happy' })], props: [KOBAN], cam: regCam, sfx: 'stamp' },
    { say: ['narr', 'レジに出されたのは、小判だった。'], set: 'konbini_night', tone: 'indoor', actors: [S({ anim: 'shock', expr: 'surprised' })], props: [KOBAN], card: { type: 'big', text: '小判 1枚', color: '#c99a00', top: 470 }, fx: ['sparkle'], cam: { mode: 'mid', on: 'saki', ly: 1.7, zoom: 1.15 }, sfx: 'ding' },
    { end: { big: '小判で\nお会計…！？', box: '後編は明日の朝6時', boxColor: '#ffd43b', small: '予想をコメントで！', read: '小判で、お会計？ 後編は、明日の朝6時！' }, set: 'konbini_night', tone: 'red', actors: [S({ anim: 'panic', expr: 'surprised' }), G({ anim: 'hold', item: 'koban', expr: 'happy' })], props: [KOBAN], cam: regCam },
  ] },
  b: { shots: [
    { title: true, set: 'konbini_night', tone: 'indoor', actors: [S({ expr: 'surprised' }), G({ anim: 'hold', item: 'koban' })], props: [KOBAN], cam: regCam },
    { say: ['recap', '前回、深夜のコンビニに、前世の恋人だという、江戸の男が来た。レジに出したのは、小判だった。'], set: 'konbini_night', tone: 'indoor', actors: [S({ anim: 'panic', expr: 'surprised' }), G({ anim: 'hold', item: 'koban', expr: 'happy' })], props: [KOBAN], cam: regCam },
    { say: ['saki', 'すみません、小判は、使えないんです…。'], set: 'konbini_night', tone: 'indoor', actors: [S({ anim: 'sad', expr: 'sad' })], props: [KOBAN], cam: { mode: 'mid', on: 'saki', ly: 1.85, zoom: 1.15 } },
    { say: ['gennosuke', 'な、なんと…。三百年たつと、金も、使えなくなるのか…。'], set: 'konbini_night', tone: 'indoor', actors: [G({ x: 0, z: 0.6, ry: 0, anim: 'sad', expr: 'sad' })], cam: { mode: 'mid', on: 'gennosuke' } },
    { say: ['narr', 'そのとき、男のおなかが、ぐうと鳴った。'], set: 'konbini_night', tone: 'indoor', actors: [G({ x: 0, z: 0.6, ry: 0, anim: 'sad', expr: 'blush' })], cam: { mode: 'mid', on: 'gennosuke' }, burst: [{ text: 'ぐぅ〜', x: 640, y: 560, w: 300, color: '#ffd43b' }], sfx: 'zukko' },
    { say: ['narr', 'さきは、自分のお金で、肉まんを1個買った。'], set: 'konbini_night', tone: 'indoor', actors: [S({ anim: 'hold', item: 'nikuman', expr: 'normal' })], cam: { mode: 'mid', on: 'saki', ly: 1.85, zoom: 1.15 }, sfx: 'ding' },
    { say: ['saki', 'どうぞ。あったかいうちに。'], set: 'konbini_night', tone: 'indoor', actors: [S({ anim: 'hold', item: 'nikuman', expr: 'happy' }), G({ expr: 'surprised' })], cam: regCam, fx: ['sparkle'] },
    { say: ['gennosuke', '……今の世のお主も、優しいままだな。'], set: 'konbini_night', tone: 'indoor', actors: [G({ x: 0, z: 0.6, ry: 0, anim: 'hold', item: 'nikuman', expr: 'happy' })], cam: { mode: 'close', on: 'gennosuke' }, fx: ['hearts'], sfx: 'heart' },
    { say: ['narr', 'そう言って、男は、光の中へ消えていった。'], set: 'konbini_night', tone: 'indoor', actors: [S({ anim: 'idle', expr: 'surprised' })], props: [KOBAN], flash: true, fx: ['sparkle'], cam: regCam, sfx: 'sparkle' },
    { say: ['narr', 'カウンターには、小判が1枚、のこっていた。'], set: 'konbini_night', tone: 'indoor', actors: [S({ anim: 'hold', item: 'koban', expr: 'normal' })], cam: { mode: 'mid', on: 'saki', ly: 1.7, zoom: 1.15 } },
    { say: ['saki', '…また、来てね。'], set: 'konbini_night', tone: 'indoor', actors: [S({ anim: 'hold', item: 'koban', expr: 'blush' })], cam: { mode: 'close', on: 'saki', ly: 2.0, zoom: 1.2 }, fx: ['hearts'] },
    { end: { big: 'コメントで教えて！', box: '元恋人が会いに来たら\nあなたは会う？', pill: 'フォローで毎日2話更新', read: 'コメントで教えて！ 元恋人が会いに来たら、あなたは会う？' }, set: 'konbini_night', tone: 'indoor', actors: [S({ anim: 'wave', item: 'koban', expr: 'happy' })], cam: regCam },
  ] },
};
