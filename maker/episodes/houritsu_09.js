// 法律 第9話 もしも席替えは「隣になりたい人」を書いて決める法ができたら
const ANA = { id: 'ana', x: 0, z: -1.1, anim: 'idle' };
const anaCam = { mode: 'mid', on: 'ana', ly: 1.75 };
const HR = (o) => Object.assign({ id: 'haruto', x: -0.9, z: 0.9, ry: 20, anim: 'sitdesk' }, o);
const MO = (o) => Object.assign({ id: 'mio', x: 0.9, z: 0.9, ry: -20, anim: 'sitdesk' }, o);
const SO = (o) => Object.assign({ id: 'souta', x: 1.6, z: 0.4, ry: -25, anim: 'idle' }, o);
const C1 = (o) => Object.assign({ id: 'cls1', x: -1.5, z: -0.6, ry: 20, anim: 'sitdesk' }, o);
const C2 = (o) => Object.assign({ id: 'cls2', x: 1.5, z: -0.6, ry: -20, anim: 'sitdesk' }, o);
const seatCam = { mode: 'two', on: 'haruto', on2: 'mio' };
const roomCam = { mode: 'wide', z: 11.5, y: 2.8, ly: 1.2 };
module.exports = {
  channel: 'houritsu', no: 9,
  speedK: 1.05,
  title: 'もしも\n席替えは「隣になりたい人」を\n書いて決める法ができたら',
  a: { shots: [
    { title: true, set: 'classroom', actors: [HR({ anim: 'hold', item: 'paper', expr: 'blush' })], cam: { mode: 'mid', on: 'haruto' } },
    { say: ['ana', '速報です。席替えは、「隣になりたい人」を紙に書いて、決めることになりました。'], badge: '速報', set: 'news', actors: [ANA], cam: anaCam, sfx: 'chime' },
    { say: ['ana', '書かれた名前どうしで、隣になります。'], set: 'news', actors: [ANA], card: { type: 'big', text: '隣になりたい人を\n書いて提出', color: '#e0322b', top: 470 }, cam: anaCam },
    { say: ['ana', 'みなさん、だれの名前を書きますか？'], set: 'news', actors: [Object.assign({}, ANA, { anim: 'point', expr: 'happy' })], cam: anaCam },
    { say: ['narr', 'その日、教室は、紙を持った生徒で、ざわざわしていた。'], set: 'classroom', actors: [HR({ anim: 'hold', item: 'paper' }), MO({ anim: 'write', item: 'pen' }), C1({ anim: 'hold', item: 'paper', expr: 'happy' }), C2({ anim: 'hold', item: 'paper', expr: 'blush' })], cam: roomCam },
    { say: ['cls2', 'わたし、もう決めたー！'], set: 'classroom', actors: [C2({ x: 0, z: 0.8, ry: 0, anim: 'cheer', expr: 'happy' })], cam: { mode: 'mid', on: 'cls2' } },
    { say: ['cls1', 'オレも、書けたぞ！'], set: 'classroom', actors: [C1({ x: 0, z: 0.8, ry: 0, anim: 'hold', item: 'paper', expr: 'happy' })], cam: { mode: 'mid', on: 'cls1' } },
    { say: ['souta', 'ハルトは、だれ書くの？'], set: 'classroom', actors: [HR({ anim: 'hold', item: 'paper', expr: 'surprised' }), SO({ x: 0.5, z: 0.9, ry: -40, anim: 'lean', expr: 'happy' })], cam: { mode: 'two', on: 'haruto', on2: 'souta' } },
    { say: ['haruto', 'だ、だれでもええやろ！ のぞくなや！'], set: 'classroom', actors: [HR({ x: 0, z: 0.8, ry: 0, anim: 'panic', item: 'paper', expr: 'blush' })], cam: { mode: 'close', on: 'haruto' }, fx: ['sweat'] },
    { dur: 2.0, say: { who: 'mio', text: '……。', silent: true }, set: 'classroom', actors: [MO({ x: 0, z: 0.8, ry: 0, anim: 'write', item: 'pen', expr: 'normal' })], cam: { mode: 'mid', on: 'mio' } },
    { say: { who: 'haruto', text: 'ほんまは、ミオって書きたい。でも…', inner: true }, set: 'classroom', actors: [HR({ x: 0, z: 0.8, ry: 0, anim: 'hold', item: 'paper', expr: 'blush' })], cam: { mode: 'mid', on: 'haruto' } },
    { say: ['haruto', '好きな人の名前なんて、書けるわけないやん…。'], set: 'classroom', actors: [HR({ x: 0, z: 0.8, ry: 0, anim: 'hold', item: 'paper', expr: 'blush' })], cam: { mode: 'mid', on: 'haruto' } },
    { say: ['narr', 'ハルトは、白紙のまま、紙を出した。'], set: 'classroom', actors: [HR({ x: 0, z: 0.8, ry: 0, anim: 'hold', item: 'paper', expr: 'sad' })], card: { type: 'paper', title: '隣になりたい人', rows: [['出した人', 'ハルト'], ['名前', '（白紙）']], top: 430 }, cam: { mode: 'mid', on: 'haruto' } },
    { say: ['cls1', 'うわ、ドキドキするー！'], telop: '発表の日', set: 'classroom', actors: [HR({ expr: 'sad' }), MO({ expr: 'normal' }), C1({ anim: 'headhold', expr: 'surprised' }), C2({ anim: 'clap', expr: 'happy' })], cam: roomCam },
    { say: ['teacher', 'はい、静かに。みんなの紙は、ぜんぶ集まりました。'], set: 'classroom_front', actors: [{ id: 'teacher', x: 0, z: 0.6, anim: 'raise' }], cam: { mode: 'full', on: 'teacher' } },
    { say: ['teacher', 'では、発表します。ハルトの隣は……'], set: 'classroom_front', actors: [{ id: 'teacher', x: 0, z: 0.6, anim: 'hold', item: 'paper' }], cam: { mode: 'mid', on: 'teacher' }, sfx: 'drumroll', hold: 0.8 },
    { dur: 1.8, say: { who: 'haruto', text: '……。', silent: true }, set: 'classroom', actors: [HR({ x: 0, z: 0.8, ry: 0, anim: 'idle', expr: 'sad' })], cam: { mode: 'close', on: 'haruto' }, fx: ['sweat'] },
    { say: ['teacher', '……ミオ。'], set: 'classroom_front', actors: [{ id: 'teacher', x: 0, z: 0.6, anim: 'point' }], card: { type: 'big', text: 'ハルトの隣\nミオ', color: '#e0507a', top: 460 }, cam: { mode: 'mid', on: 'teacher' }, sfx: 'heart' },
    { say: ['minna', 'おおーっ！'], set: 'classroom', actors: [HR({ expr: 'surprised' }), MO({ expr: 'blush' }), C1({ anim: 'cheer', expr: 'happy' }), C2({ anim: 'clap', expr: 'happy' })], cam: roomCam, sfx: 'cheer' },
    { say: ['haruto', 'え…！？'], set: 'classroom', actors: [HR({ x: 0, z: 0.8, ry: 0, anim: 'shock', expr: 'surprised' })], cam: { mode: 'close', on: 'haruto' }, burst: [{ text: '！？', x: 680, y: 450, w: 260, size: 80 }], sfx: 'shock' },
    { dur: 1.8, say: { who: 'mio', text: '……。', silent: true }, set: 'classroom', actors: [MO({ x: 0, z: 0.8, ry: 0, anim: 'idle', expr: 'blush' })], cam: { mode: 'close', on: 'mio' }, fx: ['hearts'] },
    { say: ['souta', 'よかったじゃん、ハルト。'], set: 'classroom', actors: [SO({ x: 0, z: 0.8, ry: 0, anim: 'armscross', expr: 'happy' })], cam: { mode: 'mid', on: 'souta' } },
    { say: ['haruto', 'よ、よかったって、なにがやねん！'], set: 'classroom', actors: [HR({ anim: 'panic', expr: 'blush' }), SO({ x: 0.5, z: 0.9, ry: -40, anim: 'idle', expr: 'happy' })], cam: { mode: 'two', on: 'haruto', on2: 'souta' }, fx: ['sweat'] },
    { say: { who: 'haruto', text: 'オレ、白紙やったのに…。ってことは…', inner: true }, set: 'classroom', actors: [HR({ x: 0, z: 0.8, ry: 0, anim: 'think', expr: 'blush' })], cam: { mode: 'close', on: 'haruto' } },
    { say: ['haruto', '…だれが、オレの隣にミオを書いたん？'], set: 'classroom', actors: [HR({ anim: 'idle', expr: 'surprised' }), MO({ anim: 'idle', expr: 'blush' })], cam: seatCam },
    { end: { big: '書いたのは\nだれ…？', box: '後編は明日の朝6時', boxColor: '#ffd43b', small: '予想をコメントで！', read: '書いたのは、だれ？ 後編は、明日の朝6時！' }, set: 'classroom', tone: 'red', actors: [HR({ anim: 'panic', expr: 'surprised' }), MO({ anim: 'idle', expr: 'blush' })], cam: seatCam },
  ] },
  b: { shots: [
    { title: true, set: 'classroom', actors: [HR({}), MO({ expr: 'blush' })], cam: seatCam },
    { say: ['recap', '前回、席替えの紙を白紙で出したハルト。なのに、隣になったのは、好きな人のミオだった。'], set: 'classroom', actors: [HR({ anim: 'idle', expr: 'surprised' }), MO({ anim: 'idle', expr: 'blush' })], cam: seatCam },
    { say: ['narr', '新しい席に、ふたりは、ならんですわった。'], set: 'classroom', actors: [HR({ expr: 'blush' }), MO({ expr: 'blush' }), C1({ expr: 'happy' }), C2({ expr: 'happy' })], cam: roomCam },
    { say: ['mio', '…よろしくね。'], set: 'classroom', actors: [MO({ x: 0, z: 0.8, ry: 0, anim: 'idle', expr: 'blush' })], cam: { mode: 'mid', on: 'mio' } },
    { say: ['haruto', 'お、おう。'], set: 'classroom', actors: [HR({ x: 0, z: 0.8, ry: 0, anim: 'idle', expr: 'blush' })], cam: { mode: 'close', on: 'haruto' }, props: [{ type: 'steam', x: 0, y: 1.9, z: 0.6 }] },
    { dur: 2.0, say: { who: 'haruto', text: '……。', silent: true }, set: 'classroom', actors: [HR({ anim: 'sitdesk', expr: 'blush' }), MO({ anim: 'sitdesk', expr: 'blush' })], cam: seatCam, fx: ['sweat'] },
    { say: ['souta', 'おーい、ふたりとも、顔まっ赤だぞ。'], set: 'classroom', actors: [SO({ x: 0, z: 0.8, ry: 0, anim: 'point', expr: 'happy' })], cam: { mode: 'mid', on: 'souta' } },
    { say: ['haruto', 'う、うっさいわ！ 赤ないし！'], set: 'classroom', actors: [HR({ x: 0, z: 0.8, ry: 0, anim: 'fist', expr: 'blush' })], cam: { mode: 'close', on: 'haruto' }, burst: [{ text: 'カァァ', x: 640, y: 440, w: 300, color: '#ff7aa8' }] },
    { say: { who: 'haruto', text: 'だれかが、ミオの名前を書いた…？ いったい、だれが…', inner: true }, set: 'classroom', actors: [HR({ x: 0, z: 0.8, ry: 0, anim: 'think', expr: 'normal' })], cam: { mode: 'close', on: 'haruto' } },
    { say: { who: 'haruto', text: 'ソウタか？ いや、あいつ、ニヤニヤしてるだけやし…', inner: true }, set: 'classroom', actors: [HR({ anim: 'think', expr: 'normal' }), SO({ x: 0.5, z: 0.9, ry: -40, anim: 'idle', expr: 'happy' })], cam: { mode: 'two', on: 'haruto', on2: 'souta' } },
    { say: { who: 'haruto', text: 'あかん、ぜんぜん、わからへん…！', inner: true }, set: 'classroom', actors: [HR({ x: 0, z: 0.8, ry: 0, anim: 'headhold', expr: 'surprised' })], cam: { mode: 'close', on: 'haruto' }, fx: ['sweat'] },
    { say: ['narr', 'そして、放課後。教室には、ふたりだけが、のこっていた。'], telop: '放課後', set: 'classroom', tone: 'sunset', sky: '#ffb27a', actors: [HR({ anim: 'sitdesk' }), MO({ anim: 'sitdesk' })], cam: roomCam },
    { say: ['haruto', 'なあ、ミオ。ミオは、だれって書いたん？'], set: 'classroom', tone: 'sunset', sky: '#ffb27a', actors: [HR({ anim: 'idle', expr: 'blush' }), MO({ anim: 'idle', expr: 'normal' })], cam: seatCam },
    { say: ['mio', 'わたし？'], set: 'classroom', tone: 'sunset', sky: '#ffb27a', actors: [MO({ x: 0, z: 0.8, ry: 0, anim: 'think', expr: 'normal' })], cam: { mode: 'close', on: 'mio' } },
    { say: ['mio', '「白紙の人の隣がいい」って書いた。'], set: 'classroom', tone: 'sunset', sky: '#ffb27a', actors: [MO({ x: 0, z: 0.8, ry: 0, anim: 'hold', item: 'paper', expr: 'happy' })], card: { type: 'paper', title: '隣になりたい人', rows: [['出した人', 'ミオ'], ['名前', '白紙の人']], top: 430 }, cam: { mode: 'mid', on: 'mio' }, sfx: 'heart' },
    { say: ['haruto', 'な、なんで、オレが白紙って…！'], set: 'classroom', tone: 'sunset', sky: '#ffb27a', actors: [HR({ x: 0, z: 0.8, ry: 0, anim: 'shock', expr: 'surprised' })], cam: { mode: 'close', on: 'haruto' }, burst: [{ text: 'ドキッ', x: 640, y: 440, w: 300, color: '#ff7aa8' }] },
    { say: ['mio', 'だって、ハルトくん、書けないって顔してたもん。'], set: 'classroom', tone: 'sunset', sky: '#ffb27a', actors: [MO({ x: 0, z: 0.8, ry: 0, anim: 'idle', expr: 'happy' })], cam: { mode: 'close', on: 'mio' }, fx: ['hearts'] },
    { say: ['haruto', 'そ、そんな顔、しとった…？'], set: 'classroom', tone: 'sunset', sky: '#ffb27a', actors: [HR({ x: 0, z: 0.8, ry: 0, anim: 'headhold', expr: 'blush' })], cam: { mode: 'mid', on: 'haruto' } },
    { say: ['mio', 'うん。すっごく。'], set: 'classroom', tone: 'sunset', sky: '#ffb27a', actors: [HR({ anim: 'idle', expr: 'blush' }), MO({ anim: 'idle', expr: 'happy' })], cam: seatCam, fx: ['hearts'] },
    { dur: 1.8, say: { who: 'haruto', text: '……。', silent: true }, set: 'classroom', tone: 'sunset', sky: '#ffb27a', actors: [HR({ x: 0, z: 0.8, ry: 0, anim: 'idle', expr: 'blush' })], cam: { mode: 'close', on: 'haruto' }, props: [{ type: 'steam', x: 0, y: 1.9, z: 0.6 }] },
    { say: ['ana', '続報です。今回の席替えで、白紙の紙が1枚だけ、ちゃんと受理されました。'], badge: '続報', set: 'news', actors: [ANA], card: { type: 'big', text: '白紙も\n受理', color: '#e0507a', top: 470 }, cam: anaCam, sfx: 'chime' },
    { say: ['ana', '白紙でも、気もちは、ちゃんと伝わっていたようです。'], set: 'news', actors: [Object.assign({}, ANA, { expr: 'happy' })], cam: anaCam, fx: ['hearts'] },
    { end: { big: 'コメントで教えて！', box: '隣になりたい人の名前\nちゃんと書ける？', pill: 'フォローで毎日2話更新', read: 'コメントで教えて！ 隣になりたい人の名前、ちゃんと書ける？' }, set: 'classroom', tone: 'sunset', sky: '#ffb27a', actors: [HR({ anim: 'idle', expr: 'blush' }), MO({ anim: 'idle', expr: 'happy' })], fx: ['hearts'], cam: seatCam },
  ] },
};
