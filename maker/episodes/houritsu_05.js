// 法律 第5話 もしもペットにも選挙権ができたら（候補者はすべて架空。政党や実在の政治家は出さない）
const ANA = { id: 'ana', x: 0, z: -1.1, anim: 'idle' };
const anaCam = { mode: 'mid', on: 'ana', ly: 1.75 };
const dogs = [{ id: 'dog', x: -2.2, z: 1.6, ry: 30 }, { id: 'kotaro', x: -1.4, z: 2.0, ry: 20 }];
const cats = [{ id: 'cat', x: 1.6, z: 1.8, ry: -30 }, { id: 'cat', x: 2.3, z: 1.4, ry: -40 }];
module.exports = {
  channel: 'houritsu', no: 5,
  title: 'もしも\nペットにも\n選挙権ができたら',
  a: { shots: [
    { title: true, set: 'square', actors: [{ id: 'haruto_home', x: -0.6, z: 1, anim: 'wave' }, { id: 'kotaro', x: 0.7, z: 1.4, anim: 'happy' }], cam: { mode: 'wide', z: 8 } },
    { say: ['ana', '速報です。今日から、ペットにも選挙権があたえられました。'], badge: '速報', set: 'news', actors: [ANA], cam: anaCam, sfx: 'chime' },
    { say: ['ana', '来週、ペットだけが投票する、町長選挙があります。'], set: 'news', actors: [ANA], card: { type: 'big', text: '投票できるのは\nペットだけ', color: '#e0322b', top: 470 }, cam: anaCam },
    { say: ['haruto_home', 'コタロウ、お前も投票できるんやって！'], set: 'room', actors: [{ id: 'haruto_home', x: -0.5, z: 0.8, ry: 25, anim: 'point', expr: 'happy' }, { id: 'kotaro', x: 0.8, z: 1.2, ry: -30, anim: 'happy' }], cam: { mode: 'two', on: 'haruto_home', on2: 'kotaro' }, burst: [{ text: 'ワン！', x: 640, y: 720, w: 260, at: 1.6 }] },
    { say: ['narr', '候補者たちは、必死の選挙運動を始めた。'], set: 'square', actors: [{ id: 'inuyama', x: -1.3, z: 0.4, anim: 'wave', expr: 'happy' }, { id: 'nekota', x: 1.3, z: 0.4, anim: 'wave', expr: 'happy' }], props: [{ type: 'banner', x: -2.4, z: -0.5, text: '犬山', fg: '#c27a3a' }, { type: 'banner', x: 2.0, z: -0.5, text: '猫田', fg: '#7a5ad6' }], cam: { mode: 'wide', z: 10 } },
    { say: ['inuyama', 'わたしが町長になったら、公園をぜんぶドッグランにします！'], set: 'square', actors: [{ id: 'inuyama', x: 0, z: 0.4, anim: 'hold', item: 'bone', expr: 'happy' }].concat(dogs.map(d => Object.assign({ anim: 'happy' }, d))), props: [{ type: 'podium', x: 0, z: 1.1, text: '犬山', color: '#c27a3a' }], cam: { mode: 'wide', z: 8.5, ly: 1.4 } },
    { say: ['nekota', 'わたしは、町じゅうにこたつを置きます！'], set: 'square', actors: [{ id: 'nekota', x: 0, z: 0.4, anim: 'hold', item: 'cattoy', expr: 'happy' }].concat(cats.map(d => Object.assign({ anim: 'happy' }, d))), props: [{ type: 'podium', x: 0, z: 1.1, text: '猫田', color: '#8a8aa6' }], cam: { mode: 'wide', z: 8.5, ly: 1.4 } },
    { say: ['narr', '犬は犬山さんに、猫は猫田さんに。町はまっぷたつ。'], set: 'square', actors: [{ id: 'dog', x: -1.2, z: 0.8, ry: 90, anim: 'idle' }, { id: 'kotaro', x: -1.9, z: 0.2, ry: 90 }, { id: 'cat', x: 1.2, z: 0.8, ry: -90 }, { id: 'cat', x: 1.9, z: 0.2, ry: -90 }], cam: { mode: 'wide', z: 7.5, ly: 0.8, y: 1.8 }, burst: [{ text: 'バチバチ', x: 390, y: 640, w: 300, color: '#ffd43b' }] },
    { say: ['narr', 'そして投票日の前の夜、もうひとりの候補者が名のりをあげた。'], set: 'square', tone: 'night', sky: '#162040', actors: [{ id: 'kapi', x: 0, z: 0.6, anim: 'idle' }], cam: { mode: 'custom', pos: [0, 1.4, 5], look: [0, 0.8, 0] }, sfx: 'drumroll' },
    { say: ['haruto_home', 'だ、だれや…！？'], set: 'room_night', actors: [{ id: 'haruto_home', x: 0, z: 0.8, anim: 'shock', expr: 'surprised' }], cam: { mode: 'close', on: 'haruto_home' }, burst: [{ text: '！？', x: 680, y: 450, w: 260, size: 80 }] },
    { end: { big: '当選するのは\nだれ…？', box: '後編は明日の朝6時', boxColor: '#ffd43b', small: '予想をコメントで！', read: '当選するのは、だれ？ 後編は、明日の朝6時！' }, set: 'square', tone: 'red', actors: [{ id: 'inuyama', x: -1.3, z: 0.4, anim: 'wave' }, { id: 'nekota', x: 1.3, z: 0.4, anim: 'wave' }], cam: { mode: 'wide', z: 10 } },
  ] },
  b: { shots: [
    { title: true, set: 'onsen', actors: [{ id: 'kapi', x: 0, z: -0.8, anim: 'bathe' }], cam: { mode: 'wide', z: 8 } },
    { say: ['recap', '前回、ペットだけの町長選挙。犬と猫で町がまっぷたつの中、なぞの候補者が現れた。'], set: 'square', tone: 'night', sky: '#162040', actors: [{ id: 'kapi', x: 0, z: 0.6 }], cam: { mode: 'custom', pos: [0, 1.4, 5], look: [0, 0.8, 0] } },
    { say: ['narr', '現れたのは、カピバラ。'], set: 'square', actors: [{ id: 'kapi', x: 0, z: 0.6 }], cam: { mode: 'custom', pos: [0, 1.2, 3.6], look: [0, 0.7, 0] }, flash: true, sfx: 'tada' },
    { dur: 2.4, say: { who: 'kapi', text: '……。', silent: true }, set: 'square', actors: [{ id: 'kapi', x: 0, z: 0.6 }], props: [{ type: 'banner', x: -0.4, z: -0.3, text: '公約\nみんなで温泉', fg: '#2f6fd6' }], cam: { mode: 'custom', pos: [0, 1.4, 4.2], look: [0, 1.0, 0] } },
    { say: ['narr', 'カピバラはなにも言わず、ただ温泉に入っていた。'], set: 'onsen', actors: [{ id: 'kapi', x: 0, z: -0.8, anim: 'bathe' }], cam: { mode: 'custom', pos: [0, 2.2, 5], look: [0, 0.4, -0.8] }, sfx: 'steam' },
    { say: ['narr', 'すると、犬も猫も、なぜかそばに集まってきた。'], set: 'onsen', actors: [{ id: 'kapi', x: 0, z: -0.8, anim: 'bathe' }, { id: 'dog', x: -1.1, z: -0.4, ry: 40, anim: 'bathe' }, { id: 'cat', x: 1.1, z: -0.4, ry: -40, anim: 'bathe' }], cam: { mode: 'custom', pos: [0, 2.4, 5.5], look: [0, 0.4, -0.6] }, fx: ['hearts'], sfx: 'splash' },
    { say: ['ana', '開票結果です。当選は…カピバラ候補！'], set: 'news', actors: [ANA], card: { type: 'big', text: '当選\nカピバラ', color: '#e0322b', top: 470, at: 2.0 }, fx: ['confetti'], cam: anaCam, sfx: [{ name: 'drumroll', at: 0.3 }, { name: 'tada', at: 2.0 }] },
    { say: ['haruto_home', 'ケンカしとった犬と猫が…並んで温泉入っとる…'], set: 'onsen', actors: [{ id: 'haruto_home', x: 2.1, z: 1.4, ry: -55, anim: 'idle', expr: 'surprised' }, { id: 'kapi', x: 0, z: -0.8, anim: 'bathe' }, { id: 'dog', x: -1.1, z: -0.4, ry: 40, anim: 'bathe' }, { id: 'cat', x: 1.1, z: -0.4, ry: -40, anim: 'bathe' }], cam: { mode: 'custom', pos: [0.6, 3.4, 9.5], look: [0.6, 0.9, -0.2] } },
    { say: ['kotaro', 'ワン♪', 'ワン'], set: 'onsen', actors: [{ id: 'kotaro', x: 0, z: -0.4, anim: 'bathe' }, { id: 'kapi', x: -1.0, z: -1.0, anim: 'bathe' }], cam: { mode: 'custom', pos: [0, 1.6, 3.5], look: [0, 0.5, -0.4] }, fx: ['notes'] },
    { say: ['ana', '続報です。カピバラ町長の初仕事は…お昼寝でした。'], badge: '続報', set: 'news', actors: [ANA], card: { type: 'big', text: '初仕事：お昼寝', color: '#2f6fd6', top: 470, at: 2.2 }, cam: anaCam, burst: [{ text: 'ズコー', x: 640, y: 1000, w: 280, color: '#7a8cff', at: 2.6 }], sfx: [{ name: 'zukko', at: 2.6 }] },
    { end: { big: 'コメントで教えて！', box: 'あなたのペットなら\nだれに投票しそう？', pill: 'フォローで毎日2話更新', read: 'コメントで教えて！ あなたのペットなら、だれに投票しそう？' }, set: 'onsen', actors: [{ id: 'kapi', x: 0, z: -0.8, anim: 'bathe' }, { id: 'dog', x: -1.1, z: -0.4, ry: 40, anim: 'bathe' }, { id: 'cat', x: 1.1, z: -0.4, ry: -40, anim: 'bathe' }], cam: { mode: 'custom', pos: [0, 2.4, 5.5], look: [0, 0.4, -0.6] }, fx: ['zzz'] },
  ] },
};
