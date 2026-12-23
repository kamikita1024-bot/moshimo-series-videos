// 法律 第12話 もしも誕生日は学校が休みになる法ができたら
const ANA = { id: 'ana', x: 0, z: -1.1, anim: 'idle' };
const anaCam = { mode: 'mid', on: 'ana', ly: 1.75 };
const YP = (o) => Object.assign({ id: 'yui_hp', x: 0, z: 0.8, anim: 'idle' }, o);
const YS = (o) => Object.assign({ id: 'yui_h', x: -0.9, z: 0.9, ry: 20, anim: 'idle' }, o);
const KT = (o) => Object.assign({ id: 'kaito', x: 0.9, z: 0.9, ry: -20, anim: 'sitdesk' }, o);
const CARD = { type: 'paper', title: 'ユイ 誕生日おめでとう！', rows: [['ミオ', 'おめでとう！'], ['ソウタ', 'いい1年に！'], ['カイト', '隣の席、よろしく']], top: 420 };
module.exports = {
  channel: 'houritsu', no: 12,
  speedK: 1.05,
  title: 'もしも\n誕生日は\n学校が休みになる\n法ができたら',
  cast: {
    kaito: { name: 'カイト', color: '#a8d0ff', voice: { voice: 'normal', ht: -3, speed: 1.1 }, model: { hair: { style: 'spiky', color: '#2b2633' }, top: { style: 'gakuran', color: '#283050' }, bottom: '#283050' } },
  },
  a: { shots: [
    { title: true, set: 'room', actors: [YP({ anim: 'sad', item: 'phone', expr: 'sad' })], cam: { mode: 'mid', on: 'yui_hp' } },
    { say: ['ana', '速報です。誕生日の人は、学校がお休みになりました。'], badge: '速報', set: 'news', actors: [ANA], card: { type: 'big', text: '誕生日は\n学校お休み', color: '#e0322b', top: 470 }, cam: anaCam, sfx: 'chime' },
    { say: ['ana', 'お誕生日の日は、おうちで、ゆっくり過ごしてください。'], set: 'news', actors: [Object.assign({}, ANA, { expr: 'happy' })], card: { type: 'big', text: 'おうちで\nゆっくり', color: '#e0507a', top: 470 }, cam: { mode: 'close', on: 'ana', ly: 1.75 } },
    { say: ['yui_hp', 'やったー！ …って、今日、わたしの誕生日じゃん！'], set: 'room', actors: [YP({ anim: 'cheer', expr: 'happy', then: { at: 1.4, anim: 'shock', expr: 'surprised' } })], cam: { mode: 'mid', on: 'yui_hp' }, sfx: [{ name: 'shock', at: 1.4 }] },
    { say: ['yui_hp', 'ってことは…わたし、今日、学校に行けないの！？'], set: 'room', actors: [YP({ anim: 'panic', expr: 'surprised' })], cam: { mode: 'full', on: 'yui_hp' }, fx: ['sweat'] },
    { say: { who: 'yui_hp', text: '今日は、席替えで、カイトくんの隣になれるかもしれない日だったのに…', inner: true }, set: 'room', actors: [YP({ anim: 'sad', expr: 'sad' })], card: { type: 'big', text: '席替え\n今日', color: '#2f6fd6', top: 460 }, cam: { mode: 'close', on: 'yui_hp' } },
    { say: { who: 'yui_hp', text: 'くじ引きの練習まで、したのに…！', inner: true }, set: 'room', actors: [YP({ anim: 'headhold', expr: 'sad' })], cam: { mode: 'mid', on: 'yui_hp' } },
    { say: ['yui_hp', 'こっそり、行っちゃおうかな…。'], set: 'room', actors: [YP({ anim: 'think', expr: 'normal' })], cam: { mode: 'mid', on: 'yui_hp' } },
    { say: ['ana', 'なお、誕生日の人が学校に来た場合は、先生が、おうちに帰します。'], set: 'news', actors: [ANA], card: { type: 'big', text: '来ても\n帰されます', color: '#e0322b', top: 470 }, cam: anaCam, sfx: 'buzzer' },
    { say: ['yui_hp', 'ですよね…。'], set: 'room', actors: [YP({ anim: 'sad', expr: 'sad' })], cam: { mode: 'close', on: 'yui_hp' }, sfx: 'zukko' },
    { say: ['narr', '学校では、ユイがいないまま、席替えが行われた。'], set: 'classroom', actors: [KT({ x: 0.7, z: 0.9, ry: -10 })], cam: { mode: 'full', on: 'kaito', dx: -0.6 } },
    { say: ['teacher', 'ユイさんのくじは、先生が代わりに引きます。'], set: 'classroom', actors: [{ id: 'teacher', x: 0, z: 0.6, anim: 'hold', item: 'paper', expr: 'normal' }], cam: { mode: 'mid', on: 'teacher' } },
    { say: ['mio', 'えー、ユイ、今日、誕生日なんだ！'], set: 'classroom', actors: [{ id: 'mio', x: -0.6, z: 0.8, ry: 20, anim: 'point', expr: 'surprised' }, { id: 'souta', x: 0.6, z: 0.8, ry: -20, anim: 'idle', expr: 'normal' }], cam: { mode: 'two', on: 'mio', on2: 'souta' } },
    { say: { who: 'kaito', text: '……。', silent: true }, dur: 1.8, set: 'classroom', actors: [KT({ x: 0, z: 0.9, ry: 0, anim: 'sitdesk', expr: 'normal' })], cam: { mode: 'mid', on: 'kaito' } },
    { say: ['narr', 'ユイは、一日じゅう、スマホをながめていた。'], set: 'room', actors: [YP({ anim: 'hold', item: 'phone', expr: 'sad' })], card: { type: 'phone', app: 'メッセージ', color: '#2fa36b', lines: ['（新しいメッセージはありません）'], top: 400 }, cam: { mode: 'mid', on: 'yui_hp' } },
    { say: ['narr', 'ピコン。'], set: 'room', actors: [YP({ anim: 'hold', item: 'phone', expr: 'surprised' })], card: { type: 'notify', app: 'メッセージ', color: '#2fa36b', text: 'くつ屋さん：お誕生日クーポンをどうぞ！', top: 430, at: 0.3 }, cam: { mode: 'mid', on: 'yui_hp' }, sfx: [{ name: 'notify', at: 0.3 }] },
    { say: ['yui_hp', 'くつ屋さんかーい！'], set: 'room', actors: [YP({ anim: 'shock', item: 'phone', expr: 'angry' })], cam: { mode: 'close', on: 'yui_hp' }, burst: [{ text: 'ちがーう！', x: 640, y: 460, w: 320 }], sfx: 'zukko' },
    { say: ['yui_hp', '「おめでとう」、だれからも、来ないし…。'], set: 'room_night', tone: 'indoor', actors: [YP({ anim: 'sad', item: 'phone', expr: 'sad' })], card: { type: 'clock', text: '21:00', top: 470 }, cam: { mode: 'close', on: 'yui_hp' } },
    { say: { who: 'yui_hp', text: '席替え、どうなったのかな…。カイトくんの隣、だれになったんだろ…。', inner: true }, set: 'room_night', tone: 'indoor', actors: [YP({ anim: 'sad', item: 'phone', expr: 'sad' })], cam: { mode: 'mid', on: 'yui_hp' } },
    { end: { big: 'さびしい\n誕生日…？', box: '後編は明日の朝6時', boxColor: '#ffd43b', small: '予想をコメントで！', read: 'さびしい誕生日？ 後編は、明日の朝6時！' }, set: 'room_night', tone: 'indoor', actors: [YP({ anim: 'sad', item: 'phone', expr: 'sad' })], cam: { mode: 'full', on: 'yui_hp' } },
  ] },
  b: { shots: [
    { title: true, set: 'room_night', tone: 'indoor', actors: [YP({ anim: 'sad', item: 'phone', expr: 'sad' })], cam: { mode: 'mid', on: 'yui_hp' } },
    { say: ['recap', '前回、誕生日で学校がお休みになったユイ。席替えの日なのに休みになり、「おめでとう」も、だれからも来なかった。'], set: 'room_night', tone: 'indoor', actors: [YP({ anim: 'sad', item: 'phone', expr: 'sad' })], cam: { mode: 'mid', on: 'yui_hp' } },
    { say: ['yui_h', 'わたしの席、どこになったんだろ…。'], telop: '次の日', set: 'classroom', actors: [YS({ x: 0, z: 0.8, ry: 0, anim: 'idle', expr: 'sad' })], cam: { mode: 'mid', on: 'yui_h' } },
    { say: ['mio', 'ユイ、おはよ！ 新しい席、あっちだよ。'], set: 'classroom', actors: [{ id: 'mio', x: 0.5, z: 0.8, ry: -20, anim: 'point', expr: 'happy' }, YS({ x: -0.6, z: 0.8, ry: 20, expr: 'normal' })], cam: { mode: 'two', on: 'mio', on2: 'yui_h' } },
    { say: ['yui_h', 'うん…ありがと。'], set: 'classroom', actors: [YS({ from: [-1.8, 1.1], to: [0, 0.8], ry: 90, anim: 'walk', arrive: 'idle', expr: 'sad' })], cam: { mode: 'full', on: 'yui_h' } },
    { say: ['narr', '新しい席の机の中に、何か入っている。'], set: 'classroom', actors: [YS({ x: 0, z: 0.8, ry: 0, anim: 'hold', item: 'paper', expr: 'surprised' })], cam: { mode: 'mid', on: 'yui_h' }, sfx: 'pop' },
    { say: ['yui_h', 'え…なに、これ…？'], set: 'classroom', actors: [YS({ x: 0, z: 0.8, ry: 0, anim: 'hold', item: 'paper', expr: 'surprised' })], cam: { mode: 'close', on: 'yui_h' } },
    { say: ['narr', 'クラスみんなの、寄せ書きだった。'], set: 'classroom', actors: [YS({ x: 0, z: 0.8, ry: 0, anim: 'hold2', item: 'paper', expr: 'surprised' })], card: CARD, cam: { mode: 'mid', on: 'yui_h' }, fx: ['confetti'], sfx: 'tada', hold: 1.2 },
    { say: ['yui_h', 'ミオ、「おめでとう！」…。ソウタくん、「いい1年に！」…。'], set: 'classroom', actors: [YS({ x: 0, z: 0.8, ry: 0, anim: 'hold2', item: 'paper', expr: 'happy' })], card: { type: 'paper', title: 'ユイ 誕生日おめでとう！', rows: [['ミオ', 'おめでとう！'], ['ソウタ', 'いい1年に！']], top: 430 }, cam: { mode: 'mid', on: 'yui_h' } },
    { say: ['yui_h', 'みんな…！'], set: 'classroom', actors: [YS({ x: 0, z: 0.8, ry: 0, anim: 'hold2', item: 'paper', expr: 'happy' })], cam: { mode: 'close', on: 'yui_h' }, fx: ['sparkle'] },
    { say: ['mio', 'ユイがいないあいだに、みんなで書いたんだよ。'], set: 'classroom', actors: [{ id: 'mio', x: -0.6, z: 0.8, ry: 20, anim: 'idle', expr: 'happy' }, { id: 'souta', x: 0.6, z: 0.8, ry: -20, anim: 'idle', expr: 'happy' }], cam: { mode: 'two', on: 'mio', on2: 'souta' } },
    { say: ['souta', 'スマホで送るの、がまんするの、大変だったんだから。'], set: 'classroom', actors: [{ id: 'souta', x: 0, z: 0.8, anim: 'armscross', expr: 'happy' }], cam: { mode: 'mid', on: 'souta' } },
    { say: { who: 'yui_h', text: 'だから、だれからも来なかったんだ…！', inner: true }, set: 'classroom', actors: [YS({ x: 0, z: 0.8, ry: 0, anim: 'hold2', item: 'paper', expr: 'happy' })], cam: { mode: 'mid', on: 'yui_h' } },
    { say: { who: 'yui_h', text: 'カイトくんの字…「隣の席、よろしく」って…！？', inner: true }, set: 'classroom', actors: [YS({ x: 0, z: 0.8, ry: 0, anim: 'hold2', item: 'paper', expr: 'blush' })], card: { type: 'paper', title: 'ユイ 誕生日おめでとう！', rows: [['カイト', '隣の席、よろしく']], top: 430 }, cam: { mode: 'close', on: 'yui_h' }, sfx: 'heart' },
    { say: { who: 'yui_h', text: 'ってことは、わたしの隣って…。', inner: true }, set: 'classroom', actors: [YS({ x: 0, z: 0.8, ry: 0, anim: 'hold2', item: 'paper', expr: 'blush' })], cam: { mode: 'mid', on: 'yui_h' }, sfx: 'drumroll', hold: 0.8 },
    { say: ['kaito', 'おはよ。…誕生日、おめでと。'], set: 'classroom', actors: [YS({ anim: 'sitdesk', expr: 'blush' }), KT({ anim: 'sitdesk', expr: 'blush' })], cam: { mode: 'two', on: 'yui_h', on2: 'kaito' } },
    { say: { who: 'kaito', text: '……。', silent: true }, dur: 1.8, set: 'classroom', actors: [YS({ anim: 'sitdesk', expr: 'blush' }), KT({ anim: 'sitdesk', expr: 'blush' })], cam: { mode: 'wide', z: 8 }, fx: ['sweat'] },
    { say: ['yui_h', '……ありがと！'], set: 'classroom', actors: [YS({ x: 0, z: 0.8, ry: 0, anim: 'idle', expr: 'happy' })], cam: { mode: 'close', on: 'yui_h' }, fx: ['hearts'] },
    { say: ['mio', 'ヒューヒュー！'], set: 'classroom', actors: [{ id: 'mio', x: -0.6, z: 0.8, ry: 20, anim: 'cheer', expr: 'happy' }, { id: 'souta', x: 0.6, z: 0.8, ry: -20, anim: 'clap', expr: 'happy' }], cam: { mode: 'two', on: 'mio', on2: 'souta' }, fx: ['notes'] },
    { say: ['souta', 'カイト、朝からずっと、そわそわしてたもんな。'], set: 'classroom', actors: [{ id: 'souta', x: 0, z: 0.8, anim: 'point', expr: 'happy' }], cam: { mode: 'mid', on: 'souta' } },
    { say: ['kaito', 'う、うるさいって。'], set: 'classroom', actors: [KT({ x: 0, z: 0.9, ry: 0, anim: 'sitdesk', expr: 'blush' })], cam: { mode: 'mid', on: 'kaito' } },
    { say: ['narr', 'スマホに来なかった「おめでとう」は、机の中で、待っていた。'], set: 'classroom', actors: [YS({ anim: 'sitdesk', expr: 'happy' }), KT({ anim: 'sitdesk', expr: 'happy' })], fx: ['hearts'], cam: { mode: 'two', on: 'yui_h', on2: 'kaito' } },
    { end: { big: 'コメントで教えて！', box: '誕生日、休みたい派？\n学校行きたい派？', pill: 'フォローで毎日2話更新', read: 'コメントで教えて！ 誕生日、休みたい派？ 学校行きたい派？' }, set: 'classroom', actors: [YS({ anim: 'wave', expr: 'happy' }), KT({ anim: 'idle', expr: 'blush' })], cam: { mode: 'two', on: 'yui_h', on2: 'kaito' } },
  ] },
};
