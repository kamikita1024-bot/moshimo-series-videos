// 法律 第15話（クリスマス1日目） もしもクリスマスの予定は正直に言う法ができたら
const ANA = { id: 'ana', x: 0, z: -1.1, anim: 'idle' }, anaCam = { mode: 'mid', on: 'ana', ly: 1.75 };
const S = 'classroom_xmas', C = { x: 0, z: 0.9, ry: 0 };
const L = (id, o) => Object.assign({ id, x: -0.8, z: 0.9, ry: 20, anim: 'idle' }, o), Rr = (id, o) => Object.assign({ id, x: 0.8, z: 0.9, ry: -20, anim: 'idle' }, o);
const two = (a, b) => ({ mode: 'two', on: a, on2: b }), mid = id => ({ mode: 'mid', on: id }), close = id => ({ mode: 'close', on: id });
const BUZ = [{ text: 'ブブーッ', x: 620, y: 400, w: 340, color: '#ff5a5a' }];
module.exports = {
  channel: 'houritsu', no: 15,
  title: 'もしも\nクリスマスの予定は\n正直に言う法が\nできたら',
  cast: {
    haruto_st: { name: 'ハルト', color: '#8fd0ff', voice: { voice: 'sad', ht: -3, speed: 1.15 }, model: { hair: { style: 'bowl', color: '#2b2633' }, top: { style: 'gakuran', color: '#283050' }, bottom: '#283050', acc: ['santa'] } },
    mio_st: { name: 'ミオ', color: '#ffb3c7', voice: { voice: 'bashful', ht: 1, speed: 1.1 }, model: { hair: { style: 'long', color: '#5a3a2a' }, top: { style: 'sailor', color: '#283050' }, bottom: '#283050', acc: ['ribbon:#d33', 'santa'] } },
  },
  a: { shots: [
    { title: true, set: S, actors: [L('haruto_st', { anim: 'headhold', expr: 'surprised' }), Rr('riku_s', { anim: 'point', expr: 'happy' })], cam: two('haruto_st', 'riku_s') },
    { say: ['ana', '速報です。クリスマスの予定は、正直に言うことになりました。', 'そくほうです。クリスマスのよていは、しょうじきに、いうことになりました。'], badge: '速報', set: 'news', actors: [ANA], card: { type: 'big', text: '見栄をはると\n1日サンタ帽', color: '#e0322b', top: 430 }, cam: anaCam, sfx: 'chime' },
    { say: ['riku_s', 'ハルト！ クリスマス、なにすんの？'], set: S, actors: [L('haruto', { expr: 'surprised' }), Rr('riku_s', { anim: 'point', expr: 'happy' })], cam: two('haruto', 'riku_s') },
    { say: ['haruto', 'お、おれ？ 予定、ぎっしりだよ！', 'お、おれ？ よてい、ぎっしりだよ！'], set: S, actors: [{ id: 'haruto', ...C, anim: 'chest', expr: 'happy' }], fx: ['sweat'], cam: mid('haruto') },
    { say: ['narr', 'うそ、バレました。'], set: S, actors: [{ id: 'haruto_st', ...C, anim: 'shock', expr: 'surprised' }], cam: mid('haruto_st'), burst: BUZ, sfx: 'buzzer' },
    { say: ['haruto_st', '…家で、チキンです。', 'いえで、チキンです。'], set: S, actors: [{ id: 'haruto_st', ...C, anim: 'sad', expr: 'sad' }], cam: close('haruto_st'), sfx: 'zukko' },
    { say: ['riku_s', 'え、だれと？'], set: S, actors: [{ id: 'riku_s', ...C, anim: 'think', expr: 'normal' }], cam: close('riku_s') },
    { say: ['haruto_st', 'ひとりで、チキンです！！'], set: S, actors: [{ id: 'haruto_st', ...C, anim: 'hold', item: 'chicken', expr: 'angry' }], cam: mid('haruto_st'), shake: true, sfx: 'boom' },
    { say: ['mio', '……へえ、そうなんだ。', 'へえ、そうなんだ。'], set: S, actors: [L('haruto_st', { anim: 'shock', expr: 'surprised' }), Rr('mio', { expr: 'normal' })], cam: two('haruto_st', 'mio'), sfx: 'shock' },
    { end: { big: 'いちばん\n聞かれたくない人に…！', box: '後編は今夜19時', boxColor: '#ffd43b', small: '予想をコメントで！', read: 'いちばん、きかれたくないひとに！ 後編は、今夜、しちじ！' }, set: S, tone: 'red', actors: [L('haruto_st', { anim: 'panic', expr: 'surprised' }), Rr('mio', { expr: 'normal' })], cam: two('haruto_st', 'mio') },
  ] },
  b: { shots: [
    { title: true, set: S, actors: [L('haruto_st', { anim: 'sad', expr: 'sad' }), Rr('mio', {})], cam: two('haruto_st', 'mio') },
    { say: ['recap', '前回、「ひとりでチキン」を、好きな人のミオに聞かれたハルト。', 'ぜんかい、ひとりでチキンを、すきなひとの、ミオにきかれたハルト。'], set: S, actors: [L('haruto_st', { anim: 'headhold', expr: 'surprised' }), Rr('mio', {})], cam: two('haruto_st', 'mio') },
    { say: ['souta', 'ミオは、クリスマス、なにするの？'], set: S, actors: [L('souta', { anim: 'point' }), Rr('mio', { expr: 'surprised' })], cam: two('souta', 'mio') },
    { say: ['mio', 'わ、わたしは…、パーティー、かな！'], set: S, actors: [{ id: 'mio', ...C, anim: 'chest', expr: 'happy' }], fx: ['sweat'], cam: mid('mio') },
    { say: ['narr', 'うそ、バレました。'], set: S, actors: [{ id: 'mio_st', ...C, anim: 'shock', expr: 'surprised' }], cam: mid('mio_st'), burst: BUZ, sfx: 'buzzer' },
    { say: ['mio_st', '…家で、ケーキです。ひとりで。', 'いえで、ケーキです。ひとりで。'], set: S, actors: [{ id: 'mio_st', ...C, anim: 'hold2', item: 'cake', expr: 'blush' }], cam: mid('mio_st') },
    { say: ['narr', '教室に、サンタ帽が、ふたつ、ならんだ。', 'きょうしつに、サンタぼうが、ふたつ、ならんだ。'], set: S, actors: [L('haruto_st', { expr: 'surprised' }), Rr('mio_st', { expr: 'blush' })], cam: two('haruto_st', 'mio_st'), sfx: 'bells' },
    { say: ['haruto_st', 'チキンと、ケーキ…。いっしょに、する？', 'チキンと、ケーキ。いっしょに、する？'], set: S, actors: [{ id: 'haruto_st', ...C, anim: 'hold', item: 'chicken', expr: 'blush' }], cam: close('haruto_st') },
    { say: ['mio_st', 'それ、もう、パーティーじゃん。'], set: S, actors: [L('haruto_st', { anim: 'hold', item: 'chicken', expr: 'blush' }), Rr('mio_st', { anim: 'hold2', item: 'cake', expr: 'happy' })], cam: two('haruto_st', 'mio_st'), fx: ['hearts'], sfx: 'heart' },
    { say: ['ana', '続報です。なお、わたしも、家で、チキンです。', 'ぞくほうです。なお、わたしも、いえで、チキンです。'], badge: '続報', set: 'news', actors: [{ ...ANA, anim: 'hold', item: 'chicken', expr: 'happy' }], cam: anaCam, sfx: 'chime' },
    { end: { big: '正直に教えて！', box: 'クリスマスの予定\nある？ない？', pill: 'フォローで毎日2話更新', read: '正直に教えて！ クリスマスのよてい、ある？ ない？' }, set: S, actors: [L('haruto_st', { anim: 'wave', expr: 'happy' }), Rr('mio_st', { anim: 'wave', expr: 'happy' })], cam: two('haruto_st', 'mio_st') },
  ] },
};
