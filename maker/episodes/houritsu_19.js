// 法律 第19話（年末スペシャル・12/31） もしも年越しそばは「今年いちばん長くいっしょにいた人」と食べる法ができたら
const ANA = { id: 'ana', x: 0, z: -1.1, anim: 'idle' }, anaCam = { mode: 'mid', on: 'ana', ly: 1.75 };
const AK = (o) => Object.assign({ id: 'akari_h', x: 0, z: 0.8, anim: 'idle' }, o);
const KO = (o) => Object.assign({ id: 'kouta', x: 0, z: 0.8, anim: 'idle' }, o);
const N = { set: 'room_night', tone: 'indoor' };
const D = 'nye2_dining';
// 食卓：テーブルとそば（人はテーブルの奥 z=-0.5 に立つ）
const TABLE = [{ type: 'table', x: 0, z: 0.35, w: 2.6, d: 0.9 }, { type: 'nye2_soba', x: -0.6, y: 0.84, z: 0.35 }, { type: 'nye2_soba', x: 0.6, y: 0.84, z: 0.35 }];
const AKt = (o) => AK(Object.assign({ x: -0.65, z: -0.5, ry: 15 }, o)), KOt = (o) => KO(Object.assign({ x: 0.65, z: -0.5, ry: -15 }, o));
const two = (a, b) => ({ mode: 'two', on: a, on2: b }), mid = id => ({ mode: 'mid', on: id }), close = id => ({ mode: 'close', on: id });
const tbl = { mode: 'custom', pos: [0, 2.3, 5.2], look: [0, 1.3, -0.4] };
const RANK = (lines, hl) => ({ type: 'phone', app: '今年いっしょにいた人', color: '#e0507a', lines, hl, top: 330 });
module.exports = {
  channel: 'houritsu', no: 19,
  speedK: 1.05,
  title: 'もしも\n年越しそばは\n「今年いちばん\nいっしょにいた人」と\n食べる法ができたら',
  cast: {
    kouta: { name: 'コウタ（弟）', color: '#a8d0ff', voice: { voice: 'normal', ht: 0, speed: 1.15 }, model: { hair: { style: 'spiky', color: '#3a2a22' }, top: { style: 'shirt', color: '#4f8fd8' }, bottom: '#3a3f55', scale: 0.86 } },
  },
  a: { shots: [
    Object.assign({ title: true, actors: [AK({ x: -0.7, ry: 25, anim: 'shock', item: 'phone', expr: 'surprised' }), KO({ x: 0.7, ry: -25, anim: 'armscross', expr: 'angry' })], cam: two('akari_h', 'kouta') }, N),
    { say: ['ana', '速報です。年越しそばは、今年いちばん長くいっしょにいた人と、食べることになりました。', 'そくほうです。としこしそばは、ことし、いちばんながく、いっしょにいたひとと、たべることになりました。'], badge: '速報', set: 'news', actors: [ANA], card: { type: 'big', text: '年越しそばは\nいちばん一緒に\nいた人と', color: '#e0322b', top: 430 }, cam: anaCam, sfx: 'chime' },
    { say: ['ana', '相手は、スマホの記録で、自動で発表されます。', 'あいては、スマホのきろくで、じどうで、はっぴょうされます。'], set: 'news', actors: [{ ...ANA, anim: 'hold', item: 'phone', expr: 'happy' }], card: { type: 'big', text: 'スマホが\n自動で発表', color: '#2f6fd6', top: 470 }, cam: { mode: 'close', on: 'ana', ly: 1.75 } },
    Object.assign({ say: ['akari_h', 'そんなの、ナナに決まってるし！', 'そんなの、ナナにきまってるし！'], telop: '12月31日 夜', actors: [AK({ anim: 'chest', item: 'phone', expr: 'happy' })], cam: mid('akari_h'), sfx: 'pop' }, N),
    { say: ['narr', '春も、夏も、ケンカした日も、アカリは、親友のナナといっしょだった。', 'はるも、なつも、ケンカしたひも、アカリは、しんゆうのナナと、いっしょだった。'], telop: '今年の思い出', set: 'square', actors: [AK({ x: -0.7, ry: 25, anim: 'cheer', expr: 'happy' }), { id: 'nana', x: 0.7, z: 0.8, ry: -25, anim: 'clap', expr: 'happy' }], cam: two('akari_h', 'nana'), fx: ['sparkle'] },
    Object.assign({ say: ['akari_h', 'ナナからも、来てる！'], actors: [AK({ anim: 'hold', item: 'phone', expr: 'happy' })], card: { type: 'phone', app: 'ナナ', color: '#9b7ad6', lines: ['ナナ：年越しそば、', 'いっしょに食べようね！'], top: 330 }, cam: mid('akari_h'), sfx: 'notify' }, N),
    Object.assign({ say: ['kouta', 'ねーちゃん。オレの充電器、返して。', 'ねーちゃん。オレのじゅうでんき、かえして。'], actors: [AK({ x: -0.7, ry: 25, anim: 'hold', item: 'phone', expr: 'surprised' }), KO({ x: 0.7, ry: -25, anim: 'point', expr: 'angry' })], cam: two('akari_h', 'kouta'), sfx: 'door' }, N),
    Object.assign({ say: ['akari_h', 'ノックしてって、言ってるでしょ！', 'ノックしてって、いってるでしょ！'], actors: [AK({ anim: 'fist', expr: 'angry' })], cam: close('akari_h'), burst: [{ text: 'もう！', x: 640, y: 440, w: 280, color: '#ff5a5a' }], sfx: 'boom' }, N),
    Object.assign({ say: ['kouta', 'ねーちゃんこそ、オレのプリン、食べただろ。', 'ねーちゃんこそ、オレのプリン、たべただろ。'], actors: [KO({ anim: 'armscross', expr: 'angry' })], cam: mid('kouta') }, N),
    Object.assign({ say: ['akari_h', '名前、書いてなかったもん！', 'なまえ、かいてなかったもん！'], actors: [AK({ x: -0.7, ry: 25, anim: 'point', expr: 'angry' }), KO({ x: 0.7, ry: -25, anim: 'fist', expr: 'angry' })], cam: two('akari_h', 'kouta'), shake: true }, N),
    { say: ['narr', 'アカリと、弟のコウタは、毎日、ケンカばかり。', 'アカリと、おとうとのコウタは、まいにち、ケンカばかり。'], set: 'room_night', tone: 'indoor', actors: [AK({ x: -0.7, ry: -150, anim: 'armscross', expr: 'angry' }), KO({ x: 0.7, ry: 150, anim: 'armscross', expr: 'angry' })], cam: { mode: 'wide', z: 9 }, sfx: 'zukko' },
    Object.assign({ say: ['narr', 'そして、夜9時。いよいよ、発表の時間。', 'そして、よる、くじ。いよいよ、はっぴょうのじかん。'], actors: [AK({ anim: 'hold', item: 'phone', expr: 'normal' })], card: { type: 'clock', text: '21:00', top: 470 }, cam: mid('akari_h'), sfx: 'tick' }, N),
    Object.assign({ say: ['app', '今年、あなたが、いちばん長くいっしょにいた人を、発表します。', 'ことし、あなたが、いちばんながく、いっしょにいたひとを、はっぴょうします。'], actors: [AK({ anim: 'hold', item: 'phone', expr: 'happy' })], card: RANK(['第3位　？？？', '第2位　？？？', '第1位　？？？']), cam: mid('akari_h'), sfx: 'drumroll' }, N),
    Object.assign({ say: ['akari_h', 'ナナ、ナナ、ナナ…！'], actors: [AK({ anim: 'hop', item: 'phone', expr: 'happy' })], cam: close('akari_h'), fx: ['sparkle'] }, N),
    Object.assign({ say: ['app', '第3位、ナナさん。', 'だい、さんい、ナナさん。'], actors: [AK({ anim: 'hold', item: 'phone', expr: 'surprised' })], card: RANK(['第3位　ナナ', '第2位　？？？', '第1位　？？？'], 0), cam: mid('akari_h'), sfx: 'ding' }, N),
    Object.assign({ say: ['akari_h', 'えっ、3位！？', 'えっ、さんい！？'], actors: [AK({ anim: 'shock', item: 'phone', expr: 'surprised' })], cam: close('akari_h'), burst: [{ text: '3位！？', x: 640, y: 440, w: 280, color: '#ff8a1f' }], sfx: 'shock' }, N),
    Object.assign({ say: ['app', '第2位、お母さん。', 'だい、にい、おかあさん。'], actors: [AK({ anim: 'hold', item: 'phone', expr: 'surprised' })], card: RANK(['第3位　ナナ', '第2位　お母さん', '第1位　？？？'], 1), cam: mid('akari_h'), sfx: 'ding' }, N),
    { say: ['mom', 'あら、2位。うれしいわ〜。', 'あら、にい。うれしいわ。'], set: D, actors: [{ id: 'mom', x: 0, z: 0.6, anim: 'wave', expr: 'happy' }], cam: mid('mom'), fx: ['hearts'] },
    Object.assign({ say: { who: 'akari_h', text: 'じゃあ、1位は、だれ…？', inner: true, read: 'じゃあ、いちいは、だれ？' }, actors: [AK({ anim: 'hold', item: 'phone', expr: 'normal' })], cam: close('akari_h'), sfx: 'drumroll' }, N),
    Object.assign({ say: ['app', '第1位……弟の、コウタさん。', 'だい、いちい。おとうとの、コウタさん。'], actors: [AK({ anim: 'hold', item: 'phone', expr: 'surprised' })], card: RANK(['第3位　ナナ', '第2位　お母さん', '第1位　コウタ（弟）'], 2), cam: mid('akari_h'), flash: true, sfx: 'boom' }, N),
    Object.assign({ say: ['kouta', '…え、オレ？', 'え、オレ？'], actors: [KO({ anim: 'shock', expr: 'surprised' })], cam: close('kouta'), sfx: 'shock' }, N),
    Object.assign({ say: ['akari_h', 'なんで、よりによって、弟なの！？', 'なんで、よりによって、おとうとなの！？'], actors: [AK({ anim: 'headhold', item: 'phone', expr: 'surprised' })], cam: mid('akari_h'), tone: 'red', shake: true }, N),
    { end: { big: '1位は\nケンカばかりの\n弟…！？', box: '後編は今夜19時', boxColor: '#ffd43b', small: '予想をコメントで！', read: 'いちいは、ケンカばかりの、おとうと？ 後編は、今夜、しちじ！' }, set: 'room_night', tone: 'red', actors: [AK({ x: -0.7, ry: 25, anim: 'panic', item: 'phone', expr: 'surprised' }), KO({ x: 0.7, ry: -25, anim: 'shock', expr: 'surprised' })], cam: two('akari_h', 'kouta') },
  ] },
  b: { shots: [
    { title: true, set: D, props: TABLE, actors: [AKt({ anim: 'armscross', expr: 'angry' }), KOt({ anim: 'armscross', expr: 'angry' })], cam: tbl },
    Object.assign({ say: ['recap', '前回、年越しそばの相手を、スマホが発表。アカリの1位は、ケンカばかりの弟だった。', 'ぜんかい、としこしそばのあいてを、スマホがはっぴょう。アカリのいちいは、ケンカばかりの、おとうとだった。'], actors: [AK({ x: -0.7, ry: 25, anim: 'headhold', item: 'phone', expr: 'surprised' }), KO({ x: 0.7, ry: -25, anim: 'shock', expr: 'surprised' })], cam: two('akari_h', 'kouta') }, N),
    { say: ['akari_h', 'なんで、あんたと、年越しそば…。', 'なんで、あんたと、としこしそば。'], set: D, props: TABLE, actors: [AKt({ anim: 'armscross', expr: 'angry' }), KOt({ anim: 'idle', expr: 'normal' })], cam: tbl },
    { say: ['kouta', 'こっちの、セリフだし。'], set: D, props: TABLE, actors: [KOt({ x: 0, ry: 0, anim: 'hold', item: 'chopsticks', expr: 'angry' })], cam: mid('kouta') },
    { say: ['narr', '会話、ゼロ。', 'かいわ、ゼロ。'], set: D, props: TABLE, actors: [AKt({ anim: 'hold', item: 'chopsticks', expr: 'normal' }), KOt({ anim: 'hold', item: 'chopsticks', expr: 'normal' })], cam: tbl, sfx: 'steam' },
    { say: ['akari_h', 'てか、記録、もっとくわしく見られるじゃん。', 'てか、きろく、もっと、くわしく、みられるじゃん。'], set: D, props: TABLE, actors: [AKt({ x: 0, ry: 0, anim: 'hold', item: 'phone', expr: 'normal' })], card: { type: 'phone', app: 'コウタとの記録', color: '#e0507a', lines: ['毎朝 7:30　げんかん', '毎夕 18:00　駅前'], top: 330 }, cam: mid('akari_h'), sfx: 'notify' },
    { say: { who: 'akari_h', text: '毎朝の、げんかん…？', inner: true, read: 'まいあさの、げんかん？' }, set: D, props: TABLE, actors: [AKt({ x: 0, ry: 0, anim: 'think', item: 'phone', expr: 'normal' })], cam: close('akari_h') },
    { say: ['narr', '毎朝、コウタは、アカリが出てくるまで、げんかんで待っていた。', 'まいあさ、コウタは、アカリがでてくるまで、げんかんで、まっていた。'], telop: '毎朝', set: 'apartment', actors: [KO({ x: 0.2, z: 0.2, anim: 'armscross', expr: 'normal' })], cam: { mode: 'full', on: 'kouta' } },
    { say: ['kouta', 'ねーちゃん、おせーよ。'], set: 'apartment', actors: [AK({ x: -0.8, z: 0.4, ry: 30, anim: 'run', expr: 'surprised' }), KO({ x: 0.8, z: 0.4, ry: -30, anim: 'armscross', expr: 'angry' })], cam: two('akari_h', 'kouta') },
    { say: { who: 'akari_h', text: 'いっしょに出てたの、たまたまだと思ってた…。', inner: true, read: 'いっしょにでてたの、たまたまだと、おもってた。' }, set: D, props: TABLE, actors: [AKt({ x: 0, ry: 0, anim: 'hold', item: 'phone', expr: 'normal' })], cam: mid('akari_h') },
    { say: ['akari_h', 'じゃあ、夕方の駅前って、なに？', 'じゃあ、ゆうがたの、えきまえって、なに？'], set: D, props: TABLE, actors: [AKt({ anim: 'point', expr: 'normal' }), KOt({ anim: 'hold', item: 'chopsticks', expr: 'surprised' })], cam: tbl },
    { say: ['kouta', '…べ、別に。', 'べ、べつに。'], set: D, props: TABLE, actors: [KOt({ x: 0, ry: 0, anim: 'armscross', expr: 'blush' })], cam: close('kouta'), fx: ['sweat'] },
    { say: ['mom', 'コウタね、毎日、駅でアカリを待ってるのよ。', 'コウタね、まいにち、えきで、アカリを、まってるのよ。'], set: D, actors: [{ id: 'mom', x: 0, z: 0.6, anim: 'chest', expr: 'happy' }], cam: mid('mom') },
    { say: ['kouta', 'お母さん！ 言うなって！', 'おかあさん！ いうなって！'], set: D, props: TABLE, actors: [KOt({ x: 0, ry: 0, anim: 'panic', expr: 'blush' })], cam: mid('kouta'), burst: [{ text: 'ちょっ！', x: 640, y: 440, w: 280, color: '#ff5a5a' }], sfx: 'boom' },
    { say: ['mom', '冬は、暗くなるのが早いから、心配なんだって。', 'ふゆは、くらくなるのが、はやいから、しんぱいなんだって。'], set: D, actors: [{ id: 'mom', x: 0, z: 0.6, anim: 'idle', expr: 'happy' }], cam: close('mom'), fx: ['hearts'] },
    { say: ['akari_h', '…そう、なの？', 'そう、なの？'], set: D, props: TABLE, actors: [AKt({ x: 0, ry: 0, anim: 'idle', expr: 'surprised' })], cam: close('akari_h') },
    { say: ['kouta', '…ねーちゃん、方向音痴だし。', 'ねーちゃん、ほうこうおんちだし。'], set: D, props: TABLE, actors: [KOt({ x: 0, ry: 0, anim: 'armscross', expr: 'blush' })], cam: mid('kouta') },
    { say: { who: 'akari_h', text: 'ケンカばっかりなのに。ずっと、待っててくれたんだ…。', inner: true, read: 'ケンカばっかりなのに。ずっと、まっててくれたんだ。' }, set: D, props: TABLE, actors: [AKt({ x: 0, ry: 0, anim: 'hold2', expr: 'blush' })], cam: close('akari_h'), sfx: 'heart' },
    { say: ['akari_h', 'プリン、ごめん。明日、2個、買ってくる。', 'プリン、ごめん。あした、にこ、かってくる。'], set: D, props: TABLE, actors: [AKt({ anim: 'hold2', expr: 'sad' }), KOt({ anim: 'idle', expr: 'surprised' })], cam: tbl },
    { say: ['kouta', '…3個な。', 'さんこな。'], set: D, props: TABLE, actors: [KOt({ x: 0, ry: 0, anim: 'hold', item: 'chopsticks', expr: 'happy' })], cam: close('kouta'), sfx: 'pop' },
    { say: ['narr', 'のびかけたそばが、なんだか、あったかく感じた。', 'のびかけたそばが、なんだか、あったかく、かんじた。'], set: D, props: TABLE, actors: [AKt({ anim: 'hold', item: 'chopsticks', expr: 'happy' }), KOt({ anim: 'hold', item: 'chopsticks', expr: 'happy' })], card: { type: 'clock', text: '23:59', top: 470 }, cam: tbl, fx: ['sparkle'], sfx: 'tick' },
    { say: ['akari_h', 'コウタ。来年も、まあ、よろしく。', 'コウタ。らいねんも、まあ、よろしく。'], set: D, props: TABLE, actors: [AKt({ x: 0, ry: 0, anim: 'idle', expr: 'blush' })], cam: close('akari_h'), sfx: 'heart' },
    { say: ['kouta', '…まあ、よろしく。', 'まあ、よろしく。'], set: D, props: TABLE, actors: [AKt({ anim: 'idle', expr: 'happy' }), KOt({ anim: 'idle', expr: 'blush' })], cam: tbl, fx: ['hearts'] },
    { say: ['ana', '続報です。なお、わたしの1位は、このスタジオのカメラさんでした。', 'ぞくほうです。なお、わたしのいちいは、このスタジオの、カメラさんでした。'], badge: '続報', set: 'news', actors: [{ ...ANA, anim: 'wave', expr: 'happy' }], cam: anaCam, sfx: 'chime' },
    { end: { big: 'コメントで教えて！', box: '今年いちばん\nいっしょにいた人は？', pill: 'フォローで毎日2話更新', read: 'コメントで教えて！ 今年いちばん、いっしょにいた人は？' }, set: D, props: TABLE, actors: [AKt({ anim: 'wave', expr: 'happy' }), KOt({ anim: 'wave', expr: 'happy' })], cam: tbl },
  ] },
};
