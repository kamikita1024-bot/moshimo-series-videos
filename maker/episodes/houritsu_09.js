// 法律 第9話 もしも席替えは「隣になりたい人」を書いて決める法ができたら
const ANA = { id: 'ana', x: 0, z: -1.1, anim: 'idle' };
const anaCam = { mode: 'mid', on: 'ana', ly: 1.75 };
const HR = (o) => Object.assign({ id: 'haruto', x: -0.9, z: 0.9, ry: 20, anim: 'sitdesk' }, o);
const MO = (o) => Object.assign({ id: 'mio', x: 0.9, z: 0.9, ry: -20, anim: 'sitdesk' }, o);
const seatCam = { mode: 'two', on: 'haruto', on2: 'mio' };
module.exports = {
  channel: 'houritsu', no: 9,
  title: 'もしも\n席替えは「隣になりたい人」を\n書いて決める法ができたら',
  a: { shots: [
    { title: true, set: 'classroom', actors: [HR({ anim: 'hold', item: 'paper', expr: 'blush' })], cam: { mode: 'mid', on: 'haruto' } },
    { say: ['ana', '速報です。席替えは、「隣になりたい人」を紙に書いて、決めることになりました。'], badge: '速報', set: 'news', actors: [ANA], cam: anaCam, sfx: 'chime' },
    { say: ['ana', '書かれた名前どうしで、隣になります。'], set: 'news', actors: [ANA], card: { type: 'big', text: '隣になりたい人を\n書いて提出', color: '#e0322b', top: 470 }, cam: anaCam },
    { say: ['haruto', '好きな人の名前なんて、書けるわけないやん…。'], set: 'classroom', actors: [HR({ x: 0, z: 0.8, ry: 0, anim: 'hold', item: 'paper', expr: 'blush' })], cam: { mode: 'mid', on: 'haruto' } },
    { say: ['narr', 'ハルトは、白紙のまま、紙を出した。'], set: 'classroom', actors: [HR({ x: 0, z: 0.8, ry: 0, anim: 'hold', item: 'paper', expr: 'sad' })], card: { type: 'paper', title: '隣になりたい人', rows: [['出した人', 'ハルト'], ['名前', '（白紙）']], top: 430 }, cam: { mode: 'mid', on: 'haruto' } },
    { say: ['teacher', 'では、発表します。ハルトの隣は……'], telop: '発表の日', set: 'classroom_front', actors: [{ id: 'teacher', x: 0, z: 0.6, anim: 'hold', item: 'paper' }], cam: { mode: 'mid', on: 'teacher' }, sfx: 'drumroll', hold: 0.8 },
    { say: ['teacher', '……ミオ。'], set: 'classroom_front', actors: [{ id: 'teacher', x: 0, z: 0.6, anim: 'point' }], card: { type: 'big', text: 'ハルトの隣\nミオ', color: '#e0507a', top: 460 }, cam: { mode: 'mid', on: 'teacher' }, sfx: 'heart' },
    { say: ['haruto', 'え…！？'], set: 'classroom', actors: [HR({ x: 0, z: 0.8, ry: 0, anim: 'shock', expr: 'surprised' })], cam: { mode: 'close', on: 'haruto' }, burst: [{ text: '！？', x: 680, y: 450, w: 260, size: 80 }], sfx: 'shock' },
    { say: { who: 'haruto', text: 'オレ、白紙やったのに…。ってことは…', inner: true }, set: 'classroom', actors: [HR({ x: 0, z: 0.8, ry: 0, anim: 'think', expr: 'blush' })], cam: { mode: 'close', on: 'haruto' } },
    { say: ['haruto', '…だれが、オレの隣にミオを書いたん？'], set: 'classroom', actors: [HR({ anim: 'idle', expr: 'surprised' }), MO({ anim: 'idle', expr: 'blush' })], cam: seatCam },
    { end: { big: '書いたのは\nだれ…？', box: '後編は明日の朝6時', boxColor: '#ffd43b', small: '予想をコメントで！', read: '書いたのは、だれ？ 後編は、明日の朝6時！' }, set: 'classroom', tone: 'red', actors: [HR({ anim: 'panic', expr: 'surprised' }), MO({ anim: 'idle', expr: 'blush' })], cam: seatCam },
  ] },
  b: { shots: [
    { title: true, set: 'classroom', actors: [HR({}), MO({ expr: 'blush' })], cam: seatCam },
    { say: ['recap', '前回、席替えの紙を白紙で出したハルト。なのに、隣になったのは、好きな人のミオだった。'], set: 'classroom', actors: [HR({ anim: 'idle', expr: 'surprised' }), MO({ anim: 'idle', expr: 'blush' })], cam: seatCam },
    { say: ['mio', '…よろしくね。'], set: 'classroom', actors: [MO({ x: 0, z: 0.8, ry: 0, anim: 'idle', expr: 'blush' })], cam: { mode: 'mid', on: 'mio' } },
    { say: ['haruto', 'お、おう。'], set: 'classroom', actors: [HR({ x: 0, z: 0.8, ry: 0, anim: 'idle', expr: 'blush' })], cam: { mode: 'close', on: 'haruto' }, props: [{ type: 'steam', x: 0, y: 1.9, z: 0.6 }] },
    { say: { who: 'haruto', text: 'だれかが、ミオの名前を書いた…？ いったい、だれが…', inner: true }, set: 'classroom', actors: [HR({ x: 0, z: 0.8, ry: 0, anim: 'think', expr: 'normal' })], cam: { mode: 'close', on: 'haruto' } },
    { say: ['haruto', 'なあ、ミオ。ミオは、だれって書いたん？'], telop: '放課後', set: 'classroom', tone: 'sunset', sky: '#ffb27a', actors: [HR({ anim: 'idle', expr: 'blush' }), MO({ anim: 'idle', expr: 'normal' })], cam: seatCam },
    { say: ['mio', 'わたし？ 「白紙の人の隣がいい」って書いた。'], set: 'classroom', tone: 'sunset', sky: '#ffb27a', actors: [MO({ x: 0, z: 0.8, ry: 0, anim: 'hold', item: 'paper', expr: 'happy' })], card: { type: 'paper', title: '隣になりたい人', rows: [['出した人', 'ミオ'], ['名前', '白紙の人']], top: 430 }, cam: { mode: 'mid', on: 'mio' }, sfx: 'heart' },
    { say: ['haruto', 'な、なんで、オレが白紙って…！'], set: 'classroom', tone: 'sunset', sky: '#ffb27a', actors: [HR({ x: 0, z: 0.8, ry: 0, anim: 'shock', expr: 'surprised' })], cam: { mode: 'close', on: 'haruto' }, burst: [{ text: 'ドキッ', x: 640, y: 440, w: 300, color: '#ff7aa8' }] },
    { say: ['mio', 'だって、ハルトくん、書けないって顔してたもん。'], set: 'classroom', tone: 'sunset', sky: '#ffb27a', actors: [MO({ x: 0, z: 0.8, ry: 0, anim: 'idle', expr: 'happy' })], cam: { mode: 'close', on: 'mio' }, fx: ['hearts'] },
    { say: ['ana', '続報です。今回の席替えで、白紙の紙が1枚だけ、ちゃんと受理されました。'], badge: '続報', set: 'news', actors: [ANA], card: { type: 'big', text: '白紙も\n受理', color: '#e0507a', top: 470 }, cam: anaCam, sfx: 'chime' },
    { end: { big: 'コメントで教えて！', box: '隣になりたい人の名前\nちゃんと書ける？', pill: 'フォローで毎日2話更新', read: 'コメントで教えて！ 隣になりたい人の名前、ちゃんと書ける？' }, set: 'classroom', tone: 'sunset', sky: '#ffb27a', actors: [HR({ anim: 'idle', expr: 'blush' }), MO({ anim: 'idle', expr: 'happy' })], fx: ['hearts'], cam: seatCam },
  ] },
};
