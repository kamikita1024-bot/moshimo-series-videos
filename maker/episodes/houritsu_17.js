// 法律 第17話（クリスマス3日目） もしもサンタの秘密を言うと1日トナカイになる法ができたら
const ANA = { id: 'ana', x: 0, z: -1.1, anim: 'idle' }, anaCam = { mode: 'mid', on: 'ana', ly: 1.75 };
const S = 'room_xmas', C = { x: 0, z: 0.9, ry: 0 };
const L = (id, o) => Object.assign({ id, x: -0.8, z: 0.9, ry: 20, anim: 'idle' }, o), H = (o) => Object.assign({ id: 'hina', x: 0.7, z: 0.9, ry: -20, anim: 'idle' }, o);
const two = a => ({ mode: 'two', on: a, on2: 'hina' }), mid = id => ({ mode: 'mid', on: id }), close = id => ({ mode: 'close', on: id });
const midH = { mode: 'custom', pos: [0, 1.35, 7.2], look: [0, 0.95, 0.9] }, closeH = { mode: 'custom', pos: [0, 1.4, 5.0], look: [0, 1.0, 0.9] };
module.exports = {
  channel: 'houritsu', no: 17,
  title: 'もしも\nサンタの秘密を言うと\n1日トナカイになる\n法ができたら',
  cast: {
    tonakai: { name: 'ハルト', color: '#8fd0ff', voice: { voice: 'normal', ht: -3, speed: 1.14 }, model: { hair: { style: 'bowl', color: '#2b2633' }, top: { style: 'shirt', color: '#9a6a3f' }, bottom: '#7a5230', acc: ['antlers'] } },
    hina: { name: '妹・ヒナ', color: '#ffd1e0', voice: { voice: 'happy', ht: 5, speed: 1.1 }, model: { hair: { style: 'bob', color: '#2b2633' }, top: { style: 'pajama', color: '#f7a6bc' }, bottom: '#f7a6bc', scale: 0.72 } },
  },
  a: { shots: [
    { title: true, set: S, actors: [L('tonakai', { anim: 'headhold', expr: 'surprised' }), H({ expr: 'surprised' })], cam: two('tonakai') },
    { say: ['ana', '速報です。サンタの秘密を言った人は、1日トナカイになります。', 'そくほうです。サンタのひみつをいったひとは、いちにち、トナカイになります。'], badge: '速報', set: 'news', actors: [ANA], card: { type: 'big', text: '秘密を言うと\n1日トナカイ', color: '#e0322b', top: 430 }, cam: anaCam, sfx: 'chime' },
    { say: ['haruto_home', '楽勝。言うわけないじゃん。', 'らくしょう。いうわけないじゃん。'], set: S, actors: [{ id: 'haruto_home', ...C, anim: 'armscross', expr: 'happy' }], cam: mid('haruto_home') },
    { say: ['hina', 'お兄ちゃん。サンタさんって、どこから来るの？', 'おにいちゃん。サンタさんって、どこからくるの？'], set: S, actors: [L('haruto_home', { expr: 'surprised' }), H({ anim: 'think' })], cam: two('haruto_home') },
    { say: ['haruto_home', 'と、遠い、北の国だよ！', 'と、とおい、きたのくにだよ！'], set: S, actors: [{ id: 'haruto_home', ...C, anim: 'point', expr: 'happy' }], fx: ['sweat'], cam: mid('haruto_home') },
    { say: ['hina', 'じゃあ、これ、なに？'], set: S, actors: [H({ x: 0, ry: 0, anim: 'hold2', item: 'present', expr: 'normal' })], cam: midH, telop: 'ハルトの部屋にあった', sfx: 'shock' },
    { say: ['haruto_home', 'それは、おれが、買っ…あっ。', 'それは、おれが、かっ。あっ。'], set: S, actors: [{ id: 'haruto_home', ...C, anim: 'shock', expr: 'surprised' }], cam: close('haruto_home'), burst: [{ text: 'あっ', x: 660, y: 420, w: 280, color: '#ff8a1f', at: 1.2 }] },
    { say: ['narr', 'はい、トナカイ。'], set: S, actors: [{ id: 'tonakai', ...C, anim: 'panic', expr: 'surprised' }], flash: true, cam: mid('tonakai'), sfx: 'buzzer', minDur: 1.8 },
    { end: { big: '妹の夢を\nこわしちゃった…？', box: '後編は今夜19時', boxColor: '#ffd43b', small: '予想をコメントで！', read: 'いもうとのゆめを、こわしちゃった？ 後編は、今夜、しちじ！' }, set: S, actors: [L('tonakai', { anim: 'headhold', expr: 'sad' }), H({ anim: 'idle', expr: 'surprised' })], cam: two('tonakai') },
  ] },
  b: { shots: [
    { title: true, set: S, actors: [L('tonakai', { anim: 'sad', expr: 'sad' }), H({ expr: 'surprised' })], cam: two('tonakai') },
    { say: ['recap', '前回、妹の前で、サンタの秘密を言いかけたハルト。1日、トナカイになってしまった。', 'ぜんかい、いもうとのまえで、サンタのひみつを、いいかけたハルト。いちにち、トナカイに、なってしまった。'], set: S, actors: [L('tonakai', { anim: 'headhold', expr: 'surprised' }), H({ expr: 'surprised' })], cam: two('tonakai') },
    { say: ['tonakai', 'ヒナ、ごめん…。じつは…。'], set: S, actors: [{ id: 'tonakai', ...C, anim: 'sad', expr: 'sad' }], cam: mid('tonakai') },
    { say: ['hina', '……やっぱり！', 'やっぱり！'], set: S, actors: [H({ x: 0, ry: 0, anim: 'point', expr: 'surprised' })], cam: closeH, sfx: 'boom' },
    { say: ['hina', 'お兄ちゃん、サンタさんの、トナカイだったんだ！', 'おにいちゃん、サンタさんの、トナカイだったんだ！'], set: S, actors: [H({ x: 0, ry: 0, anim: 'cheer', expr: 'happy' })], cam: midH, fx: ['confetti'], sfx: 'tada' },
    { say: ['tonakai', '…そ、そう！ それ！ トナカイ！', 'そ、そう！ それ！ トナカイ！'], set: S, actors: [L('tonakai', { anim: 'cheer', expr: 'happy' }), H({ anim: 'hop', expr: 'happy' })], fx: ['sweat'], cam: two('tonakai'), sfx: 'bells' },
    { say: ['narr', 'その夜。ハルトのまくら元に、手紙があった。', 'そのよる。ハルトの、まくらもとに、てがみがあった。'], telop: 'その夜', set: S, tone: 'indoor', actors: [{ id: 'tonakai', ...C, anim: 'hold2', item: 'paper', expr: 'surprised' }], cam: mid('tonakai'), sfx: 'pop' },
    { say: ['hina', '「トナカイさん、いつも、ありがとう」', 'トナカイさん、いつも、ありがとう。'], set: S, tone: 'indoor', actors: [{ id: 'tonakai', ...C, anim: 'hold2', item: 'paper', expr: 'blush' }], card: { type: 'paper', title: 'トナカイさんへ', rows: [['ヒナより', 'いつもありがとう']], top: 380 }, cam: mid('tonakai'), sfx: 'heart' },
    { say: ['tonakai', '…来年も、やるか。トナカイ。', 'らいねんも、やるか。トナカイ。'], set: S, tone: 'indoor', actors: [{ id: 'tonakai', ...C, anim: 'chest', expr: 'happy' }], cam: close('tonakai'), fx: ['sparkle'] },
    { say: ['ana', '続報です。今日は、町じゅう、トナカイだらけです。', 'ぞくほうです。きょうは、まちじゅう、トナカイだらけです。'], badge: '続報', set: 'news', actors: [{ ...ANA, expr: 'happy' }], cam: anaCam, sfx: 'chime' },
    { end: { big: 'コメントで教えて！', box: 'サンタさんからの\n1番うれしかった物は？', pill: 'フォローで毎日2話更新', read: 'コメントで教えて！ サンタさんにもらって、いちばん、うれしかったのは？' }, set: S, actors: [L('tonakai', { anim: 'wave', expr: 'happy' }), H({ anim: 'wave', expr: 'happy' })], cam: two('tonakai') },
  ] },
};
