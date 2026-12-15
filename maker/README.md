# もしもシリーズ 動画メーカー

「もしも時代リミックス！」「もしも法律！」のローポリ3Dショートドラマ（縦1080×1920・30fps）を、
台本のデータから全部プログラムで作るための道具です。人物・背景・字幕・声・効果音・BGM をすべてここで作ります。

## はじめに（1回だけ）

```bash
cd maker
./setup.sh
```

- three.js（3D）と pyopenjtalk（声）を入れます。
- 声は Open JTalk の「Mei」（名古屋工業大学, CC BY 3.0）です。npm の `openjtalk` パッケージから辞書といっしょに `assets/` に取ってきます。
- 3Dの描画には Playwright の Chromium を使います。

## 1本作る

```bash
node render.js episodes/jidai_02.js a   # 前編 → ../videos/jidai_02a.mp4
node render.js episodes/jidai_02.js b   # 後編 → ../videos/jidai_02b.mp4
```

確認だけしたいときは `--check` を付けます。カットごとに1枚ずつ、`build/check/` に画像を出します（数秒で終わります）。

## 全部作る

```bash
./render_all.sh                    # episodes/ にある全部（2本ずつ同時に書き出し）
./render_all.sh jidai_03 houritsu_02   # 指定した話だけ
```

1本あたり、2本同時の書き出しでおよそ2〜3分かかります。

## 新しい話を足す

`episodes/` に `jidai_08.js` のようなファイルを作ります。中身は前編（a）と後編（b）のカットの並びです。

```js
module.exports = {
  channel: 'jidai', no: 8,               // jidai または houritsu
  title: 'もしも〇〇が\n〇〇したら',        // タイトル（\n で改行）
  a: { shots: [
    { title: true, set: 'jomon', actors: [{ id: 'dongri', x: 0, z: 1, anim: 'cheer' }] },
    { say: ['hakase', 'セリフ'], set: 'lab', actors: [...], cam: { mode: 'mid', on: 'hakase' } },
    { end: { big: 'このあと…？', box: '後編は明日の朝6時', boxColor: '#ffd43b', small: '予想をコメントで！' }, set: 'jomon' },
  ] },
  b: { shots: [ ... ] },
};
```

カットに書けるもの（よく使うもの）

| 書き方 | 意味 |
| --- | --- |
| `say: ['だれ', 'セリフ', '読み方（なくてよい）']` | 字幕と声。長さは声に合わせて自動で決まる |
| `say: { who, text, inner: true }` | 心の声（口が動かず、名札に「（心の声）」） |
| `say: { who, text, silent: true }`＋`dur` | 声なしの字幕（「……。」など） |
| `dur: 2.0` | 声のないカットの長さ（秒） |
| `set` | 舞台。`engine/sets.js` にある名前（lab, jomon, tokyo, studio, cretaceous, heian, schoolyard, news, classroom, room, cityhall, onsen など） |
| `actors: [{ id, x, z, ry, anim, expr, item }]` | 登場人物。`id` は `episodes/cast.js` の名前。`anim` は idle / cheer / run / walk / point / hold / panic / bow / sad / think など、`expr` は normal / happy / surprised / sad / angry / blush / sleep |
| `from: [x, z], to: [x, z]` | カットの間に移動する |
| `cam: { mode: 'wide' / 'full' / 'mid' / 'close' / 'two' / 'custom', on: 'id' }` | カメラ |
| `telop` / `badge` | 上のテロップ / 「速報」「続報」の札 |
| `card: { type: 'big' / 'timer' / 'clock' / 'phone' / 'paper' / 'post' / 'radar' / 'battery' / 'notify', ... }` | 画面中央のパネル |
| `burst: [{ text, x, y }]` | ギザギザの吹き出し（ポン！の音つき） |
| `fx: ['hearts' / 'notes' / 'confetti' / 'sparkle' / 'sweat' / 'zzz']` | 画面の効果 |
| `sfx: 'boom'` または `[{ name, at }]` | 効果音（`tools/audio.py` の sfx にある名前） |
| `tone: 'red'` / `shake: true` / `flash: true` | 赤い画面 / 画面のゆれ / 白いフラッシュ |

新しい人物は `episodes/cast.js`（全話共通）か、その話のファイルの `cast` に足します。

## ファイルの役わり

- `render.js` … 台本データ → 声と音 → 3Dを1コマずつ描く → mp4
- `tools/audio.py` … 声（Open JTalk「Mei」）、効果音、BGM を作って1本の音声にまとめる
- `engine/` … 3Dの人物（characters.js）、小物（props.js）、舞台（sets.js）、画面の文字（overlay.js）、カメラと動き（main.js）
- `episodes/` … 各話の台本データと登場人物
