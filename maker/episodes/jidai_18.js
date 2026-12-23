// 時代 第18話（年末スペシャル1日目） もしも江戸の「すす払い」職人が大掃除に来たら
const T = (o) => Object.assign({ id: 'takeru', x: -0.85, z: 0.7, ry: 18, anim: 'idle' }, o);
const H = (o) => Object.assign({ id: 'heiroku', x: 0.85, z: 0.7, ry: -18, anim: 'idle' }, o);
const M = 'nye1_room_messy', TR = 'nye1_room_trash', CL = 'nye1_room_clean';
// 平六のすす竹（右手側に立てて持つ）
const broom = (x = 0.85, z = 0.7) => ({ type: 'nye1_broom', x: x + (x > 0.3 ? 0.5 : -0.5), y: 0, z: z + 0.18, rz: x > 0.3 ? -0.12 : 0.12 });
const both = { mode: 'two', on: 'takeru', on2: 'heiroku' };
const mid = id => ({ mode: 'mid', on: id }), close = id => ({ mode: 'close', on: id });
const C = { x: 0, z: 0.8, ry: 0 };
const BOX = { anim: 'hold2', item: 'box' };
const DUSK = { sky: '#ffcf9e' };
module.exports = {
  channel: 'jidai', no: 18,
  speedK: 1.05,
  title: 'もしも江戸の\n「すす払い」職人が\n大掃除に来たら',
  cast: {
    takeru: { name: 'たける', color: '#b6f0a0', voice: { ht: -2, speed: 1.12 }, model: { hair: { style: 'spiky', color: '#3a2a22' }, top: { style: 'shirt', color: '#7f9a5a' }, bottom: '#3a3f55' } },
    heiroku: { name: '平六', color: '#ffe08a', voice: { voice: 'normal', ht: -6, speed: 1.08 }, model: { hair: { style: 'topknot', color: '#3a3434' }, top: { style: 'happi', color: '#6b4a2a' }, acc: ['hachimaki:#2f4f9e'] } },
    yuuki: { name: 'ユウキ', color: '#a8d0ff', voice: { voice: 'happy', ht: -1, speed: 1.12 }, model: { hair: { style: 'short', color: '#2b2633' }, top: { style: 'shirt', color: '#d6a03a' }, bottom: '#3a4a6a' } },
  },
  a: { shots: [
    { title: true, set: M, props: [broom()], actors: [T({ anim: 'shock', expr: 'surprised' }), H({ anim: 'point', expr: 'angry' })], cam: both },
    { say: ['narr', '12月30日。大学生、たけるの部屋は…。', 'じゅうにがつ、さんじゅうにち。だいがくせい、たけるのへやは。'], telop: '12月30日・たけるの部屋', set: M, actors: [T({ ...C, anim: 'sit', expr: 'normal' })], cam: { mode: 'wide', z: 9 } },
    { say: { who: 'takeru', text: '大掃除？ …まあ、来年で、いっか。', inner: true }, set: M, actors: [T({ ...C, anim: 'hold', item: 'phone', expr: 'sleep' })], cam: mid('takeru'), fx: ['zzz'] },
    { say: ['heiroku', 'ごめんよ！ 江戸から来た、すす払いの、平六だ！', 'ごめんよ！ えどからきた、すすはらいの、へいろくだ！'], set: M, props: [broom(0, 0.8)], actors: [H({ ...C, anim: 'fist', expr: 'happy' })], cam: mid('heiroku'), sfx: 'door', flash: true },
    { say: ['takeru', 'えっ、だれ！？ すす払いって、なに！？', 'えっ、だれ！？ すすはらいって、なに！？'], set: M, props: [broom()], actors: [T({ anim: 'shock', expr: 'surprised' }), H({ anim: 'idle', expr: 'normal' })], cam: both, sfx: 'shock' },
    { say: ['heiroku', '年の暮れに、家じゅうの、ほこりを、はらうことよ。', 'としのくれに、いえじゅうの、ほこりを、はらうことよ。'], set: M, props: [broom(0, 0.8)], actors: [H({ ...C, anim: 'chest', expr: 'normal' })], cam: mid('heiroku') },
    { say: ['heiroku', 'これじゃあ、年神様が、来られねえ！', 'これじゃあ、としがみさまが、こられねえ！'], set: M, props: [broom(0, 0.8)], actors: [H({ ...C, anim: 'point', expr: 'angry' })], cam: close('heiroku'), burst: [{ text: '喝ッ！', x: 640, y: 430, w: 300, color: '#ff8a1f' }], shake: true, sfx: 'boom' },
    { say: ['takeru', '年神様…？', 'としがみさま？'], set: M, actors: [T({ ...C, anim: 'think', expr: 'normal' })], cam: close('takeru') },
    { say: ['heiroku', '正月に、福を持って来る神様だ。きたねえ家は、素通りよ。', 'しょうがつに、ふくをもってくる、かみさまだ。きたねえいえは、すどおりよ。'], set: M, props: [broom(0, 0.8)], actors: [H({ ...C, anim: 'idle', expr: 'normal' })], cam: mid('heiroku') },
    { say: ['takeru', 'えっ、素通り！？ 福、ほしいです！', 'えっ、すどおり！？ ふく、ほしいです！'], set: M, actors: [T({ ...C, anim: 'panic', expr: 'surprised' })], cam: mid('takeru'), fx: ['sweat'] },
    { say: ['heiroku', 'よし。いらねえ物は、ぜんぶ、捨てるぞ！', 'よし。いらねえものは、ぜんぶ、すてるぞ！'], set: M, props: [broom()], actors: [T({ anim: 'idle', expr: 'surprised' }), H({ anim: 'fist', expr: 'happy' })], cam: both, fx: ['sparkle'] },
    { say: ['narr', '平六は、ものすごい速さで、片付けはじめた。', 'へいろくは、ものすごいはやさで、かたづけはじめた。'], set: M, actors: [H({ x: -1.6, z: 0.6, ry: 90, anim: 'run', expr: 'happy', from: [-1.6, 0.6], to: [1.6, 0.6] })], cam: { mode: 'wide', z: 9 }, sfx: 'whoosh', fx: ['sweat'] },
    { say: ['heiroku', '3年前の、プリント！ 捨て！', 'さんねんまえの、プリント！ すて！'], set: M, actors: [H({ ...C, anim: 'hold', item: 'paper', expr: 'angry' })], cam: mid('heiroku'), burst: [{ text: 'ポイッ', x: 640, y: 440, w: 260 }], sfx: 'stamp' },
    { say: ['takeru', 'あっ、それ、いつか使うかも…！', 'あっ、それ、いつか、つかうかも！'], set: M, actors: [T({ ...C, anim: 'point', expr: 'surprised' })], cam: mid('takeru') },
    { say: ['heiroku', '「いつか」は、来ねえ！', 'いつかは、こねえ！'], set: M, actors: [H({ ...C, anim: 'point', expr: 'angry' })], cam: close('heiroku'), burst: [{ text: 'ズバッ', x: 640, y: 430, w: 280, color: '#ff8a1f' }], sfx: 'boom' },
    { say: { who: 'takeru', text: '…正論すぎて、なにも言えない。', inner: true }, set: M, actors: [T({ ...C, anim: 'sad', expr: 'sad' })], cam: close('takeru'), sfx: 'zukko' },
    { say: ['narr', 'ゴミ袋は、あっという間に、10個になった。', 'ゴミぶくろは、あっというまに、じゅっこになった。'], set: TR, actors: [T({ anim: 'tired', expr: 'sad' }), H({ anim: 'armscross', expr: 'happy' })], card: { type: 'big', text: 'ゴミ袋 10個', color: '#2f6fd6', top: 440 }, cam: { mode: 'wide', z: 9 }, sfx: 'tada' },
    { say: ['heiroku', 'さて…。最後は、この箱だな。', 'さて。さいごは、このはこだな。'], set: TR, actors: [H({ ...C, ...BOX, expr: 'normal' })], cam: mid('heiroku') },
    { say: ['takeru', 'あ…、それは…。'], set: TR, actors: [T({ ...C, anim: 'shock', expr: 'surprised' })], cam: close('takeru'), sfx: 'shock' },
    { say: ['narr', '中には、中学の親友、ユウキとの写真。', 'なかには、ちゅうがくの、しんゆう、ユウキとの、しゃしん。'], set: TR, actors: [T({ anim: 'idle', expr: 'sad' }), H({ ...BOX, expr: 'normal' })], card: { type: 'post', user: '中3・卒業式', color: '#d6a03a', text: 'たける と ユウキ', foot: 'ずっと、親友な！', top: 420 }, cam: both },
    { say: { who: 'takeru', text: '高校が別になってから、もう、5年も話してない…。', inner: true }, set: TR, actors: [T({ ...C, anim: 'sad', expr: 'sad' })], cam: mid('takeru') },
    { say: ['heiroku', 'ほこりを、かぶってるな。…これも、捨てるか？', 'ほこりを、かぶってるな。これも、すてるか？'], set: TR, actors: [H({ ...C, ...BOX, expr: 'normal' })], cam: close('heiroku') },
    { dur: 2.0, say: { who: 'takeru', text: '……。', silent: true }, set: TR, actors: [T({ ...C, anim: 'idle', expr: 'sad' })], cam: close('takeru') },
    { end: { big: '思い出の箱\n捨てられる…！？', box: '後編は今夜19時', boxColor: '#ffd43b', small: '予想をコメントで！', read: '思い出の箱、捨てられる？ 後編は、今夜、しちじ！' }, set: TR, tone: 'red', actors: [T({ anim: 'panic', expr: 'surprised' }), H({ ...BOX, expr: 'normal' })], cam: both },
  ] },
  b: { shots: [
    { title: true, set: TR, actors: [T({ anim: 'sad', expr: 'sad' }), H({ ...BOX, expr: 'normal' })], cam: both },
    { say: ['recap', '前回、すす払い職人の平六が、最後に手にとったのは、思い出の写真の箱だった。', 'ぜんかい、すすはらいしょくにんの、へいろくが、さいごに、てにとったのは、おもいでの、しゃしんの、はこだった。'], set: TR, actors: [T({ anim: 'shock', expr: 'surprised' }), H({ ...BOX, expr: 'normal' })], cam: both },
    { say: ['heiroku', 'どうする、たける。', 'どうする、たける。'], set: TR, actors: [H({ ...C, ...BOX, expr: 'normal' })], cam: mid('heiroku') },
    { say: ['takeru', '…捨てます。ずっと、しまいっぱなしだったし。', 'すてます。ずっと、しまいっぱなしだったし。'], set: TR, actors: [T({ ...C, anim: 'sad', expr: 'sad' })], cam: mid('takeru') },
    { say: { who: 'takeru', text: 'どうせ、ユウキも、おれのことなんか、忘れてるよ…。', inner: true }, set: TR, actors: [T({ ...C, anim: 'sad', expr: 'sad' })], cam: close('takeru') },
    { say: ['heiroku', '…待ちな。', 'まちな。'], set: TR, actors: [H({ ...C, ...BOX, expr: 'normal' })], cam: close('heiroku'), sfx: 'stamp' },
    { say: ['heiroku', 'すす払いってのはな、いらねえ物を、捨てるだけじゃねえ。', 'すすはらいってのはな、いらねえものを、すてるだけじゃねえ。'], set: TR, actors: [H({ ...C, ...BOX, expr: 'normal' })], cam: mid('heiroku') },
    { say: ['heiroku', '大事な物を、残すのも、掃除のうちよ。', 'だいじなものを、のこすのも、そうじのうちよ。'], set: TR, actors: [H({ ...C, ...BOX, expr: 'happy' })], cam: close('heiroku'), fx: ['sparkle'], sfx: 'sparkle' },
    { say: ['takeru', '大事な物を…、残す…。', 'だいじなものを、のこす。'], set: TR, actors: [T({ ...C, anim: 'think', expr: 'normal' })], cam: close('takeru') },
    { say: ['heiroku', 'ほこりを、はらってな。見えるところに、置いときな。', 'ほこりを、はらってな。みえるところに、おいときな。'], set: TR, actors: [T({ ...BOX, expr: 'surprised' }), H({ anim: 'chest', expr: 'happy' })], cam: both },
    { say: ['narr', 'そして、夕方。部屋は、ピカピカになった。', 'そして、ゆうがた。へやは、ピカピカになった。'], telop: '夕方', set: CL, ...DUSK, props: [broom()], actors: [T({ anim: 'cheer', expr: 'happy' }), H({ anim: 'armscross', expr: 'happy' })], cam: { mode: 'wide', z: 9 }, fx: ['sparkle'], sfx: 'tada' },
    { say: ['takeru', 'すげえ…！ 床が、見える！', 'すげえ！ ゆかが、みえる！'], set: CL, ...DUSK, actors: [T({ ...C, anim: 'hop', expr: 'happy' })], cam: mid('takeru'), burst: [{ text: 'ピカーン', x: 640, y: 440, w: 300, color: '#ffd43b' }] },
    { say: ['heiroku', 'へっ。これで、年神様も、来られるってもんだ。', 'へっ。これで、としがみさまも、こられるってもんだ。'], set: CL, ...DUSK, props: [broom(0, 0.8)], actors: [H({ ...C, anim: 'armscross', expr: 'happy' })], cam: mid('heiroku') },
    { say: { who: 'takeru', text: '…ユウキ、元気かな。', inner: true }, set: CL, ...DUSK, actors: [T({ x: 3.0, z: -1.5, ry: -110, anim: 'idle', expr: 'normal' })], cam: { mode: 'custom', pos: [2.0, 1.7, 3.4], look: [2.5, 1.0, -1.9] } },
    { say: ['heiroku', '気になるなら、声をかけな。年の暮れってのは、そういう日だ。', 'きになるなら、こえをかけな。としのくれってのは、そういうひだ。'], set: CL, ...DUSK, props: [broom(0, 0.8)], actors: [H({ ...C, anim: 'idle', expr: 'happy' })], cam: close('heiroku') },
    { say: ['narr', 'たけるは、5年ぶりに、メッセージを送った。', 'たけるは、ごねんぶりに、メッセージをおくった。'], set: CL, ...DUSK, actors: [T({ ...C, anim: 'hold', item: 'phone', expr: 'blush' })], card: { type: 'phone', app: 'メッセージ', color: '#5b8bd8', lines: ['たける：ユウキ、ひさしぶり', 'たける：大掃除してたら', 'たける：写真、出てきた', 'たける：よいお年を！'], hl: 3, top: 400 }, cam: mid('takeru'), sfx: 'notify', hold: 0.8 },
    { dur: 2.2, say: { who: 'takeru', text: '……。', silent: true }, set: CL, ...DUSK, actors: [T({ ...C, anim: 'hold', item: 'phone', expr: 'normal' })], cam: close('takeru'), sfx: 'tick', fx: ['sweat'] },
    { say: ['yuuki', 'たける！？ うわ、なつかしい！', 'たける！？ うわ、なつかしい！'], telop: 'ユウキの部屋', set: 'room', ...DUSK, actors: [{ id: 'yuuki', x: 0, z: 0.8, anim: 'hold', item: 'phone', expr: 'surprised' }], cam: mid('yuuki'), sfx: 'notify' },
    { say: ['takeru', '…返事、来た！', 'へんじ、きた！'], set: CL, ...DUSK, actors: [T({ ...C, anim: 'cheer', item: 'phone', expr: 'happy' })], card: { type: 'notify', app: 'ユウキ', color: '#d6a03a', text: 'よいお年を！ 年明け、会おうぜ！', top: 430 }, cam: mid('takeru'), fx: ['hearts'], sfx: 'heart' },
    { say: ['heiroku', 'いい年越しに、なりそうじゃねえか。', 'いい、としこしに、なりそうじゃねえか。'], set: CL, ...DUSK, props: [broom()], actors: [T({ anim: 'hold', item: 'phone', expr: 'happy' }), H({ anim: 'armscross', expr: 'happy' })], cam: both },
    { say: ['heiroku', 'さて、おいらも、江戸に帰るとするか。', 'さて、おいらも、えどに、かえるとするか。'], set: CL, ...DUSK, props: [broom(0, 0.8)], actors: [H({ ...C, anim: 'wave', expr: 'happy' })], cam: mid('heiroku') },
    { say: ['takeru', '平六さん、ありがとう！ よいお年を！', 'へいろくさん、ありがとう！ よいおとしを！'], set: CL, ...DUSK, actors: [T({ ...C, anim: 'bow', expr: 'happy' })], cam: mid('takeru') },
    { say: ['heiroku', 'おう。よいお年を！', 'おう。よいおとしを！'], set: CL, ...DUSK, props: [broom()], actors: [T({ anim: 'wave', expr: 'happy' }), H({ anim: 'wave', expr: 'happy' })], cam: both, fx: ['sparkle'], flash: true, sfx: 'sparkle' },
    { end: { big: 'コメントで教えて！', box: '大掃除\n捨てる派？\nとっておく派？', pill: 'フォローで毎日2話更新', read: 'コメントで教えて！ 大掃除、捨てる派？ とっておく派？' }, set: CL, ...DUSK, props: [broom()], actors: [T({ anim: 'wave', expr: 'happy' }), H({ anim: 'cheer', expr: 'happy' })], cam: both },
  ] },
};
