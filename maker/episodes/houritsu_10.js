// 法律 第10話 もしも親友の誕生日を忘れたら1日「はい」としか返事できない法ができたら
const ANA = { id: 'ana', x: 0, z: -1.1, anim: 'idle' };
const anaCam = { mode: 'mid', on: 'ana', ly: 1.75 };
const SO = (o) => Object.assign({ id: 'souta', x: 0.8, z: 0.8, ry: -25, anim: 'idle' }, o);
const RI = (o) => Object.assign({ id: 'riku_s', x: -0.8, z: 0.8, ry: 25, anim: 'idle' }, o);
module.exports = {
  channel: 'houritsu', no: 10,
  title: 'もしも\n親友の誕生日を忘れたら\n「はい」しか言えない\n法ができたら',
  a: { shots: [
    { title: true, set: 'classroom', actors: [RI({ anim: 'point', expr: 'happy' }), SO({ anim: 'panic', expr: 'surprised' })], cam: { mode: 'two', on: 'riku_s', on2: 'souta' } },
    { say: ['ana', '速報です。親友の誕生日を忘れた人は、次の日、「はい」としか返事ができなくなりました。'], badge: '速報', set: 'news', actors: [ANA], cam: anaCam, sfx: 'chime' },
    { say: ['narr', 'ソウタは、親友リクの誕生日を、うっかり忘れていた。'], set: 'classroom', actors: [SO({ x: 0, z: 0.8, ry: 0, anim: 'headhold', expr: 'surprised' })], card: { type: 'big', text: 'きのうは\nリクの誕生日', color: '#e0322b', top: 460 }, cam: { mode: 'mid', on: 'souta' }, sfx: 'shock' },
    { say: ['riku_s', 'おはよ、ソウタ。…きのう、何の日か、知ってる？'], set: 'classroom', actors: [RI({ x: 0, z: 0.8, ry: 0, anim: 'armscross', expr: 'happy' })], cam: { mode: 'mid', on: 'riku_s' } },
    { say: ['souta', 'は、はい…。'], set: 'classroom', actors: [SO({ x: 0, z: 0.8, ry: 0, anim: 'idle', expr: 'sad' })], cam: { mode: 'close', on: 'souta' }, fx: ['sweat'] },
    { say: ['riku_s', 'じゃあ、宿題、見せてくれる？'], set: 'classroom', actors: [RI({ anim: 'point', expr: 'happy' }), SO({ expr: 'sad' })], cam: { mode: 'two', on: 'riku_s', on2: 'souta' } },
    { say: ['souta', 'はい。'], set: 'classroom', actors: [RI({ anim: 'idle', expr: 'happy' }), SO({ anim: 'hold', item: 'notebook', expr: 'sad' })], cam: { mode: 'two', on: 'riku_s', on2: 'souta' } },
    { say: ['riku_s', 'パン、買ってきてくれる？ 焼きそばパン。'], set: 'classroom', actors: [RI({ x: 0, z: 0.8, ry: 0, anim: 'point', expr: 'happy' })], cam: { mode: 'mid', on: 'riku_s' } },
    { say: ['souta', 'はいっ！'], set: 'square', actors: [SO({ from: [-3, 1], to: [3, 1], ry: 90, anim: 'run', expr: 'sad' })], cam: { mode: 'wide', z: 9 }, sfx: 'whoosh' },
    { say: ['riku_s', 'じゃあ最後に、昼休みの放送で、オレのモノマネを。'], set: 'classroom', actors: [RI({ x: 0, z: 0.8, ry: 0, anim: 'chest', expr: 'happy' })], cam: { mode: 'mid', on: 'riku_s' } },
    { say: ['souta', '……はい。'], set: 'classroom', tone: 'red', actors: [SO({ x: 0, z: 0.8, ry: 0, anim: 'shock', expr: 'surprised' })], cam: { mode: 'close', on: 'souta' }, sfx: 'zukko' },
    { end: { big: 'ソウタは\n1日もつ…？', box: '後編は明日の朝6時', boxColor: '#ffd43b', small: '予想をコメントで！', read: 'ソウタは、1日もつ？ 後編は、明日の朝6時！' }, set: 'classroom', tone: 'red', actors: [RI({ anim: 'point', expr: 'happy' }), SO({ anim: 'panic', expr: 'surprised' })], cam: { mode: 'two', on: 'riku_s', on2: 'souta' } },
  ] },
  b: { shots: [
    { title: true, set: 'classroom', actors: [RI({ anim: 'point', expr: 'happy' }), SO({ anim: 'panic', expr: 'surprised' })], cam: { mode: 'two', on: 'riku_s', on2: 'souta' } },
    { say: ['recap', '前回、親友リクの誕生日を忘れたソウタ。1日「はい」しか言えず、リクのたのみごとを、ぜんぶ聞くことに。'], set: 'classroom', actors: [RI({ anim: 'point', expr: 'happy' }), SO({ anim: 'panic', expr: 'surprised' })], cam: { mode: 'two', on: 'riku_s', on2: 'souta' } },
    { say: ['narr', 'ソウタは、1日じゅう、「はい」と言いつづけた。'], set: 'classroom', actors: [SO({ x: 0, z: 0.8, ry: 0, anim: 'tired', expr: 'sad' })], card: { type: 'big', text: '「はい」\n98回', color: '#7a8cff', top: 460 }, cam: { mode: 'mid', on: 'souta' } },
    { say: ['riku_s', 'なあ、ソウタ。'], telop: '放課後', set: 'square', tone: 'sunset', sky: '#ffb27a', actors: [RI({ anim: 'idle', expr: 'normal' }), SO({ anim: 'idle', expr: 'normal' })], cam: { mode: 'two', on: 'riku_s', on2: 'souta' } },
    { say: ['riku_s', 'オレたち、来年も、同じクラスがいい？'], set: 'square', tone: 'sunset', sky: '#ffb27a', actors: [RI({ x: 0, z: 0.8, ry: 0, anim: 'idle', expr: 'blush' })], cam: { mode: 'mid', on: 'riku_s' } },
    { say: ['souta', 'はい。'], set: 'square', tone: 'sunset', sky: '#ffb27a', actors: [SO({ x: 0, z: 0.8, ry: 0, anim: 'idle', expr: 'normal' })], cam: { mode: 'mid', on: 'souta' } },
    { say: ['narr', 'ソウタは、そこで、法律をやぶった。'], set: 'square', tone: 'sunset', sky: '#ffb27a', actors: [SO({ x: 0, z: 0.8, ry: 0, anim: 'fist', expr: 'angry' })], cam: { mode: 'close', on: 'souta' }, sfx: 'drumroll' },
    { say: ['souta', '…当たり前だろ。'], set: 'square', tone: 'sunset', sky: '#ffb27a', actors: [SO({ x: 0, z: 0.8, ry: 0, anim: 'idle', expr: 'happy' })], cam: { mode: 'close', on: 'souta' }, fx: ['sparkle'] },
    { say: ['police', 'ピピーッ！ 法律違反です！', 'ピピー！ 法律違反です！'], set: 'square', tone: 'sunset', sky: '#ffb27a', actors: [{ id: 'police', from: [3.5, 0.6], to: [1.4, 0.6], ry: -90, anim: 'run', arrive: 'point', expr: 'angry' }, SO({ x: -0.4, z: 0.8, ry: 30, anim: 'shock', expr: 'surprised' })], cam: { mode: 'wide', z: 8 }, sfx: 'siren' },
    { say: ['police', '…でも、今日だけは、見のがします。'], set: 'square', tone: 'sunset', sky: '#ffb27a', actors: [{ id: 'police', x: 0, z: 0.8, anim: 'chest', expr: 'happy' }], cam: { mode: 'mid', on: 'police' } },
    { say: ['riku_s', 'ははっ。誕生日プレゼント、それでいいや。'], set: 'square', tone: 'sunset', sky: '#ffb27a', actors: [RI({ anim: 'idle', expr: 'happy' }), SO({ anim: 'idle', expr: 'blush' })], fx: ['sparkle'], cam: { mode: 'two', on: 'riku_s', on2: 'souta' } },
    { end: { big: 'コメントで教えて！', box: '友だちの誕生日\nちゃんと覚えてる？', pill: 'フォローで毎日2話更新', read: 'コメントで教えて！ 友だちの誕生日、ちゃんと覚えてる？' }, set: 'square', tone: 'sunset', sky: '#ffb27a', actors: [RI({ anim: 'wave', expr: 'happy' }), SO({ anim: 'wave', expr: 'happy' })], cam: { mode: 'two', on: 'riku_s', on2: 'souta' } },
  ] },
};
