// 時代 第3話 もしも卑弥呼が天気予報士になったら
const desk = { id: 'caster', x: -1.3, z: -1.45, anim: 'idle' };
module.exports = {
  channel: 'jidai', no: 3,
  title: 'もしも卑弥呼が\n天気予報士になったら',
  a: { shots: [
    { title: true, set: 'studio', actors: [{ id: 'himiko', x: 0, z: 0.8, anim: 'raise', item: 'mirror', expr: 'happy' }], cam: { mode: 'wide', z: 10 } },
    { say: ['hakase', '今日は弥生時代と、テレビ局をまぜるぞい！ スイッチオン！'], set: 'lab', actors: [{ id: 'hakase', x: 0.6, z: 0.5, anim: 'cheer', expr: 'happy' }], cam: { mode: 'mid', on: 'hakase', dx: -0.4 }, sfx: [{ name: 'sparkle', at: 1.0 }] },
    { say: ['narr', 'お天気コーナーに現れたのは、弥生時代の女王、卑弥呼。'], telop: '生放送中', set: 'studio', actors: [{ id: 'himiko', x: 0.4, z: 0.8, anim: 'idle', expr: 'normal', popIn: 0.1 }], cam: { mode: 'full', on: 'himiko' }, flash: true, sfx: 'whoosh' },
    { say: ['caster', 'では、明日のお天気です。卑弥呼さん、どうぞ。'], set: 'studio', actors: [desk, { id: 'himiko', x: 1.3, z: 0.6, ry: -20, anim: 'idle' }], cam: { mode: 'mid', on: 'caster', dx: 0.4 } },
    { say: ['himiko', 'うむ。占ってしんぜよう。'], set: 'studio', actors: [{ id: 'himiko', x: 0.4, z: 0.8, anim: 'raise', item: 'mirror', expr: 'normal' }], cam: { mode: 'mid', on: 'himiko' }, burst: [{ text: 'キラーン', x: 640, y: 420, w: 300 }], fx: ['sparkle'], sfx: 'sparkle' },
    { say: ['himiko', '見えた。明日は、晴れじゃ！'], set: 'studio', actors: [{ id: 'himiko', x: 0.4, z: 0.8, anim: 'point', item: 'mirror', expr: 'happy' }], card: { type: 'big', text: '明日は 晴れ！', color: '#f08a00', top: 470 }, cam: { mode: 'mid', on: 'himiko' }, sfx: 'boom' },
    { say: ['amamiya', 'ちょっと待ってください！ 気象衛星では、明日は大雨です！'], set: 'studio_rain', actors: [{ id: 'amamiya', x: 0, z: 0.8, anim: 'point', expr: 'surprised' }], card: { type: 'radar', label: '雨雲レーダー（明日）', x: 150, y: 110, top: 430 }, cam: { mode: 'mid', on: 'amamiya' } },
    { say: ['narr', 'スタジオは、大さわぎに。'], set: 'studio', actors: [{ id: 'staff', x: -1.2, z: 0.4, anim: 'panic', expr: 'surprised' }, { id: 'caster', x: 1.2, z: 0.2, anim: 'headhold', expr: 'surprised' }], cam: { mode: 'wide', z: 9.5 }, sfx: 'siren' },
    { say: ['himiko', 'わらわの占いは、外れたことがない。'], set: 'studio', actors: [{ id: 'himiko', x: 0.4, z: 0.8, anim: 'armscross', expr: 'normal' }], cam: { mode: 'close', on: 'himiko' } },
    { say: ['amamiya', 'こっちは、最新の科学です！'], set: 'studio', actors: [{ id: 'himiko', x: -0.9, z: 0.6, ry: 35, anim: 'armscross', expr: 'angry' }, { id: 'amamiya', x: 0.9, z: 0.6, ry: -35, anim: 'point', expr: 'angry' }], cam: { mode: 'two', on: 'himiko', on2: 'amamiya' }, burst: [{ text: 'バチバチ', x: 390, y: 460, w: 300, color: '#ffd43b' }] },
    { end: { big: '当たるのは\nどっち…？', box: '後編は明日の朝6時', boxColor: '#ffd43b', small: '予想をコメントで！', read: '当たるのは、どっち？ 後編は、明日の朝6時！' }, set: 'studio', tone: 'red', actors: [{ id: 'himiko', x: -0.9, z: 0.6, ry: 35, anim: 'armscross', expr: 'angry' }, { id: 'amamiya', x: 0.9, z: 0.6, ry: -35, anim: 'point', expr: 'angry' }], cam: { mode: 'two', on: 'himiko', on2: 'amamiya' } },
  ] },
  b: { shots: [
    { title: true, set: 'studio', actors: [{ id: 'himiko', x: -0.9, z: 0.6, anim: 'raise', item: 'mirror' }, { id: 'amamiya', x: 0.9, z: 0.6, anim: 'point' }], cam: { mode: 'wide', z: 10 } },
    { say: ['recap', '前回、卑弥呼は晴れ、気象予報士は大雨と予報した。'], set: 'studio', actors: [{ id: 'himiko', x: -0.9, z: 0.6, ry: 35, anim: 'armscross', expr: 'angry' }, { id: 'amamiya', x: 0.9, z: 0.6, ry: -35, anim: 'point', expr: 'angry' }], cam: { mode: 'two', on: 'himiko', on2: 'amamiya' } },
    { say: ['narr', 'そして、次の日の朝。'], set: 'morning', actors: [], card: { type: 'clock', text: '6:00', top: 480 }, cam: { mode: 'custom', pos: [0, 2, 10], look: [0, 4, 0] }, sfx: 'chime' },
    { say: ['amamiya', 'えっ、雨雲が…それていく！？'], set: 'studio_rain', actors: [{ id: 'amamiya', x: 0, z: 0.8, anim: 'shock', expr: 'surprised' }], card: { type: 'radar', label: '雨雲レーダー（今）', x: 150, y: 110, move: 330, top: 430 }, cam: { mode: 'mid', on: 'amamiya' } },
    { say: ['narr', '空は、気持ちよく晴れた。'], set: 'morning', sky: '#8fd3ff', actors: [{ id: 'himiko', x: 0, z: 1, anim: 'cheer', expr: 'happy' }], fx: ['sparkle'], cam: { mode: 'full', on: 'himiko' }, sfx: 'tada' },
    { say: ['caster', '卑弥呼さん、どうして分かったんですか？'], set: 'studio', actors: [{ id: 'caster', x: -0.8, z: 0.6, ry: 40, anim: 'hold', item: 'mic' }, { id: 'himiko', x: 0.9, z: 0.6, ry: -30, anim: 'idle', expr: 'happy' }], cam: { mode: 'two', on: 'caster', on2: 'himiko' } },
    { say: ['himiko', '昨日の夕方、西の空が赤く焼けておった。'], telop: '昨日の夕方', set: 'sunset', actors: [{ id: 'himiko', x: 0, z: 1.5, ry: 180, anim: 'idle' }], cam: { mode: 'custom', pos: [1.5, 2.2, 6.5], look: [0, 2.5, -6] } },
    { say: ['himiko', 'それに、ツバメが高く飛んでおった。晴れのしるしじゃ。'], set: 'sunset', actors: [{ id: 'himiko', x: -0.8, z: 1.5, anim: 'point', ry: 20 }, { id: 'swallow', from: [3, -1, 4.5], to: [-3, -2, 5.5], ry: -90, linear: true }, { id: 'swallow', from: [4.5, -2, 3.8], to: [-2, -3, 4.8], ry: -90, linear: true }], cam: { mode: 'custom', pos: [0, 2.5, 8], look: [0, 3.2, 0] } },
    { say: ['narr', '夕焼けの次の日は晴れ。昔の人は、空を見て天気を読んでいた。'], telop: '観天望気（かんてんぼうき）', set: 'sunset', actors: [{ id: 'himiko', x: 0, z: 1, anim: 'idle', expr: 'happy' }], cam: { mode: 'full', on: 'himiko' } },
    { say: ['amamiya', '占いじゃなくて…観察だったんですね！'], set: 'studio', actors: [{ id: 'amamiya', x: 0, z: 0.8, anim: 'clap', expr: 'happy' }], cam: { mode: 'mid', on: 'amamiya' }, burst: [{ text: 'なるほど！', x: 650, y: 440, w: 320, size: 46 }] },
    { say: ['himiko', '鏡は…ただのおしゃれじゃ。'], set: 'studio', actors: [{ id: 'himiko', x: -0.7, z: 0.8, anim: 'raise', item: 'mirror', expr: 'happy' }, { id: 'amamiya', x: 1.0, z: 0.4, ry: -30, anim: 'shock', expr: 'surprised', then: { at: 2.0, anim: 'shock' } }], cam: { mode: 'two', on: 'himiko', on2: 'amamiya' }, burst: [{ text: 'ズコーッ', x: 620, y: 420, w: 320, at: 1.6, color: '#7a8cff' }], sfx: [{ name: 'zukko', at: 1.6 }] },
    { end: { big: 'コメントで教えて！', box: '知ってる天気の\nことわざは？', pill: 'フォローで毎日2話更新', read: 'コメントで教えて！ 知ってる天気のことわざは？' }, set: 'studio', actors: [{ id: 'himiko', x: -0.9, z: 0.6, anim: 'wave', item: 'mirror', expr: 'happy' }, { id: 'amamiya', x: 0.9, z: 0.6, anim: 'wave', expr: 'happy' }], cam: { mode: 'two', on: 'himiko', on2: 'amamiya' } },
  ] },
};
