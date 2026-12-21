// 法律 第11話 もしも元カレ・元カノとは同じクラスになれない法ができたら
const ANA = { id: 'ana', x: 0, z: -1.1, anim: 'idle' };
const anaCam = { mode: 'mid', on: 'ana', ly: 1.75 };
const KN = (o) => Object.assign({ id: 'kana', x: -0.8, z: 0.8, ry: 25, anim: 'idle' }, o);
const RN = (o) => Object.assign({ id: 'ren', x: 0.9, z: 0.6, ry: -25, anim: 'idle' }, o);
const LIST = { type: 'paper', title: '2年1組 名簿', rows: [['12番', 'カナ'], ['24番', 'レン']], top: 430 };
const BB = (text) => ({ type: 'blackboard', x: 0, y: 2.3, z: -3.98, w: 6, text });
module.exports = {
  channel: 'houritsu', no: 11,
  title: 'もしも\n元カレ・元カノとは\n同じクラスになれない\n法ができたら',
  a: { shots: [
    { title: true, set: 'classroom', actors: [KN({ anim: 'shock', expr: 'surprised' }), RN({ anim: 'idle', expr: 'normal' })], cam: { mode: 'two', on: 'kana', on2: 'ren' } },
    { say: ['ana', '速報です。元カレ・元カノは、同じクラスになれなくなりました。'], badge: '速報', set: 'news', actors: [ANA], cam: anaCam, sfx: 'chime' },
    { say: ['narr', '新学期。クラス替えの名簿を見たカナは、こおりついた。'], telop: '新学期', set: 'classroom', actors: [KN({ x: 0, z: 0.8, ry: 0, anim: 'hold', item: 'paper', expr: 'surprised' })], card: LIST, cam: { mode: 'mid', on: 'kana' } },
    { say: ['kana', 'うそ…レンと、同じクラス…。'], set: 'classroom', actors: [KN({ x: 0, z: 0.8, ry: 0, anim: 'shock', expr: 'surprised' })], cam: { mode: 'close', on: 'kana' }, sfx: 'shock' },
    { say: ['narr', 'レンは、先月別れたばかりの、元カレだった。'], set: 'classroom', actors: [RN({ x: 0, z: 0.6, ry: 0, anim: 'idle', expr: 'normal' })], cam: { mode: 'mid', on: 'ren' } },
    { say: ['teacher', '法律で、どちらかが、クラスを移らないといけません。明日までに決めてください。'], set: 'classroom_front', actors: [{ id: 'teacher', x: 0, z: 0.6, anim: 'point' }], cam: { mode: 'mid', on: 'teacher' } },
    { say: { who: 'kana', text: 'わたし、このクラス、ずっと楽しみにしてたのに…', inner: true }, set: 'classroom', actors: [KN({ x: 0, z: 0.8, ry: 0, anim: 'sad', expr: 'sad' })], cam: { mode: 'close', on: 'kana' } },
    { dur: 2.2, say: { who: 'ren', text: '……。', silent: true }, set: 'classroom', actors: [RN({ x: 0, z: 0.6, ry: 0, anim: 'think', expr: 'normal' })], cam: { mode: 'close', on: 'ren' } },
    { end: { big: 'クラスを移るのは\nどっち…？', box: '後編は明日の朝6時', boxColor: '#ffd43b', small: '予想をコメントで！', read: 'クラスを移るのは、どっち？ 後編は、明日の朝6時！' }, set: 'classroom', tone: 'red', actors: [KN({ anim: 'sad', expr: 'sad' }), RN({ anim: 'think' })], cam: { mode: 'two', on: 'kana', on2: 'ren' } },
  ] },
  b: { shots: [
    { title: true, set: 'classroom', actors: [KN({ anim: 'sad', expr: 'sad' }), RN({ anim: 'think' })], cam: { mode: 'two', on: 'kana', on2: 'ren' } },
    { say: ['recap', '前回、元カレのレンと、同じクラスになってしまったカナ。法律で、どちらかが、クラスを移らないといけない。'], set: 'classroom', actors: [KN({ anim: 'sad', expr: 'sad' }), RN({ anim: 'think' })], cam: { mode: 'two', on: 'kana', on2: 'ren' } },
    { say: ['ren', 'オレが移るよ。'], set: 'classroom', actors: [RN({ x: 0, z: 0.6, ry: 0, anim: 'idle', expr: 'normal' })], cam: { mode: 'mid', on: 'ren' } },
    { say: ['kana', 'え…でも、レンだって、このクラス…'], set: 'classroom', actors: [KN({ x: 0, z: 0.8, ry: 0, anim: 'idle', expr: 'surprised' })], cam: { mode: 'mid', on: 'kana' } },
    { say: ['ren', 'いいって。カナ、ずっと、このクラスになりたがってたじゃん。'], set: 'classroom', actors: [RN({ x: 0, z: 0.6, ry: 0, anim: 'idle', expr: 'happy' })], cam: { mode: 'close', on: 'ren' } },
    { say: ['narr', 'レンが、このクラスにいる、最後の日。みんなが帰ったあと——'], telop: '1週間後', set: 'classroom_front', tone: 'sunset', sky: '#ffb27a', actors: [KN({ x: 0, z: 0.8, ry: 0, anim: 'idle', expr: 'normal' })], props: [BB('')], cam: { mode: 'full', on: 'kana' } },
    { say: ['narr', '黒板のすみに、小さな字が書いてあった。'], set: 'classroom_front', tone: 'sunset', sky: '#ffb27a', actors: [KN({ x: -1.6, z: -2.4, ry: 160, anim: 'idle', expr: 'surprised' })], props: [BB('いいクラスだから、楽しんで')], cam: { mode: 'custom', pos: [0, 2.4, 9.5], look: [0, 2.2, -4] }, sfx: 'ding', hold: 1.0 },
    { say: ['kana', '……レン。'], set: 'classroom_front', tone: 'sunset', sky: '#ffb27a', actors: [KN({ x: 0, z: 0.8, ry: 0, anim: 'idle', expr: 'sad' })], cam: { mode: 'close', on: 'kana' } },
    { say: ['kana', '…ありがと。'], set: 'classroom_front', tone: 'sunset', sky: '#ffb27a', actors: [KN({ x: 0, z: 0.8, ry: 0, anim: 'idle', expr: 'happy' })], cam: { mode: 'close', on: 'kana' }, fx: ['sparkle'] },
    { say: ['narr', 'カナは、その字を、消さずに、とっておいた。'], set: 'classroom_front', tone: 'sunset', sky: '#ffb27a', actors: [KN({ x: 1.6, z: -2.4, ry: 180, anim: 'idle', expr: 'happy' })], props: [BB('いいクラスだから、楽しんで')], cam: { mode: 'custom', pos: [0, 2.4, 9.5], look: [0, 2.0, -4] } },
    { end: { big: 'コメントで教えて！', box: '元恋人と同じクラス\n気まずい派？平気派？', pill: 'フォローで毎日2話更新', read: 'コメントで教えて！ 元恋人と同じクラス、気まずい派？ 平気派？' }, set: 'classroom_front', tone: 'sunset', sky: '#ffb27a', actors: [KN({ x: 0, z: 0.8, ry: 0, anim: 'wave', expr: 'happy' })], props: [BB('いいクラスだから、楽しんで')], cam: { mode: 'full', on: 'kana' } },
  ] },
};
