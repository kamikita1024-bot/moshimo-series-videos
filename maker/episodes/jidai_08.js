// 時代 第8話 もしも平安貴族がLINEで告白したら（シーズン2 第1話・人物は架空）
const W1 = '月見れば　君の既読が　気になりて\nスマホ持つ手に　夜もふけにけり';
const W2 = 'スタンプで　足りぬ気持ちを　どう言おう\n明日も隣で　「おはよう」と言う';
const Y = (o) => Object.assign({ id: 'yui', x: -0.8, z: 0.8, ry: 25, anim: 'idle' }, o);
const T = (o) => Object.assign({ id: 'tsukihiko', x: 0.9, z: 0.6, ry: -25, anim: 'idle' }, o);
const YH = (o) => Object.assign({ id: 'yui_home', x: 0, z: 0.8, anim: 'hold', item: 'phone' }, o);
module.exports = {
  channel: 'jidai', no: 8,
  title: 'もしも平安貴族が\nLINEで告白したら',
  a: { shots: [
    { title: true, set: 'classroom', actors: [Y({ anim: 'hold', item: 'phone', expr: 'surprised' }), T({ anim: 'hold', item: 'phone', expr: 'blush' })], cam: { mode: 'wide', z: 9 } },
    { say: ['hakase', 'シーズン2じゃ！ 平安の貴公子を、今の高校へ転校させるぞい！'], set: 'lab', actors: [{ id: 'hakase', x: 0.6, z: 0.5, anim: 'point', expr: 'happy' }], cam: { mode: 'mid', on: 'hakase', dx: -0.4 }, burst: [{ text: '転校\nスタート！', x: 80, y: 480, w: 300 }], sfx: 'sparkle' },
    { say: ['narr', 'そのころ、高校生のゆいのスマホに、毎晩ふしぎなメッセージが届いていた。'], telop: '現代・ゆいの部屋', set: 'room_night', tone: 'indoor', actors: [YH({ expr: 'normal' })], cam: { mode: 'mid', on: 'yui_home' }, sfx: 'notify' },
    { say: ['narr', W1, '月見れば、君の既読が、気になりて。スマホ持つ手に、夜もふけにけり。'], tag: '知らない人から', tagColor: '#d9c4ff', set: 'room_night', tone: 'indoor', actors: [YH({ expr: 'surprised' })], card: { type: 'post', user: '知らない人', color: '#4a5aa8', text: W1, foot: '22:00 受信', top: 420 }, cam: { mode: 'mid', on: 'yui_home' }, hold: 0.6 },
    { say: ['yui_home', '知らない人から、毎晩、和歌だけ届くんだけど…。'], set: 'room_night', tone: 'indoor', actors: [YH({ anim: 'think', item: null, expr: 'sad' })], cam: { mode: 'close', on: 'yui_home' } },
    { say: { who: 'yui_home', text: '既読つけたら、返歌しなきゃいけないの…？', inner: true }, set: 'room_night', tone: 'indoor', actors: [YH({ expr: 'surprised' })], fx: ['sweat'], cam: { mode: 'close', on: 'yui_home' } },
    { say: ['sensei', '今日から転校してきた、ツキヒコくんです。'], telop: '次の日', set: 'classroom_front', actors: [{ id: 'sensei', x: -1.0, z: 0.4, ry: 20, anim: 'point' }, T({ x: 0.8, z: 0.8, ry: -10 })], cam: { mode: 'two', on: 'sensei', on2: 'tsukihiko' }, sfx: 'door' },
    { say: ['tsukihiko', '月彦と申す。よしなに。', 'ツキヒコと申す。よしなに。'], set: 'classroom_front', actors: [T({ x: 0, z: 0.8, ry: 0, anim: 'chest', expr: 'happy' })], cam: { mode: 'mid', on: 'tsukihiko' } },
    { say: ['narr', 'ツキヒコくんは、ゆいの隣の席になった。'], set: 'classroom', actors: [Y({ x: -0.9, z: 0.9, ry: 20, anim: 'sitdesk' }), T({ x: 0.9, z: 0.9, ry: -20, anim: 'sitdesk' })], cam: { mode: 'custom', pos: [0, 2.0, 5.8], look: [0, 0.9, 0.9] } },
    { say: ['narr', 'すると、となりで、ツキヒコくんがスマホを打ち始めた。'], set: 'classroom', actors: [T({ x: 0.9, z: 0.9, ry: -20, anim: 'hold', item: 'phone', expr: 'blush' })], card: { type: 'notify', app: 'メッセージ', color: '#4a5aa8', text: '知らない人：新しい和歌が届きました', top: 430, at: 1.6 }, cam: { mode: 'mid', on: 'tsukihiko' }, sfx: [{ name: 'notify', at: 1.6 }] },
    { say: ['yui', 'え…まさか…！'], set: 'classroom', actors: [Y({ x: 0, z: 0.8, ry: 0, anim: 'shock', item: 'phone', expr: 'surprised' })], cam: { mode: 'close', on: 'yui' }, burst: [{ text: '！？', x: 680, y: 450, w: 260, size: 80 }], sfx: 'shock' },
    { end: { big: '送り主は\n隣の席…！？', box: '後編は明日の朝6時', boxColor: '#ffd43b', small: '予想をコメントで！', read: '送り主は、隣の席？ 後編は、明日の朝6時！' }, set: 'classroom', tone: 'red', actors: [Y({ anim: 'shock', item: 'phone', expr: 'surprised' }), T({ anim: 'hold', item: 'phone', expr: 'blush' })], cam: { mode: 'two', on: 'yui', on2: 'tsukihiko' } },
  ] },
  b: { shots: [
    { title: true, set: 'classroom', actors: [Y({ anim: 'hold', item: 'phone', expr: 'surprised' }), T({ anim: 'hold', item: 'phone', expr: 'blush' })], cam: { mode: 'wide', z: 9 } },
    { say: ['recap', '前回、ゆいに毎晩届いていた和歌。送り主は、隣の席の転校生、ツキヒコくんだった。'], set: 'classroom', actors: [Y({ anim: 'shock', item: 'phone', expr: 'surprised' }), T({ anim: 'hold', item: 'phone', expr: 'blush' })], cam: { mode: 'two', on: 'yui', on2: 'tsukihiko' } },
    { say: ['tsukihiko', '麿の歌、届いておったか。', 'まろの歌、届いておったか。'], set: 'classroom', actors: [T({ x: 0, z: 0.8, ry: 0, anim: 'chest', expr: 'blush' })], cam: { mode: 'mid', on: 'tsukihiko' }, fx: ['sparkle'] },
    { say: ['yui', 'う、うん…。でも、返歌とか、むりだし…。'], set: 'classroom', actors: [Y({ x: 0, z: 0.8, ry: 0, anim: 'hold', item: 'phone', expr: 'blush' })], cam: { mode: 'mid', on: 'yui' } },
    { say: ['narr', 'ゆいは、スタンプを1個だけ送った。'], set: 'classroom', actors: [Y({ x: 0, z: 0.8, ry: 0, anim: 'hold', item: 'phone', expr: 'normal' })], card: { type: 'phone', app: 'メッセージ', color: '#2fa36b', lines: ['ツキヒコ：（和歌）', 'ゆい：（スタンプ）👍'], hl: 1, top: 400 }, cam: { mode: 'mid', on: 'yui' }, sfx: 'notify' },
    { say: ['tsukihiko', 'な、なんと！ 姫から、絵のお返事が！'], set: 'classroom', actors: [T({ x: 0, z: 0.8, ry: 0, anim: 'cheer', item: 'phone', expr: 'surprised' })], cam: { mode: 'full', on: 'tsukihiko' }, burst: [{ text: 'ははーっ！', x: 640, y: 440, w: 320 }], fx: ['sparkle'] },
    { say: ['narr', 'ツキヒコくんは、スタンプ1個で、一日じゅう大さわぎ。'], set: 'classroom', actors: [T({ from: [-3, 0.9], to: [3, 0.9], ry: 90, anim: 'run', item: 'phone', expr: 'happy' }), { id: 'cls1', x: -1.6, z: -0.4, anim: 'clap', expr: 'happy' }, { id: 'cls2', x: 1.6, z: -0.4, anim: 'clap', expr: 'happy' }], fx: ['confetti'], cam: { mode: 'wide', z: 9 } },
    { say: ['cls2', 'スタンプ1個で、あんなによろこぶ？'], set: 'classroom', actors: [{ id: 'cls2', x: 0, z: 0.8, anim: 'think', expr: 'happy' }], cam: { mode: 'mid', on: 'cls2' } },
    { say: { who: 'yui', text: '…なんか、ちょっと、かわいいかも。', inner: true }, set: 'classroom', actors: [Y({ x: 0, z: 0.8, ry: 0, anim: 'hold', item: 'phone', expr: 'blush' })], fx: ['hearts'], cam: { mode: 'close', on: 'yui' } },
    { say: ['narr', 'その夜。ゆいは、はじめて自分で、一首よんでみた。'], set: 'room_night', tone: 'indoor', actors: [YH({ anim: 'hold', expr: 'blush' })], card: { type: 'post', user: 'ゆい', color: '#e0507a', text: W2, foot: '返歌：ツキヒコくんへ', top: 420 }, cam: { mode: 'mid', on: 'yui_home' }, hold: 2.2, sfx: 'notify' },
    { say: ['tsukihiko', '……これは、恋の歌で、おじゃるか…？'], set: 'heian_night', actors: [T({ x: 0, z: 0.8, ry: 0, anim: 'hold', item: 'phone', expr: 'blush' })], cam: { mode: 'close', on: 'tsukihiko' }, burst: [{ text: 'ドキッ', x: 640, y: 440, w: 300, color: '#ff7aa8' }], fx: ['hearts'], sfx: 'heart' },
    { say: ['yui_home', 'ち、ちがうし！ …たぶん。'], set: 'room_night', tone: 'indoor', actors: [YH({ anim: 'headhold', item: null, expr: 'blush' })], fx: ['hearts'], cam: { mode: 'close', on: 'yui_home' } },
    { end: { big: 'コメントで教えて！', box: '好きな人に送るなら\n長文と一言どっち？', pill: 'フォローで毎日2話更新', read: 'コメントで教えて！ 好きな人に送るなら、長文と一言、どっち？' }, set: 'classroom', actors: [Y({ anim: 'hold', item: 'phone', expr: 'blush' }), T({ anim: 'wave', item: 'phone', expr: 'happy' })], fx: ['hearts'], cam: { mode: 'two', on: 'yui', on2: 'tsukihiko' } },
  ] },
};
