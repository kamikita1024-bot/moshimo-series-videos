// 時代 第5話 もしも平安貴族がSNSを始めたら（姫は架空の人物）
const W1 = '春の朝　スマホの光　まぶしくて\n寝ぐせのままに　自撮りしてみる';
const W2 = '寝ぐせ髪　都の春に　似合わずと\n鏡も笑う　朝のつれづれ';
const W3 = '笑うなら　あなたの髪も　見せなさい\nきっと私と　おそろいでしょう';
const S = (o) => Object.assign({ id: 'sakura', x: -0.8, z: 0.8, ry: 25, anim: 'hold', item: 'phone' }, o);
const F = (o) => Object.assign({ id: 'fuji', x: 0.9, z: 0.6, ry: -25, anim: 'hold', item: 'fan' }, o);
module.exports = {
  channel: 'jidai', no: 5,
  title: 'もしも平安貴族が\nSNSを始めたら',
  cast: {
    fuji_messy: { name: '藤姫', color: '#d9c4ff', voice: { voice: 'bashful', ht: 0, speed: 1.06 }, model: { hair: { style: 'spiky', color: '#1c1616' }, top: { style: 'kimono', color: '#9b7ad6', color2: '#e8f6d0' }, bottom: '#9b7ad6' } },
  },
  a: { shots: [
    { title: true, set: 'heian', actors: [S({ x: -0.9 }), F({})], cam: { mode: 'wide', z: 10 } },
    { say: ['hakase', '今日は平安時代に、Wi-Fiを飛ばしてみるぞい！'], set: 'lab', actors: [{ id: 'hakase', x: 0.6, z: 0.5, anim: 'point', expr: 'happy' }], cam: { mode: 'mid', on: 'hakase', dx: -0.4 }, burst: [{ text: 'Wi-Fi\nオン！', x: 80, y: 480, w: 300 }], sfx: 'sparkle' },
    { say: ['narr', '平安の都で、桜姫がSNSを始めた。'], telop: '1000年前・平安京', set: 'heian', actors: [S({ x: 0, z: 1, ry: 0, popIn: 0.1 })], cam: { mode: 'full', on: 'sakura' }, flash: true, sfx: 'whoosh' },
    { say: ['sakura', '最初のポストは、和歌にいたしましょう。'], set: 'heian', actors: [S({ x: 0, z: 1, ry: 0, anim: 'hold', item: 'phone', item2: 'fan', expr: 'happy' })], cam: { mode: 'mid', on: 'sakura' } },
    { say: ['sakura', W1], set: 'heian', actors: [S({ x: 0, z: 1, ry: 0, anim: 'raise', expr: 'happy' })], card: { type: 'post', user: '桜姫', color: '#f28bb0', text: W1.replace('\n', '\n'), foot: '♡ いいね（返歌）', top: 420 }, cam: { mode: 'full', on: 'sakura' }, sfx: 'shutter', hold: 0.6 },
    { say: ['narr', 'いいねの代わりに、返歌が次々と届いた。'], set: 'heian', actors: [S({ x: 0, z: 1, ry: 0, anim: 'hold', expr: 'surprised' })], card: { type: 'phone', app: 'みやびSNS', color: '#c05a8a', lines: ['梅の君 が返歌しました', '月の君 が返歌しました', '松の君 が返歌しました', '竹の君 が返歌しました'], top: 400 }, cam: { mode: 'mid', on: 'sakura' }, sfx: [{ name: 'notify', at: 0.1 }, { name: 'notify', at: 0.8 }, { name: 'notify', at: 1.5 }] },
    { say: ['sakura', 'まあ！ フォロワーが1000人に！'], set: 'heian', actors: [S({ x: 0, z: 1, ry: 0, anim: 'cheer', expr: 'happy' })], card: { type: 'big', text: 'フォロワー\n1000人', color: '#e0507a', top: 470 }, fx: ['sparkle'], cam: { mode: 'mid', on: 'sakura' }, sfx: 'tada' },
    { say: ['narr', 'そこへ、ライバルの藤姫から返歌が。'], set: 'heian', actors: [F({ x: 0.3, z: 0.8, ry: 0, popIn: 0.2, expr: 'happy' })], card: { type: 'notify', app: 'みやびSNS', color: '#9b7ad6', text: '藤姫さんが返歌しました', top: 430 }, cam: { mode: 'full', on: 'fuji' }, sfx: 'notify' },
    { say: ['fuji', W2], set: 'heian', actors: [F({ x: 0.3, z: 0.8, ry: 0, anim: 'hold', item: 'fan', expr: 'happy' })], card: { type: 'post', user: '藤姫', color: '#9b7ad6', text: W2, foot: '返歌：桜姫さんへ', top: 420 }, cam: { mode: 'full', on: 'fuji' }, hold: 0.6 },
    { say: ['sakura', 'な、なんですって〜！'], set: 'heian', actors: [S({ x: 0, z: 1, ry: 0, anim: 'fist', expr: 'angry' })], cam: { mode: 'close', on: 'sakura' }, burst: [{ text: 'ムキー！', x: 650, y: 420, w: 320, color: '#ff5a5a' }] },
    { end: { big: '炎上の予感…？', box: '後編は明日の朝6時', boxColor: '#ffd43b', small: '予想をコメントで！', read: '炎上の予感？ 後編は、明日の朝6時！' }, set: 'heian', tone: 'red', actors: [S({ anim: 'fist', expr: 'angry' }), F({ expr: 'happy' })], cam: { mode: 'two', on: 'sakura', on2: 'fuji' } },
  ] },
  b: { shots: [
    { title: true, set: 'heian', actors: [S({ x: -0.9 }), F({})], cam: { mode: 'wide', z: 10 } },
    { say: ['recap', '前回、桜姫の和歌に、ライバルの藤姫がイヤミな返歌をしてきた。'], set: 'heian', actors: [S({ anim: 'fist', expr: 'angry' }), F({ expr: 'happy' })], cam: { mode: 'two', on: 'sakura', on2: 'fuji' } },
    { say: ['sakura', '負けませんわ！ 返歌には、返歌で！'], set: 'heian', actors: [S({ x: 0, z: 1, ry: 0, anim: 'point', item: 'fan', expr: 'angry' })], cam: { mode: 'mid', on: 'sakura' }, burst: [{ text: 'バッ', x: 660, y: 460, w: 260 }] },
    { say: ['sakura', W3], set: 'heian', actors: [S({ x: 0, z: 1, ry: 0, anim: 'raise', expr: 'normal' })], card: { type: 'post', user: '桜姫', color: '#f28bb0', text: W3, foot: '返歌：藤姫さんへ', top: 420 }, cam: { mode: 'full', on: 'sakura' }, hold: 0.6 },
    { say: ['narr', '返歌合戦は、一晩中つづいた。'], set: 'heian_night', actors: [S({ anim: 'hold' }), F({ anim: 'hold', item: 'phone' })], fx: ['notes'], cam: { mode: 'wide', z: 10 }, sfx: [{ name: 'notify', at: 0.2 }, { name: 'notify', at: 0.9 }] },
    { say: ['narr', '見物人がどんどん集まり、ついに都中でトレンド1位に。'], set: 'heian_night', actors: [S({ anim: 'cheer', expr: 'surprised' }), F({ anim: 'cheer', item: 'phone', expr: 'surprised' })], card: { type: 'big', text: '#返歌合戦\nトレンド1位', color: '#e0507a', top: 470 }, fx: ['confetti'], cam: { mode: 'wide', z: 10 }, sfx: 'tada' },
    { say: ['fuji_messy', '…じつは、わたくしも寝ぐせですの。'], set: 'heian', actors: [{ id: 'fuji_messy', x: 0, z: 1, anim: 'hold', item: 'phone', expr: 'blush' }], card: { type: 'post', user: '藤姫', color: '#9b7ad6', text: '（自撮り）\n寝ぐせ、ばくはつ中', foot: '', top: 420 }, cam: { mode: 'mid', on: 'fuji_messy' }, sfx: 'shutter' },
    { say: ['sakura', 'まあ！ おそろいですわね！'], set: 'heian', actors: [S({ anim: 'clap', expr: 'happy' }), { id: 'fuji_messy', x: 0.9, z: 0.6, ry: -25, anim: 'idle', expr: 'happy' }], fx: ['hearts'], cam: { mode: 'two', on: 'sakura', on2: 'fuji_messy' }, sfx: 'heart' },
    { say: ['narr', 'こうして2人は、仲直り。'], set: 'heian', actors: [S({ anim: 'idle', expr: 'happy' }), { id: 'fuji_messy', x: 0.9, z: 0.6, ry: -25, anim: 'idle', expr: 'happy' }], fx: ['sparkle'], cam: { mode: 'two', on: 'sakura', on2: 'fuji_messy' } },
    { dur: 2.2, set: 'heian', actors: [S({ anim: 'wave', expr: 'happy', ry: 0 }), { id: 'fuji_messy', x: 0.9, z: 0.6, anim: 'wave', item: 'fan', expr: 'happy' }], card: { type: 'big', text: '寝ぐせ姫ズ\n初コラボ配信', color: '#e0507a', top: 470 }, cam: { mode: 'two', on: 'sakura', on2: 'fuji_messy' }, sfx: 'tada' },
    { say: ['sakura', 'フォロー、よろしゅう〜！'], tag: '桜姫と藤姫', set: 'heian', actors: [S({ anim: 'wave', expr: 'happy', ry: 0 }), { id: 'fuji_messy', x: 0.9, z: 0.6, anim: 'wave', expr: 'happy' }], cam: { mode: 'two', on: 'sakura', on2: 'fuji_messy' } },
    { end: { big: 'コメントで教えて！', box: '5・7・5・7・7で\n返事してみて', pill: 'フォローで毎日2話更新', read: 'コメントで教えて！ 5、7、5、7、7で、返事してみて！' }, set: 'heian', actors: [S({ anim: 'wave', expr: 'happy' }), { id: 'fuji_messy', x: 0.9, z: 0.6, anim: 'wave', expr: 'happy' }], cam: { mode: 'two', on: 'sakura', on2: 'fuji_messy' } },
  ] },
};
