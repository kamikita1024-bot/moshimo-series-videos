// 法律 第2話 もしも宿題禁止法ができたら
const ANA = { id: 'ana', x: 0, z: -1.1, anim: 'idle' };
const anaCam = { mode: 'mid', on: 'ana', ly: 1.75 };
module.exports = {
  channel: 'houritsu', no: 2,
  title: 'もしも\n宿題禁止法が\nできたら',
  a: { shots: [
    { title: true, set: 'room', actors: [{ id: 'haruto_home', x: 0, z: 0.8, anim: 'cheer', expr: 'happy' }], cam: { mode: 'wide', z: 9 } },
    { say: ['ana', '速報です。今日から、宿題禁止法が始まりました。'], badge: '速報', set: 'news', actors: [ANA], cam: anaCam, sfx: 'chime' },
    { say: ['ana', '家で宿題をすると、違法になります。'], set: 'news', actors: [ANA], card: { type: 'big', text: '宿題は 違法', color: '#e0322b', top: 470 }, cam: anaCam },
    { say: ['haruto_home', 'よっしゃー！ 今日から毎日ゲームし放題や！'], set: 'room', actors: [{ id: 'haruto_home', x: 0, z: 0.8, anim: 'cheer', expr: 'happy' }], cam: { mode: 'mid', on: 'haruto_home' }, burst: [{ text: 'やったー！', x: 640, y: 450, w: 320, size: 46 }] },
    { say: ['narr', 'ところが、その夜。'], set: 'houses_night', actors: [], cam: { mode: 'custom', pos: [0, 2.2, 9], look: [0, 2.0, -4] }, sfx: 'tick' },
    { dur: 2.2, set: 'room_night', actors: [{ id: 'souta_home', x: 2.3, z: -1.3, ry: 180, anim: 'write', item: 'pen' }], props: [{ type: 'lamp', x: 3.2, z: -2.4, s: 0.6 }], cam: { mode: 'custom', pos: [0.8, 2.4, 3.5], look: [2.3, 1.2, -1.8] }, burst: [{ text: 'カリカリ…', x: 560, y: 500, w: 340, size: 44, color: '#ffffff' }] },
    { say: ['haruto_home', 'ソウタ…まさか、勉強しとるんか！？'], set: 'houses_night', actors: [{ id: 'haruto_home', x: -1.4, z: 0.8, ry: 30, anim: 'shock', expr: 'surprised' }], cam: { mode: 'mid', on: 'haruto_home' }, burst: [{ text: '！？', x: 680, y: 450, w: 260, size: 80 }] },
    { say: ['narr', 'そこへ、宿題警察のパトロールが。'], set: 'houses_night', tone: 'red', actors: [{ id: 'police', from: [-4, 1], to: [0.3, 1], ry: 90, anim: 'walk', arrive: 'idle' }], cam: { mode: 'wide', z: 10 }, sfx: 'siren' },
    { say: ['police', 'この家から、えんぴつの音がします！'], set: 'houses_night', tone: 'red', actors: [{ id: 'police', x: 0.3, z: 1, anim: 'point', expr: 'angry' }], cam: { mode: 'mid', on: 'police' }, burst: [{ text: 'カリカリ…', x: 60, y: 500, w: 320, size: 42, color: '#ffffff' }] },
    { say: ['haruto_home', 'あかん！ ソウタがつかまってまう！'], set: 'houses_night', actors: [{ id: 'haruto_home', x: -0.2, z: 1, anim: 'headhold', expr: 'surprised' }], cam: { mode: 'close', on: 'haruto_home' }, fx: ['sweat'] },
    { end: { big: 'ソウタは\nどうなる…？', box: '後編は明日の朝6時', boxColor: '#ffd43b', small: '予想をコメントで！', read: 'ソウタは、どうなる？ 後編は、明日の朝6時！' }, set: 'houses_night', tone: 'red', actors: [{ id: 'police', x: 0.6, z: 1, anim: 'point', expr: 'angry' }, { id: 'haruto_home', x: -1.0, z: 1, anim: 'panic', expr: 'surprised' }], cam: { mode: 'two', on: 'police', on2: 'haruto_home' } },
  ] },
  b: { shots: [
    { title: true, set: 'room_night', actors: [{ id: 'souta_home', x: 0.6, z: 0.8, anim: 'hold', item: 'notebook' }, { id: 'police', x: -0.8, z: 0.8, anim: 'point' }], cam: { mode: 'wide', z: 9 } },
    { say: ['recap', '前回、宿題禁止法の夜、こっそり勉強していたソウタを、宿題警察が見つけた。'], set: 'room_night', actors: [{ id: 'souta_home', x: 0.7, z: 0.6, ry: -20, anim: 'hold', item: 'notebook', expr: 'surprised' }, { id: 'police', x: -0.8, z: 0.8, ry: 25, anim: 'point', expr: 'angry' }], cam: { mode: 'two', on: 'souta_home', on2: 'police' } },
    { say: ['police', 'それは宿題ですね？ 違法です！'], set: 'room_night', actors: [{ id: 'police', x: -0.3, z: 0.8, ry: 20, anim: 'point', expr: 'angry' }], cam: { mode: 'mid', on: 'police' } },
    { say: ['souta_home', 'ちがいます。これは、先生に出されたものじゃありません。'], set: 'room_night', actors: [{ id: 'souta_home', x: 0.4, z: 0.8, anim: 'hold', item: 'notebook', expr: 'normal' }], cam: { mode: 'mid', on: 'souta_home' } },
    { say: ['souta_home', 'ぼくが、自分で決めた勉強です。'], set: 'room_night', actors: [{ id: 'souta_home', x: 0.4, z: 0.8, anim: 'hold', item: 'notebook', expr: 'happy' }], card: { type: 'big', text: '恐竜のひみつ\nまとめ', color: '#2f9e5a', top: 470 }, cam: { mode: 'mid', on: 'souta_home' } },
    { say: ['police', '…自分で決めた勉強は、宿題ではない。合法です！'], set: 'room_night', actors: [{ id: 'police', x: -0.3, z: 0.8, anim: 'raise', expr: 'happy' }], card: { type: 'big', text: '合法', color: '#2f6fd6', top: 470, at: 1.6 }, cam: { mode: 'mid', on: 'police' }, sfx: [{ name: 'ding', at: 1.6 }] },
    { say: ['haruto_home', 'そんな抜け道があったんか！'], set: 'houses_night', actors: [{ id: 'haruto_home', x: -0.2, z: 1, anim: 'point', expr: 'surprised' }], cam: { mode: 'mid', on: 'haruto_home' }, burst: [{ text: 'ひらめき！', x: 640, y: 450, w: 320, size: 46 }], sfx: 'ding' },
    { say: ['narr', '次の日から、みんなが自分で決めた勉強を始めた。'], set: 'classroom', actors: [{ id: 'haruto', x: -2.3, z: 0.2, anim: 'write', item: 'pen' }, { id: 'souta', x: 0, z: -1.0, anim: 'write', item: 'pen' }, { id: 'mio', x: 2.3, z: -1.0, anim: 'write', item: 'pen' }], props: [{ type: 'label', text: 'ゲームの歴史', x: -2.3, y: 2.3, z: 0.2, w: 1.5, h: 0.45 }, { type: 'label', text: '恐竜', x: 0, y: 2.3, z: -1, w: 1.0, h: 0.45 }, { type: 'label', text: 'お菓子作り', x: 2.3, y: 2.3, z: -1, w: 1.4, h: 0.45 }], cam: { mode: 'wide', z: 9.5, y: 3.2 } },
    { say: ['ana', '続報です。宿題禁止法は、自習おすすめ法に変わりました。'], badge: '続報', set: 'news', actors: [ANA], card: { type: 'big', text: '自習おすすめ法', color: '#2f6fd6', top: 470 }, cam: anaCam, sfx: 'chime' },
    { say: ['haruto', '…結局、勉強しとるやん。'], set: 'classroom', actors: [{ id: 'haruto', x: 0, z: 0.6, anim: 'sitdesk', expr: 'sad' }], props: [{ type: 'desk', x: 0, z: 1.1 }], cam: { mode: 'mid', on: 'haruto', ly: 1.3 }, burst: [{ text: 'ズコー', x: 650, y: 420, w: 300, color: '#7a8cff', at: 1.0 }], sfx: [{ name: 'zukko', at: 1.0 }] },
    { end: { big: 'コメントで教えて！', box: '自分で決めて勉強するなら\nなにを調べたい？', pill: 'フォローで毎日2話更新', read: 'コメントで教えて！ 自分で決めて勉強するなら、なにを調べたい？' }, set: 'classroom', actors: [{ id: 'haruto', x: -0.8, z: 1, anim: 'wave', expr: 'happy' }, { id: 'souta', x: 0.8, z: 1, anim: 'hold', item: 'notebook', expr: 'happy' }], cam: { mode: 'two', on: 'haruto', on2: 'souta' } },
  ] },
};
