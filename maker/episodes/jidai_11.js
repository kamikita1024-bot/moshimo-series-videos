// 時代 第11話 もしも100年後の自分が進路相談に来たら
const HR = (o) => Object.assign({ id: 'haruto_j', x: -0.8, z: 0.8, ry: 25, anim: 'idle' }, o);
const MR = (o) => Object.assign({ id: 'mirai', x: 0.9, z: 0.6, ry: -25, anim: 'idle' }, o);
const PAPER0 = { type: 'paper', title: '進路希望調査', rows: [['第1希望', ''], ['第2希望', '']], top: 430 };
module.exports = {
  channel: 'jidai', no: 11,
  title: 'もしも100年後の自分が\n進路相談に来たら',
  a: { shots: [
    { title: true, set: 'classroom', actors: [HR({ anim: 'shock', expr: 'surprised' }), MR({ anim: 'point' })], cam: { mode: 'wide', z: 9 } },
    { say: ['hakase', '今日は、未来から、お客さんを呼ぶぞい！'], set: 'lab', actors: [{ id: 'hakase', x: 0.6, z: 0.5, anim: 'point', expr: 'happy' }], cam: { mode: 'mid', on: 'hakase', dx: -0.4 }, burst: [{ text: '100年後\nから！', x: 80, y: 480, w: 300 }], sfx: 'sparkle' },
    { say: ['narr', '放課後。高校3年のハルトの進路希望は、白紙のままだった。'], telop: '現代・放課後', set: 'classroom', actors: [HR({ x: 0, z: 0.8, ry: 0, anim: 'sad', item: 'paper', expr: 'sad' })], card: PAPER0, cam: { mode: 'mid', on: 'haruto_j' } },
    { say: ['haruto_j', 'やりたいことなんて、わかんないよ。…みんなと同じ大学に、書いとくか。'], set: 'classroom', actors: [HR({ x: 0, z: 0.8, ry: 0, anim: 'think', expr: 'sad' })], cam: { mode: 'close', on: 'haruto_j' } },
    { say: ['narr', 'そのとき、教室が光った。'], set: 'classroom', actors: [HR({ x: -0.9, anim: 'shock', expr: 'surprised' }), MR({ popIn: 0.5 })], flash: true, cam: { mode: 'wide', z: 8 }, sfx: [{ name: 'whoosh', at: 0.1 }, { name: 'sparkle', at: 0.5 }] },
    { say: ['mirai', 'ハルト。わたしは、100年後の、おまえだ。'], set: 'classroom', actors: [MR({ x: 0, z: 0.6, ry: 0, anim: 'chest' })], cam: { mode: 'mid', on: 'mirai' }, fx: ['sparkle'] },
    { say: ['haruto_j', 'ロ、ロボになってる！？'], set: 'classroom', actors: [HR({ x: 0, z: 0.8, ry: 0, anim: 'shock', expr: 'surprised' })], cam: { mode: 'close', on: 'haruto_j' }, burst: [{ text: '！？', x: 680, y: 450, w: 260, size: 80 }], sfx: 'shock' },
    { say: ['mirai', '未来では、みんな、体をロボにしているのだ。'], set: 'classroom', actors: [MR({ x: 0, z: 0.6, ry: 0, anim: 'flex' })], cam: { mode: 'mid', on: 'mirai' } },
    { say: ['mirai', 'よく聞け。その大学に行くと、未来が、大変なことになる。'], set: 'classroom', tone: 'red', actors: [MR({ x: 0, z: 0.6, ry: 0, anim: 'point' })], cam: { mode: 'close', on: 'mirai' }, shake: true, sfx: 'boom' },
    { end: { big: '未来に\nなにが起きる…？', box: '後編は明日の朝6時', boxColor: '#ffd43b', small: '予想をコメントで！', read: '未来に、なにが起きる？ 後編は、明日の朝6時！' }, set: 'classroom', tone: 'red', actors: [HR({ anim: 'panic', expr: 'surprised' }), MR({ anim: 'point' })], cam: { mode: 'two', on: 'haruto_j', on2: 'mirai' } },
  ] },
  b: { shots: [
    { title: true, set: 'classroom', actors: [HR({ anim: 'shock', expr: 'surprised' }), MR({ anim: 'point' })], cam: { mode: 'wide', z: 9 } },
    { say: ['recap', '前回、進路に迷うハルトのもとに、ロボになった100年後の自分が来た。「その大学に行くと、未来が大変なことになる」。'], set: 'classroom', actors: [HR({ anim: 'panic', expr: 'surprised' }), MR({ anim: 'point' })], cam: { mode: 'two', on: 'haruto_j', on2: 'mirai' } },
    { say: ['haruto_j', '大変なことって…なに？'], set: 'classroom', actors: [HR({ x: 0, z: 0.8, ry: 0, anim: 'idle', expr: 'surprised' })], cam: { mode: 'close', on: 'haruto_j' } },
    { say: ['mirai', 'それは……'], set: 'classroom', actors: [MR({ x: 0, z: 0.6, ry: 0, anim: 'think' })], cam: { mode: 'close', on: 'mirai' }, sfx: 'drumroll', hold: 1.2 },
    { say: ['mirai', 'わたしが、100年たっても、何がしたいか、わからないままなのだ。'], set: 'classroom', actors: [MR({ x: 0, z: 0.6, ry: 0, anim: 'headhold' })], card: { type: 'big', text: '100年\nなやみ中', color: '#7a8cff', top: 460 }, cam: { mode: 'mid', on: 'mirai' }, sfx: 'zukko' },
    { say: ['haruto_j', 'そっち！？'], set: 'classroom', actors: [HR({ x: 0, z: 0.8, ry: 0, anim: 'shock', expr: 'surprised' })], cam: { mode: 'close', on: 'haruto_j' }, burst: [{ text: 'ズコッ', x: 660, y: 450, w: 280 }] },
    { say: ['mirai', 'どこに行くかより、何をやりたいかを、書け。小さいことで、いい。'], set: 'classroom', actors: [MR({ x: 0, z: 0.6, ry: 0, anim: 'point' })], cam: { mode: 'mid', on: 'mirai' } },
    { say: { who: 'haruto_j', text: 'ワクワクすること…。', inner: true }, set: 'classroom', actors: [HR({ x: 0, z: 0.8, ry: 0, anim: 'think', expr: 'normal' })], fx: ['sparkle'], cam: { mode: 'close', on: 'haruto_j' } },
    { say: ['narr', 'ハルトは、はじめて、自分の言葉で書いた。'], set: 'classroom', actors: [HR({ x: 0, z: 0.8, ry: 0, anim: 'hold', item: 'paper', expr: 'happy' })], card: { type: 'paper', title: '進路希望調査', rows: [['やりたいこと', 'みんなが笑う'], ['', 'ゲームを作りたい']], top: 430 }, cam: { mode: 'mid', on: 'haruto_j' }, hold: 1.2, sfx: 'ding' },
    { say: ['mirai', 'うむ。…これで、わたしも、やっと決められる。'], set: 'classroom', actors: [MR({ x: 0, z: 0.6, ry: 0, anim: 'wave', expr: 'happy' })], cam: { mode: 'mid', on: 'mirai' }, fx: ['sparkle'] },
    { say: ['narr', 'ロボのハルトは、ちょっとうれしそうに、未来へ帰っていった。'], set: 'classroom', actors: [HR({ x: 0, z: 0.8, ry: 0, anim: 'wave', item: 'paper', expr: 'happy' })], flash: true, cam: { mode: 'mid', on: 'haruto_j' }, sfx: 'sparkle' },
    { end: { big: 'コメントで教えて！', box: '未来の自分に1つだけ\n聞けるなら何を聞く？', pill: 'フォローで毎日2話更新', read: 'コメントで教えて！ 未来の自分に、1つだけ聞けるなら、何を聞く？' }, set: 'classroom', actors: [HR({ anim: 'wave', item: 'paper', expr: 'happy' }), MR({ anim: 'wave', expr: 'happy' })], cam: { mode: 'two', on: 'haruto_j', on2: 'mirai' } },
  ] },
};
