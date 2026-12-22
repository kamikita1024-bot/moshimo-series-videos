// 時代 第15話（クリスマス1日目） もしも江戸っ子がクリスマスにバイトに来たら
const R = (o) => Object.assign({ id: 'riku_x', x: -0.7, y: 0.4, z: -1.6, ry: 0, anim: 'idle' }, o);
const G = (o) => Object.assign({ id: 'ginji', x: 0.8, y: 0.4, z: -1.6, ry: 0, anim: 'idle' }, o);
const S = 'cakeshop_xmas';
const cakes = n => Array.from({ length: n }, (_, i) => ({ type: 'item', name: 'cake', x: (i - (n - 1) / 2) * 0.62, y: 1.32, z: -0.75, s: 1.1 }));
const both = { mode: 'custom', pos: [0, 2.4, 6.6], look: [0, 1.6, -1.2] };
const on = (id, z = 1.15) => ({ mode: 'mid', on: id, ly: 1.95, zoom: z });
module.exports = {
  channel: 'jidai', no: 15,
  title: 'もしも江戸っ子が\nクリスマスに\nバイトに来たら',
  cast: {
    riku_x: { name: 'りく', color: '#b6f0a0', voice: { ht: -2, speed: 1.12 }, model: { hair: { style: 'short', color: '#6b4a2a' }, top: { style: 'shirt', color: '#c62f35' }, bottom: '#3a3f55', acc: ['santa'] } },
    ginji: { name: '銀次', color: '#8fd0ff', voice: { voice: 'angry', ht: -5, speed: 1.25 }, model: { hair: { style: 'topknot', color: '#1e1a1a' }, top: { style: 'happi', color: '#2f4f9e' }, acc: ['hachimaki:#ffffff'] } },
  },
  a: { shots: [
    { title: true, set: S, props: cakes(5), actors: [R({ expr: 'surprised' }), G({ anim: 'fist', expr: 'angry' })], cam: both },
    { say: { who: 'riku_x', text: 'みんなはデート。おれは、ひとりでケーキを売ってます…。', inner: true }, telop: 'クリスマス・ケーキ屋', set: S, props: cakes(5), actors: [R({ x: 0, anim: 'idle', expr: 'sad' })], cam: on('riku_x'), sfx: 'bells' },
    { say: ['ginji', 'てやんでえ！ 今日だけ手伝う、江戸の銀次でい！', 'てやんでえ！ きょうだけてつだう、えどの、ぎんじでい！'], set: S, props: cakes(5), actors: [R({ anim: 'shock', expr: 'surprised' }), G({ anim: 'fist', expr: 'happy' })], cam: both, sfx: 'door' },
    { say: ['ginji', '赤い服のじいさんが、夜中に、人んちに入るだと！？', 'あかいふくのじいさんが、よなかに、ひとんちに、はいるだと！？'], set: S, props: cakes(5), actors: [G({ x: 0, anim: 'shock', expr: 'surprised' })], cam: on('ginji') },
    { say: ['ginji', 'そいつぁ、どろぼうじゃねえか！'], set: S, props: cakes(5), actors: [G({ x: 0, anim: 'point', expr: 'angry' })], cam: { mode: 'close', on: 'ginji', ly: 2.25, zoom: 1.2 }, burst: [{ text: '御用だ！', x: 640, y: 430, w: 330, color: '#ff8a1f' }], sfx: 'boom' },
    { say: ['riku_x', 'サンタです！ プレゼントを、くれる人！', 'サンタです！ プレゼントを、くれるひと！'], set: S, props: cakes(5), actors: [R({ anim: 'panic', expr: 'surprised' }), G({ anim: 'think' })], cam: both },
    { say: ['narr', '閉店まで、あと1時間。ケーキは、まだ20個。', 'へいてんまで、あと、いちじかん。ケーキは、まだ、にじゅっこ。'], set: S, props: cakes(7), actors: [R({ x: 0, anim: 'headhold', expr: 'sad' })], card: { type: 'big', text: 'のこり 20個', color: '#e0322b', top: 440 }, cam: on('riku_x'), sfx: 'tick' },
    { say: ['ginji', 'ほう。こいつぁ、江戸っ子の、出番だな。', 'ほう。こいつぁ、えどっこの、でばんだな。'], set: S, props: cakes(5), actors: [G({ x: 0, anim: 'armscross', expr: 'happy' })], cam: { mode: 'close', on: 'ginji', ly: 2.25, zoom: 1.2 }, fx: ['sparkle'] },
    { end: { big: '1時間で\n20個売る…！？', box: '後編は今夜19時', boxColor: '#ffd43b', small: '予想をコメントで！', read: 'いちじかんで、にじゅっこ売る？ 後編は、今夜、しちじ！' }, set: S, props: cakes(7), actors: [R({ anim: 'panic', expr: 'surprised' }), G({ anim: 'flex', expr: 'happy' })], cam: both },
  ] },
  b: { shots: [
    { title: true, set: S, props: cakes(5), actors: [R({ expr: 'surprised' }), G({ anim: 'fist', expr: 'happy' })], cam: both },
    { say: ['recap', '前回、ケーキ屋に江戸っ子の銀次が来た。1時間で、20個売れるのか。', 'ぜんかい、ケーキやに、えどっこの、ぎんじがきた。いちじかんで、にじゅっこ売れるのか。'], set: S, props: cakes(7), actors: [R({ anim: 'headhold', expr: 'sad' }), G({ anim: 'armscross', expr: 'happy' })], cam: both },
    { say: ['ginji', 'さあさあ、寄ってきな！ 雪より白い、甘いやつでい！', 'さあさあ、よってきな！ ゆきよりしろい、あまいやつでい！'], set: 'street_xmas', actors: [G({ x: 0, y: 0, z: 0.8, anim: 'hold2', item: 'cake', expr: 'happy' })], cam: { mode: 'mid', on: 'ginji' }, fx: ['snow'], sfx: 'bells' },
    { say: ['narr', '江戸の売り声に、人が、どんどん集まってきた。', 'えどのうりごえに、ひとが、どんどんあつまってきた。'], set: 'street_xmas', actors: [G({ x: 0, y: 0, z: 0.2, anim: 'cheer', expr: 'happy' }), { id: 'akari', x: -1.5, z: 1.2, ry: 140, anim: 'cheer' }, { id: 'takumi', x: 1.5, z: 1.2, ry: -140, anim: 'hop' }, { id: 'nana', x: -2.4, z: 0, ry: 90, anim: 'clap', expr: 'happy' }, { id: 'mom', x: 2.4, z: 0, ry: -90, anim: 'clap', expr: 'happy' }], cam: { mode: 'wide', z: 9 }, fx: ['snow'], sfx: 'cheer' },
    { say: ['riku_x', 'のこり、1個！ すごいです、銀次さん！', 'のこり、いっこ！ すごいです、ぎんじさん！'], set: S, props: cakes(1), actors: [R({ anim: 'cheer', expr: 'happy' }), G({ anim: 'armscross', expr: 'happy' })], cam: both, fx: ['confetti'], sfx: 'tada' },
    { say: ['ginji', 'おっと。その1個は、もう、売れてんだ。', 'おっと。そのいっこは、もう、うれてんだ。'], set: S, props: cakes(1), actors: [G({ x: 0, anim: 'chest', expr: 'normal' })], cam: on('ginji') },
    { say: ['ginji', 'ひとりで、ふんばってた、おめえさんにだ。めりー、くりすます！', 'ひとりで、ふんばってた、おめえさんにだ。メリー、クリスマス！'], set: S, actors: [G({ x: 0, anim: 'hold2', item: 'cake', expr: 'happy' })], cam: on('ginji'), fx: ['sparkle'], sfx: 'heart' },
    { say: ['riku_x', '…銀次さん。いっしょに、食べましょう。', 'ぎんじさん。いっしょに、たべましょう。'], set: S, actors: [R({ x: 0, anim: 'hold2', item: 'cake', expr: 'blush' })], cam: { mode: 'close', on: 'riku_x', ly: 2.25, zoom: 1.2 } },
    { say: ['ginji', 'うめえ！ …こいつぁ、江戸に、持って帰りてえ！', 'うめえ！ こいつぁ、えどに、もってかえりてえ！'], set: S, props: cakes(1), actors: [R({ anim: 'clap', expr: 'happy' }), G({ anim: 'cheer', expr: 'happy' })], cam: both, fx: ['hearts'] },
    { end: { big: 'コメントで教えて！', box: 'クリスマスは\nバイト派？遊ぶ派？', pill: 'フォローで毎日2話更新', read: 'コメントで教えて！ クリスマスは、バイト派？ 遊ぶ派？' }, set: S, props: cakes(1), actors: [R({ anim: 'wave', expr: 'happy' }), G({ anim: 'cheer', expr: 'happy' })], cam: both },
  ] },
};
