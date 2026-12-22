// 法律 第16話（クリスマス2日目） もしもプレゼントは1000円までになる法ができたら
const ANA = { id: 'ana', x: 0, z: -1.1, anim: 'idle' }, anaCam = { mode: 'mid', on: 'ana', ly: 1.75 };
const S = 'classroom_xmas', C = { x: 0, z: 0.9, ry: 0 };
const L = (id, o) => Object.assign({ id, x: -0.8, z: 0.9, ry: 20, anim: 'idle' }, o), Rr = (id, o) => Object.assign({ id, x: 0.8, z: 0.9, ry: -20, anim: 'idle' }, o);
const two = (a, b) => ({ mode: 'two', on: a, on2: b }), mid = id => ({ mode: 'mid', on: id }), close = id => ({ mode: 'close', on: id });
module.exports = {
  channel: 'houritsu', no: 16,
  title: 'もしも\nプレゼントは\n1000円までになる\n法ができたら',
  a: { shots: [
    { title: true, set: 'shop', actors: [{ id: 'haruto_home', ...C, anim: 'headhold', expr: 'surprised' }], cam: mid('haruto_home') },
    { say: ['ana', '速報です。クリスマスプレゼントは、1000円までになりました。', 'そくほうです。クリスマスプレゼントは、せんえんまでになりました。'], badge: '速報', set: 'news', actors: [ANA], card: { type: 'big', text: 'こえたぶんは\nそうじ当番', color: '#e0322b', top: 430 }, cam: anaCam, sfx: 'chime' },
    { say: ['haruto_home', 'ミオのために、1万円ためたのに！？', 'ミオのために、いちまんえん、ためたのに！？'], set: 'room', actors: [{ id: 'haruto_home', ...C, anim: 'panic', expr: 'surprised' }], cam: mid('haruto_home'), sfx: 'shock' },
    { say: { who: 'haruto_home', text: '1000円で、よろこぶものって、なに…！？', inner: true, read: 'せんえんで、よろこぶものって、なに！？' }, telop: '閉店10分前', set: 'shop', actors: [{ id: 'haruto_home', ...C, anim: 'think', expr: 'surprised' }], cam: mid('haruto_home'), sfx: 'tick' },
    { say: ['narr', 'なやみになやんで、ハルトが買ったのは、これ。', 'なやみに、なやんで、ハルトがかったのは、これ。'], set: 'shop', actors: [{ id: 'haruto_home', ...C, anim: 'hold2', item: 'drawset', expr: 'normal' }], cam: mid('haruto_home'), sfx: 'drumroll' },
    { say: ['souta_home', '…画用紙と、ペン？ 380円の？', 'がようしと、ペン？ さんびゃく、はちじゅうえんの？'], set: 'shop', actors: [L('haruto_home', { anim: 'hold2', item: 'drawset' }), Rr('souta_home', { anim: 'shock', expr: 'surprised' })], cam: two('haruto_home', 'souta_home') },
    { say: ['souta_home', 'それ、小学生の、工作セットだよ！？', 'それ、しょうがくせいの、こうさくセットだよ！？'], set: 'shop', actors: [{ id: 'souta_home', ...C, anim: 'headhold', expr: 'surprised' }], cam: close('souta_home'), sfx: 'zukko' },
    { say: ['haruto_home', '…いいんだ。これしか、ない。', 'いいんだ。これしか、ない。'], set: 'shop', actors: [{ id: 'haruto_home', ...C, anim: 'fist', expr: 'angry' }], cam: close('haruto_home'), fx: ['sparkle'] },
    { end: { big: '380円で\nなにを作る…？', box: '後編は今夜19時', boxColor: '#ffd43b', small: '予想をコメントで！', read: 'さんびゃく、はちじゅうえんで、なにをつくる？ 後編は、今夜、しちじ！' }, set: 'shop', actors: [L('haruto_home', { anim: 'hold2', item: 'drawset', expr: 'normal' }), Rr('souta_home', { anim: 'think', expr: 'surprised' })], cam: two('haruto_home', 'souta_home') },
  ] },
  b: { shots: [
    { title: true, set: S, actors: [L('haruto', { anim: 'hold2', item: 'envelope', expr: 'blush' }), Rr('mio', {})], cam: two('haruto', 'mio') },
    { say: ['recap', '前回、プレゼントが1000円までになった。ハルトがミオのために買ったのは、画用紙とペン。', 'ぜんかい、プレゼントが、せんえんまでになった。ハルトが、ミオのためにかったのは、がようしとペン。'], set: 'shop', actors: [{ id: 'haruto_home', ...C, anim: 'hold2', item: 'drawset' }], cam: mid('haruto_home') },
    { say: ['haruto', 'ミオ、これ…。クリスマスの…。'], set: S, actors: [L('haruto', { anim: 'hold2', item: 'envelope', expr: 'blush' }), Rr('mio', { expr: 'surprised' })], cam: two('haruto', 'mio'), sfx: 'bells' },
    { say: ['mio', '「荷物をもつ券」「宿題手伝う券」…？', 'にもつをもつけん。しゅくだい、てつだうけん？'], set: S, actors: [{ id: 'mio', ...C, anim: 'hold2', item: 'paper', expr: 'surprised' }], card: { type: 'paper', title: 'ミオ専用けん', rows: [['1枚目', '荷物をもつ券'], ['2枚目', '宿題手伝う券'], ['3枚目', 'なんでもきく券']], top: 330 }, cam: mid('mio'), sfx: 'pop', hold: 0.7 },
    { say: ['mio', 'あはは！ 肩たたき券じゃん！', 'あはは！ かたたたきけんじゃん！'], set: S, actors: [{ id: 'mio', ...C, anim: 'clap', expr: 'happy' }], cam: close('mio') },
    { say: { who: 'haruto', text: 'やっぱり、子どもっぽかったか…。', inner: true }, set: S, actors: [{ id: 'haruto', ...C, anim: 'sad', expr: 'sad' }], cam: close('haruto'), sfx: 'zukko' },
    { say: ['mio', 'じゃあ、今すぐ、1枚使うね。', 'じゃあ、いますぐ、いちまい、つかうね。'], set: S, actors: [{ id: 'mio', ...C, anim: 'raise', item: 'paper', expr: 'blush' }], card: { type: 'big', text: 'なんでもきく券', color: '#e0507a', top: 380 }, cam: mid('mio'), sfx: 'ding' },
    { say: ['mio', '来年も、となりに、いてください。', 'らいねんも、となりに、いてください。'], set: S, actors: [{ id: 'mio', ...C, expr: 'blush' }], cam: close('mio'), fx: ['hearts'], sfx: 'heart' },
    { say: ['haruto', '……それは、券、いらないやつ。', 'それは、けん、いらないやつ。'], set: S, actors: [L('haruto', { anim: 'chest', expr: 'blush' }), Rr('mio', { expr: 'happy' })], cam: two('haruto', 'mio'), fx: ['hearts'] },
    { say: ['ana', '続報です。全国で、画用紙が、売り切れました。', 'ぞくほうです。ぜんこくで、がようしが、うりきれました。'], badge: '続報', set: 'news', actors: [{ ...ANA, expr: 'happy' }], card: { type: 'big', text: '画用紙\n売り切れ', color: '#2f6fd6', top: 430 }, cam: anaCam, sfx: 'chime' },
    { end: { big: 'コメントで教えて！', box: '1000円以内で\nもらってうれしいものは？', pill: 'フォローで毎日2話更新', read: 'コメントで教えて！ せんえん以内で、もらってうれしいものは？' }, set: S, actors: [L('haruto', { anim: 'wave', expr: 'happy' }), Rr('mio', { anim: 'wave', expr: 'happy' })], cam: two('haruto', 'mio') },
  ] },
};
