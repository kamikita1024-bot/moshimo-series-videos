// 時代 第17話（クリスマス3日目） もしもクリスマスの待ち合わせがスマホなしの昭和式だったら
const R = (o) => Object.assign({ id: 'riku', x: -0.8, z: 0.7, ry: 15, anim: 'idle' }, o);
const K = (o) => Object.assign({ id: 'keiko', x: 0.8, z: 0.7, ry: -15, anim: 'idle' }, o);
const C = { x: 0, z: 0.8, ry: 0 };
const S = 'street_xmas', sn = ['snow'];
const two = { mode: 'two', on: 'riku', on2: 'keiko' }, two2 = { mode: 'two', on: 'riku', on2: 'akari_x' };
const mid = id => ({ mode: 'mid', on: id }), close = id => ({ mode: 'close', on: id });
module.exports = {
  channel: 'jidai', no: 17,
  title: 'もしも\nクリスマスの待ち合わせが\nスマホなしの\n昭和式だったら',
  cast: {
    keiko: { name: 'ケイコさん', color: '#ffd1a0', voice: { voice: 'normal', ht: 0, speed: 1.04 }, model: { hair: { style: 'bob', color: '#2a1c16' }, top: { style: 'dress', color: '#e08a2f' }, bottom: '#e08a2f', acc: ['headband:#ffffff'] } },
    akari_x: { name: 'あかり', color: '#ffc4a0', voice: { voice: 'normal', ht: 2, speed: 1.12 }, model: { hair: { style: 'long', color: '#5a3a2a' }, top: { style: 'dress', color: '#f4ede0' }, bottom: '#f4ede0', acc: ['ribbon:#d8262c'] } },
  },
  a: { shots: [
    { title: true, set: S, fx: sn, actors: [R({ anim: 'headhold', item: 'phone_dead', expr: 'surprised' }), K({ anim: 'wave' })], cam: two },
    { say: ['riku', 'クリスマスデートの日に、電池、切れたーっ！', 'クリスマスデートのひに、でんち、きれたーっ！'], telop: '駅前・18時', set: S, fx: sn, actors: [R({ ...C, anim: 'panic', item: 'phone_dead', expr: 'surprised' })], card: { type: 'battery', pct: 0, top: 380 }, cam: mid('riku'), sfx: 'shock' },
    { say: { who: 'riku', text: 'あかりに、連絡できない。どこにいるんだ…！', inner: true, read: 'あかりに、れんらくできない。どこにいるんだ。' }, set: S, fx: sn, actors: [R({ ...C, anim: 'headhold', expr: 'sad' })], cam: close('riku') },
    { say: ['keiko', 'あら。電話なんて、持って歩くもの？', 'あら。でんわなんて、もってあるくもの？'], set: S, fx: sn, actors: [R({ expr: 'surprised' }), K({ anim: 'think' })], cam: two, sfx: 'sparkle' },
    { say: ['narr', 'あらわれたのは、昭和の大学生、ケイコさん。', 'あらわれたのは、しょうわのだいがくせい、ケイコさん。'], set: S, fx: sn, actors: [K({ ...C, anim: 'wave', expr: 'happy' })], card: { type: 'big', text: '昭和から来た', color: '#c9661a', top: 400 }, cam: mid('keiko') },
    { say: ['keiko', 'わたしたちの待ち合わせは、いつも、スマホなしよ。', 'わたしたちの、まちあわせは、いつも、スマホなしよ。'], set: S, fx: sn, actors: [K({ ...C, expr: 'happy' })], cam: close('keiko') },
    { say: ['riku', 'じゃあ、どうやって会うんですか！？', 'じゃあ、どうやって、あうんですか！？'], set: S, fx: sn, actors: [R({ anim: 'panic', expr: 'surprised' }), K({ anim: 'armscross' })], cam: two },
    { say: ['narr', '約束の時間を、30分すぎた。あかりは、来ない。', 'やくそくのじかんを、さんじゅっぷんすぎた。あかりは、こない。'], set: S, fx: sn, actors: [R({ ...C, anim: 'sad', expr: 'sad' })], card: { type: 'clock', text: '18:30', top: 420 }, cam: mid('riku'), sfx: 'tick' },
    { end: { big: 'もう帰っちゃった…？', box: '後編は今夜19時', boxColor: '#ffd43b', small: '予想をコメントで！', read: 'もう、かえっちゃった？ 後編は、今夜、しちじ！' }, set: S, fx: sn, actors: [R({ anim: 'sad', expr: 'sad' }), K({ anim: 'think' })], cam: two },
  ] },
  b: { shots: [
    { title: true, set: S, fx: sn, actors: [R({ anim: 'sad', expr: 'sad' }), K({})], cam: two },
    { say: ['recap', '前回、デートの日にスマホの電池が切れたりく。あかりは、来ない。', 'ぜんかい、デートのひに、スマホのでんちがきれた、りく。あかりは、こない。'], set: S, fx: sn, actors: [R({ anim: 'sad', item: 'phone_dead', expr: 'sad' }), K({})], cam: two },
    { say: ['riku', 'おれ、さがしに行きます！', 'おれ、さがしにいきます！'], set: S, fx: sn, actors: [R({ ...C, anim: 'run', expr: 'surprised' })], cam: mid('riku') },
    { say: ['keiko', '動いちゃだめ。約束の場所で、信じて待つの。', 'うごいちゃだめ。やくそくのばしょで、しんじて、まつの。'], set: S, fx: sn, actors: [K({ ...C, anim: 'raise', expr: 'normal' })], cam: mid('keiko'), sfx: 'stamp' },
    { say: ['narr', 'りくは、ツリーの下から、一歩も動かなかった。', 'りくは、ツリーのしたから、いっぽも、うごかなかった。'], set: S, fx: sn, actors: [R({ ...C, expr: 'normal' })], card: { type: 'clock', text: '19:00', top: 380 }, cam: { mode: 'full', on: 'riku' }, sfx: 'tick' },
    { say: ['akari_x', 'りくくん！ やっぱり、ここにいた！'], set: S, fx: sn, actors: [R({ expr: 'surprised' }), { id: 'akari_x', from: [4, 1.2], to: [0.8, 0.7], moveDur: 1.1, ry: -60, anim: 'run', arrive: 'cheer', expr: 'happy' }], cam: { mode: 'wide', z: 7.5 }, sfx: 'tada' },
    { say: ['akari_x', '電車が止まってて…。何回も、LINEしたんだよ？', 'でんしゃが、とまってて。なんかいも、ラインしたんだよ？'], set: S, fx: sn, actors: [{ id: 'akari_x', ...C, anim: 'hold', item: 'phone', expr: 'sad' }], cam: mid('akari_x') },
    { say: ['riku', 'ごめん。電池切れて、待つしかできなくて。', 'ごめん。でんちきれて、まつしか、できなくて。'], set: S, fx: sn, actors: [R({ ...C, anim: 'bow', expr: 'sad' })], cam: mid('riku') },
    { say: ['akari_x', '…ずっと待っててくれたの、いちばんうれしい。', 'ずっと、まっててくれたの、いちばん、うれしい。'], set: S, fx: ['snow', 'hearts'], actors: [{ id: 'akari_x', ...C, expr: 'blush' }], cam: close('akari_x'), sfx: 'heart' },
    { say: ['narr', 'ふりむくと、ケイコさんは、もういなかった。'], set: S, fx: ['snow', 'sparkle'], actors: [R({ expr: 'surprised', turnTo: 60, turnAt: 0.4 }), { id: 'akari_x', x: 0.8, z: 0.7, ry: -15, expr: 'happy' }], cam: two2, sfx: 'bells' },
    { end: { big: 'コメントで教えて！', box: 'スマホなしで\n何分待てる？', pill: 'フォローで毎日2話更新', read: 'コメントで教えて！ スマホなしで、なんぷん、待てる？' }, set: S, fx: sn, actors: [R({ anim: 'wave', expr: 'happy' }), { id: 'akari_x', x: 0.8, z: 0.7, ry: -15, anim: 'wave', expr: 'happy' }], cam: two2 },
  ] },
};
