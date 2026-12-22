# もしもシリーズ 投稿用動画

Instagram「もしも時代リミックス！」（@mosimo_jidai）と「もしも法律！」（@mosimo_houritsu）に投稿するローポリ3DのAIショートドラマと、各投稿のキャプション（posts.json）。
すべてAI生成のフィクションです。音声：Open JTalk「Mei」（名古屋工業大学, CC BY 3.0）を加工。

- `videos/` … 投稿する動画（`<channel>_<話数2桁><a=前編 / b=後編>.mp4`）
- `posts.json` … 投稿リスト（slot = 投稿する日時。前編は夜19:00、後編は翌朝06:00。12/23〜12/25 のクリスマス回だけ、前編が朝06:00・後編が夜19:00）
- `maker/` … 第2話からの動画を作ったプログラム。使い方は [maker/README.md](maker/README.md)
