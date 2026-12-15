// 法律 第7話 もしもありがとうを言わないと罰金法ができたら（最終回）
const ANA = { id: 'ana', x: 0, z: -1.1, anim: 'idle' };
const anaCam = { mode: 'mid', on: 'ana', ly: 1.75 };
const SICK = (o) => Object.assign({ id: 'haruto_pj', x: 0, z: 0.8, anim: 'idle' }, o);
module.exports = {
  channel: 'houritsu', no: 7,
  title: 'もしも\nありがとうを言わないと\n罰金法ができたら',
  a: { shots: [
    { title: true, set: 'room_night', actors: [SICK({ anim: 'panic', expr: 'surprised' })], cam: { mode: 'wide', z: 8 } },
    { say: ['ana', '速報です。1日1回、だれかに「ありがとう」を言わないと、罰金になりました。'], badge: '速報', set: 'news', actors: [ANA], cam: anaCam, sfx: 'chime' },
    { say: ['ana', '期限は、毎晩0時です。'], set: 'news', actors: [ANA], card: { type: 'big', text: '0時までに\nありがとう', color: '#e0322b', top: 470 }, cam: anaCam },
    { say: ['narr', 'みんな、朝からありがとうを言いまくった。'], set: 'square', actors: [{ id: 'souta', x: -1.3, z: 0.6, ry: 30, anim: 'bow', expr: 'happy' }, { id: 'mio', x: 0, z: 1, anim: 'wave', expr: 'happy' }, { id: 'tenin', x: 1.3, z: 0.6, ry: -30, anim: 'bow', expr: 'happy' }], burst: [{ text: 'ありがとう！', x: 40, y: 480, w: 330, size: 44 }, { text: 'ありがとう！', x: 700, y: 560, w: 330, size: 44, at: 0.5 }, { text: 'ありがとう！', x: 370, y: 380, w: 330, size: 44, at: 1.0, color: '#ff7aa8' }], cam: { mode: 'wide', z: 9 } },
    { say: ['narr', 'ところがハルトは、今日、一日じゅうかぜで寝ていた。'], set: 'room', actors: [SICK({ x: -2.8, z: -1.3, anim: 'lie', expr: 'sleep' })], cam: { mode: 'custom', pos: [-1.2, 2.6, 2.8], look: [-2.8, 0.9, -1.2] }, fx: ['zzz'] },
    { say: ['haruto_pj', 'あかん！ 今日、まだだれにも言うてへん！'], set: 'room_night', actors: [SICK({ anim: 'shock', expr: 'surprised' })], card: { type: 'clock', text: '23:58', top: 470 }, cam: { mode: 'mid', on: 'haruto_pj' }, sfx: 'shock' },
    { say: ['haruto_pj', '家族は…みんなぐっすり寝てる。起こしたらかわいそうや…'], set: 'hallway_night', actors: [SICK({ x: 0, z: 0.4, anim: 'sad', expr: 'sad' })], cam: { mode: 'mid', on: 'haruto_pj' }, fx: ['zzz'] },
    { say: ['narr', 'スマホは、電池切れ。'], set: 'room_night', actors: [SICK({ anim: 'hold', item: 'phone_dead', expr: 'sad' })], card: { type: 'battery', pct: 0, top: 480 }, cam: { mode: 'mid', on: 'haruto_pj' }, sfx: 'shock' },
    { say: ['narr', '0時まで、あと1分。'], set: 'room_night', actors: [SICK({ anim: 'idle', expr: 'surprised' })], card: { type: 'clock', text: '23:59', top: 470 }, cam: { mode: 'mid', on: 'haruto_pj' }, sfx: 'tick' },
    { say: ['haruto_pj', 'だれか…だれかおらんのか…！'], set: 'room_night', actors: [SICK({ anim: 'panic', expr: 'surprised', spinY: 1.2 })], cam: { mode: 'full', on: 'haruto_pj' }, fx: ['sweat'] },
    { end: { big: 'ハルトは\n間に合う…？', box: '後編は明日の朝6時', boxColor: '#ffd43b', small: '予想をコメントで！', read: 'ハルトは、間に合う？ 後編は、明日の朝6時！' }, set: 'room_night', tone: 'red', actors: [SICK({ anim: 'panic', expr: 'surprised' })], card: { type: 'clock', text: '23:59', top: 1240 }, cam: { mode: 'full', on: 'haruto_pj' } },
  ] },
  b: { shots: [
    { title: true, set: 'room_night', actors: [SICK({ anim: 'idle', expr: 'surprised' })], card: { type: 'clock', text: '23:59', top: 1240 }, cam: { mode: 'wide', z: 8 } },
    { say: ['recap', '前回、0時まであと1分。ハルトは、まだだれにも「ありがとう」を言えていなかった。'], set: 'room_night', actors: [SICK({ anim: 'panic', expr: 'surprised' })], card: { type: 'clock', text: '23:59', top: 470 }, cam: { mode: 'full', on: 'haruto_pj' } },
    { dur: 2.0, set: 'room_night', actors: [SICK({ anim: 'idle', expr: 'sad', spinY: 1.5 })], card: { type: 'clock', text: '23:59:30', top: 470 }, cam: { mode: 'full', on: 'haruto_pj' }, sfx: 'tick' },
    { say: ['haruto_pj', '…あ。'], set: 'room_night', actors: [SICK({ anim: 'idle', expr: 'surprised' })], cam: { mode: 'mid', on: 'haruto_pj' }, burst: [{ text: 'ひらめき！', x: 640, y: 450, w: 320, size: 46 }], sfx: 'ding' },
    { say: ['haruto_pj', 'おった。いつも見てくれてる人が。'], set: 'room_night', actors: [SICK({ from: [0, 0.8], to: [0, 2.2], anim: 'walk', arrive: 'idle', expr: 'happy' })], cam: { mode: 'custom', pos: [0, 2.3, 6], look: [0, 1.9, 0] } },
    { say: ['haruto_pj', 'この動画を見てくれてる、あなた。'], set: 'room_night', actors: [SICK({ x: 0, z: 2.2, anim: 'point', expr: 'happy' })], cam: { mode: 'close', on: 'haruto_pj' } },
    { say: ['haruto_pj', '第1話から、ずっと見てくれて…ほんまに、ありがとう！', '第1話から、ずっと見てくれて、ほんまに、ありがとう！'], set: 'room_night', actors: [SICK({ x: 0, z: 2.2, anim: 'bow', expr: 'happy' })], cam: { mode: 'full', on: 'haruto_pj' }, fx: ['sparkle'] },
    { dur: 2.0, set: 'room_night', actors: [SICK({ x: 0, z: 2.2, anim: 'cheer', expr: 'happy' })], card: { type: 'big', text: '0:00 セーフ！', color: '#2f9e5a', top: 470 }, cam: { mode: 'full', on: 'haruto_pj' }, sfx: 'chime' },
    { say: ['narr', 'もしも法律！ シーズン1、見てくれてありがとう。'], set: 'stage', actors: [{ id: 'haruto', x: 0, z: 1.3, anim: 'wave', expr: 'happy' }, { id: 'mio', x: -1.0, z: 1.2, anim: 'wave', expr: 'happy' }, { id: 'souta', x: 1.0, z: 1.2, anim: 'wave', expr: 'happy' }, { id: 'ana', x: -2.0, z: 0.3, anim: 'wave', expr: 'happy' }, { id: 'police', x: 2.0, z: 0.3, anim: 'raise', expr: 'happy' }, { id: 'kotaro', x: -0.5, z: 2.4, anim: 'happy' }, { id: 'kapi', x: 0.6, z: 2.4 }], fx: ['confetti'], cam: { mode: 'wide', z: 11, y: 2.6 }, sfx: 'cheer' },
    { say: ['minna', 'ありがとうございましたー！'], set: 'stage', actors: [{ id: 'haruto', x: 0, z: 1.3, anim: 'bow', expr: 'happy' }, { id: 'mio', x: -1.0, z: 1.2, anim: 'bow', expr: 'happy' }, { id: 'souta', x: 1.0, z: 1.2, anim: 'bow', expr: 'happy' }, { id: 'ana', x: -2.0, z: 0.3, anim: 'bow', expr: 'happy' }, { id: 'police', x: 2.0, z: 0.3, anim: 'bow', expr: 'happy' }, { id: 'kotaro', x: -0.5, z: 2.4, anim: 'happy' }, { id: 'kapi', x: 0.6, z: 2.4 }], fx: ['confetti'], cam: { mode: 'wide', z: 11, y: 2.6 }, sfx: 'tada' },
    { end: { big: 'コメントで教えて！', box: '今日「ありがとう」を\n言いたい人は？', pill: 'フォローで毎日2話更新', read: 'コメントで教えて！ 今日、ありがとうを言いたい人は？' }, set: 'stage', actors: [{ id: 'haruto', x: -0.5, z: 1.3, anim: 'wave', expr: 'happy' }, { id: 'mio', x: 0.6, z: 1.2, anim: 'wave', expr: 'happy' }], cam: { mode: 'two', on: 'haruto', on2: 'mio' } },
  ] },
};
