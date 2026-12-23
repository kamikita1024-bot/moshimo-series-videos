// 法律 第21話（正月スペシャル2日目） もしも初夢の内容を正直に報告する法ができたら
const ANA = { id: 'ana', x: 0, z: -1.1, anim: 'idle' }, anaCam = { mode: 'mid', on: 'ana', ly: 1.75 };
const MR = 'ny1_room2', HR = 'room', DR = 'ny1_dream', HI = 'ny1_hinode';
const C = { x: 0, z: 0.9, ry: 0 };
const MI = (o) => Object.assign({ id: 'ny1_mio_pj', ...C, anim: 'hold', item: 'phone' }, o);
const HA = (o) => Object.assign({ id: 'haruto_home', ...C, anim: 'hold', item: 'phone' }, o);
const L = (id, o) => Object.assign({ id, x: -0.8, z: 0.9, ry: 20, anim: 'idle' }, o), Rr = (id, o) => Object.assign({ id, x: 0.8, z: 0.9, ry: -20, anim: 'idle' }, o);
const two = (a, b) => ({ mode: 'two', on: a, on2: b }), mid = id => ({ mode: 'mid', on: id }), close = id => ({ mode: 'close', on: id });
const low = id => ({ mode: 'mid', on: id, ly: 1.85 }), lowP = id => ({ mode: 'mid', on: id, ly: 2.05 });
const NASU = [{ type: 'ny1_nasu', x: 0, z: 0.9 }];
module.exports = {
  channel: 'houritsu', no: 21,
  speedK: 1.05,
  title: 'もしも\n初夢の内容を\n正直に報告する法が\nできたら',
  cast: {
    ny1_mio_pj: { name: 'ミオ', color: '#ffb3c7', voice: { voice: 'normal', ht: 1, speed: 1.1 }, model: { hair: { style: 'long', color: '#5a3a2a' }, top: { style: 'pajama', color: '#f7c6d9' }, bottom: '#f7c6d9' } },
  },
  a: { shots: [
    { title: true, set: MR, actors: [MI({ anim: 'headhold', item: null, expr: 'blush' })], cam: mid('ny1_mio_pj') },
    { say: ['ana', '速報です。初夢の内容を、正直に報告する法ができました。', 'そくほうです。はつゆめのないようを、しょうじきにほうこくする、ほうができました。'], badge: '速報', set: 'news', actors: [ANA], card: { type: 'big', text: '夢に出てきた\n本人に報告', color: '#e0322b', top: 430 }, cam: anaCam, sfx: 'chime' },
    { say: ['ana', '期限は、1月2日の正午。報告しないと、お年玉は半分です。', 'きげんは、いちがつふつかのしょうご。ほうこくしないと、おとしだまは、はんぶんです。'], set: 'news', actors: [{ ...ANA, anim: 'point' }], card: { type: 'big', text: 'やぶったら\nお年玉 半分', color: '#2f6fd6', top: 430 }, cam: anaCam },
    { say: ['ny1_mio_pj', 'え…。初夢って、今朝の、あれ…！？', 'え。はつゆめって、けさの、あれ！？'], set: MR, actors: [MI({ anim: 'shock', item: null, expr: 'surprised' })], cam: close('ny1_mio_pj'), sfx: 'shock' },
    { say: ['narr', '1月2日の朝。ミオは、ベッドの上で固まっていた。', 'いちがつふつかのあさ。ミオは、ベッドのうえで、かたまっていた。'], telop: '1月2日・朝', set: MR, actors: [MI({ x: -0.4, z: 0.3, ry: 15, anim: 'sad', item: null, expr: 'surprised' })], cam: { mode: 'wide', z: 8.5 }, sfx: 'tick' },
    { say: { who: 'ny1_mio_pj', text: 'わたしの初夢…。ハルトが、出てきちゃった…。', inner: true, read: 'わたしのはつゆめ。ハルトが、でてきちゃった。' }, set: MR, actors: [MI({ anim: 'headhold', item: null, expr: 'blush' })], cam: mid('ny1_mio_pj'), fx: ['hearts'] },
    { say: ['narr', '夢の中で、ふたりは、初日の出を見ていた。', 'ゆめのなかで、ふたりは、はつひのでを、みていた。'], set: HI, actors: [L('mio', { expr: 'happy' }), Rr('haruto', { expr: 'happy' })], cam: { mode: 'custom', pos: [0, 2.0, 6.5], look: [0, 1.6, 0] }, fx: ['sparkle'], sfx: 'sparkle' },
    { say: { who: 'ny1_mio_pj', text: 'しかも…、手を、つないでた…。', inner: true, read: 'しかも、てを、つないでた。' }, set: HI, actors: [L('mio', { x: -0.45, ry: 10, anim: 'hold', expr: 'blush' }), Rr('haruto', { x: 0.45, ry: -10, anim: 'hold', expr: 'blush' })], cam: two('mio', 'haruto'), fx: ['hearts'], sfx: 'heart' },
    { say: ['ny1_mio_pj', 'むりむりむり！ これを、本人に報告するの！？', 'むりむりむり！これを、ほんにんに、ほうこくするの！？'], set: MR, actors: [MI({ anim: 'panic', item: null, expr: 'surprised' })], cam: mid('ny1_mio_pj'), shake: true, sfx: 'shock' },
    { say: { who: 'ny1_mio_pj', text: 'でも、お年玉半分は、もっとむり…。', inner: true, read: 'でも、おとしだまはんぶんは、もっとむり。' }, set: MR, actors: [MI({ anim: 'sad', item: null, expr: 'sad' })], cam: mid('ny1_mio_pj'), sfx: 'zukko' },
    { say: ['narr', '正午まで、あと1時間。', 'しょうごまで、あといちじかん。'], set: MR, actors: [MI({ anim: 'think', item: null, expr: 'sad' })], card: { type: 'clock', text: '11:00', top: 470 }, cam: low('ny1_mio_pj'), sfx: 'tick' },
    { say: ['narr', 'ピコン。', 'ピコン。'], set: MR, actors: [MI({ expr: 'surprised' })], card: { type: 'notify', app: '初夢報告', color: '#2fa36b', text: 'カナ：もう出した？ わたしの夢、犬しか出てこなかったから、犬に報告した笑', top: 430, at: 0.2 }, cam: low('ny1_mio_pj'), sfx: [{ name: 'notify', at: 0.2 }], hold: 0.9 },
    { say: { who: 'ny1_mio_pj', text: 'いいなあ、カナ…。犬なら、なんでも言えるじゃん…。', inner: true, read: 'いいなあ、カナ。いぬなら、なんでもいえるじゃん。' }, set: MR, actors: [MI({ anim: 'sad', expr: 'sad' })], cam: mid('ny1_mio_pj'), sfx: 'zukko' },
    { say: { who: 'ny1_mio_pj', text: '正直に…って、どこまで書くの…？', inner: true, read: 'しょうじきにって、どこまでかくの？' }, set: MR, actors: [MI({ anim: 'hold', expr: 'blush' })], card: { type: 'phone', app: '初夢報告', color: '#ff6b9a', lines: ['あて先：ハルト', '夢の内容：', 'いっしょに初日の出を見て…'], hl: 2, top: 380 }, cam: lowP('ny1_mio_pj') },
    { say: ['narr', '書いては消して、書いては消して。', 'かいてはけして、かいてはけして。'], set: MR, actors: [MI({ anim: 'headhold', item: 'phone', expr: 'blush' })], card: { type: 'phone', app: '初夢報告', color: '#ff6b9a', lines: ['あて先：ハルト', '夢の内容：', '（ぜんぶ消した）'], hl: 2, top: 380 }, cam: lowP('ny1_mio_pj'), sfx: [{ name: 'pop', at: 0.3 }, { name: 'pop', at: 1.0 }, { name: 'pop', at: 1.7 }] },
    { say: ['narr', '正午まで、あと10分。', 'しょうごまで、あとじゅっぷん。'], set: MR, actors: [MI({ anim: 'panic', item: null, expr: 'surprised' })], card: { type: 'clock', text: '11:50', top: 470 }, cam: low('ny1_mio_pj'), tone: 'red', sfx: 'tick' },
    { say: ['ny1_mio_pj', '…よし。もう、送るしかない…！', 'よし。もう、おくるしかない！'], set: MR, actors: [MI({ anim: 'fist', expr: 'angry' })], cam: close('ny1_mio_pj'), fx: ['sparkle'] },
    { say: ['narr', 'そのとき。', 'そのとき。'], set: MR, actors: [MI({ expr: 'surprised' })], card: { type: 'notify', app: '初夢報告', color: '#ff6b3d', text: 'ハルトから、初夢報告が届きました', top: 430, at: 0.2 }, cam: low('ny1_mio_pj'), sfx: [{ name: 'notify', at: 0.2 }], hold: 0.8 },
    { say: ['ny1_mio_pj', 'え…、ハルトから…！？', 'え、ハルトから！？'], set: MR, actors: [MI({ anim: 'shock', expr: 'surprised' })], cam: close('ny1_mio_pj'), sfx: 'shock' },
    { say: ['ny1_mio_pj', 'わたしが…、ハルトの夢に…！？', 'わたしが、ハルトのゆめに！？'], set: MR, actors: [MI({ anim: 'hold', expr: 'blush' })], card: { type: 'phone', app: '初夢報告', color: '#ff6b3d', lines: ['報告者：ハルト', '夢に出た人：ミオ', '（つづきを読む）'], hl: 1, top: 380 }, cam: lowP('ny1_mio_pj'), fx: ['hearts'], sfx: 'heart' },
    { say: { who: 'haruto_home', text: '…ミオ、ごめんな。正直に書くしか、あらへんかってん…。', inner: true, read: 'ミオ、ごめんな。しょうじきにかくしか、あらへんかってん。' }, set: HR, actors: [HA({ anim: 'sad', expr: 'sad' })], cam: mid('haruto_home') },
    { say: ['narr', 'ハルトの夢に、ミオが出ていた。いったい、どんな夢…？', 'ハルトのゆめに、ミオがでていた。いったい、どんなゆめ？'], set: MR, actors: [MI({ anim: 'hold', expr: 'blush' })], cam: mid('ny1_mio_pj'), sfx: 'drumroll' },
    { end: { big: 'ハルトの夢に出た\nミオは…！？', box: '後編は今夜19時', boxColor: '#ffd43b', small: '予想をコメントで！', read: 'ハルトのゆめにでたミオは？ 後編は、今夜、しちじ！' }, set: MR, tone: 'red', actors: [MI({ anim: 'shock', expr: 'blush' })], cam: mid('ny1_mio_pj') },
  ] },
  b: { shots: [
    { title: true, set: DR, props: NASU, actors: [{ id: 'ny1_mio_pj', ...C, anim: 'idle', expr: 'angry' }], cam: { mode: 'mid', on: 'ny1_mio_pj', ly: 1.6 } },
    { say: ['recap', '前回、初夢にハルトが出てきたミオ。そこへ、ハルトから初夢報告が届いた。', 'ぜんかい、はつゆめにハルトがでてきたミオ。そこへ、ハルトから、はつゆめほうこくがとどいた。'], set: MR, actors: [MI({ anim: 'hold', expr: 'blush' })], card: { type: 'notify', app: '初夢報告', color: '#ff6b3d', text: 'ハルトから、初夢報告が届きました', top: 430 }, cam: low('ny1_mio_pj') },
    { say: { who: 'ny1_mio_pj', text: '…開くよ。開くからね…。', inner: true, read: 'ひらくよ。ひらくからね。' }, set: MR, actors: [MI({ anim: 'hold', expr: 'blush' })], cam: close('ny1_mio_pj'), sfx: 'drumroll' },
    { say: ['narr', 'ハルトの初夢は、こうだった。', 'ハルトのはつゆめは、こうだった。'], set: DR, actors: [], cam: { mode: 'custom', pos: [0.6, 2.2, 7.5], look: [0, 2.4, -6] }, fx: ['sparkle'], sfx: 'sparkle' },
    { say: ['haruto_home', '見えた！ 一富士！', 'みえた！いちふじ！'], set: DR, actors: [{ id: 'haruto_home', x: -0.2, z: 1.0, ry: 25, anim: 'point', expr: 'happy' }], cam: { mode: 'custom', pos: [0.7, 1.9, 6.8], look: [0.3, 2.2, -4] }, burst: [{ text: '一富士', x: 640, y: 440, w: 300 }], sfx: 'pop' },
    { say: ['haruto_home', '二鷹！', 'にたか！'], set: DR, props: [{ type: 'ny1_taka', x: 0.9, y: 3.2, z: -1, s: 1.3, bob: 1 }], actors: [{ id: 'haruto_home', x: -0.4, z: 1.0, ry: 25, anim: 'cheer', expr: 'happy' }], cam: { mode: 'custom', pos: [0, 2.3, 6.5], look: [0, 2.3, -1] }, burst: [{ text: 'バサッ', x: 620, y: 420, w: 280 }], sfx: 'whoosh' },
    { say: ['haruto_home', 'そして…、三、なすび！', 'そして、さん、なすび！'], set: DR, actors: [{ id: 'haruto_home', ...C, anim: 'raise', expr: 'happy' }], cam: mid('haruto_home'), sfx: 'drumroll' },
    { say: ['ny1_mio_pj', '…なすびです。', 'なすびです。'], set: DR, props: NASU, actors: [{ id: 'ny1_mio_pj', ...C, anim: 'idle', expr: 'normal' }], card: { type: 'big', text: 'なすび役：ミオ', color: '#7a3aa8', top: 400 }, cam: { mode: 'mid', on: 'ny1_mio_pj', ly: 1.6 }, flash: true, sfx: 'pop', hold: 0.6 },
    { say: ['haruto_home', 'そろった！ 最高の初夢や！', 'そろった！さいこうのはつゆめや！'], set: DR, props: [{ type: 'ny1_nasu', x: 0.8, z: 0.9 }], actors: [L('haruto_home', { anim: 'cheer', expr: 'happy' }), Rr('ny1_mio_pj', { ry: 0, expr: 'sad' })], cam: two('haruto_home', 'ny1_mio_pj'), fx: ['confetti'], sfx: 'tada' },
    { say: ['ny1_mio_pj', 'なんで、なすびなの！', 'なんで、なすびなの！'], set: MR, actors: [MI({ anim: 'fist', expr: 'angry' })], cam: close('ny1_mio_pj'), shake: true, burst: [{ text: 'なんで！？', x: 640, y: 430, w: 300, color: '#b57bff' }], sfx: 'boom' },
    { say: ['narr', 'ミオは、すぐに電話した。', 'ミオは、すぐにでんわした。'], set: MR, actors: [MI({ anim: 'hold', expr: 'angry' })], cam: mid('ny1_mio_pj'), sfx: 'notify' },
    { say: ['haruto_home', 'ちゃうねん！ なすびが、いちばん大事やねん！', 'ちゃうねん！なすびが、いちばんだいじやねん！'], set: HR, actors: [HA({ anim: 'panic', item: null, expr: 'surprised' })], cam: mid('haruto_home'), fx: ['sweat'] },
    { say: ['ny1_mio_pj', '富士山とタカは、かっこいいのに！ わたしだけ、野菜じゃん！', 'ふじさんとタカは、かっこいいのに！わたしだけ、やさいじゃん！'], set: MR, actors: [MI({ anim: 'point', item: null, expr: 'angry' })], cam: mid('ny1_mio_pj') },
    { say: ['haruto_home', '一富士、二鷹、三なすび。三つそろわな、最高の初夢にならへんねん。', 'いちふじ、にたか、さんなすび。みっつそろわな、さいこうのはつゆめに、ならへんねん。'], set: HR, actors: [HA({ anim: 'think' })], card: { type: 'big', text: '一富士 二鷹\n三なすび', color: '#7a3aa8', top: 400 }, cam: low('haruto_home') },
    { say: ['haruto_home', '…ミオがおらんかったら、そろわへんかったんや。', 'ミオがおらんかったら、そろわへんかったんや。'], set: HR, actors: [HA({ expr: 'blush' })], cam: close('haruto_home'), fx: ['hearts'], sfx: 'heart' },
    { say: { who: 'ny1_mio_pj', text: '…え。それって…。', inner: true, read: 'え。それって。' }, set: MR, actors: [MI({ expr: 'blush' })], cam: close('ny1_mio_pj'), fx: ['hearts'] },
    { say: ['ny1_mio_pj', '…まあ、なすびでも、いっか。', 'まあ、なすびでも、いっか。'], set: MR, actors: [MI({ anim: 'hold', expr: 'happy' })], cam: mid('ny1_mio_pj') },
    { say: ['haruto_home', 'なすびのミオ、ちょっと、かわいかったで。', 'なすびのミオ、ちょっと、かわいかったで。'], set: HR, actors: [HA({ anim: 'chest', expr: 'happy' })], cam: mid('haruto_home') },
    { say: ['ny1_mio_pj', 'う、うるさい！', 'う、うるさい！'], set: MR, actors: [MI({ anim: 'fist', expr: 'blush' })], cam: close('ny1_mio_pj'), fx: ['hearts'] },
    { say: ['haruto_home', 'で、ミオの初夢は？ オレ、出てたんやろ？', 'で、ミオのはつゆめは？オレ、でてたんやろ？'], set: HR, actors: [HA({ anim: 'hold', expr: 'happy' })], cam: mid('haruto_home') },
    { say: ['ny1_mio_pj', 'ハルトは…、いっしょに、初日の出を見てた。', 'ハルトは、いっしょに、はつひのでをみてた。'], set: HI, actors: [L('mio', { x: -0.45, ry: 10, anim: 'hold', expr: 'blush' }), Rr('haruto', { x: 0.45, ry: -10, anim: 'hold', expr: 'blush' })], cam: two('mio', 'haruto'), fx: ['sparkle'], sfx: 'sparkle' },
    { say: ['haruto_home', 'え、オレだけ人間やん！ ずるいわ！', 'え、オレだけにんげんやん！ずるいわ！'], set: HR, actors: [HA({ anim: 'headhold', item: null, expr: 'surprised' })], cam: mid('haruto_home'), shake: true, sfx: 'zukko' },
    { say: ['ny1_mio_pj', 'ふふ。来年は、ハルトが、なすびね。', 'ふふ。らいねんは、ハルトが、なすびね。'], set: MR, actors: [MI({ anim: 'hold', expr: 'happy' })], cam: close('ny1_mio_pj'), fx: ['hearts'], sfx: 'heart' },
    { say: ['ana', '続報です。全国のなすび役の人から、苦情が届いています。', 'ぞくほうです。ぜんこくのなすびやくのひとから、くじょうがとどいています。'], badge: '続報', set: 'news', actors: [{ ...ANA, expr: 'happy' }], card: { type: 'big', text: 'なすび役\n苦情 殺到', color: '#7a3aa8', top: 430 }, cam: anaCam, sfx: 'chime' },
    { end: { big: 'コメントで教えて！', box: '今年の初夢\nどんな夢だった？', pill: 'フォローで毎日2話更新', read: 'コメントで教えて！ ことしのはつゆめ、どんなゆめだった？' }, set: DR, props: [{ type: 'ny1_nasu', x: 0.8, z: 0.9 }], actors: [L('haruto_home', { anim: 'wave', expr: 'happy' }), Rr('ny1_mio_pj', { ry: 0, anim: 'idle', expr: 'happy' })], cam: two('haruto_home', 'ny1_mio_pj') },
  ] },
};
