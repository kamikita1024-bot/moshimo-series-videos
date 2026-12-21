// 時代 第14話 もしも昭和のヤンキーが今の高校の生徒会長になったら（シーズン2 最終回・人物は架空）
const RY = (o) => Object.assign({ id: 'ryuji', x: 0, z: -2.2, y: 1.0, anim: 'idle' }, o);
const podCam = { mode: 'custom', pos: [0, 3.0, 3.4], look: [0, 2.7, -2.2] };
const NB = (o) => Object.assign({ id: 'noboru', x: 0, z: 0.8, anim: 'idle' }, o);
const crowd = (o = {}) => [{ id: 'cls1', x: -2.6, z: 2.0, ry: 165, anim: o.a || 'idle', expr: o.e }, { id: 'cls2', x: 2.0, z: 2.6, ry: 195, anim: o.a || 'idle', expr: o.e }, { id: 'cls3', x: 3.2, z: 1.6, ry: 200, anim: o.a || 'idle', expr: o.e }];
const hallCam = { mode: 'custom', pos: [-0.6, 3.6, 9.0], look: [0.2, 1.9, -0.5] };
module.exports = {
  channel: 'jidai', no: 14,
  title: 'もしも昭和のヤンキーが\n今の高校の\n生徒会長になったら',
  a: { shots: [
    { title: true, set: 'gym', actors: [RY({ anim: 'armscross', expr: 'angry' })], cam: podCam },
    { say: ['hakase', 'シーズン2の最終回じゃ！ 昭和の番長を、今の高校へ送るぞい！'], set: 'lab', actors: [{ id: 'hakase', x: 0.6, z: 0.5, anim: 'cheer', expr: 'happy' }], cam: { mode: 'mid', on: 'hakase', dx: -0.4 }, sfx: 'sparkle' },
    { say: ['narr', '生徒会選挙の日。リーゼントの転校生が、立候補した。'], telop: '現代・生徒会選挙', set: 'gym', actors: [RY({ anim: 'armscross', expr: 'angry' })].concat(crowd()), cam: hallCam },
    { say: ['ryuji', '1年D組、龍二。', 'いちねんディーぐみ、りゅうじ。'], set: 'gym', actors: [RY({ anim: 'idle', expr: 'angry' })], cam: podCam },
    { say: ['ryuji', '校則なんて、ぜんぶ、ぶっ壊す！'], set: 'gym', actors: [RY({ anim: 'fist', expr: 'angry' })], cam: podCam, burst: [{ text: 'ドーン', x: 640, y: 440, w: 300 }], shake: true, sfx: 'boom' },
    { say: ['narr', '全校生徒が、ざわついた。'], set: 'gym', actors: [RY({ anim: 'fist', expr: 'angry' })].concat(crowd({ a: 'shock', e: 'surprised' })), cam: hallCam },
    { say: ['cls2', 'え、やばくない…？'], set: 'gym', actors: [{ id: 'cls2', x: 0, z: 0.8, anim: 'think', expr: 'surprised' }], cam: { mode: 'mid', on: 'cls2' } },
    { say: ['narr', 'でも、龍二がほんとうに壊したかったのは、校則じゃなかった。'], set: 'gym', actors: [RY({ anim: 'idle', expr: 'normal' })], cam: podCam },
    { say: ['ryuji', 'オレが、ほんとうに壊したいのは……'], set: 'gym', actors: [RY({ anim: 'point', expr: 'angry' })], cam: { mode: 'custom', pos: [0, 3.45, 1.0], look: [0, 3.3, -2.2] }, sfx: 'drumroll', hold: 1.0 },
    { end: { big: 'ほんとうに\n壊したいものは…？', box: '後編は明日の朝6時', boxColor: '#ffd43b', small: '予想をコメントで！', read: 'ほんとうに、壊したいものは？ 後編は、明日の朝6時！' }, set: 'gym', tone: 'red', actors: [RY({ anim: 'point', expr: 'angry' })], cam: podCam },
  ] },
  b: { shots: [
    { title: true, set: 'gym', actors: [RY({ anim: 'point', expr: 'angry' })], cam: podCam },
    { say: ['recap', '前回、リーゼントの転校生、龍二が、生徒会長に立候補。「校則をぶっ壊す」と言ったが、ほんとうに壊したいものは、別にあった。'], set: 'gym', actors: [RY({ anim: 'point', expr: 'angry' })].concat(crowd({ a: 'shock', e: 'surprised' })), cam: hallCam },
    { say: ['cls1', 'ノボル、またやれよ、あのモノマネ！'], telop: '1週間前', set: 'classroom', actors: [{ id: 'cls1', x: -1.2, z: 0.6, ry: 30, anim: 'point', expr: 'happy' }, NB({ x: 0.6, z: 0.6, ry: -20, anim: 'sad', expr: 'sad' }), { id: 'cls3', x: 1.8, z: 0.2, ry: -30, anim: 'clap', expr: 'happy' }], cam: { mode: 'wide', z: 8 } },
    { say: ['noboru', 'あ、うん…。ハハ…。'], set: 'classroom', actors: [NB({ anim: 'sad', expr: 'sad' })], cam: { mode: 'close', on: 'noboru' } },
    { say: ['narr', 'ノボルは、ずっと、いじられ役を我慢していた。それを、龍二は見ていた。'], set: 'classroom', actors: [NB({ x: -0.8, anim: 'sad', expr: 'sad' }), { id: 'ryuji', x: 1.4, z: -0.6, ry: -30, anim: 'armscross', expr: 'angry' }], cam: { mode: 'wide', z: 8 } },
    { say: ['ryuji', 'オレが壊したいのは、この学校の、仲間を笑う空気だ。'], set: 'gym', actors: [RY({ anim: 'fist', expr: 'angry' })], cam: podCam },
    { say: ['ryuji', '仲間を笑うやつは、オレが許さねぇ。'], set: 'gym', actors: [RY({ anim: 'point', expr: 'angry' })], cam: { mode: 'custom', pos: [0, 3.45, 1.0], look: [0, 3.3, -2.2] }, burst: [{ text: 'ギロッ', x: 660, y: 430, w: 280 }] },
    { dur: 2.0, say: { who: 'narr', text: '……。', silent: true }, set: 'gym', actors: [RY({ anim: 'armscross', expr: 'angry' })].concat(crowd({ e: 'surprised' })), cam: hallCam },
    { say: ['noboru', '…ぼく、龍二くんに、入れます。'], set: 'gym', actors: [NB({ z: 1.4, ry: 0, anim: 'raise', expr: 'normal' })], cam: { mode: 'mid', on: 'noboru' } },
    { say: ['narr', '龍二は、生徒会長になった。'], set: 'gym', actors: [RY({ anim: 'idle', expr: 'happy' })].concat(crowd({ a: 'clap', e: 'happy' })), card: { type: 'big', text: '当選\n龍二', color: '#e0322b', top: 460 }, fx: ['confetti'], cam: hallCam, sfx: 'tada' },
    { say: ['ryuji', 'ノボル。副会長、やってくれ。'], set: 'classroom', actors: [{ id: 'ryuji', x: -0.8, z: 0.8, ry: 30, anim: 'point', expr: 'happy' }, NB({ x: 0.8, z: 0.8, ry: -30, anim: 'shock', expr: 'surprised', then: { at: 1.5, anim: 'cheer', expr: 'happy' } })], cam: { mode: 'two', on: 'ryuji', on2: 'noboru' } },
    { say: ['narr', 'もしも時代リミックス！ シーズン2、おしまい。'], set: 'stage', actors: [{ id: 'hakase', x: 0, z: 1.2, anim: 'wave', expr: 'happy' }, { id: 'ryuji', x: -1.0, z: 1.4, anim: 'armscross', expr: 'happy' }, { id: 'noboru', x: 1.0, z: 1.4, anim: 'cheer', expr: 'happy' }, { id: 'tsukihiko', x: -2.0, z: 0.4, anim: 'wave', expr: 'happy' }, { id: 'hana', x: 2.0, z: 0.4, anim: 'wave', expr: 'happy' }, { id: 'homura_s', x: -0.6, z: -0.2, anim: 'raise', expr: 'happy' }, { id: 'mirai', x: 0.7, z: -0.2, anim: 'wave', expr: 'happy' }], fx: ['confetti'], cam: { mode: 'wide', z: 11, y: 2.8 }, sfx: 'cheer' },
    { end: { big: 'コメントで教えて！', box: 'あなたの学校で1つだけ\nルールを変えられるなら？', pill: 'フォローで毎日2話更新', read: 'コメントで教えて！ あなたの学校で、1つだけルールを変えられるなら？' }, set: 'classroom', actors: [{ id: 'ryuji', x: -0.8, z: 0.8, ry: 25, anim: 'armscross', expr: 'happy' }, NB({ x: 0.8, z: 0.8, ry: -25, anim: 'wave', expr: 'happy' })], cam: { mode: 'two', on: 'ryuji', on2: 'noboru' } },
  ] },
};
