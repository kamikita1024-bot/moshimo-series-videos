// 法律 第20話（正月スペシャル1日目） もしもお年玉は「今年の目標」を言わないともらえない法ができたら
const ANA = { id: 'ana', x: 0, z: -1.1, anim: 'idle' }, anaCam = { mode: 'mid', on: 'ana', ly: 1.75 };
const S = 'ny2_living', C = { x: 0, z: 0.9, ry: 0 };
const H = (o) => Object.assign({ id: 'haruto_home', x: -0.8, z: 0.9, ry: 20, anim: 'idle' }, o);
const B = (o) => Object.assign({ id: 'ny2_baa', x: 0.8, z: 0.9, ry: -20, anim: 'idle' }, o);
const K1 = (o) => Object.assign({ id: 'ny2_sora', x: -0.5, z: 1.2, ry: 15, anim: 'idle' }, o);
const K2 = (o) => Object.assign({ id: 'ny2_hina', x: 0.5, z: 1.2, ry: -15, anim: 'idle' }, o);
const two = (a, b) => ({ mode: 'two', on: a, on2: b }), mid = id => ({ mode: 'mid', on: id }), close = id => ({ mode: 'close', on: id });
const BUZ = [{ text: 'ブブーッ', x: 620, y: 400, w: 340, color: '#ff5a5a' }];
module.exports = {
  channel: 'houritsu', no: 20,
  speedK: 1.05,
  title: 'もしも\nお年玉は「今年の目標」を\n言わないともらえない法が\nできたら',
  cast: {
    ny2_baa: { name: 'ばあちゃん', color: '#ffd1e0', voice: { voice: 'normal', ht: -1, speed: 1.0 }, model: { hair: { style: 'bun', color: '#d6d6d6' }, top: { style: 'kimono', color: '#8a6aa8', color2: '#f3ead6' }, bottom: '#8a6aa8', acc: ['glasses'], scale: 0.9 } },
    ny2_sora: { name: 'ソラ（いとこ）', color: '#b6f0a0', voice: { voice: 'happy', ht: 4, speed: 1.12 }, model: { hair: { style: 'short', color: '#2b2633' }, top: { style: 'shirt', color: '#5fbf7a' }, bottom: '#384060', scale: 0.74 } },
    ny2_hina: { name: 'ヒナ（いとこ）', color: '#ffc4a0', voice: { voice: 'happy', ht: 5, speed: 1.12 }, model: { hair: { style: 'ponytail', color: '#4a3328' }, top: { style: 'shirt', color: '#ff9fb0' }, bottom: '#5a6a8a', scale: 0.7 } },
  },
  a: { shots: [
    { title: true, set: S, actors: [H({ anim: 'headhold', expr: 'surprised' }), B({ anim: 'hold', item: 'envelope', expr: 'happy' })], cam: two('haruto_home', 'ny2_baa') },
    { say: ['ana', '速報です。お年玉は、「今年の目標」を言わないと、もらえません。', 'そくほうです。おとしだまは、ことしのもくひょうを いわないと、もらえません。'], badge: '速報', set: 'news', actors: [ANA], card: { type: 'big', text: '目標なしは\nお年玉0円', color: '#e0322b', top: 430 }, cam: anaCam, sfx: 'chime' },
    { say: ['narr', '元日。親せきが、ばあちゃんの家に集まった。', 'がんじつ。しんせきが、ばあちゃんのいえに あつまった。'], telop: '元日・ばあちゃんの家', set: S, actors: [H({ x: -1.3, anim: 'wave', expr: 'happy' }), B({ x: 1.3, anim: 'wave', expr: 'happy' }), K1({ x: -0.3, z: 0.4 }), K2({ x: 0.4, z: 0.4 })], cam: { mode: 'wide', z: 9 }, sfx: 'bells' },
    { say: ['haruto_home', 'お年玉や〜！ 今年は、なんぼやろな〜。', 'おとしだまや！ ことしは なんぼやろな。'], set: S, actors: [H({ ...C, anim: 'cheer', expr: 'happy' })], cam: mid('haruto_home'), fx: ['sparkle'] },
    { say: ['ny2_baa', 'はいはい。でも今年は、目標を言うてからやで。', 'はいはい。でもことしは、もくひょうを いうてからやで。'], set: S, actors: [H({ expr: 'surprised' }), B({ anim: 'point', expr: 'happy' })], cam: two('haruto_home', 'ny2_baa') },
    { say: { who: 'haruto_home', text: '目標…？ そんなん、急に言われても…。', inner: true, read: 'もくひょう？ そんなん きゅうに いわれても。' }, set: S, actors: [H({ ...C, anim: 'think', expr: 'normal' })], cam: close('haruto_home'), fx: ['sweat'] },
    { say: ['ny2_sora', 'はい！ 算数のテストで、100点とります！', 'はい！ さんすうのテストで ひゃくてん とります！'], set: S, actors: [K1({ ...C, anim: 'raise', expr: 'happy' })], cam: mid('ny2_sora') },
    { say: ['ny2_baa', 'まあ、えらいねえ。'], set: S, actors: [K1({ x: -0.6, z: 1.0, ry: 30, anim: 'hold', item: 'envelope', expr: 'happy' }), B({ x: 0.7, z: 0.9, anim: 'clap', expr: 'happy' })], cam: two('ny2_sora', 'ny2_baa'), burst: [{ text: '合格！', x: 640, y: 420, w: 280, color: '#5ee07a' }], sfx: 'ding' },
    { say: ['ny2_hina', 'わたしは、なわとび毎日100回！', 'わたしは、なわとび まいにち ひゃっかい！'], set: S, actors: [K1({ x: -0.5, z: 1.0, anim: 'hold', item: 'envelope', expr: 'happy' }), K2({ x: 0.5, z: 1.0, anim: 'hop', expr: 'happy' })], cam: { ...two('ny2_sora', 'ny2_hina'), zoom: 1.5 }, sfx: 'ding' },
    { say: { who: 'haruto_home', text: '小学生、りっぱすぎるやろ…！', inner: true, read: 'しょうがくせい、りっぱすぎるやろ！' }, set: S, actors: [H({ ...C, anim: 'shock', expr: 'surprised' })], cam: close('haruto_home'), sfx: 'shock' },
    { say: ['ny2_baa', 'さあ、次は、ハルトの番やで。'], set: S, actors: [H({ expr: 'surprised' }), B({ anim: 'point', expr: 'happy' }), K1({ x: -0.3, z: 0.2, ry: -10 }), K2({ x: 0.4, z: 0.2, ry: -10 })], cam: { mode: 'wide', z: 8 } },
    { say: ['haruto_home', 'え、えーと…。えーと…。'], set: S, actors: [H({ ...C, anim: 'headhold', expr: 'surprised' })], cam: mid('haruto_home'), fx: ['sweat'], sfx: 'drumroll' },
    { say: ['haruto_home', '…とくに、なし。'], set: S, actors: [H({ ...C, anim: 'idle', expr: 'normal' })], cam: close('haruto_home') },
    { say: ['narr', '目標なしは、お年玉、0円です。', 'もくひょうなしは、おとしだま、ゼロえんです。'], set: S, actors: [H({ ...C, anim: 'shock', expr: 'surprised' })], card: { type: 'big', text: '0円', color: '#e0322b', top: 430 }, cam: mid('haruto_home'), burst: BUZ, sfx: 'buzzer' },
    { say: ['haruto_home', 'ゼロ円！？ ちょ、待ってや！', 'ゼロえん！？ ちょ、まってや！'], set: S, actors: [H({ ...C, anim: 'panic', expr: 'surprised' })], cam: mid('haruto_home'), shake: true },
    { say: ['ny2_sora', 'ハルトにいちゃん、目標ないの？ かっこわる〜。', 'ハルトにいちゃん、もくひょうないの？ かっこわる。'], set: S, actors: [K1({ ...C, anim: 'point', expr: 'happy' })], cam: mid('ny2_sora') },
    { say: ['haruto_home', 'う、うっさいわ！ あるわ、目標ぐらい！', 'う、うっさいわ！ あるわ もくひょうぐらい！'], set: S, actors: [H({ ...C, anim: 'fist', expr: 'angry' })], cam: mid('haruto_home') },
    { say: ['haruto_home', 'えーと…そう！ 毎朝、早起きする！', 'えーと、そう！ まいあさ はやおきする！'], set: S, actors: [H({ ...C, anim: 'chest', expr: 'happy' })], cam: mid('haruto_home'), fx: ['sweat'] },
    { say: ['ny2_baa', 'ハルト、それ、去年も言うてたで。', 'ハルト、それ きょねんも いうてたで。'], set: S, actors: [B({ ...C, anim: 'armscross', expr: 'normal' })], cam: mid('ny2_baa'), sfx: 'zukko' },
    { say: ['haruto_home', 'なんで、覚えてんねん…！', 'なんで、おぼえてんねん！'], set: S, actors: [H({ ...C, anim: 'headhold', expr: 'surprised' })], cam: close('haruto_home') },
    { say: ['ny2_baa', '…ハルト。ほんまの目標は、なんや？', 'ハルト。ほんまのもくひょうは、なんや？'], set: S, actors: [B({ ...C, anim: 'idle', expr: 'happy' })], cam: close('ny2_baa'), sfx: 'heart' },
    { say: { who: 'haruto_home', text: 'そんなん、はずかしくて、言えるわけないやん…。', inner: true, read: 'そんなん、はずかしくて いえるわけないやん。' }, set: S, actors: [H({ ...C, anim: 'sad', expr: 'blush' })], cam: close('haruto_home') },
    { end: { big: 'ハルトの\n本当の目標は…？', box: '後編は今夜19時', boxColor: '#ffd43b', small: '予想をコメントで！', read: 'ハルトの、ほんとうの、もくひょうは？ 後編は、今夜、しちじ！' }, set: S, actors: [H({ x: -0.5, ry: 30, anim: 'sad', expr: 'blush' }), B({ x: 0.5, ry: -30, expr: 'happy' })], cam: two('haruto_home', 'ny2_baa') },
  ] },
  b: { shots: [
    { title: true, set: S, actors: [H({ anim: 'sad', expr: 'blush' }), B({ expr: 'happy' })], cam: two('haruto_home', 'ny2_baa') },
    { say: ['recap', '前回、目標「とくになし」で、お年玉0円になったハルト。ばあちゃんが、本当の目標を聞いた。', 'ぜんかい、もくひょう とくになしで、おとしだま ゼロえんになったハルト。ばあちゃんが、ほんとうのもくひょうを きいた。'], set: S, actors: [H({ x: -0.5, ry: 30, anim: 'sad', expr: 'blush' }), B({ x: 0.5, ry: -30, expr: 'happy' })], cam: two('haruto_home', 'ny2_baa') },
    { say: ['haruto_home', 'ほ、ほんまの目標って…なんのことや。', 'ほ、ほんまのもくひょうって、なんのことや。'], set: S, actors: [H({ ...C, anim: 'armscross', expr: 'blush' })], cam: mid('haruto_home'), fx: ['sweat'] },
    { say: ['ny2_baa', 'この冬、ずっとバイトしてたやろ？', 'このふゆ、ずっと バイトしてたやろ？'], set: S, actors: [B({ ...C, anim: 'point', expr: 'happy' })], cam: mid('ny2_baa') },
    { say: ['ny2_sora', 'え、ハルトにいちゃん、バイトしてるの！？'], set: S, actors: [K1({ ...C, anim: 'shock', expr: 'surprised' })], cam: mid('ny2_sora'), sfx: 'shock' },
    { say: { who: 'haruto_home', text: 'バレてる…。でも、理由だけは、ぜったい言われへん…。', inner: true, read: 'バレてる。でも りゆうだけは、ぜったい いわれへん。' }, set: S, actors: [H({ ...C, anim: 'headhold', expr: 'blush' })], cam: close('haruto_home') },
    { say: ['ana', '続報です。目標は、小声でもOKです。', 'ぞくほうです。もくひょうは、こごえでも オーケーです。'], badge: '続報', set: 'news', actors: [ANA], card: { type: 'big', text: '小声でも\nOK', color: '#2f8f4f', top: 430 }, cam: anaCam, sfx: 'chime' },
    { say: ['haruto_home', '…小声で、ええんやな。', 'こごえで、ええんやな。'], set: S, actors: [H({ ...C, anim: 'think', expr: 'normal' })], cam: close('haruto_home') },
    { say: ['haruto_home', '…バイト代で、ばあちゃんに、お年玉、あげること。', 'バイトだいで、ばあちゃんに おとしだま あげること。'], set: S, actors: [H({ x: -0.35, ry: 60, anim: 'lean', expr: 'blush' }), B({ x: 0.45, ry: -20, expr: 'normal' })], cam: two('haruto_home', 'ny2_baa'), telop: '（小声）', fx: ['hearts'] },
    { say: ['ny2_baa', '…え？ ばあちゃんに…？'], set: S, actors: [B({ ...C, anim: 'shock', expr: 'surprised' })], cam: close('ny2_baa'), sfx: 'shock' },
    { say: ['haruto_home', 'いっつも、もらってばっかりやから！ 今年は、オレの番や！', 'いっつも もらってばっかりやから！ ことしは オレのばんや！'], set: S, actors: [H({ ...C, anim: 'fist', expr: 'blush' })], cam: mid('haruto_home') },
    { say: ['haruto_home', '…ほんまは、もう、用意してんねん。はい。', 'ほんまは もう よういしてんねん。はい。'], set: S, actors: [H({ x: -0.5, ry: 35, anim: 'hold2', item: 'envelope', expr: 'blush' }), B({ x: 0.5, ry: -35, expr: 'surprised' })], card: { type: 'big', text: 'ばあちゃんへ', color: '#c0392b', top: 430 }, cam: two('haruto_home', 'ny2_baa'), sfx: 'sparkle' },
    { say: ['ny2_sora', '目標、もう、かなってるじゃん！', 'もくひょう、もう、かなってるじゃん！'], set: S, actors: [K1({ x: -0.5, ...{ z: 1.0 }, anim: 'cheer', expr: 'happy' }), K2({ x: 0.5, z: 1.0, anim: 'clap', expr: 'happy' })], cam: two('ny2_sora', 'ny2_hina') },
    { say: ['narr', 'ばあちゃんは、泣きながら、笑った。', 'ばあちゃんは、なきながら、わらった。'], set: S, actors: [B({ ...C, anim: 'hold2', item: 'envelope', expr: 'sad', then: { at: 1.2, expr: 'happy' } })], cam: close('ny2_baa'), fx: ['sparkle'] },
    { say: ['ny2_baa', '長生き、するもんやねえ…。', 'ながいき、するもんやねえ。'], set: S, actors: [B({ ...C, anim: 'hold2', item: 'envelope', expr: 'happy' })], cam: mid('ny2_baa'), fx: ['hearts'], sfx: 'heart' },
    { say: ['ny2_baa', 'ばあちゃんの目標は…これ、一生とっとく。', 'ばあちゃんのもくひょうは、これ、いっしょう とっとく。'], set: S, actors: [B({ ...C, anim: 'chest', item: 'envelope', expr: 'happy' })], cam: mid('ny2_baa') },
    { say: ['haruto_home', 'いや、使うてや！ おいしいもん、食べてや！', 'いや、つこうてや！ おいしいもん たべてや！'], set: S, actors: [H({ ...C, anim: 'panic', expr: 'surprised' })], cam: mid('haruto_home'), sfx: 'zukko' },
    { say: ['ny2_baa', 'はい、ハルトの分。目標、合格やで。', 'はい、ハルトのぶん。もくひょう ごうかくやで。'], set: S, actors: [H({ x: -0.5, ry: 35, expr: 'surprised' }), B({ x: 0.5, ry: -35, anim: 'hold', item: 'envelope', expr: 'happy' })], cam: two('haruto_home', 'ny2_baa'), burst: [{ text: '合格！', x: 640, y: 400, w: 280, color: '#5ee07a' }], sfx: 'ding' },
    { say: ['haruto_home', '…おおきに、ばあちゃん。'], set: S, actors: [H({ ...C, anim: 'hold', item: 'envelope', expr: 'blush' })], cam: close('haruto_home'), fx: ['hearts'] },
    { say: ['ny2_hina', 'わたしも、大きくなったら、あげる！', 'わたしも おおきくなったら、あげる！'], set: S, actors: [H({ x: -1.3, anim: 'clap', expr: 'happy' }), B({ x: 1.3, anim: 'clap', expr: 'happy' }), K1({ x: -0.4, z: 1.1, anim: 'cheer', expr: 'happy' }), K2({ x: 0.4, z: 1.1, anim: 'cheer', expr: 'happy' })], cam: { mode: 'wide', z: 8.5 }, fx: ['confetti'], sfx: 'tada' },
    { say: ['ana', '続報です。わたしの目標は、早起きです。…去年もです。', 'ぞくほうです。わたしのもくひょうは はやおきです。きょねんもです。'], badge: '続報', set: 'news', actors: [{ ...ANA, anim: 'chest', expr: 'happy' }], cam: anaCam, sfx: 'chime' },
    { end: { big: 'コメントで教えて！', box: '今年の目標\n1つ教えて', pill: 'フォローで毎日2話更新', read: 'コメントで教えて！ 今年の目標、1つ教えて！' }, set: S, actors: [H({ anim: 'wave', item: 'envelope', expr: 'happy' }), B({ anim: 'wave', expr: 'happy' })], cam: two('haruto_home', 'ny2_baa') },
  ] },
};
