// 法律 第18話（年末スペシャル1日目） もしも大掃除で「いらない物」を1つ必ず捨てる法ができたら
const ANA = { id: 'ana', x: 0, z: -1.1, anim: 'idle' }, anaCam = { mode: 'mid', on: 'ana', ly: 1.75 };
const S = 'nye1_room_souta', C = { x: 0, z: 0.9, ry: 0 };
const SO = (o) => Object.assign({ id: 'souta_home', ...C, anim: 'idle' }, o);
const HA = (o) => Object.assign({ id: 'haruto_home', ...C, anim: 'idle' }, o);
const mid = id => ({ mode: 'mid', on: id }), close = id => ({ mode: 'close', on: id });
// 両手で持ったコントローラー（anim: 'hold2' のとき）
const pad = (broken = true, x = 0, z = 0.9) => ({ type: 'nye1_controller', x, y: 1.02, z: z + 0.55, s: 1.1, broken });
const OLD = { sky: '#e8d8b8', tone: 'sunset' }; // 回想
const NIGHT = 'nye1_room_souta', NT = { tone: 'night', sky: '#1c2340' };
module.exports = {
  channel: 'houritsu', no: 18,
  speedK: 1.05,
  title: 'もしも\n大掃除で「いらない物」を\n1つ必ず捨てる法が\nできたら',
  a: { shots: [
    { title: true, set: S, props: [pad()], actors: [SO({ anim: 'hold2', expr: 'sad' })], cam: mid('souta_home') },
    { say: ['ana', '速報です。大掃除で、いらない物を、1人1つ、必ず捨てることになりました。', 'そくほうです。おおそうじで、いらないものを、ひとり、ひとつ、かならず、すてることになりました。'], badge: '速報', set: 'news', actors: [ANA], cam: anaCam, sfx: 'chime' },
    { say: ['ana', '捨てなかった人は、お年玉が、なしです。', 'すてなかったひとは、おとしだまが、なしです。'], set: 'news', actors: [{ ...ANA, anim: 'point' }], card: { type: 'big', text: '捨てないと\nお年玉なし', color: '#e0322b', top: 440 }, cam: anaCam, sfx: 'buzzer' },
    { say: ['souta_home', 'よし。なに、捨てよっかな。', 'よし。なに、すてよっかな。'], telop: '12月30日・ソウタの部屋', set: S, actors: [SO({ anim: 'fist', expr: 'happy' })], cam: mid('souta_home') },
    { say: ['souta_home', 'この本は…、まだ、読む。', 'このほんは、まだ、よむ。'], set: S, actors: [SO({ anim: 'hold', item: 'book', expr: 'normal' })], cam: mid('souta_home') },
    { say: ['souta_home', 'このノートは、冬休みの宿題に、使う。', 'このノートは、ふゆやすみの、しゅくだいに、つかう。'], set: S, actors: [SO({ anim: 'hold', item: 'notebook', expr: 'normal' })], cam: mid('souta_home') },
    { say: ['souta_home', 'このペンも…、まだ、書ける。', 'このペンも、まだ、かける。'], set: S, actors: [SO({ anim: 'hold', item: 'pen', expr: 'surprised' })], cam: close('souta_home') },
    { say: ['narr', 'ソウタの部屋は、もともと、物が、とても少なかった。', 'ソウタのへやは、もともと、ものが、とても、すくなかった。'], set: S, actors: [SO({ anim: 'think', expr: 'normal' })], cam: { mode: 'wide', z: 9 } },
    { say: ['souta_home', '捨てる物が…、ない！？', 'すてるものが、ない！？'], set: S, actors: [SO({ anim: 'shock', expr: 'surprised' })], cam: close('souta_home'), burst: [{ text: 'ガーン', x: 640, y: 430, w: 300 }], sfx: 'shock' },
    { say: { who: 'souta_home', text: 'このままじゃ、お年玉が…！', inner: true }, set: S, tone: 'red', actors: [SO({ anim: 'headhold', expr: 'surprised' })], cam: mid('souta_home'), fx: ['sweat'] },
    { say: ['mom', 'ソウター！ 捨てる物、決まったー？', 'ソウター！ すてるもの、きまったー？'], set: S, actors: [{ id: 'mom', ...C, anim: 'point', expr: 'normal' }], cam: mid('mom') },
    { say: ['souta_home', 'い、いま、さがしてる！'], set: S, actors: [SO({ anim: 'panic', expr: 'surprised' })], cam: mid('souta_home'), fx: ['sweat'] },
    { say: ['narr', '引き出しの、いちばんおくに、ひとつだけ、物がのこっていた。', 'ひきだしの、いちばんおくに、ひとつだけ、ものが、のこっていた。'], set: S, actors: [SO({ x: 2.3, z: -1.2, ry: 180, anim: 'lean', expr: 'normal' })], cam: { mode: 'custom', pos: [1.2, 2.4, 2.6], look: [2.3, 1.0, -1.6] }, sfx: 'door' },
    { say: ['souta_home', '…あ。'], set: S, props: [pad()], actors: [SO({ anim: 'hold2', expr: 'surprised' })], cam: mid('souta_home') },
    { say: ['narr', 'ボタンが取れた、ゲームのコントローラー。', 'ボタンがとれた、ゲームの、コントローラー。'], set: S, props: [pad()], actors: [SO({ anim: 'hold2', expr: 'sad' })], cam: { mode: 'custom', pos: [0, 1.6, 5.2], look: [0, 1.1, 1.2] } },
    { say: { who: 'souta_home', text: 'ハルトと、ケンカした日に、こわれたやつだ…。', inner: true }, set: S, props: [pad()], actors: [SO({ anim: 'hold2', expr: 'sad' })], cam: close('souta_home') },
    { say: ['haruto_home', 'いまの、ズルやろ！'], telop: '3か月前', set: S, ...OLD, props: [pad(false, 0.75, 0.6)], actors: [SO({ x: -0.75, z: 0.6, ry: 25, anim: 'fist', expr: 'angry' }), HA({ x: 0.75, z: 0.6, ry: -25, anim: 'hold2', expr: 'angry' })], cam: { mode: 'two', on: 'souta_home', on2: 'haruto_home' } },
    { say: ['souta_home', 'ズルじゃないし！ 返せって！', 'ズルじゃないし！ かえせって！'], set: S, ...OLD, props: [pad(false, 0, 0.6)], actors: [SO({ x: -0.6, z: 0.6, ry: 40, anim: 'hold2', expr: 'angry' }), HA({ x: 0.6, z: 0.6, ry: -40, anim: 'hold2', expr: 'angry' })], cam: { mode: 'two', on: 'souta_home', on2: 'haruto_home' } },
    { say: ['narr', '取り合いになって、ボタンが、取れた。', 'とりあいになって、ボタンが、とれた。'], set: S, ...OLD, props: [pad(true, 0, 0.6)], actors: [SO({ x: -0.6, z: 0.6, ry: 40, anim: 'shock', expr: 'surprised' }), HA({ x: 0.6, z: 0.6, ry: -40, anim: 'shock', expr: 'surprised' })], cam: { mode: 'two', on: 'souta_home', on2: 'haruto_home' }, burst: [{ text: 'バキッ', x: 640, y: 430, w: 300, color: '#ff5a5a' }], shake: true, sfx: 'boom' },
    { say: ['narr', 'それから、ふたりは、ほとんど、話していない。', 'それから、ふたりは、ほとんど、はなしていない。'], set: S, ...OLD, actors: [SO({ x: -0.9, z: 0.6, ry: -30, anim: 'sad', expr: 'sad' }), HA({ x: 0.9, z: 0.6, ry: 30, anim: 'sad', expr: 'sad' })], cam: { mode: 'two', on: 'souta_home', on2: 'haruto_home' } },
    { say: { who: 'souta_home', text: 'こわれてるし…。捨てるなら、これしか、ない…。', inner: true }, set: S, props: [pad()], actors: [SO({ anim: 'hold2', expr: 'sad' })], cam: mid('souta_home') },
    { dur: 2.0, say: { who: 'souta_home', text: '……。', silent: true }, set: S, props: [pad()], actors: [SO({ anim: 'hold2', expr: 'sad' })], cam: close('souta_home') },
    { end: { big: 'ケンカの思い出\n捨てちゃう…！？', box: '後編は今夜19時', boxColor: '#ffd43b', small: '予想をコメントで！', read: 'ケンカの思い出、捨てちゃう？ 後編は、今夜、しちじ！' }, set: S, tone: 'red', props: [pad()], actors: [SO({ anim: 'hold2', expr: 'sad' })], cam: mid('souta_home') },
  ] },
  b: { shots: [
    { title: true, set: S, props: [pad()], actors: [SO({ anim: 'hold2', expr: 'sad' })], cam: mid('souta_home') },
    { say: ['recap', '前回、捨てる物がないソウタ。最後にのこったのは、ハルトとケンカした日に、こわれたコントローラーだった。', 'ぜんかい、すてるものがない、ソウタ。さいごに、のこったのは、ハルトと、ケンカしたひに、こわれた、コントローラーだった。'], set: S, props: [pad()], actors: [SO({ anim: 'hold2', expr: 'sad' })], cam: mid('souta_home') },
    { say: ['souta_home', '…捨てよう。もう、使えないし。', 'すてよう。もう、つかえないし。'], set: S, props: [pad()], actors: [SO({ anim: 'hold2', expr: 'sad' })], cam: close('souta_home') },
    { say: { who: 'souta_home', text: 'でも、これ捨てたら、ハルトとも、ほんとに、おわる気がする…。', inner: true }, set: S, props: [pad()], actors: [SO({ anim: 'hold2', expr: 'sad' })], cam: mid('souta_home') },
    { say: ['souta_home', '…待てよ。こわれてるのは、ボタン1個だけだ。', 'まてよ。こわれてるのは、ボタン、いっこだけだ。'], set: S, props: [pad()], actors: [SO({ anim: 'hold2', expr: 'surprised' })], cam: { mode: 'custom', pos: [0, 1.6, 5.2], look: [0, 1.1, 1.2] } },
    { say: ['souta_home', '直せば…、まだ、使える！', 'なおせば、まだ、つかえる！'], set: S, actors: [SO({ anim: 'fist', expr: 'happy' })], cam: close('souta_home'), fx: ['sparkle'], sfx: 'sparkle' },
    { say: ['narr', 'ソウタは、直し方を、調べた。', 'ソウタは、なおしかたを、しらべた。'], set: S, actors: [SO({ anim: 'hold', item: 'phone', expr: 'normal' })], card: { type: 'phone', app: 'けんさく', color: '#2f6fd6', lines: ['コントローラー', 'ボタン 取れた', '直し方'], hl: 2, top: 400 }, cam: mid('souta_home'), sfx: 'notify' },
    { say: ['narr', 'ネジを開けて、ボタンを、新しいのに、かえて…。', 'ネジをあけて、ボタンを、あたらしいのに、かえて。'], set: S, props: [pad()], actors: [SO({ anim: 'hold2', expr: 'normal' })], cam: mid('souta_home'), fx: ['sweat'], sfx: 'tick' },
    { say: { who: 'souta_home', text: 'あの日、ちゃんと、あやまれなかったな…。', inner: true }, set: S, actors: [SO({ anim: 'sad', expr: 'sad' })], cam: close('souta_home') },
    { say: ['souta_home', '…できた！', 'できた！'], set: S, props: [pad(false)], actors: [SO({ anim: 'hold2', expr: 'happy' })], cam: mid('souta_home'), burst: [{ text: 'カチッ', x: 640, y: 430, w: 280 }], fx: ['sparkle'], sfx: 'tada' },
    { say: ['souta_home', 'で、捨てるのは…、この、取れたボタン、1つ！', 'で、すてるのは、この、とれたボタン、ひとつ！'], set: S, actors: [SO({ anim: 'raise', expr: 'happy' })], cam: mid('souta_home'), burst: [{ text: 'ポイッ', x: 640, y: 430, w: 260 }], sfx: 'stamp' },
    { say: ['mom', '…それ、ちっちゃすぎない？', 'それ、ちっちゃすぎない？'], set: S, actors: [{ id: 'mom', ...C, anim: 'armscross', expr: 'surprised' }], cam: mid('mom') },
    { say: ['souta_home', '1つは、1つ！', 'ひとつは、ひとつ！'], set: S, actors: [SO({ anim: 'chest', expr: 'happy' })], cam: close('souta_home'), sfx: 'zukko' },
    { say: ['ana', '続報です。小さな物でも、1つは1つ、だそうです。', 'ぞくほうです。ちいさなものでも、ひとつは、ひとつ、だそうです。'], badge: '続報', set: 'news', actors: [{ ...ANA, anim: 'clap', expr: 'happy' }], cam: anaCam, sfx: 'chime' },
    { say: ['souta_home', 'このゲーム、ひとりじゃ、つまんないんだよな。'], telop: '夜', set: NIGHT, ...NT, props: [pad(false)], actors: [SO({ anim: 'hold2', expr: 'normal' })], cam: mid('souta_home') },
    { say: ['narr', 'ソウタは、ハルトに、メッセージを送った。', 'ソウタは、ハルトに、メッセージを、おくった。'], set: NIGHT, ...NT, actors: [SO({ anim: 'hold', item: 'phone', expr: 'blush' })], card: { type: 'phone', app: 'メッセージ', color: '#5fbf7a', lines: ['ソウタ：コントローラー、直した', 'ソウタ：あの日は、ごめん', 'ソウタ：年明け、いっしょにやろうぜ'], hl: 2, top: 400 }, cam: mid('souta_home'), sfx: 'notify', hold: 0.8 },
    { dur: 2.0, say: { who: 'souta_home', text: '……。', silent: true }, set: NIGHT, ...NT, actors: [SO({ anim: 'hold', item: 'phone', expr: 'normal' })], cam: close('souta_home'), sfx: 'tick', fx: ['sweat'] },
    { say: { who: 'haruto_home', text: 'ソウタ…。オレも、ずっと、あやまりたかったんや。', inner: true }, telop: 'ハルトの部屋', set: 'room_night', sky: '#22284a', actors: [HA({ anim: 'hold', item: 'phone', expr: 'blush' })], cam: mid('haruto_home'), sfx: 'notify' },
    { say: ['narr', 'すぐに、返事が来た。', 'すぐに、へんじがきた。'], set: NIGHT, ...NT, actors: [SO({ anim: 'hold', item: 'phone', expr: 'surprised' })], card: { type: 'notify', app: 'ハルト', color: '#8fd0ff', text: 'ほな、元日な', top: 430 }, cam: mid('souta_home'), sfx: 'notify' },
    { say: ['souta_home', '…はやっ。', 'はやっ。'], set: NIGHT, ...NT, actors: [SO({ anim: 'hold', item: 'phone', expr: 'happy' })], cam: close('souta_home'), fx: ['hearts'], sfx: 'heart' },
    { say: ['haruto_home', '今度は、ズルなしやで！', 'こんどは、ズルなしやで！'], set: 'room_night', sky: '#22284a', actors: [HA({ anim: 'point', item: 'phone', expr: 'happy' })], cam: mid('haruto_home') },
    { say: ['souta_home', 'だから、ズルじゃないって！', 'だから、ズルじゃないって！'], set: NIGHT, ...NT, props: [pad(false)], actors: [SO({ anim: 'hold2', expr: 'happy' })], cam: mid('souta_home'), fx: ['sparkle'] },
    { end: { big: 'コメントで教えて！', box: '大掃除で\nどうしても\n捨てられない物ある？', pill: 'フォローで毎日2話更新', read: 'コメントで教えて！ 大掃除で、どうしても、捨てられない物、ある？' }, set: S, props: [pad(false)], actors: [SO({ anim: 'hold2', expr: 'happy' })], cam: mid('souta_home') },
  ] },
};
