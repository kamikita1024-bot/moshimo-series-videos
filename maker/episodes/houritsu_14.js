// 法律 第14話 もしも卒業式で1人1回だけ「本音」を言っていい法ができたら（シーズン2 最終回）
const ANA = { id: 'ana', x: 0, z: -1.1, anim: 'idle' };
const anaCam = { mode: 'mid', on: 'ana', ly: 1.75 };
const HR = (o) => Object.assign({ id: 'haruto', x: -0.9, z: 0.8, ry: 25, anim: 'idle' }, o);
const SO = (o) => Object.assign({ id: 'souta', x: 0.9, z: 0.8, ry: -25, anim: 'idle' }, o);
const MO = (o) => Object.assign({ id: 'mio', x: 0, z: 0.2, anim: 'idle' }, o);
const G = 'gym_grad';
const hall = (o = {}) => [HR({ anim: o.a || 'idle', expr: o.e }), SO({ anim: o.a || 'idle', expr: o.e }), MO({ anim: o.a || 'idle', expr: o.e })];
const hallCam = { mode: 'custom', pos: [0, 2.6, 6.5], look: [0, 1.4, 0.3] };
module.exports = {
  channel: 'houritsu', no: 14,
  speedK: 1.05,
  title: 'もしも\n卒業式で1回だけ\n本音を言っていい\n法ができたら',
  a: { shots: [
    { title: true, set: G, actors: hall(), cam: hallCam },
    { say: ['ana', '速報です。卒業式の日だけ、1人1回、本音を言っていいことになりました。'], badge: '速報', set: 'news', actors: [ANA], card: { type: 'big', text: '卒業式は\n本音OK（1回）', color: '#e0322b', top: 470 }, cam: anaCam, sfx: 'chime' },
    { say: ['ana', 'ただし、本音を言えるのは、1人1回だけです。よく考えて使ってください。'], set: 'news', actors: [ANA], card: { type: 'big', text: '1人1回\nだけ', color: '#2f6fd6', top: 470 }, cam: { mode: 'close', on: 'ana', ly: 1.75 } },
    { say: ['narr', 'そして、卒業式の日。'], telop: '卒業式', set: G, actors: hall(), cam: hallCam, sfx: 'bells' },
    { say: ['haruto', 'ほんまに、なんでも言うてええんか？ みんな、何言うんやろな。'], set: G, actors: [HR({ anim: 'think', expr: 'happy' }), SO({ anim: 'idle', expr: 'normal' })], cam: { mode: 'two', on: 'haruto', on2: 'souta' } },
    { say: ['mio', 'わたしは、まだ、ないしょ。'], set: G, actors: [MO({ z: 0.8, anim: 'idle', expr: 'blush' })], cam: { mode: 'mid', on: 'mio' } },
    { say: ['haruto', 'ソウタは？ なんか、言うことあるんか？'], set: G, actors: [HR({ anim: 'point', expr: 'normal' }), SO({ anim: 'idle', expr: 'normal' })], cam: { mode: 'two', on: 'haruto', on2: 'souta' } },
    { say: ['souta', '……別に。'], set: G, actors: [SO({ x: 0, ry: 0, anim: 'armscross', expr: 'normal' })], cam: { mode: 'close', on: 'souta' } },
    { say: { who: 'haruto', text: '相変わらず、静かなやっちゃな…。', inner: true }, set: G, actors: [HR({ x: 0, ry: 0, anim: 'idle', expr: 'normal' })], cam: { mode: 'mid', on: 'haruto' } },
    { say: ['narr', '卒業式は、大混乱だった。'], set: G, actors: [{ id: 'kana', x: -1.4, z: 0.8, ry: 20, anim: 'raise', expr: 'blush' }, { id: 'riku_s', x: 0, z: 0.4, anim: 'fist', expr: 'angry' }, { id: 'ren', x: 1.4, z: 0.8, ry: -20, anim: 'point', expr: 'happy' }], burst: [{ text: '好きでした！', x: 30, y: 470, w: 330, size: 44, color: '#ff7aa8' }, { text: '宿題\n多すぎ！', x: 700, y: 560, w: 320, size: 46, at: 0.6 }, { text: '校長の話\n長い！', x: 370, y: 380, w: 330, size: 44, at: 1.2, color: '#7a8cff' }], cam: { mode: 'wide', z: 9 }, sfx: [{ name: 'pop', at: 0 }, { name: 'pop', at: 0.6 }, { name: 'pop', at: 1.2 }] },
    { say: ['kana', '3年間、ずっと、好きでした！'], set: G, actors: [{ id: 'kana', x: 0, z: 0.8, anim: 'raise', expr: 'blush' }], cam: { mode: 'close', on: 'kana' }, fx: ['hearts'], sfx: 'heart' },
    { say: ['mio', 'カナちゃん、言っちゃった…！'], set: G, actors: [MO({ z: 0.8, anim: 'shock', expr: 'surprised' })], cam: { mode: 'mid', on: 'mio' } },
    { say: ['riku_s', '先生！ 宿題、多すぎです！'], set: G, actors: [{ id: 'riku_s', x: 0, z: 0.6, anim: 'fist', expr: 'angry' }], cam: { mode: 'mid', on: 'riku_s' }, shake: true },
    { say: ['teacher', '……宿題は、ごもっとも。'], set: G, actors: [{ id: 'teacher', x: 0, z: 0.6, anim: 'sad', expr: 'sad' }], cam: { mode: 'mid', on: 'teacher' }, sfx: 'zukko' },
    { say: ['ren', 'あと、校長先生の話、長すぎです！'], set: G, actors: [{ id: 'ren', x: 0, z: 0.6, anim: 'point', expr: 'happy' }], cam: { mode: 'mid', on: 'ren' } },
    { say: ['teacher', '……それは、先生も、そう思う。'], set: G, actors: [{ id: 'teacher', x: 0, z: 0.6, anim: 'think', expr: 'normal' }], cam: { mode: 'close', on: 'teacher' }, sfx: 'zukko' },
    { say: ['haruto', '先生も、本音、使うてもうてるやん！'], set: G, actors: [HR({ x: 0, ry: 0, anim: 'point', expr: 'surprised' })], cam: { mode: 'mid', on: 'haruto' }, burst: [{ text: 'ツッコミ', x: 640, y: 460, w: 300 }] },
    { say: ['narr', 'そのとき、ずっと黙っていたソウタが、手を挙げた。'], set: G, actors: hall().map(a => a.id === 'souta' ? Object.assign(a, { anim: 'raise', expr: 'normal' }) : Object.assign(a, { expr: 'surprised' })), cam: hallCam },
    { say: ['mio', 'え…ソウタくんが…！？'], set: G, actors: [MO({ z: 0.8, anim: 'idle', expr: 'surprised' })], cam: { mode: 'close', on: 'mio' } },
    { say: { who: 'souta', text: '……。', silent: true }, dur: 1.8, set: G, actors: [SO({ from: [0.9, 0.8], to: [0.3, 0.8], ry: -90, anim: 'walk', arrive: 'idle', expr: 'normal' }), HR({ anim: 'idle', expr: 'surprised' })], cam: { mode: 'two', on: 'haruto', on2: 'souta' }, sfx: 'stomp' },
    { say: { who: 'haruto', text: 'ソウタ…まさか、告白するんか…！？', inner: true }, set: G, actors: [HR({ x: 0, ry: 0, anim: 'shock', expr: 'surprised' })], cam: { mode: 'close', on: 'haruto' }, fx: ['sweat'] },
    { say: { who: 'haruto', text: 'しかも、こっちに来とる…。相手、だれや…ミオか…！？', inner: true }, set: G, actors: [HR({ x: 0, ry: 0, anim: 'headhold', expr: 'surprised' })], cam: { mode: 'mid', on: 'haruto' }, fx: ['sweat'] },
    { say: ['souta', 'ハルト。'], set: G, actors: [SO({ x: 0, ry: 0, anim: 'idle', expr: 'blush' })], cam: { mode: 'close', on: 'souta' }, sfx: 'drumroll', hold: 1.2 },
    { say: { who: 'haruto', text: '……え、オレ！？', inner: true }, set: G, actors: [HR({ x: 0, ry: 0, anim: 'shock', expr: 'surprised' })], cam: { mode: 'close', on: 'haruto' }, burst: [{ text: '！？', x: 700, y: 900, w: 240, size: 80 }], sfx: 'shock' },
    { end: { big: 'ソウタの本音は…？', box: '後編は明日の朝6時', boxColor: '#ffd43b', small: '予想をコメントで！', read: 'ソウタの本音は？ 後編は、明日の朝6時！' }, set: G, tone: 'red', actors: [HR({ anim: 'shock', expr: 'surprised' }), SO({ anim: 'idle', expr: 'blush' })], cam: { mode: 'two', on: 'haruto', on2: 'souta' } },
  ] },
  b: { shots: [
    { title: true, set: G, actors: hall(), cam: hallCam },
    { say: ['recap', '前回、卒業式の日だけ、1回本音を言っていい法ができた。ずっと黙っていたソウタが、ハルトの名前を呼んだ。'], set: G, actors: [HR({ anim: 'shock', expr: 'surprised' }), SO({ anim: 'idle', expr: 'blush' })], cam: { mode: 'two', on: 'haruto', on2: 'souta' } },
    { say: { who: 'mio', text: '……。', silent: true }, dur: 2.0, set: G, actors: hall({ e: 'surprised' }).map(a => a.id === 'souta' ? Object.assign(a, { expr: 'blush' }) : a), cam: hallCam, sfx: 'drumroll' },
    { say: ['souta', '3年間……ありがとう。'], set: G, actors: [SO({ x: 0, ry: 0, anim: 'bow', expr: 'happy' })], cam: { mode: 'full', on: 'souta', angle: 25 }, fx: ['sparkle'] },
    { say: ['haruto', 'そ、それだけかい！'], set: G, actors: [HR({ x: 0, ry: 0, anim: 'shock', expr: 'surprised' })], cam: { mode: 'close', on: 'haruto' }, burst: [{ text: 'ズコッ', x: 660, y: 450, w: 280 }], sfx: 'zukko' },
    { say: ['haruto', 'てっきり、告白かと思たやん！ 心臓、止まるか思たわ！'], set: G, actors: [HR({ x: 0, ry: 0, anim: 'headhold', expr: 'angry' })], cam: { mode: 'mid', on: 'haruto' }, fx: ['sweat'] },
    { say: ['mio', 'ハルトくん、声、大きい。'], set: G, actors: [MO({ z: 0.8, anim: 'idle', expr: 'normal' })], cam: { mode: 'mid', on: 'mio' } },
    { say: ['souta', 'それだけを、ずっと、言えなかったんだよ。'], set: G, actors: [SO({ x: 0, ry: 0, anim: 'idle', expr: 'blush' })], cam: { mode: 'close', on: 'souta' } },
    { say: ['narr', 'ハルトは、自分の1回を、まだ使っていなかった。'], set: G, actors: [HR({ x: 0, ry: 0, anim: 'think', expr: 'normal' })], cam: { mode: 'mid', on: 'haruto' } },
    { say: ['haruto', 'ほな、オレも使うわ。…ソウタ、オレのほうこそ、ありがとう。'], set: G, actors: [HR({ anim: 'chest', expr: 'happy' }), SO({ anim: 'idle', expr: 'happy' })], cam: { mode: 'two', on: 'haruto', on2: 'souta' }, fx: ['sparkle'] },
    { say: ['souta', 'ハルト…それ、大事な1回、使っちゃったよ。'], set: G, actors: [SO({ x: 0, ry: 0, anim: 'idle', expr: 'surprised' })], cam: { mode: 'close', on: 'souta' } },
    { say: ['haruto', 'ええねん。ほかに言うこと、あらへんし。'], set: G, actors: [HR({ x: 0, ry: 0, anim: 'chest', expr: 'happy' })], cam: { mode: 'mid', on: 'haruto' } },
    { say: ['mio', 'じゃあ、わたしの1回は…'], set: G, actors: [MO({ z: 0.8, anim: 'raise', expr: 'blush' })], cam: { mode: 'mid', on: 'mio' } },
    { say: ['mio', '2人と同じクラスで、ほんとに、よかった。'], set: G, actors: [MO({ z: 0.8, anim: 'idle', expr: 'happy' })], cam: { mode: 'close', on: 'mio' }, fx: ['hearts'], sfx: 'heart' },
    { say: ['haruto', 'なんや…泣けてくるやん…。'], set: G, actors: [HR({ anim: 'sad', expr: 'sad' }), SO({ anim: 'idle', expr: 'happy' })], cam: { mode: 'two', on: 'haruto', on2: 'souta' } },
    { say: ['souta', 'ハルト、もう泣いてる。'], set: G, actors: [SO({ x: 0, ry: 0, anim: 'point', expr: 'happy' })], cam: { mode: 'mid', on: 'souta' } },
    { say: ['haruto', 'な、泣いてへんわ！'], set: G, actors: [HR({ x: 0, ry: 0, anim: 'fist', expr: 'blush' })], cam: { mode: 'close', on: 'haruto' }, fx: ['sweat'], sfx: 'zukko' },
    { say: ['narr', '本音でいっぱいの、卒業式になった。'], set: G, actors: hall({ a: 'cheer', e: 'happy' }), fx: ['confetti'], cam: hallCam, sfx: 'cheer' },
    { say: ['ana', '続報です。もしも法律！ シーズン2、これにて閉廷です。'], badge: '続報', set: 'news', actors: [Object.assign({}, ANA, { anim: 'idle', expr: 'happy' })], card: { type: 'big', text: 'シーズン2\n閉廷', color: '#e0507a', top: 470 }, cam: anaCam, sfx: 'chime' },
    { say: ['ana', 'わたしの1回も、ここで使います。…見てくれて、ほんとに、ありがとうございました！'], set: 'news', actors: [Object.assign({}, ANA, { anim: 'wave', expr: 'happy' })], cam: anaCam, fx: ['confetti'] },
    { end: { big: 'コメントで教えて！', box: '卒業式で1つだけ本音を\n言えるなら誰に何を言う？', pill: 'フォローで毎日2話更新', read: 'コメントで教えて！ 卒業式で、1つだけ本音を言えるなら、誰に、何を言う？' }, set: G, actors: hall({ a: 'wave', e: 'happy' }), cam: hallCam },
  ] },
};
