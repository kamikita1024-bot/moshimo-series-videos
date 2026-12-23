// 時代 第21話（正月スペシャル2日目） もしも縄文人がお年玉をもらったら（ドングリくんは第1話・第12話の縄文人）
const D = (o) => Object.assign({ id: 'dongri', x: 0.8, z: 0.9, ry: -20, anim: 'idle' }, o);
const RK = (o) => Object.assign({ id: 'riku', x: -0.8, z: 0.9, ry: 20, anim: 'idle' }, o);
const J = (o) => Object.assign({ id: 'ny2_jiji', x: 1.4, z: 0.5, ry: -25, anim: 'idle' }, o);
const S = 'ny2_living', PK = 'ny2_park', C = { x: 0, z: 0.9, ry: 0 };
const two = (a, b) => ({ mode: 'two', on: a, on2: b }), mid = id => ({ mode: 'mid', on: id }), close = id => ({ mode: 'close', on: id });
const RD = two('riku', 'dongri');
module.exports = {
  channel: 'jidai', no: 21,
  speedK: 1.05,
  title: 'もしも縄文人が\nお年玉をもらったら',
  cast: {
    ny2_jiji: { name: 'おじいちゃん', color: '#ffe08a', voice: { voice: 'normal', ht: -6, speed: 1.0 }, model: { hair: { style: 'bald', color: '#cfcfcf' }, top: { style: 'kimono', color: '#4a5a6a', color2: '#e8e0c8' }, bottom: '#4a5a6a', acc: ['glasses'], scale: 0.95 } },
  },
  a: { shots: [
    { title: true, set: S, actors: [RK({ anim: 'shock', expr: 'surprised' }), D({ anim: 'hold', item: 'envelope', expr: 'happy' })], cam: RD },
    { say: ['hakase', 'お正月じゃ！ ドングリくんを、現代に招待するぞい！', 'おしょうがつじゃ！ ドングリくんを げんだいに しょうたいするぞい！'], set: 'lab', actors: [{ id: 'hakase', x: 0.6, z: 0.5, anim: 'point', expr: 'happy' }], cam: { mode: 'mid', on: 'hakase', dx: -0.4 }, sfx: 'sparkle' },
    { say: ['narr', '元日。大学生のりくは、おじいちゃんの家にいた。', 'がんじつ。だいがくせいの りくは おじいちゃんの いえにいた。'], telop: '元日・おじいちゃんの家', set: S, actors: [RK({ x: -0.6, anim: 'wave', expr: 'happy' }), J({ x: 0.8, z: 0.7, anim: 'wave', expr: 'happy' })], cam: { mode: 'wide', z: 9 }, sfx: 'bells' },
    { say: ['ny2_jiji', 'りく、ほれ。お年玉じゃ。'], set: S, actors: [RK({ x: -0.6, expr: 'happy' }), J({ x: 0.7, z: 0.8, anim: 'hold', item: 'envelope', expr: 'happy' })], cam: two('riku', 'ny2_jiji') },
    { say: ['riku', 'やった！ 大学生でも、まだ、もらえるんだ！', 'やった！ だいがくせいでも、まだ もらえるんだ！'], set: S, actors: [RK({ ...C, anim: 'cheer', item: 'envelope', expr: 'happy' })], cam: mid('riku'), fx: ['sparkle'] },
    { say: { who: 'riku', text: 'お正月は、もらうのが、いちばんの楽しみ…。', inner: true, read: 'おしょうがつは もらうのが いちばんの たのしみ。' }, set: S, actors: [RK({ ...C, anim: 'hold', item: 'envelope', expr: 'happy' })], cam: close('riku'), fx: ['hearts'] },
    { say: ['dongri', 'あけまして、おめでとう！ …って、言うんだよね？'], set: S, actors: [D({ ...C, popIn: 0.2, anim: 'wave', expr: 'happy' })], flash: true, fx: ['sparkle'], cam: mid('dongri'), sfx: 'whoosh' },
    { say: ['riku', 'ドングリくん！？ なんで、うちに！？'], set: S, actors: [RK({ ...C, anim: 'shock', expr: 'surprised' })], cam: close('riku'), sfx: 'shock' },
    { say: ['dongri', '博士が、送ってくれた！ 1万年前から、来たよ！', 'はかせが、おくってくれた！ いちまんねんまえから、きたよ！'], set: S, actors: [RK({ expr: 'surprised' }), D({ anim: 'hop', expr: 'happy' })], cam: RD },
    { say: ['ny2_jiji', 'ほっほっ。どれ、きみにも、お年玉じゃ。', 'ほっほっ。どれ、きみにも おとしだまじゃ。'], set: S, actors: [J({ x: -0.6, z: 0.8, ry: 25, anim: 'hold', item: 'envelope', expr: 'happy' }), D({ x: 0.7, expr: 'surprised' })], cam: two('ny2_jiji', 'dongri'), sfx: 'sparkle' },
    { say: ['dongri', 'これ、なんの葉っぱ？', 'これ、なんの はっぱ？'], set: S, actors: [D({ ...C, anim: 'hold', item: 'envelope', expr: 'surprised' })], cam: close('dongri'), burst: [{ text: '葉っぱ？', x: 640, y: 420, w: 300 }], sfx: 'pop' },
    { say: ['riku', 'お年玉袋！ 中に、お金が入ってるの。', 'おとしだまぶくろ！ なかに おかねが はいってるの。'], set: S, actors: [RK({ ...C, anim: 'point', expr: 'happy' })], cam: mid('riku') },
    { say: ['dongri', '中にも葉っぱ！ おじさんの顔つき！', 'なかにも はっぱ！ おじさんの かおつき！'], set: S, actors: [D({ ...C, anim: 'hold2', item: 'envelope', expr: 'happy' })], card: { type: 'big', text: '1万円札', color: '#6a5a3a', top: 1000 }, cam: mid('dongri'), sfx: 'ding' },
    { say: ['riku', 'それ、1万円札！ すっごく、大事なやつ！', 'それ、いちまんえんさつ！ すっごく だいじなやつ！'], set: S, actors: [RK({ ...C, anim: 'panic', expr: 'surprised' })], cam: mid('riku'), fx: ['sweat'] },
    { say: ['dongri', '1万…？ それって、どんぐり、何個ぶん？', 'いちまん？ それって、どんぐり なんこぶん？'], set: S, actors: [D({ ...C, anim: 'think', item: 'envelope', expr: 'normal' })], cam: close('dongri') },
    { say: ['narr', '村では、どんぐりが、いちばんの宝物。', 'むらでは、どんぐりが いちばんの たからもの。'], telop: '1万年前', set: 'jomon', actors: [{ id: 'murabito', x: -0.8, z: 0.6, ry: 20, anim: 'hold', item: 'bowl', expr: 'happy' }, { id: 'murabito2', x: 0.8, z: 0.6, ry: -20, anim: 'clap', expr: 'happy' }], props: [{ type: 'ny2_donguri', x: 0, z: 1.2, n: 22, r: 0.55 }], cam: { mode: 'wide', z: 8 }, sfx: 'pop' },
    { say: { who: 'dongri', text: 'いっぱいあれば、冬も、おなかいっぱい…！', inner: true, read: 'いっぱいあれば、ふゆも おなかいっぱい！' }, set: S, actors: [D({ ...C, anim: 'fist', item: 'envelope', expr: 'happy' })], cam: close('dongri'), fx: ['sparkle'] },
    { say: ['dongri', '決めた！ ぜんぶ、どんぐりと交換する！', 'きめた！ ぜんぶ どんぐりと こうかんする！'], set: S, actors: [D({ ...C, anim: 'raise', item: 'envelope', expr: 'happy' })], cam: mid('dongri'), burst: [{ text: 'ぜんぶ！？', x: 640, y: 420, w: 320, color: '#ff8a1f' }], sfx: 'boom' },
    { say: ['riku', 'まって！ 1万円ぶんの、どんぐりって…！', 'まって！ いちまんえんぶんの どんぐりって！'], set: S, actors: [RK({ ...C, anim: 'headhold', expr: 'surprised' })], cam: mid('riku'), shake: true },
    { say: ['ny2_jiji', 'ほっほっ。トラック1台ぶんかのう。', 'ほっほっ。トラック いちだいぶんかのう。'], set: S, actors: [J({ ...C, anim: 'armscross', expr: 'happy' })], cam: mid('ny2_jiji'), sfx: 'zukko' },
    { say: ['dongri', 'どんぐり屋さんは、どこ！？ 行ってくる！', 'どんぐりやさんは、どこ！？ いってくる！'], set: S, actors: [D({ from: [0, 0.9], to: [1.1, 0.8], ry: 90, anim: 'run', item: 'envelope', expr: 'happy' }), RK({ x: -0.7, anim: 'panic', expr: 'surprised' })], cam: { mode: 'wide', z: 9.5, x: 0.2 }, sfx: 'whoosh' },
    { say: ['riku', 'そんな店、ないってば〜！', 'そんなみせ、ないってば！'], set: S, actors: [RK({ ...C, anim: 'point', expr: 'surprised' })], cam: mid('riku'), fx: ['sweat'] },
    { end: { big: '1万円が\nどんぐりに…！？', box: '後編は今夜19時', boxColor: '#ffd43b', small: '予想をコメントで！', read: 'いちまんえんが、どんぐりに！？ 後編は、今夜、しちじ！' }, set: S, actors: [RK({ anim: 'panic', expr: 'surprised' }), D({ anim: 'raise', item: 'envelope', expr: 'happy' })], cam: RD },
  ] },
  b: { shots: [
    { title: true, set: PK, actors: [RK({ anim: 'point', expr: 'surprised' }), D({ anim: 'hold', item: 'envelope', expr: 'sad' })], cam: RD },
    { say: ['recap', '前回、お年玉の1万円を、ぜんぶどんぐりと交換しようとしたドングリくん。', 'ぜんかい、おとしだまの いちまんえんを ぜんぶ どんぐりと こうかんしようとした ドングリくん。'], set: S, actors: [D({ ...C, anim: 'raise', item: 'envelope', expr: 'happy' })], cam: mid('dongri') },
    { say: ['dongri', 'どんぐり屋さん、どこにも、ない…。', 'どんぐりやさん、どこにも ない。'], telop: '近所の公園', set: PK, actors: [D({ ...C, anim: 'sad', item: 'envelope', expr: 'sad' })], cam: mid('dongri') },
    { say: ['riku', 'はあ、はあ…。どんぐりは、売ってないんだよ。', 'はあ、はあ。どんぐりは、うってないんだよ。'], set: PK, actors: [RK({ from: [-2.5, 1.2], to: [-0.8, 0.9], moveDur: 1.2, anim: 'tired', expr: 'sad' }), D({ expr: 'sad' })], cam: RD },
    { say: ['dongri', 'じゃあ、この葉っぱ、なんの役にも立たない…？', 'じゃあ、このはっぱ、なんのやくにも たたない？'], set: PK, actors: [D({ ...C, anim: 'sad', item: 'envelope', expr: 'sad' })], cam: { ...mid('dongri'), up: 0 } },
    { say: ['riku', 'ちがうよ。でも、どんぐりなら…ほら、足もと。', 'ちがうよ。でも、どんぐりなら、ほら、あしもと。'], set: PK, actors: [RK({ ...C, anim: 'point', expr: 'happy' })], cam: mid('riku') },
    { say: ['dongri', 'タダで、こんなに！？ 現代、すごい！', 'タダで、こんなに！？ げんだい、すごい！'], set: PK, actors: [D({ x: 0, z: 0.6, anim: 'cheer', expr: 'happy' })], props: [{ type: 'ny2_donguri', x: 0, z: 1.5, n: 18, r: 0.6, flat: true, seed: 4 }], cam: { mode: 'full', on: 'dongri' }, fx: ['sparkle'], sfx: 'tada' },
    { say: ['narr', 'ふたりは、夢中で、どんぐりを拾った。', 'ふたりは、むちゅうで、どんぐりを ひろった。'], set: PK, actors: [RK({ x: -0.7, z: 0.4, ry: 15, anim: 'hold2', item: 'envelope', expr: 'happy' }), D({ x: 0.7, z: 0.4, ry: -15, anim: 'hop', expr: 'happy' })], props: [{ type: 'ny2_donguri', x: 0, z: 1.4, n: 24, r: 0.7, flat: true, seed: 2 }], cam: { mode: 'wide', z: 8 }, fx: ['sparkle'], sfx: [{ name: 'pop', at: 0.3 }, { name: 'pop', at: 0.9 }, { name: 'pop', at: 1.5 }] },
    { say: { who: 'riku', text: 'どんぐり拾いなんて、小学生ぶりだな…。なんか、楽しい。', inner: true, read: 'どんぐりひろいなんて、しょうがくせいぶりだな。なんか、たのしい。' }, set: PK, actors: [RK({ ...C, anim: 'hold2', item: 'bowl', expr: 'happy' })], cam: close('riku'), fx: ['notes'] },
    { say: ['dongri', 'りく、これ、お返し。'], telop: 'その夜', set: 'ny2_living_eve', actors: [D({ ...C, anim: 'hold2', item: 'dogu', expr: 'happy' })], cam: mid('dongri'), sfx: 'sparkle' },
    { say: ['riku', 'え、オレに？ これ…土器？', 'え、オレに？ これ、どき？'], set: 'ny2_living_eve', actors: [RK({ ...C, anim: 'hold', item: 'dogu', expr: 'surprised' })], cam: close('riku') },
    { say: ['dongri', 'お正月は、あげる日なんでしょ？ 村で作ってきた！', 'おしょうがつは あげるひなんでしょ？ むらで つくってきた！'], set: 'ny2_living_eve', actors: [D({ ...C, anim: 'chest', expr: 'happy' })], cam: mid('dongri') },
    { say: ['riku', 'ちっちゃい…。指のあとが、ついてる。', 'ちっちゃい。ゆびのあとが、ついてる。'], set: 'ny2_living_eve', actors: [RK({ ...C, anim: 'hold2', item: 'dogu', expr: 'happy' })], cam: close('riku'), fx: ['sparkle'] },
    { say: ['dongri', 'りくが、うれしそうで、ぼくも、うれしい！'], set: 'ny2_living_eve', actors: [D({ ...C, anim: 'hop', expr: 'happy' })], cam: mid('dongri'), fx: ['hearts'], sfx: 'heart' },
    { say: { who: 'riku', text: 'あげたほうが、うれしそう…？', inner: true, read: 'あげたほうが、うれしそう？' }, set: 'ny2_living_eve', actors: [RK({ ...C, anim: 'think', item: 'dogu', expr: 'normal' })], cam: close('riku') },
    { say: ['narr', 'りくは、お年玉袋に、どんぐりをつめた。', 'りくは おとしだまぶくろに、どんぐりを つめた。'], set: 'ny2_living_eve', actors: [RK({ ...C, anim: 'hold2', item: 'envelope', expr: 'happy' })], props: [{ type: 'ny2_donguri', x: 0.15, y: 0.5, z: -0.9, n: 9, r: 0.25 }], cam: mid('riku') },
    { say: ['riku', 'ドングリくん。これ、オレからの、お年玉。', 'ドングリくん。これ、オレからの おとしだま。'], set: 'ny2_living_eve', actors: [RK({ x: -0.6, ry: 35, anim: 'hold', item: 'envelope', expr: 'blush' }), D({ x: 0.6, ry: -35, expr: 'surprised' })], cam: RD },
    { say: ['dongri', 'どんぐりだ！ いちばんの、宝物だ！', 'どんぐりだ！ いちばんの たからものだ！'], set: 'ny2_living_eve', actors: [D({ ...C, anim: 'cheer', item: 'envelope', expr: 'happy' })], cam: mid('dongri'), fx: ['confetti'], sfx: 'tada' },
    { say: { who: 'riku', text: 'なんだろう…。もらった時より、ずっと、うれしい。', inner: true, read: 'なんだろう。もらったときより、ずっと うれしい。' }, set: 'ny2_living_eve', actors: [RK({ ...C, anim: 'idle', expr: 'happy' })], cam: close('riku'), fx: ['hearts'] },
    { say: ['ny2_jiji', 'ほっほっ。りくも、あげる側じゃのう。', 'ほっほっ。りくも あげるがわじゃのう。'], set: 'ny2_living_eve', actors: [J({ ...C, anim: 'clap', expr: 'happy' })], cam: mid('ny2_jiji') },
    { say: ['dongri', '1万円の葉っぱは、村へのおみやげにする！', 'いちまんえんの はっぱは、むらへの おみやげにする！'], set: 'ny2_living_eve', actors: [RK({ anim: 'shock', item: 'dogu', expr: 'surprised' }), D({ anim: 'raise', item: 'envelope', expr: 'happy' })], cam: RD, sfx: 'zukko' },
    { end: { big: 'コメントで教えて！', box: 'お年玉\n何に使う？', pill: 'フォローで毎日2話更新', read: 'コメントで教えて！ お年玉、何に使う？' }, set: 'ny2_living_eve', actors: [RK({ anim: 'wave', item: 'dogu', expr: 'happy' }), D({ anim: 'wave', item: 'envelope', expr: 'happy' })], cam: RD },
  ] },
};
