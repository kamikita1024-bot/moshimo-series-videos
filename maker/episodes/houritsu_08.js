// 法律 第8話 もしも「w」や「草」を打ったら声に出して笑わないといけない法ができたら（シーズン2 第1話）
const ANA = { id: 'ana', x: 0, z: -1.1, anim: 'idle' };
const anaCam = { mode: 'mid', on: 'ana', ly: 1.75 };
const R = (o) => Object.assign({ id: 'riku_s', x: -1.6, z: 0.4, ry: 20, anim: 'sitdesk' }, o);
const K = (o) => Object.assign({ id: 'kana', x: 0, z: 0.9, anim: 'sitdesk' }, o);
const S = (o) => Object.assign({ id: 'souta', x: 1.6, z: 0.4, ry: -20, anim: 'sitdesk' }, o);
const TC = (o) => Object.assign({ id: 'teacher', x: 0, z: -1.6, anim: 'idle' }, o);
const all = (a, e) => [R({ anim: a, expr: e }), K({ anim: a, expr: e }), S({ anim: a, expr: e })];
const roomCam = { mode: 'custom', pos: [0, 3.0, 7.5], look: [0, 1.2, 0] };
module.exports = {
  channel: 'houritsu', no: 8,
  title: 'もしも\n「w」や「草」を打ったら\n声に出して笑う\n法ができたら',
  a: { shots: [
    { title: true, set: 'classroom', actors: all('idle', 'normal'), cam: roomCam },
    { say: ['ana', '速報です。メッセージで「w」や「草」を打ったら、声に出して笑わないといけなくなりました。', '速報です。メッセージで、ダブリューや、草を打ったら、声に出して笑わないといけなくなりました。'], badge: '速報', set: 'news', actors: [ANA], cam: anaCam, sfx: 'chime' },
    { say: ['ana', '「w」1個につき、「ハ」を1回です。', 'ダブリュー1個につき、ハを1回です。'], set: 'news', actors: [ANA], card: { type: 'big', text: 'w 1個で\n「ハ」1回', color: '#e0322b', top: 470 }, cam: anaCam },
    { say: ['narr', '授業中。クラスのグループには、「w」が飛びかっていた。', '授業中。クラスのグループには、ダブリューが飛びかっていた。'], set: 'classroom', actors: all('sitdesk', 'normal').concat([TC({ ry: 0, anim: 'point' })]), card: { type: 'phone', app: '2年A組', color: '#2fa36b', lines: ['リク：先生の寝ぐせw', 'カナ：www', 'ソウタ：wwwww'], top: 400 }, cam: roomCam, sfx: [{ name: 'notify', at: 0.3 }, { name: 'notify', at: 0.9 }, { name: 'notify', at: 1.5 }] },
    { say: ['kana', 'ハ。ハ。ハ。', 'は。は。は。'], tag: '無表情のカナ', set: 'classroom', actors: [K({ anim: 'idle' })], cam: { mode: 'mid', on: 'kana' } },
    { say: ['souta', 'ハ。ハ。ハ。ハ。ハ。', 'は。は。は。は。は。'], tag: '無表情のソウタ', set: 'classroom', actors: [S({ x: 0, z: 0.9, ry: 0, anim: 'idle' })], cam: { mode: 'mid', on: 'souta' } },
    { dur: 2.2, say: { who: 'teacher', text: '……。', silent: true }, set: 'classroom', actors: [TC({ x: 0, z: 0.6, anim: 'idle', expr: 'surprised' })], cam: { mode: 'mid', on: 'teacher' }, burst: [{ text: 'シーン…', x: 600, y: 440, w: 330, color: '#9fb8ff' }] },
    { say: ['narr', 'そこへ、リクが「草」を連打した。'], set: 'classroom', actors: [R({ x: 0, z: 0.9, ry: 0, anim: 'hold', item: 'phone', expr: 'happy' })], card: { type: 'phone', app: '2年A組', color: '#2fa36b', lines: ['リク：草', 'リク：草草草', 'リク：草草草草草草草'], hl: 2, top: 400 }, cam: { mode: 'mid', on: 'riku_s' }, sfx: [{ name: 'notify', at: 0.2 }, { name: 'notify', at: 0.6 }, { name: 'notify', at: 1.0 }] },
    { say: ['souta', 'や、やめろリク！ 「草」1個で、3回笑うんだぞ！', 'や、やめろリク！ 草1個で、3回笑うんだぞ！'], set: 'classroom', actors: [S({ x: 0, z: 0.9, ry: 0, anim: 'panic', expr: 'surprised' })], cam: { mode: 'mid', on: 'souta' }, fx: ['sweat'] },
    { say: ['minna', 'ハハハ。ハハハ。ハハハ。ハハハ。', 'ははは。ははは。ははは。ははは。'], tag: 'クラスのみんな（無表情）', set: 'classroom', tone: 'red', shake: true, shakeDur: 2, actors: all('idle', 'normal').concat([TC({ anim: 'headhold', expr: 'surprised' })]), cam: roomCam },
    { end: { big: '教室は\nどうなる…？', box: '後編は明日の朝6時', boxColor: '#ffd43b', small: '予想をコメントで！', read: '教室は、どうなる？ 後編は、明日の朝6時！' }, set: 'classroom', tone: 'red', actors: all('idle', 'normal'), cam: roomCam },
  ] },
  b: { shots: [
    { title: true, set: 'classroom', actors: all('idle', 'normal'), cam: roomCam },
    { say: ['recap', '前回、「w」を打ったら声に出して笑う法ができた。リクの「草」連打で、教室じゅうが無表情で笑いはじめた。', '前回、ダブリューを打ったら、声に出して笑う法ができた。リクの、草の連打で、教室じゅうが、無表情で笑いはじめた。'], set: 'classroom', tone: 'red', actors: all('idle', 'normal').concat([TC({ anim: 'headhold', expr: 'surprised' })]), cam: roomCam },
    { say: ['narr', '棒読みの笑いは、10分つづいた。'], set: 'classroom', actors: all('tired', 'sad'), card: { type: 'big', text: '棒読み\n10分経過', color: '#7a8cff', top: 460 }, cam: roomCam },
    { say: ['souta', 'ハハ…ハ…ハッ…', 'はは、は、はっ'], set: 'classroom', actors: [S({ x: 0, z: 0.9, ry: 0, anim: 'tired', expr: 'normal' })], cam: { mode: 'close', on: 'souta' } },
    { say: ['narr', 'そのとき、ソウタが、本気でふきだした。'], set: 'classroom', actors: [S({ x: 0, z: 0.9, ry: 0, anim: 'shock', expr: 'happy' })], cam: { mode: 'mid', on: 'souta' }, burst: [{ text: 'ブフッ！', x: 640, y: 440, w: 300 }] },
    { say: ['souta', 'だめだ…みんなの顔、真顔すぎて…！', 'だめだ、みんなの顔、真顔すぎて！'], set: 'classroom', actors: [S({ x: 0, z: 0.9, ry: 0, anim: 'headhold', expr: 'happy' })], cam: { mode: 'mid', on: 'souta' }, fx: ['sparkle'] },
    { say: ['narr', '本物の笑いが、クラスじゅうに広がった。'], set: 'classroom', actors: all('clap', 'happy').concat([TC({ anim: 'idle', expr: 'surprised' })]), fx: ['confetti'], cam: roomCam, sfx: 'cheer' },
    { say: ['teacher', 'ハハハ！ …おっと、先生もか。'], set: 'classroom', actors: [TC({ x: 0, z: 0.6, anim: 'clap', expr: 'happy' })], cam: { mode: 'mid', on: 'teacher' } },
    { say: ['kana', 'ほんとに笑ったの、いつぶりだろ。'], set: 'classroom', actors: [K({ anim: 'idle', expr: 'happy' })], cam: { mode: 'close', on: 'kana' }, fx: ['hearts'] },
    { say: ['ana', '続報です。今日、ある教室で、本物の笑いが観測されました。'], badge: '続報', set: 'news', actors: [ANA], card: { type: 'big', text: '本物の笑い\n観測', color: '#e0507a', top: 470 }, cam: anaCam, sfx: 'chime' },
    { end: { big: 'コメントで教えて！', box: 'LINEで「www」打つとき\n本当に笑ってる？', pill: 'フォローで毎日2話更新', read: 'コメントで教えて！ ダブリューを打つとき、本当に笑ってる？' }, set: 'classroom', actors: all('cheer', 'happy'), cam: roomCam },
  ] },
};
