// 法律 第12話 もしも誕生日は学校が休みになる法ができたら
const ANA = { id: 'ana', x: 0, z: -1.1, anim: 'idle' };
const anaCam = { mode: 'mid', on: 'ana', ly: 1.75 };
const YP = (o) => Object.assign({ id: 'yui_hp', x: 0, z: 0.8, anim: 'idle' }, o);
const YS = (o) => Object.assign({ id: 'yui_h', x: -0.9, z: 0.9, ry: 20, anim: 'idle' }, o);
const KT = (o) => Object.assign({ id: 'kaito', x: 0.9, z: 0.9, ry: -20, anim: 'sitdesk' }, o);
const CARD = { type: 'paper', title: 'ユイ 誕生日おめでとう！', rows: [['ミオ', 'おめでとう！'], ['ソウタ', 'いい1年に！'], ['カイト', '隣の席、よろしく']], top: 420 };
module.exports = {
  channel: 'houritsu', no: 12,
  title: 'もしも\n誕生日は\n学校が休みになる\n法ができたら',
  cast: {
    kaito: { name: 'カイト', color: '#a8d0ff', voice: { voice: 'normal', ht: -3, speed: 1.1 }, model: { hair: { style: 'spiky', color: '#2b2633' }, top: { style: 'gakuran', color: '#283050' }, bottom: '#283050' } },
  },
  a: { shots: [
    { title: true, set: 'room', actors: [YP({ anim: 'sad', item: 'phone', expr: 'sad' })], cam: { mode: 'mid', on: 'yui_hp' } },
    { say: ['ana', '速報です。誕生日の人は、学校がお休みになりました。'], badge: '速報', set: 'news', actors: [ANA], card: { type: 'big', text: '誕生日は\n学校お休み', color: '#e0322b', top: 470 }, cam: anaCam, sfx: 'chime' },
    { say: ['yui_hp', 'やったー！ …って、今日、わたしの誕生日じゃん！'], set: 'room', actors: [YP({ anim: 'cheer', expr: 'happy', then: { at: 1.4, anim: 'shock', expr: 'surprised' } })], cam: { mode: 'mid', on: 'yui_hp' }, sfx: [{ name: 'shock', at: 1.4 }] },
    { say: { who: 'yui_hp', text: '今日は、席替えで、カイトくんの隣になれるかもしれない日だったのに…', inner: true }, set: 'room', actors: [YP({ anim: 'sad', expr: 'sad' })], card: { type: 'big', text: '席替え\n今日', color: '#2f6fd6', top: 460 }, cam: { mode: 'close', on: 'yui_hp' } },
    { say: ['narr', '学校では、ユイがいないまま、席替えが行われた。'], set: 'classroom', actors: [KT({ x: 0.7, z: 0.9, ry: -10 })], cam: { mode: 'full', on: 'kaito', dx: -0.6 } },
    { say: ['narr', 'ユイは、一日じゅう、スマホをながめていた。'], set: 'room', actors: [YP({ anim: 'hold', item: 'phone', expr: 'sad' })], card: { type: 'phone', app: 'メッセージ', color: '#2fa36b', lines: ['（新しいメッセージはありません）'], top: 400 }, cam: { mode: 'mid', on: 'yui_hp' } },
    { say: ['yui_hp', '「おめでとう」、だれからも、来ないし…。'], set: 'room_night', tone: 'indoor', actors: [YP({ anim: 'sad', item: 'phone', expr: 'sad' })], card: { type: 'clock', text: '21:00', top: 470 }, cam: { mode: 'close', on: 'yui_hp' } },
    { end: { big: 'さびしい\n誕生日…？', box: '後編は明日の朝6時', boxColor: '#ffd43b', small: '予想をコメントで！', read: 'さびしい誕生日？ 後編は、明日の朝6時！' }, set: 'room_night', tone: 'indoor', actors: [YP({ anim: 'sad', item: 'phone', expr: 'sad' })], cam: { mode: 'full', on: 'yui_hp' } },
  ] },
  b: { shots: [
    { title: true, set: 'room_night', tone: 'indoor', actors: [YP({ anim: 'sad', item: 'phone', expr: 'sad' })], cam: { mode: 'mid', on: 'yui_hp' } },
    { say: ['recap', '前回、誕生日で学校がお休みになったユイ。席替えの日なのに休みになり、「おめでとう」も、だれからも来なかった。'], set: 'room_night', tone: 'indoor', actors: [YP({ anim: 'sad', item: 'phone', expr: 'sad' })], cam: { mode: 'mid', on: 'yui_hp' } },
    { say: ['yui_h', 'わたしの席、どこになったんだろ…。'], telop: '次の日', set: 'classroom', actors: [YS({ x: 0, z: 0.8, ry: 0, anim: 'idle', expr: 'sad' })], cam: { mode: 'mid', on: 'yui_h' } },
    { say: ['narr', '新しい席の机の中に、何か入っている。'], set: 'classroom', actors: [YS({ x: 0, z: 0.8, ry: 0, anim: 'hold', item: 'paper', expr: 'surprised' })], cam: { mode: 'mid', on: 'yui_h' }, sfx: 'pop' },
    { say: ['narr', 'クラスみんなの、寄せ書きだった。'], set: 'classroom', actors: [YS({ x: 0, z: 0.8, ry: 0, anim: 'hold2', item: 'paper', expr: 'surprised' })], card: CARD, cam: { mode: 'mid', on: 'yui_h' }, fx: ['confetti'], sfx: 'tada', hold: 1.2 },
    { say: ['yui_h', 'みんな…！'], set: 'classroom', actors: [YS({ x: 0, z: 0.8, ry: 0, anim: 'hold2', item: 'paper', expr: 'happy' })], cam: { mode: 'close', on: 'yui_h' }, fx: ['sparkle'] },
    { say: { who: 'yui_h', text: 'カイトくんの字…「隣の席、よろしく」って…！？', inner: true }, set: 'classroom', actors: [YS({ x: 0, z: 0.8, ry: 0, anim: 'hold2', item: 'paper', expr: 'blush' })], card: { type: 'paper', title: 'ユイ 誕生日おめでとう！', rows: [['カイト', '隣の席、よろしく']], top: 430 }, cam: { mode: 'close', on: 'yui_h' }, sfx: 'heart' },
    { say: ['kaito', 'おはよ。…誕生日、おめでと。'], set: 'classroom', actors: [YS({ anim: 'sitdesk', expr: 'blush' }), KT({ anim: 'sitdesk', expr: 'blush' })], cam: { mode: 'two', on: 'yui_h', on2: 'kaito' } },
    { say: ['yui_h', '……ありがと！'], set: 'classroom', actors: [YS({ x: 0, z: 0.8, ry: 0, anim: 'idle', expr: 'happy' })], cam: { mode: 'close', on: 'yui_h' }, fx: ['hearts'] },
    { say: ['narr', 'スマホに来なかった「おめでとう」は、机の中で、待っていた。'], set: 'classroom', actors: [YS({ anim: 'sitdesk', expr: 'happy' }), KT({ anim: 'sitdesk', expr: 'happy' })], fx: ['hearts'], cam: { mode: 'two', on: 'yui_h', on2: 'kaito' } },
    { end: { big: 'コメントで教えて！', box: '誕生日、休みたい派？\n学校行きたい派？', pill: 'フォローで毎日2話更新', read: 'コメントで教えて！ 誕生日、休みたい派？ 学校行きたい派？' }, set: 'classroom', actors: [YS({ anim: 'wave', expr: 'happy' }), KT({ anim: 'idle', expr: 'blush' })], cam: { mode: 'two', on: 'yui_h', on2: 'kaito' } },
  ] },
};
