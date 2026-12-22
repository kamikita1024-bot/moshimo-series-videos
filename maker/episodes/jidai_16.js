// 時代 第16話（クリスマス2日目） もしも100年後のサンタが部屋に来たら
const Y = (o) => Object.assign({ id: 'yui_home', x: -0.9, z: 0.6, ry: 20, anim: 'idle' }, o);
const S = (o) => Object.assign({ id: 'robosanta', x: 0.9, z: 0.6, ry: -20, anim: 'idle' }, o);
const RM = 'room_xmas';
const two = { mode: 'two', on: 'yui_home', on2: 'robosanta' };
const mid = id => ({ mode: 'mid', on: id }), close = id => ({ mode: 'close', on: id });
const SCAN = { type: 'phone', app: 'スキャン結果', color: '#c62f35', lines: ['本当にほしいもの', 'まなみと仲直り'], hl: 1, top: 330 };
module.exports = {
  channel: 'jidai', no: 16,
  title: 'もしも\n100年後のサンタが\n部屋に来たら',
  cast: {
    robosanta: { name: '100年後のサンタ', color: '#ffb0a0', voice: { voice: 'normal', ht: -5, speed: 1.02 }, model: { skin: '#b8c4d4', hair: { style: 'none', color: '#888' }, top: { style: 'robot', color: '#c62f35' }, bottom: '#c62f35', acc: ['santa', 'beard:#ffffff'] } },
    manami: { name: 'まなみ', color: '#a8d8ff', voice: { voice: 'bashful', ht: 2, speed: 1.1 }, model: { hair: { style: 'ponytail', color: '#3a2a22' }, top: { style: 'shirt', color: '#6f9fe0' }, bottom: '#3a4a6a' } },
  },
  a: { shots: [
    { title: true, set: RM, actors: [Y({ anim: 'shock', expr: 'surprised' }), S({ anim: 'wave' })], cam: two },
    { say: ['narr', '100年後のサンタは、えんとつではなく、Wi-Fiで来る。', 'ひゃくねんごのサンタは、えんとつではなく、ワイファイで来る。'], telop: 'クリスマスイブの夜', set: RM, actors: [S({ x: 0, z: 0.8, ry: 0, popIn: 0.6, anim: 'cheer' })], flash: true, fx: ['sparkle'], cam: mid('robosanta'), sfx: 'bells' },
    { say: ['yui_home', 'え、だれ！？'], set: RM, actors: [Y({ x: 0, z: 0.8, ry: 0, anim: 'shock', expr: 'surprised' })], cam: close('yui_home'), sfx: 'shock' },
    { say: ['robosanta', 'ほしいものを、どうぞ。'], set: RM, actors: [Y({}), S({ anim: 'hold2', item: 'present' })], cam: two },
    { say: ['yui_home', 'えっと…新しいイヤホン！'], set: RM, actors: [Y({ x: 0, z: 0.8, ry: 0, anim: 'cheer', expr: 'happy' })], cam: mid('yui_home') },
    { say: ['robosanta', 'ブブー。心をスキャンしました。それは、2番目です。', 'こころを、スキャンしました。それは、にばんめです。'], set: RM, actors: [S({ x: 0, z: 0.8, ry: 0, anim: 'point' })], cam: mid('robosanta'), burst: [{ text: '2番目！', x: 640, y: 420, w: 320, color: '#ff8a1f' }], sfx: 'buzzer' },
    { say: ['robosanta', '本当にほしいのは、親友との、仲直り。', 'ほんとうにほしいのは、しんゆうとの、なかなおり。'], set: RM, actors: [Y({ x: 0, z: 0.8, ry: 0, expr: 'surprised' })], card: SCAN, cam: mid('yui_home'), sfx: 'ding' },
    { say: { who: 'yui_home', text: 'ケンカして、もう1か月、話してない…。', inner: true, read: 'ケンカして、もう、いっかげつ、話してない。' }, set: RM, actors: [Y({ x: 0, z: 0.8, ry: 0, anim: 'sad', expr: 'sad' })], cam: close('yui_home') },
    { say: ['robosanta', '申しわけありません。その商品は、在庫が、ありません。', 'もうしわけありません。そのしょうひんは、ざいこが、ありません。'], set: RM, actors: [S({ x: 0, z: 0.8, ry: 0, anim: 'bow' })], card: { type: 'big', text: '在庫 0', color: '#e0322b', top: 430 }, cam: mid('robosanta'), sfx: 'zukko' },
    { end: { big: '仲直りは\nもらえない…？', box: '後編は今夜19時', boxColor: '#ffd43b', small: '予想をコメントで！', read: 'なかなおりは、もらえない？ 後編は、今夜、しちじ！' }, set: RM, actors: [Y({ anim: 'sad', expr: 'sad' }), S({ anim: 'sad' })], cam: two },
  ] },
  b: { shots: [
    { title: true, set: RM, actors: [Y({ anim: 'sad', expr: 'sad' }), S({})], cam: two },
    { say: ['recap', '前回、100年後のサンタが来た。ゆいが本当にほしいのは、親友との仲直り。でも、在庫がない。', 'ぜんかい、ひゃくねんごのサンタがきた。ゆいが、ほんとうにほしいのは、しんゆうとの、なかなおり。でも、ざいこがない。'], set: RM, actors: [Y({ anim: 'sad', expr: 'sad' }), S({ anim: 'sad' })], cam: two },
    { say: ['robosanta', '100年後でも、仲直りだけは、配達できません。', 'ひゃくねんごでも、なかなおりだけは、はいたつできません。'], set: RM, actors: [S({ x: 0, z: 0.8, ry: 0 })], cam: mid('robosanta') },
    { say: ['robosanta', '自分で、とどけるものだからです。', 'じぶんで、とどけるものだからです。'], set: RM, actors: [S({ x: 0, z: 0.8, ry: 0, anim: 'chest' })], cam: close('robosanta'), sfx: 'heart' },
    { say: { who: 'yui_home', text: '…送るの、こわいな。', inner: true, read: 'おくるの、こわいな。' }, set: RM, actors: [Y({ x: 0, z: 0.8, ry: 0, anim: 'hold', item: 'phone', expr: 'sad' })], card: { type: 'phone', app: 'まなみ', color: '#2fa36b', lines: ['この前は、ごめん。', 'また話したい。'], top: 330 }, cam: mid('yui_home'), hold: 0.6 },
    { say: ['yui_home', 'えいっ！'], set: RM, actors: [Y({ x: 0, z: 0.8, ry: 0, anim: 'fist', item: 'phone', expr: 'sleep' })], cam: close('yui_home'), burst: [{ text: '送信！', x: 640, y: 430, w: 310, color: '#5ee07a' }], sfx: 'whoosh' },
    { say: ['narr', 'その瞬間、玄関のチャイムが鳴った。', 'そのしゅんかん、げんかんのチャイムが鳴った。'], set: RM, actors: [Y({ x: 0, z: 0.8, ry: 0, anim: 'shock', expr: 'surprised' })], cam: mid('yui_home'), burst: [{ text: 'ピンポーン', x: 600, y: 420, w: 360, size: 46, color: '#ffd43b' }], sfx: 'notify' },
    { say: ['manami', '…わたしも、言いに来た。ごめん！', 'わたしも、いいにきた。ごめん！'], set: 'houses_night', tone: 'indoor', actors: [{ id: 'manami', x: 0, z: 0.8, anim: 'hold2', item: 'present', expr: 'blush' }], cam: mid('manami'), fx: ['snow'] },
    { say: ['yui_home', 'まなみ…！'], set: 'houses_night', tone: 'indoor', actors: [Y({ x: -0.7, ry: 50, anim: 'cheer', expr: 'happy' }), { id: 'manami', x: 0.7, z: 0.6, ry: -50, anim: 'cheer', expr: 'happy' }], cam: { mode: 'two', on: 'yui_home', on2: 'manami' }, fx: ['snow', 'hearts'], sfx: 'tada' },
    { say: ['robosanta', 'お届け、完了。メリークリスマス。', 'おとどけ、かんりょう。メリークリスマス。'], set: RM, actors: [S({ x: 0, z: 0.8, ry: 0, anim: 'wave' })], cam: mid('robosanta'), fx: ['sparkle'], sfx: 'bells' },
    { end: { big: 'コメントで教えて！', box: '仲直りするなら\nLINE派？直接派？', pill: 'フォローで毎日2話更新', read: 'コメントで教えて！ なかなおりするなら、ライン派？ 直接派？' }, set: 'houses_night', tone: 'indoor', actors: [Y({ x: -0.7, ry: 10, anim: 'wave', expr: 'happy' }), { id: 'manami', x: 0.7, z: 0.6, ry: -10, anim: 'wave', expr: 'happy' }], cam: { mode: 'two', on: 'yui_home', on2: 'manami' }, fx: ['snow'] },
  ] },
};
