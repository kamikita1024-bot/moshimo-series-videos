// 時代 第20話（正月スペシャル） もしも戦国武将が初詣でおみくじを引いたら（炎丸は第6・9話の架空の武将）
const H = (o) => Object.assign({ id: 'homura', x: 0.8, z: 0.8, ry: -20, anim: 'idle' }, o);
const Y = (o) => Object.assign({ id: 'ny1_yui', x: -0.8, z: 0.8, ry: 20, anim: 'idle' }, o);
const M = (o) => Object.assign({ id: 'ny1_miko', x: 0, z: -0.35, anim: 'idle' }, o);
const S = 'ny1_shrine', J = 'ny1_shrine_jin', MU = 'ny1_shrine_musubi';
const C = { x: 0, z: 0.8, ry: 0 };
const JUYO = [{ type: 'ny1_juyo', x: 0, z: 0.25 }];
const two = { mode: 'two', on: 'ny1_yui', on2: 'homura' }, mid = id => ({ mode: 'mid', on: id }), close = id => ({ mode: 'close', on: id });
const mikoCam = { mode: 'mid', on: 'ny1_miko', ly: 1.6 };
const kujiCam = id => ({ mode: 'mid', on: id, ly: 1.85 });
const KUJI = (luck, n) => ({ type: 'paper', title: n ? `おみくじ（${n}回目）` : 'おみくじ', rows: luck === '凶' ? [['運勢', '凶'], ['勉強', 'あせるな'], ['恋愛', 'まだ早い']] : [['運勢', '大凶'], ['勝負', '負け'], ['天下', '取れず']], stamp: luck, stampAt: 0.5, top: 360 });
module.exports = {
  channel: 'jidai', no: 20,
  speedK: 1.05,
  title: 'もしも戦国武将が\n初詣で\nおみくじを引いたら',
  cast: {
    ny1_yui: { name: 'ゆい', color: '#ffb3c7', voice: { voice: 'normal', ht: 1, speed: 1.1 }, model: { hair: { style: 'bob', color: '#4a3328' }, top: { style: 'dress', color: '#c9475a' }, bottom: '#3a3f55', acc: ['hairbow:#ffffff'] } },
    ny1_miko: { name: '巫女さん', color: '#ffd1e0', voice: { voice: 'normal', ht: 2, speed: 1.08 }, model: { hair: { style: 'long', color: '#1c1616' }, top: { style: 'hakama', color: '#ffffff', color2: '#d0302a' }, bottom: '#d0302a', acc: ['hairbow:#ffffff'] } },
  },
  a: { shots: [
    { title: true, set: S, actors: [Y({ anim: 'hold', item: 'paper', expr: 'surprised' }), H({ anim: 'raise', item: 'paper', expr: 'angry' })], cam: { mode: 'wide', z: 9 } },
    { say: ['hakase', '新年一発目じゃ。戦国武将を、今の初詣へ送るぞい！', 'しんねんいっぱつめじゃ。せんごくぶしょうを、いまのはつもうでへおくるぞい！'], set: 'lab', actors: [{ id: 'hakase', x: 0.6, z: 0.5, anim: 'cheer', expr: 'happy' }], cam: { mode: 'mid', on: 'hakase', dx: -0.4 }, burst: [{ text: '謹賀新年', x: 80, y: 480, w: 320, color: '#ff5a5a' }], sfx: 'sparkle' },
    { say: ['narr', '1月1日。高校生のゆいは、ひとりで初詣に来ていた。', 'いちがつついたち。こうこうせいのゆいは、ひとりではつもうでにきていた。'], telop: '元日・近所の神社', set: S, actors: [Y({ from: [-0.6, 3.2], to: [0, 1.0], ry: 180, anim: 'walk' })], cam: { mode: 'wide', z: 9 }, sfx: 'bells' },
    { say: { who: 'ny1_yui', text: '去年は、テストも部活も、ぜんぶダメだったな…。今年こそ…。', inner: true, read: 'きょねんは、テストもぶかつもぜんぶダメだったな。ことしこそ。' }, set: S, actors: [Y({ ...C, anim: 'sad', expr: 'sad' })], cam: mid('ny1_yui') },
    { say: ['narr', 'そこへ、よろいの武将が、あらわれた。', 'そこへ、よろいのぶしょうがあらわれた。'], set: S, actors: [Y({ x: -1.3, anim: 'shock', expr: 'surprised' }), H({ x: 0.6, ry: -10, popIn: 0.5, anim: 'armscross', expr: 'angry' })], cam: { mode: 'wide', z: 8.5 }, flash: true, sfx: [{ name: 'horagai', at: 0.4 }] },
    { say: ['homura', 'わが名は炎丸。今年の天下を、占いに来た！', 'わがなはほむらまる。ことしのてんかを、うらないにきた！'], set: S, actors: [H({ ...C, anim: 'chest', expr: 'angry' })], cam: mid('homura') },
    { say: ['ny1_yui', '天下…？ それって、おみくじのこと…？', 'てんか？それって、おみくじのこと？'], set: S, actors: [Y({ anim: 'think', expr: 'surprised' }), H({ anim: 'armscross', expr: 'angry' })], cam: two },
    { say: ['ny1_miko', 'おみくじは、1回100円です。', 'おみくじは、いっかいひゃくえんです。'], set: S, props: JUYO, actors: [M({ expr: 'happy' })], cam: mikoCam },
    { say: ['homura', 'では、これで。', 'では、これで。'], set: S, actors: [H({ ...C, anim: 'hold', item: 'koban', expr: 'happy' })], cam: close('homura'), sfx: 'sparkle' },
    { say: ['ny1_miko', '小判は…ちょっと…。', 'こばんは、ちょっと。'], set: S, props: JUYO, actors: [M({ anim: 'sad', expr: 'sad' })], cam: mikoCam, sfx: 'zukko' },
    { say: ['homura', 'なんと！ 小判が使えぬとは！', 'なんと！こばんがつかえぬとは！'], set: S, actors: [H({ ...C, anim: 'headhold', item: 'koban', expr: 'surprised' })], cam: mid('homura'), shake: true },
    { say: ['ny1_yui', '……わたしが、払います。', 'わたしが、はらいます。'], set: S, actors: [Y({ ...C, anim: 'hold', item: 'koban', expr: 'normal' })], cam: mid('ny1_yui'), fx: ['sweat'] },
    { say: ['narr', '炎丸、運命の一本目。', 'ほむらまる、うんめいのいっぽんめ。'], set: S, actors: [H({ ...C, anim: 'drum', expr: 'angry' })], cam: mid('homura'), burst: [{ text: 'ガラガラ', x: 620, y: 440, w: 300 }], sfx: 'drumroll' },
    { say: ['homura', 'だ…、大凶…！？', 'だ、だいきょう！？'], set: S, actors: [H({ ...C, anim: 'shock', item: 'paper', expr: 'surprised' })], card: KUJI('大凶'), cam: kujiCam('homura'), sfx: 'shock', hold: 0.6 },
    { say: ['homura', '認めぬ！ わしは、認めぬぞーっ！', 'みとめぬ！わしはみとめぬぞーっ！'], set: S, actors: [H({ ...C, anim: 'fist', item: 'paper', expr: 'angry' })], cam: close('homura'), shake: true, burst: [{ text: '認めぬ！', x: 640, y: 430, w: 320, color: '#ff8a1f' }], sfx: 'boom' },
    { say: ['narr', '炎丸は、なんと神社に陣をしいた。', 'ほむらまるは、なんとじんじゃにじんをしいた。'], set: J, actors: [H({ x: 0, z: 0.75, ry: 0, anim: 'armscross', expr: 'angry' })], cam: { mode: 'wide', z: 8 }, sfx: 'horagai' },
    { say: ['homura', '大吉が出るまで、ここを一歩も動かぬ！', 'だいきちがでるまで、ここをいっぽもうごかぬ！'], set: J, actors: [H({ x: 0, z: 0.75, ry: 0, anim: 'point', expr: 'angry' })], cam: mid('homura') },
    { say: ['narr', '2回目。', 'にかいめ。'], set: J, actors: [H({ x: 0, z: 0.75, ry: 0, anim: 'shock', item: 'paper', expr: 'surprised' })], card: KUJI('大凶', 2), cam: kujiCam('homura'), sfx: 'shock', hold: 0.5 },
    { say: ['narr', '10回目。', 'じゅっかいめ。'], set: J, actors: [H({ x: 0, z: 0.75, ry: 0, anim: 'headhold', item: 'paper', expr: 'surprised' })], card: KUJI('大凶', 10), cam: kujiCam('homura'), sfx: 'shock', hold: 0.5 },
    { say: { who: 'ny1_yui', text: '大凶って、こんなに出るものだっけ…？', inner: true, read: 'だいきょうって、こんなにでるものだっけ？' }, set: J, actors: [Y({ ...C, x: -1.4, anim: 'think', expr: 'surprised' }), H({ x: 1.0, z: 0.2, ry: -20, anim: 'headhold', expr: 'sad' })], cam: { mode: 'wide', z: 8 } },
    { say: ['ny1_miko', '…うちの神社、大凶、ちょっと多めなんです。', 'うちのじんじゃ、だいきょう、ちょっとおおめなんです。'], set: S, props: JUYO, actors: [M({ anim: 'chest', expr: 'happy' })], cam: mikoCam },
    { say: ['ny1_yui', '多めって、なに！？', 'おおめって、なに！？'], set: S, actors: [Y({ ...C, anim: 'shock', expr: 'surprised' })], cam: close('ny1_yui'), sfx: 'zukko' },
    { say: ['homura', 'ゆいどの、おぬしも引いてみよ！', 'ゆいどの、おぬしもひいてみよ！'], set: J, actors: [Y({ x: -1.0, anim: 'shock', expr: 'surprised' }), H({ x: 0.9, ry: -25, anim: 'point', expr: 'angry' })], cam: two },
    { say: ['narr', 'ゆいも、おそるおそる一本。', 'ゆいも、おそるおそるいっぽん。'], set: S, actors: [Y({ ...C, anim: 'drum', expr: 'sad' })], cam: mid('ny1_yui'), burst: [{ text: 'ガラガラ', x: 620, y: 440, w: 300 }], sfx: 'drumroll' },
    { say: ['ny1_yui', 'うそ…。わたしも、凶…。', 'うそ。わたしも、きょう。'], set: S, actors: [Y({ ...C, anim: 'sad', item: 'paper', expr: 'sad' })], card: KUJI('凶'), cam: kujiCam('ny1_yui'), sfx: 'shock', hold: 0.5 },
    { say: ['narr', 'ふたりそろって、新年早々、どん底だった。', 'ふたりそろって、しんねんそうそうどんぞこだった。'], set: J, tone: 'red', actors: [Y({ anim: 'sad', item: 'paper', expr: 'sad' }), H({ anim: 'headhold', item: 'paper', expr: 'sad' })], cam: two, sfx: 'zukko' },
    { end: { big: '凶コンビの\n新年は…！？', box: '後編は今夜19時', boxColor: '#ffd43b', small: '予想をコメントで！', read: 'きょうコンビのしんねんは？ 後編は、今夜、しちじ！' }, set: J, tone: 'red', actors: [Y({ anim: 'shock', item: 'paper', expr: 'surprised' }), H({ anim: 'fist', item: 'paper', expr: 'angry' })], cam: two },
  ] },
  b: { shots: [
    { title: true, set: MU, actors: [Y({ x: -1.0, anim: 'hold', item: 'paper', expr: 'happy' }), H({ x: 1.0, anim: 'cheer', expr: 'happy' })], cam: { mode: 'wide', z: 8.5 } },
    { say: ['recap', '前回、初詣で大凶を引きつづけた炎丸。ゆいも、凶を引いてしまった。', 'ぜんかい、はつもうででだいきょうをひきつづけたほむらまる。ゆいも、きょうをひいてしまった。'], set: J, actors: [Y({ anim: 'sad', item: 'paper', expr: 'sad' }), H({ anim: 'headhold', item: 'paper', expr: 'sad' })], cam: two },
    { say: ['narr', 'そして、20回目。', 'そして、にじゅっかいめ。'], set: J, actors: [H({ x: 0, z: 0.75, ry: 0, anim: 'tired', item: 'paper', expr: 'sad' })], card: KUJI('大凶', 20), cam: kujiCam('homura'), sfx: 'shock', hold: 0.5 },
    { say: ['ny1_yui', '炎丸さん、もうやめましょう。それ、わたしのお金です…。', 'ほむらまるさん、もうやめましょう。それ、わたしのおかねです。'], set: J, actors: [Y({ ...C, anim: 'sad', expr: 'sad' })], cam: mid('ny1_yui'), fx: ['sweat'] },
    { say: ['homura', '…天下は、遠いのう。', 'てんかは、とおいのう。'], set: J, actors: [H({ x: 0, z: 0.75, ry: 0, anim: 'sad', item: 'paper', expr: 'sad' })], cam: close('homura') },
    { say: { who: 'ny1_yui', text: 'わたしの凶も…。今年も、また、ダメな年なのかな…。', inner: true, read: 'わたしのきょうも。ことしもまたダメなとしなのかな。' }, set: S, actors: [Y({ ...C, anim: 'hold', item: 'paper', expr: 'sad' })], cam: mid('ny1_yui') },
    { say: ['ny1_miko', '凶のおみくじは、ここに結んでいく人も多いですよ。', 'きょうのおみくじは、ここにむすんでいくひともおおいですよ。'], set: MU, actors: [{ id: 'ny1_miko', x: 0.9, z: 0.6, ry: -25, anim: 'point', expr: 'happy' }], cam: { mode: 'custom', pos: [0.4, 2.1, 7.2], look: [0.4, 1.5, -0.3] }, sfx: 'bells' },
    { say: ['homura', '…む？ 待て。うらに何か書いてある。', 'む？まて。うらになにかかいてある。'], set: J, actors: [H({ x: 0, z: 0.75, ry: 0, anim: 'think', item: 'paper', expr: 'surprised' })], cam: mid('homura') },
    { say: ['homura', '「今が、いちばん下である」…。', 'いまが、いちばんしたである。'], set: J, actors: [H({ x: 0, z: 0.75, ry: 0, anim: 'hold', item: 'paper', expr: 'normal' })], card: { type: 'paper', title: 'おみくじ（うら）', rows: [['ひとこと', '今が いちばん下'], ['これから', '上がるのみ']], top: 360 }, cam: kujiCam('homura'), sfx: 'pop', hold: 0.6 },
    { say: ['homura', 'ふっ…、はっはっは！', 'ふっ、はっはっは！'], set: J, actors: [H({ x: 0, z: 0.75, ry: 0, anim: 'cheer', expr: 'happy' })], cam: mid('homura'), burst: [{ text: 'わはは', x: 640, y: 440, w: 280 }] },
    { say: { who: 'ny1_yui', text: 'え…、笑ってる…？', inner: true, read: 'え、わらってる？' }, set: J, actors: [Y({ ...C, anim: 'shock', expr: 'surprised' })], cam: close('ny1_yui') },
    { say: ['homura', '凶とは、ここから上がるだけよ！', 'きょうとは、ここからあがるだけよ！'], set: J, actors: [H({ x: 0, z: 0.75, ry: 0, anim: 'raise', item: 'paper', expr: 'happy' })], cam: close('homura'), fx: ['sparkle'], sfx: 'tada', hold: 0.6 },
    { say: ['homura', '戦も同じじゃ。負けた日から、天下取りは、はじまる。', 'いくさもおなじじゃ。まけたひから、てんかとりははじまる。'], set: J, actors: [Y({ anim: 'idle', expr: 'surprised' }), H({ anim: 'chest', expr: 'happy' })], cam: two },
    { say: ['narr', '炎丸は、20枚の大凶を、笑って結んだ。', 'ほむらまるは、にじゅうまいのだいきょうを、わらってむすんだ。'], set: MU, actors: [H({ x: 0.6, z: 0.1, ry: 210, anim: 'hold2', expr: 'happy' })], cam: { mode: 'custom', pos: [3.0, 2.3, 6.0], look: [0, 1.4, -0.4] }, sfx: 'sparkle' },
    { say: ['homura', 'ゆいどの、おぬしの凶も、となりに結べ。', 'ゆいどの、おぬしのきょうも、となりにむすべ。'], set: MU, actors: [Y({ x: -1.3, z: 0.9, ry: 30, anim: 'hold', item: 'paper', expr: 'surprised' }), H({ x: 1.1, z: 0.9, ry: -30, anim: 'point', expr: 'happy' })], cam: two },
    { say: ['ny1_yui', '……はい。', 'はい。'], set: MU, actors: [Y({ x: -0.7, z: 0.1, ry: 160, anim: 'hold2', expr: 'normal' }), H({ x: 0.8, z: 0.1, ry: 200, anim: 'idle' })], cam: { mode: 'custom', pos: [-1.5, 2.4, 7.0], look: [0, 1.4, -0.4] }, sfx: 'pop', hold: 0.6 },
    { say: ['ny1_yui', '下がりきったら、あとは、上がるだけ…、ですよね。', 'さがりきったら、あとはあがるだけ、ですよね。'], set: MU, actors: [Y({ ...C, anim: 'chest', expr: 'happy' })], cam: mid('ny1_yui') },
    { say: ['homura', 'そうじゃ。今年は、ともに上がろうぞ！', 'そうじゃ。ことしはともにあがろうぞ！'], set: MU, actors: [Y({ x: -1.0, anim: 'cheer', expr: 'happy' }), H({ x: 1.0, anim: 'fist', expr: 'happy' })], cam: two, sfx: 'horagai' },
    { say: ['narr', 'ふたりのおみくじが、ならんで、風にゆれた。', 'ふたりのおみくじが、ならんでかぜにゆれた。'], set: MU, actors: [], cam: { mode: 'custom', pos: [0, 1.6, 3.2], look: [0, 1.3, -0.5] }, fx: ['sparkle'], sfx: 'bells', hold: 0.6 },
    { say: ['ny1_miko', 'あの…。最後に、もう1回、引きます？', 'あの。さいごにもういっかい、ひきます？'], set: S, props: JUYO, actors: [M({ anim: 'point', expr: 'happy' })], cam: mikoCam },
    { say: ['homura', '引かぬ！ …いや、来年、引く！', 'ひかぬ！いや、らいねんひく！'], set: S, actors: [H({ ...C, anim: 'armscross', expr: 'happy' })], cam: close('homura'), burst: [{ text: '来年！', x: 640, y: 430, w: 280, color: '#ffd43b' }] },
    { say: ['ny1_yui', 'そのときは、自分のお金で、お願いしますね。', 'そのときは、じぶんのおかねでおねがいしますね。'], set: S, actors: [Y({ anim: 'clap', expr: 'happy' }), H({ anim: 'headhold', expr: 'surprised' })], cam: two, fx: ['confetti'], sfx: 'cheer' },
    { end: { big: 'コメントで教えて！', box: '今年のおみくじ\n何だった？', pill: 'フォローで毎日2話更新', read: 'コメントで教えて！ ことしのおみくじ、なんだった？' }, set: MU, actors: [Y({ x: -1.0, anim: 'wave', expr: 'happy' }), H({ x: 1.0, anim: 'cheer', expr: 'happy' })], cam: two },
  ] },
};
