// 時代 第19話（年末スペシャル・12/31） もしも平安の陰陽師が年越しカウントダウンをしたら
const S = 'nye2_living', NY = 'nye2_living_ny';
const STOP = { tone: 'night', sky: '#2a1f4a' }; // 時が止まった色
const Y = (o) => Object.assign({ id: 'yui_home', x: 0, z: 0.7, ry: 0, anim: 'idle' }, o);
const M = (o) => Object.assign({ id: 'manami', x: -1.3, z: 0.5, ry: 25, anim: 'idle' }, o);
const SO = (o) => Object.assign({ id: 'sora', x: 1.3, z: 0.5, ry: -25, anim: 'idle' }, o);
const O = (o) => Object.assign({ id: 'onmyoji', x: 0.9, z: 0.6, ry: -20, anim: 'idle' }, o);
const three = { mode: 'wide', z: 11.5, ly: 1.5, y: 2.2 };
const two = (a, b) => ({ mode: 'two', on: a, on2: b }), mid = id => ({ mode: 'mid', on: id }), close = id => ({ mode: 'close', on: id });
const CLK = (t, top) => ({ type: 'clock', text: t, top: top || 430 });
module.exports = {
  channel: 'jidai', no: 19,
  speedK: 1.05,
  title: 'もしも平安の陰陽師が\n年越しカウントダウンを\nしたら',
  cast: {
    onmyoji: { name: '陰陽師', color: '#d9c4ff', voice: { voice: 'normal', ht: -5, speed: 1.0 }, model: { hair: { style: 'topknot', color: '#1c1616' }, top: { style: 'kimono', color: '#f6f3ea', color2: '#5a4a9a' }, bottom: '#5a4a9a', acc: ['eboshi'] } },
    manami: { name: 'まなみ', color: '#a8d8ff', voice: { voice: 'bashful', ht: 2, speed: 1.1 }, model: { hair: { style: 'ponytail', color: '#3a2a22' }, top: { style: 'shirt', color: '#6f9fe0' }, bottom: '#3a4a6a' } },
    sora: { name: 'そら', color: '#b6f0a0', voice: { voice: 'happy', ht: -2, speed: 1.15 }, model: { hair: { style: 'spiky', color: '#3a2a22' }, top: { style: 'shirt', color: '#e0703a' }, bottom: '#3a3f55' } },
  },
  a: { shots: [
    { title: true, set: S, actors: [Y({ x: -0.8, ry: 20, anim: 'shock', expr: 'surprised' }), O({ anim: 'raise', item: 'paper' })], cam: two('yui_home', 'onmyoji') },
    { say: ['narr', 'おおみそか。ゆいの家に、友だちが集まった。', 'おおみそか。ゆいのいえに、ともだちが、あつまった。'], telop: '12月31日 夜', set: S, actors: [Y({ anim: 'wave', expr: 'happy' }), M({ anim: 'clap', expr: 'happy' }), SO({ anim: 'cheer', expr: 'happy' })], cam: three, sfx: 'bells' },
    { say: ['manami', 'あと10分で、来年だよ！', 'あと、じゅっぷんで、らいねんだよ！'], set: S, actors: [M({ x: 0, z: 0.7, ry: 0, anim: 'point', expr: 'happy' })], card: CLK('23:50'), cam: mid('manami') },
    { say: ['sora', 'カウントダウンで、ジャンプしてさ、空中で年越ししようぜ！', 'カウントダウンで、ジャンプしてさ、くうちゅうで、としこししようぜ！'], set: S, actors: [SO({ x: 0, z: 0.7, ry: 0, anim: 'hop', expr: 'happy' })], cam: mid('sora') },
    { say: ['yui_home', 'それ、毎年やってるじゃん。', 'それ、まいとし、やってるじゃん。'], set: S, actors: [Y({ x: -0.7, ry: 20, anim: 'armscross', expr: 'happy' }), SO({ x: 0.8, ry: -20, anim: 'flex', expr: 'happy' })], cam: two('yui_home', 'sora'), sfx: 'zukko' },
    { say: { who: 'yui_home', text: '…今年も、もう、終わっちゃうんだな。', inner: true, read: 'ことしも、もう、おわっちゃうんだな。' }, set: S, actors: [Y({ anim: 'sad', expr: 'normal' })], cam: close('yui_home') },
    { say: ['narr', 'その時、テレビから、ふしぎな光が出てきた。', 'そのとき、テレビから、ふしぎなひかりが、でてきた。'], set: S, actors: [Y({ x: -0.6, ry: 50, anim: 'shock', expr: 'surprised' }), M({ x: -1.7, ry: 50, anim: 'shock', expr: 'surprised' })], cam: { mode: 'wide', z: 10, x: 0.8, ly: 1.5 }, flash: true, fx: ['sparkle'], sfx: 'sparkle' },
    { say: ['onmyoji', '騒がしいのう。われは、平安の陰陽師である。', 'さわがしいのう。われは、へいあんの、おんみょうじである。'], set: S, actors: [O({ x: 0, z: 0.7, ry: 0, popIn: 0.2, anim: 'raise', item: 'paper' })], cam: mid('onmyoji'), fx: ['sparkle'], sfx: 'door' },
    { say: ['sora', 'え、だれ！？ コスプレ！？'], set: S, actors: [SO({ x: 0, z: 0.7, ry: 0, anim: 'panic', expr: 'surprised' })], cam: close('sora'), sfx: 'shock' },
    { say: ['onmyoji', 'こすぷれ、とは、なんぞ。', 'こすぷれ、とは、なんぞ。'], set: S, actors: [O({ x: 0, z: 0.7, ry: 0, anim: 'think', expr: 'normal' })], cam: mid('onmyoji') },
    { say: ['onmyoji', '…して、そなたたちは、何を待っておる？', 'して、そなたたちは、なにを、まっておる？'], set: S, actors: [Y({ x: -0.8, ry: 20 }), O({ anim: 'idle' })], cam: two('yui_home', 'onmyoji') },
    { say: ['yui_home', '年が明けるのを、待ってるんです。カウントダウン！', 'としがあけるのを、まってるんです。カウントダウン！'], set: S, actors: [Y({ anim: 'cheer', expr: 'happy' })], cam: mid('yui_home') },
    { say: ['onmyoji', 'ふむ。占いに、出ておる。', 'ふむ。うらないに、でておる。'], set: S, actors: [O({ x: 0, z: 0.7, ry: 0, anim: 'think', item: 'paper' })], cam: mid('onmyoji'), sfx: 'tick' },
    { say: ['onmyoji', '今年は、年が、明けぬ。', 'ことしは、としが、あけぬ。'], set: S, tone: 'red', actors: [O({ x: 0, z: 0.7, ry: 0, anim: 'point', item: 'paper' })], cam: close('onmyoji'), burst: [{ text: '年が\n明けぬ', x: 600, y: 420, w: 330, color: '#9b7ad6' }], shake: true, sfx: 'shock' },
    { say: ['minna', 'え、えっ！？'], set: S, actors: [Y({ anim: 'shock', expr: 'surprised' }), M({ anim: 'shock', expr: 'surprised' }), SO({ anim: 'shock', expr: 'surprised' })], cam: three },
    { say: ['sora', 'なに言ってんの！ ほら、もう、カウントダウン始まるって！', 'なにいってんの！ ほら、もう、カウントダウン、はじまるって！'], set: S, actors: [SO({ x: 0, z: 0.7, ry: 0, anim: 'point', expr: 'happy' })], card: CLK('23:59'), cam: mid('sora'), sfx: 'tick' },
    { say: ['minna', '10、9、8、7…！', 'じゅう、きゅう、はち、なな！'], set: S, actors: [Y({ anim: 'cheer', expr: 'happy' }), M({ anim: 'cheer', expr: 'happy' }), SO({ anim: 'hop', expr: 'happy' })], cam: three, fx: ['sparkle'] },
    { say: ['manami', '…あれ？ 時計、進まない…？', 'あれ？ とけい、すすまない？'], set: S, actors: [M({ x: 0, z: 0.7, ry: 0, anim: 'think', expr: 'surprised' })], card: CLK('23:59'), cam: mid('manami') },
    { say: ['narr', '時計が、止まった。', 'とけいが、とまった。'], set: S, ...STOP, actors: [Y({ anim: 'raise', expr: 'surprised' }), M({ anim: 'cheer', expr: 'happy' }), SO({ anim: 'hop', expr: 'happy' })], card: CLK('23:59', 460), cam: three, flash: true, sfx: 'shock' },
    { say: ['narr', 'しかも、まなみも、そらも、ぴくりとも動かない。', 'しかも、まなみも、そらも、ぴくりとも、うごかない。'], set: S, ...STOP, actors: [M({ x: -0.7, ry: 10, anim: 'raise', expr: 'happy' }), SO({ x: 0.8, ry: -10, anim: 'raise', expr: 'happy' })], cam: two('manami', 'sora') },
    { say: ['yui_home', 'スマホも、止まってる…！ まなみ！ そら！', 'スマホも、とまってる！ まなみ！ そら！'], set: S, ...STOP, actors: [Y({ anim: 'hold', item: 'phone', expr: 'surprised' })], card: { type: 'phone', app: '時計', color: '#9b7ad6', lines: ['23:59', '（動きません）'], hl: 0, top: 330 }, cam: mid('yui_home'), fx: ['sweat'] },
    { say: ['yui_home', 'ど、どうしよう…！？'], set: S, ...STOP, actors: [Y({ anim: 'panic', expr: 'surprised' })], cam: close('yui_home'), sfx: 'drumroll' },
    { end: { big: '年が\n明けない…！？', box: '後編は今夜19時', boxColor: '#ffd43b', small: '予想をコメントで！', read: 'としが、あけない？ 後編は、今夜、しちじ！' }, set: S, ...STOP, actors: [Y({ x: -0.8, ry: 20, anim: 'panic', expr: 'surprised' }), O({ anim: 'raise', item: 'paper' })], cam: two('yui_home', 'onmyoji') },
  ] },
  b: { shots: [
    { title: true, set: S, ...STOP, actors: [Y({ x: -0.8, ry: 20, anim: 'panic', expr: 'surprised' }), O({ anim: 'raise', item: 'paper' })], cam: two('yui_home', 'onmyoji') },
    { say: ['recap', '前回、陰陽師が言った。「今年は、年が明けぬ」。時計は、23時59分で、止まった。', 'ぜんかい、おんみょうじが、いった。ことしは、としが、あけぬ。とけいは、にじゅうさんじ、ごじゅうきゅうふんで、とまった。'], set: S, ...STOP, actors: [Y({ anim: 'panic', expr: 'surprised' }), M({ anim: 'raise', expr: 'happy' }), SO({ anim: 'raise', expr: 'happy' })], card: CLK('23:59', 460), cam: three },
    { say: ['yui_home', '陰陽師さん、おねがい！ 時計を、動かして！', 'おんみょうじさん、おねがい！ とけいを、うごかして！'], set: S, ...STOP, actors: [Y({ x: -0.8, ry: 20, anim: 'bow', expr: 'sad' }), O({ anim: 'idle' })], cam: two('yui_home', 'onmyoji') },
    { say: ['onmyoji', '時を止めたのは、そなたじゃ。', 'ときを、とめたのは、そなたじゃ。'], set: S, ...STOP, actors: [O({ x: 0, z: 0.7, ry: 0, anim: 'point', item: 'paper' })], cam: close('onmyoji'), sfx: 'ding' },
    { say: ['yui_home', 'わ、わたし！？'], set: S, ...STOP, actors: [Y({ anim: 'shock', expr: 'surprised' })], cam: close('yui_home'), burst: [{ text: 'えっ！？', x: 640, y: 440, w: 280, color: '#ff8a1f' }], sfx: 'shock' },
    { say: ['onmyoji', 'そなたの心が、「まだ終わるな」と、言っておる。', 'そなたのこころが、まだ、おわるな、と、いっておる。'], set: S, ...STOP, actors: [O({ x: 0, z: 0.7, ry: 0, anim: 'raise', item: 'paper' })], cam: mid('onmyoji'), fx: ['sparkle'], sfx: 'sparkle' },
    { say: ['yui_home', '今年、楽しかったんです。だから、終わってほしくなくて…。', 'ことし、たのしかったんです。だから、おわってほしくなくて。'], set: S, ...STOP, actors: [Y({ x: -0.8, ry: 20, anim: 'hold2', expr: 'normal' }), O({ anim: 'idle' })], cam: two('yui_home', 'onmyoji') },
    { say: ['onmyoji', 'ならば、問おう。今年のうちに、言い残したことは、ないか？', 'ならば、とおう。ことしのうちに、いいのこしたことは、ないか？'], set: S, ...STOP, actors: [O({ x: 0, z: 0.7, ry: 0, anim: 'chest' })], cam: close('onmyoji') },
    { say: { who: 'yui_home', text: '言い残したこと…。', inner: true, read: 'いいのこしたこと。' }, set: S, ...STOP, actors: [Y({ anim: 'think', expr: 'normal' })], cam: mid('yui_home') },
    { say: ['narr', '落ちこんだ日も、泣いた日も、まなみは、いつも、となりにいた。', 'おちこんだひも、ないたひも、まなみは、いつも、となりにいた。'], telop: '今年の思い出', set: 'square', actors: [Y({ x: -0.7, z: 0.6, ry: 25, anim: 'sad', expr: 'sad' }), M({ x: 0.7, z: 0.6, ry: -25, anim: 'chest', expr: 'happy' })], cam: two('yui_home', 'manami'), fx: ['sparkle'] },
    { say: { who: 'yui_home', text: 'わたし、まなみに、ちゃんと「ありがとう」って、言ってない…。', inner: true, read: 'わたし、まなみに、ちゃんと、ありがとうって、いってない。' }, set: S, ...STOP, actors: [Y({ anim: 'sad', expr: 'sad' })], cam: close('yui_home') },
    { say: ['yui_home', '今年、ずっと、となりにいてくれて、ありがとう。', 'ことし、ずっと、となりにいてくれて、ありがとう。'], set: S, ...STOP, actors: [Y({ anim: 'hold2', expr: 'blush' })], cam: close('yui_home'), fx: ['hearts'], sfx: 'heart' },
    { say: ['narr', 'その瞬間、時計が、動き出した。', 'そのしゅんかん、とけいが、うごきだした。'], set: S, actors: [Y({ anim: 'shock', expr: 'surprised' }), M({ anim: 'cheer', expr: 'happy' }), SO({ anim: 'hop', expr: 'happy' })], card: CLK('23:59', 460), cam: three, flash: true, sfx: 'tick' },
    { say: ['minna', '3、2、1…！', 'さん、に、いち！'], set: S, actors: [Y({ anim: 'cheer', expr: 'happy' }), M({ anim: 'cheer', expr: 'happy' }), SO({ anim: 'hop', expr: 'happy' })], card: CLK('00:00', 460), cam: three, sfx: 'drumroll' },
    { say: ['minna', 'あけまして、おめでとう！'], set: NY, actors: [Y({ anim: 'cheer', expr: 'happy' }), M({ anim: 'cheer', expr: 'happy' }), SO({ anim: 'hop', expr: 'happy' })], cam: three, fx: ['confetti'], sfx: 'tada' },
    { say: ['manami', '…さっきの、聞こえてたよ。', 'さっきの、きこえてたよ。'], set: NY, actors: [Y({ x: -0.7, ry: 25, anim: 'shock', expr: 'blush' }), M({ x: 0.7, z: 0.6, ry: -25, anim: 'idle', expr: 'blush' })], cam: two('yui_home', 'manami') },
    { say: ['manami', 'わたしも、ありがとう。今年も、よろしくね。', 'わたしも、ありがとう。ことしも、よろしくね。'], set: NY, actors: [M({ x: 0, z: 0.7, ry: 0, anim: 'hold2', expr: 'happy' })], cam: close('manami'), fx: ['hearts'], sfx: 'heart' },
    { say: ['sora', 'え、なに？ オレ、空中で止まってたんだけど！？', 'え、なに？ オレ、くうちゅうで、とまってたんだけど！？'], set: NY, actors: [SO({ x: 0, z: 0.7, ry: 0, anim: 'headhold', expr: 'surprised' })], cam: mid('sora'), fx: ['sweat'], sfx: 'zukko' },
    { say: ['onmyoji', 'よき年明けじゃ。では、さらば。', 'よき、としあけじゃ。では、さらば。'], set: NY, actors: [O({ x: 0, z: 0.7, ry: 0, anim: 'wave', item: 'paper', expr: 'happy' })], cam: mid('onmyoji'), fx: ['sparkle'], sfx: 'sparkle' },
    { say: ['yui_home', 'あけおめ、陰陽師さん！', 'あけおめ、おんみょうじさん！'], set: NY, actors: [Y({ anim: 'wave', expr: 'happy' })], cam: mid('yui_home'), fx: ['confetti'] },
    { end: { big: 'コメントで教えて！', box: '今年のうちに\n言っておきたいこと\nある？', pill: 'フォローで毎日2話更新', read: 'コメントで教えて！ 今年のうちに、言っておきたいこと、ある？' }, set: NY, actors: [Y({ anim: 'wave', expr: 'happy' }), M({ anim: 'wave', expr: 'happy' }), SO({ anim: 'cheer', expr: 'happy' })], cam: three },
  ] },
};
