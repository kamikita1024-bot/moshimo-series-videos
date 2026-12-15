// 法律 第4話 もしもお世辞禁止法ができたら
const ANA = { id: 'ana', x: 0, z: -1.1, anim: 'idle' };
const anaCam = { mode: 'mid', on: 'ana', ly: 1.75 };
const H = (o) => Object.assign({ id: 'haruto', x: -0.8, z: 0.8, ry: 30, anim: 'idle' }, o);
const M = (o) => Object.assign({ id: 'mio_short', x: 0.8, z: 0.8, ry: -30, anim: 'idle' }, o);
module.exports = {
  channel: 'houritsu', no: 4,
  title: 'もしも\nお世辞禁止法が\nできたら',
  a: { shots: [
    { title: true, set: 'classroom', actors: [H({}), M({ expr: 'blush' })], cam: { mode: 'wide', z: 9 } },
    { say: ['ana', '速報です。今日から、お世辞禁止法が始まりました。'], badge: '速報', set: 'news', actors: [ANA], cam: anaCam, sfx: 'chime' },
    { say: ['ana', '思っていないほめ言葉を言うと、違法です。'], set: 'news', actors: [ANA], card: { type: 'big', text: '本音しか\n言えません', color: '#e0322b', top: 470 }, cam: anaCam },
    { say: ['tenin', 'その服、正直びみょうです。'], set: 'shop', actors: [{ id: 'tenin', x: -0.8, z: 0.6, ry: 30, anim: 'point', expr: 'normal' }, { id: 'kyaku', x: 0.8, z: 0.6, ry: -30, anim: 'shock', expr: 'surprised' }], cam: { mode: 'two', on: 'tenin', on2: 'kyaku' }, burst: [{ text: 'ガーン', x: 660, y: 440, w: 300, color: '#7a8cff', at: 1.2 }], sfx: [{ name: 'shock', at: 1.2 }] },
    { say: ['haruto', '本音しか言えへんのか…まあ、オレには関係ないやろ。'], set: 'morning', actors: [{ id: 'haruto', from: [-2.5, 1], to: [0.2, 1], ry: 70, anim: 'walk', arrive: 'idle', expr: 'happy' }], cam: { mode: 'full', on: 'haruto' } },
    { dur: 2.2, set: 'classroom', actors: [M({ from: [3.5, 0.8], to: [0.8, 0.8], ry: -90, anim: 'walk', arrive: 'idle', turnTo: -30, turnAt: 1.4, expr: 'blush' }), H({ expr: 'surprised' })], cam: { mode: 'wide', z: 9 }, sfx: 'door' },
    { say: ['mio_short', 'ハルくん、おはよう。…髪、切ったんだけど、どうかな？'], set: 'classroom', actors: [M({ x: 0.3, ry: 0, expr: 'blush' })], cam: { mode: 'mid', on: 'mio_short' }, fx: ['hearts'] },
    { say: { who: 'haruto', text: '正直…前の長い髪のほうが、好きやった…', inner: true, voice: { voice: 'sad' } }, set: 'classroom', actors: [H({ x: 0, ry: 0, anim: 'think', expr: 'sad' })], cam: { mode: 'close', on: 'haruto' } },
    { say: ['narr', 'お世辞を言えば違法。でも本音を言えば、ミオが傷つくかもしれない。'], set: 'classroom', actors: [H({ expr: 'surprised' }), M({ expr: 'blush' })], cam: { mode: 'two', on: 'haruto', on2: 'mio_short' }, fx: ['sweat'] },
    { dur: 2.0, set: 'classroom', actors: [M({ x: 0.3, ry: 0, expr: 'blush' })], cam: { mode: 'close', on: 'mio_short' }, burst: [{ text: 'ドキドキ', x: 640, y: 440, w: 320, color: '#ff7aa8' }], sfx: 'heart' },
    { end: { big: 'ハルトは\nなんて答える…？', box: '後編は明日の朝6時', boxColor: '#ffd43b', small: '予想をコメントで！', read: 'ハルトは、なんて答える？ 後編は、明日の朝6時！' }, set: 'classroom', tone: 'red', actors: [H({ expr: 'surprised' }), M({ expr: 'blush' })], cam: { mode: 'two', on: 'haruto', on2: 'mio_short' } },
  ] },
  b: { shots: [
    { title: true, set: 'classroom', actors: [H({}), M({ expr: 'blush' })], cam: { mode: 'wide', z: 9 } },
    { say: ['recap', '前回、お世辞禁止法の日。髪を切ったミオに「どうかな？」と聞かれたハルト。'], set: 'classroom', actors: [H({ expr: 'surprised' }), M({ expr: 'blush' })], cam: { mode: 'two', on: 'haruto', on2: 'mio_short' } },
    { say: { who: 'haruto', text: 'ウソはあかん。でも、本音の中にも…ええとこはあるはずや。', inner: true }, set: 'classroom', actors: [H({ x: 0, ry: 0, anim: 'think', expr: 'normal' })], cam: { mode: 'close', on: 'haruto' } },
    { say: ['haruto', '長い髪も好きやった。それは、ほんまや。'], set: 'classroom', actors: [H({}), M({ expr: 'sad' })], cam: { mode: 'two', on: 'haruto', on2: 'mio_short' } },
    { say: ['haruto', 'でも、短いと…顔がよう見えて、笑ってるのがすぐ分かる。'], set: 'classroom', actors: [H({ x: 0, ry: 0, expr: 'blush' })], cam: { mode: 'mid', on: 'haruto' } },
    { say: ['mio_short', '…それって、ほめてる？'], set: 'classroom', actors: [M({ x: 0.3, ry: 0, expr: 'surprised' })], cam: { mode: 'mid', on: 'mio_short' } },
    { say: ['haruto', '本音しか言えへん日やで。'], set: 'classroom', actors: [H({ x: 0, ry: 0, anim: 'chest', expr: 'happy' })], cam: { mode: 'close', on: 'haruto' }, burst: [{ text: 'キラーン', x: 650, y: 440, w: 300 }], fx: ['sparkle'] },
    { say: ['mio_short', '…ありがと。'], set: 'classroom', actors: [M({ x: 0.3, ry: 0, expr: 'happy' })], cam: { mode: 'close', on: 'mio_short' }, fx: ['hearts'], sfx: 'heart' },
    { say: ['narr', '本音でも、いいところを探せば、やさしく伝えられる。'], set: 'classroom', actors: [H({ expr: 'happy' }), M({ expr: 'happy' })], fx: ['sparkle'], cam: { mode: 'two', on: 'haruto', on2: 'mio_short' } },
    { say: ['ana', '続報です。お世辞禁止法の日から、本物のほめ言葉が2倍になりました。'], badge: '続報', set: 'news', actors: [ANA], card: { type: 'big', text: '本物のほめ言葉\n2倍', color: '#2f6fd6', top: 470 }, cam: anaCam, sfx: 'chime' },
    { end: { big: 'コメントで教えて！', box: '本音でほめられて\nうれしかったことある？', pill: 'フォローで毎日2話更新', read: 'コメントで教えて！ 本音でほめられて、うれしかったことある？' }, set: 'classroom', actors: [H({ anim: 'wave', expr: 'happy' }), M({ anim: 'wave', expr: 'happy' })], cam: { mode: 'two', on: 'haruto', on2: 'mio_short' } },
  ] },
};
