// 法律 第13話 もしも「ごめん」は24時間以内に言わないといけない法ができたら
const ANA = { id: 'ana', x: 0, z: -1.1, anim: 'idle' };
const anaCam = { mode: 'mid', on: 'ana', ly: 1.75 };
const AK = (o) => Object.assign({ id: 'akari_h', x: 0, z: 0.8, anim: 'idle' }, o);
const NN = (o) => Object.assign({ id: 'nana', x: 0, z: 0.8, anim: 'idle' }, o);
const N = { set: 'room_night', tone: 'indoor' };
module.exports = {
  channel: 'houritsu', no: 13,
  title: 'もしも\n「ごめん」は\n24時間以内に言う\n法ができたら',
  a: { shots: [
    Object.assign({ title: true, actors: [AK({ anim: 'hold', item: 'phone', expr: 'sad' })], cam: { mode: 'mid', on: 'akari_h' } }, N),
    { say: ['ana', '速報です。ケンカをしたら、24時間以内に「ごめん」を言わないといけなくなりました。'], badge: '速報', set: 'news', actors: [ANA], card: { type: 'big', text: 'ごめんは\n24時間以内', color: '#e0322b', top: 470 }, cam: anaCam, sfx: 'chime' },
    { say: ['narr', 'アカリは、きのう、親友のナナとケンカした。'], telop: 'きのう', set: 'square', actors: [AK({ x: -0.8, ry: 30, anim: 'fist', expr: 'angry' }), NN({ x: 0.8, ry: -30, anim: 'armscross', expr: 'angry' })], burst: [{ text: 'もう\n知らない！', x: 80, y: 460, w: 320, color: '#ff5a5a' }, { text: 'こっちの\nセリフ！', x: 680, y: 560, w: 320, color: '#7a8cff', at: 0.8 }], cam: { mode: 'two', on: 'akari_h', on2: 'nana' } },
    Object.assign({ say: ['akari_h', 'ナナが悪いんだもん。先に謝るなんて、くやしい。'], actors: [AK({ anim: 'armscross', expr: 'angry' })], cam: { mode: 'mid', on: 'akari_h' } }, N),
    Object.assign({ say: ['narr', 'タイムリミットまで、あと1時間。'], actors: [AK({ anim: 'armscross', expr: 'normal' })], card: { type: 'clock', text: '23:00', top: 470 }, cam: { mode: 'mid', on: 'akari_h' }, sfx: 'tick' }, N),
    Object.assign({ say: ['akari_h', 'でも…このまま、ナナと話せなくなるのは、いや…。'], actors: [AK({ anim: 'hold', item: 'phone', expr: 'sad' })], cam: { mode: 'close', on: 'akari_h' } }, N),
    Object.assign({ say: ['narr', 'のこり、1分。'], actors: [AK({ anim: 'hold', item: 'phone', expr: 'surprised' })], card: { type: 'clock', text: '23:59', top: 470 }, cam: { mode: 'mid', on: 'akari_h' }, sfx: [{ name: 'tick', at: 0.1 }, { name: 'tick', at: 0.6 }, { name: 'tick', at: 1.1 }] }, N),
    Object.assign({ say: ['akari_h', '打つ…？ 打たない…？'], actors: [AK({ anim: 'panic', item: 'phone', expr: 'surprised' })], fx: ['sweat'], cam: { mode: 'close', on: 'akari_h' } }, N),
    { end: { big: '先に謝れる…？', box: '後編は明日の朝6時', boxColor: '#ffd43b', small: '予想をコメントで！', read: '先に、謝れる？ 後編は、明日の朝6時！' }, set: 'room_night', tone: 'red', actors: [AK({ anim: 'panic', item: 'phone', expr: 'surprised' })], card: { type: 'clock', text: '23:59', top: 1240 }, cam: { mode: 'full', on: 'akari_h' } },
  ] },
  b: { shots: [
    Object.assign({ title: true, actors: [AK({ anim: 'hold', item: 'phone', expr: 'surprised' })], cam: { mode: 'mid', on: 'akari_h' } }, N),
    Object.assign({ say: ['recap', '前回、親友のナナとケンカしたアカリ。「ごめん」のタイムリミットまで、あと1分。でも、先に謝るのはくやしい。'], actors: [AK({ anim: 'panic', item: 'phone', expr: 'surprised' })], card: { type: 'clock', text: '23:59', top: 470 }, cam: { mode: 'mid', on: 'akari_h' } }, N),
    Object.assign({ say: ['narr', 'のこり、10秒。'], actors: [AK({ anim: 'hold', item: 'phone', expr: 'angry' })], card: { type: 'clock', text: '23:59:50', top: 470 }, cam: { mode: 'close', on: 'akari_h' }, sfx: [{ name: 'tick', at: 0.1 }, { name: 'tick', at: 0.6 }] }, N),
    Object.assign({ say: ['akari_h', 'えいっ！'], actors: [AK({ anim: 'raise', item: 'phone', expr: 'angry' })], card: { type: 'phone', app: 'ナナ', color: '#9b7ad6', lines: ['アカリ：ごめん'], hl: 0, top: 400 }, cam: { mode: 'mid', on: 'akari_h' }, sfx: 'whoosh' }, N),
    Object.assign({ say: ['narr', 'その瞬間——'], actors: [AK({ anim: 'hold', item: 'phone', expr: 'surprised' })], card: { type: 'notify', app: 'メッセージ', color: '#9b7ad6', text: 'ナナ：ごめん', top: 430, at: 0.6 }, cam: { mode: 'mid', on: 'akari_h' }, sfx: [{ name: 'notify', at: 0.6 }] }, N),
    Object.assign({ say: ['akari_h', 'え…同時…！？'], actors: [AK({ anim: 'shock', item: 'phone', expr: 'surprised' })], card: { type: 'phone', app: 'ナナ', color: '#9b7ad6', lines: ['アカリ：ごめん　既読', 'ナナ：ごめん　既読'], top: 400 }, cam: { mode: 'mid', on: 'akari_h' }, burst: [{ text: '！？', x: 700, y: 900, w: 240, size: 80 }] }, N),
    Object.assign({ say: ['nana', 'ふふっ。同じタイミングとか、ありえないし。'], actors: [NN({ anim: 'hold', item: 'phone', expr: 'happy' })], cam: { mode: 'mid', on: 'nana' }, fx: ['sparkle'] }, N),
    Object.assign({ say: ['akari_h', 'ほんとに、ありえないし。…あはは！'], actors: [AK({ anim: 'hold', item: 'phone', expr: 'happy' })], cam: { mode: 'close', on: 'akari_h' }, fx: ['hearts'] }, N),
    { say: ['narr', '次の日。2人は、いつもの帰り道を、いっしょに歩いた。'], set: 'square', tone: 'sunset', sky: '#ffb27a', actors: [AK({ from: [-2.5, 1], to: [-0.4, 1], ry: 90, anim: 'walk', arrive: 'idle', expr: 'happy' }), NN({ from: [-1.6, 0.4], to: [0.6, 0.4], ry: 90, anim: 'walk', arrive: 'idle', expr: 'happy' })], cam: { mode: 'wide', z: 9 } },
    { say: ['ana', '続報です。きのうの夜、ある2人の「ごめん」が、同時に届きました。'], badge: '続報', set: 'news', actors: [ANA], card: { type: 'big', text: 'ごめん\n同時着信', color: '#e0507a', top: 470 }, cam: anaCam, sfx: 'chime' },
    { end: { big: 'コメントで教えて！', box: 'ケンカしたとき\n先に謝る派？', pill: 'フォローで毎日2話更新', read: 'コメントで教えて！ ケンカしたとき、先に謝る派？' }, set: 'square', tone: 'sunset', sky: '#ffb27a', actors: [AK({ x: -0.8, ry: 25, anim: 'wave', expr: 'happy' }), NN({ x: 0.8, ry: -25, anim: 'wave', expr: 'happy' })], cam: { mode: 'two', on: 'akari_h', on2: 'nana' } },
  ] },
};
