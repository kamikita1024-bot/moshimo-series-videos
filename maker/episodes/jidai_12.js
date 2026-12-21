// 時代 第12話 もしも縄文人がTikTokでバズったら（ドングリくんは第1話の縄文人）
const D = (o) => Object.assign({ id: 'dongri', x: 0, z: 1, anim: 'idle' }, o);
const RK = (o) => Object.assign({ id: 'riku', x: 0, z: 0.8, anim: 'hold', item: 'phone' }, o);
const V = (o) => Object.assign({ id: 'murabito', x: -1.4, z: 0.4, ry: 25, anim: 'idle' }, o);
const V2 = (o) => Object.assign({ id: 'murabito2', x: 1.5, z: 0.3, ry: -25, anim: 'idle' }, o);
module.exports = {
  channel: 'jidai', no: 12,
  title: 'もしも縄文人が\nTikTokでバズったら',
  a: { shots: [
    { title: true, set: 'jomon', actors: [D({ anim: 'hold', item: 'dogu', expr: 'happy' }), V({}), V2({})], cam: { mode: 'wide', z: 9 } },
    { say: ['hakase', 'ドングリくんの村に、また、スマホを送るぞい！'], set: 'lab', actors: [{ id: 'hakase', x: 0.6, z: 0.5, anim: 'point', expr: 'happy' }], cam: { mode: 'mid', on: 'hakase', dx: -0.4 }, sfx: 'sparkle' },
    { say: ['narr', '大学生のりくのスマホに、ふしぎな動画が流れてきた。'], telop: '現代・りくの部屋', set: 'room', actors: [RK({ expr: 'normal' })], card: { type: 'post', user: 'ドングリくん（1万年前）', color: '#d9a066', text: '土器、作ってみた', foot: '♡ 100万', top: 420 }, cam: { mode: 'mid', on: 'riku' }, sfx: 'notify' },
    { say: ['riku', '土器を作るだけなのに、100万回再生…！？'], set: 'room', actors: [RK({ anim: 'shock', expr: 'surprised' })], cam: { mode: 'close', on: 'riku' }, burst: [{ text: 'バズってる！', x: 620, y: 430, w: 330 }], sfx: 'shock' },
    { say: ['dongri', 'もっと、もっと、バズりたい！'], telop: '1万年前', set: 'jomon', actors: [D({ anim: 'cheer', item: 'phone', expr: 'happy' })], cam: { mode: 'mid', on: 'dongri' }, fx: ['sparkle'] },
    { say: ['narr', 'ドングリくんは、もっと映える土器を作ろうとした。'], set: 'jomon', actors: [D({ anim: 'hold', item: 'dogu_fancy', expr: 'happy' })], cam: { mode: 'mid', on: 'dongri' }, fx: ['sparkle'] },
    { say: ['dongri', '火を、もっと強くすれば、ピカピカになるぞ！'], set: 'jomon', actors: [D({ x: 0.8, z: 0.2, ry: 30, anim: 'point', expr: 'happy' }), V({ expr: 'surprised' })], cam: { mode: 'wide', z: 8 } },
    { say: ['narr', 'ところが、強くしすぎた火は——'], set: 'jomon_red', actors: [D({ x: 0.8, z: 0.4, anim: 'shock', expr: 'surprised' })], flash: true, shake: true, cam: { mode: 'wide', z: 8 }, sfx: 'boom' },
    { say: ['narr', '村の大事な火を、消してしまった。'], set: 'jomon', tone: 'sunset', sky: '#4a4a78', actors: [D({ anim: 'sad', expr: 'sad' }), V({ anim: 'sad', expr: 'sad' }), V2({ anim: 'sad', expr: 'sad' })], card: { type: 'big', text: '村の火が\n消えた…', color: '#3a4a8a', top: 460 }, cam: { mode: 'wide', z: 9 }, sfx: 'steam' },
    { end: { big: '村は\nどうなる…？', box: '後編は明日の朝6時', boxColor: '#ffd43b', small: '予想をコメントで！', read: '村は、どうなる？ 後編は、明日の朝6時！' }, set: 'jomon', tone: 'sunset', sky: '#4a4a78', actors: [D({ anim: 'sad', expr: 'sad' }), V({ anim: 'sad', expr: 'sad' })], cam: { mode: 'wide', z: 9 } },
  ] },
  b: { shots: [
    { title: true, set: 'jomon', tone: 'sunset', sky: '#4a4a78', actors: [D({ anim: 'sad', expr: 'sad' }), V({ anim: 'sad' }), V2({ anim: 'sad' })], cam: { mode: 'wide', z: 9 } },
    { say: ['recap', '前回、動画がバズったドングリくん。もっと映えようとして、村の大事な火を消してしまった。'], set: 'jomon', tone: 'sunset', sky: '#4a4a78', actors: [D({ anim: 'sad', expr: 'sad' })], cam: { mode: 'mid', on: 'dongri' } },
    { say: ['dongri', 'ごめん…みんな…。'], set: 'jomon', tone: 'sunset', sky: '#4a4a78', actors: [D({ anim: 'sad', item: 'phone', expr: 'sad' })], cam: { mode: 'close', on: 'dongri' } },
    { say: ['narr', 'りくは、ドングリくんに、メッセージを送った。'], set: 'room', actors: [RK({ expr: 'normal' })], card: { type: 'phone', app: 'メッセージ', color: '#5b8bd8', lines: ['りく：映えなくていいよ', 'りく：いつもの毎日を', 'りく：そのまま撮ってみて'], top: 400 }, cam: { mode: 'mid', on: 'riku' }, sfx: 'notify', hold: 1.0 },
    { say: ['narr', 'ドングリくんは、みんなで、火をおこし直すところを撮った。'], set: 'jomon', actors: [D({ anim: 'drum', expr: 'happy' }), V({ anim: 'drum', expr: 'happy' }), V2({ anim: 'clap', expr: 'happy' })], fx: ['sparkle'], cam: { mode: 'wide', z: 9 }, sfx: [{ name: 'stamp', at: 0.2 }, { name: 'stamp', at: 0.7 }, { name: 'stamp', at: 1.2 }] },
    { say: ['narr', '地味だけど、あったかい動画は、また、みんなに愛された。'], set: 'jomon', actors: [D({ anim: 'cheer', item: 'phone', expr: 'happy' })], card: { type: 'post', user: 'ドングリくん（1万年前）', color: '#d9a066', text: 'みんなで、火、おこした', foot: '♡ 300万', top: 420 }, fx: ['hearts'], cam: { mode: 'mid', on: 'dongri' }, sfx: 'heart' },
    { say: ['dongri', 'いつものままが、いちばんだった！'], set: 'jomon', actors: [D({ anim: 'cheer', expr: 'happy' }), V({ anim: 'cheer', expr: 'happy' }), V2({ anim: 'cheer', expr: 'happy' })], fx: ['confetti'], cam: { mode: 'wide', z: 9 }, sfx: 'tada' },
    { say: ['riku', '…オレも、やってみるか。'], set: 'room', actors: [RK({ anim: 'think', expr: 'normal' })], cam: { mode: 'close', on: 'riku' } },
    { say: ['narr', 'りくも、加工なしの写真を、はじめて投稿した。'], set: 'room', actors: [RK({ anim: 'raise', expr: 'happy' })], card: { type: 'post', user: 'りく', color: '#5b8bd8', text: '今日の空。加工なし。', foot: '♡ 12', top: 420 }, cam: { mode: 'mid', on: 'riku' }, sfx: 'shutter' },
    { say: ['riku', '12いいね。…でも、なんか、うれしい。', 'じゅうにいいね。でも、なんか、うれしい。'], set: 'room', actors: [RK({ expr: 'happy' })], fx: ['sparkle'], cam: { mode: 'close', on: 'riku' } },
    { end: { big: 'コメントで教えて！', box: 'SNSに載せる写真\n加工する派？しない派？', pill: 'フォローで毎日2話更新', read: 'コメントで教えて！ SNSに載せる写真、加工する派？ しない派？' }, set: 'jomon', actors: [D({ anim: 'wave', item: 'phone', expr: 'happy' }), V({ anim: 'wave', expr: 'happy' })], cam: { mode: 'wide', z: 9 } },
  ] },
};
