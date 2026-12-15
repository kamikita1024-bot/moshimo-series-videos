#!/bin/bash
# もしもシリーズ動画メーカーの準備（最初に1回だけ実行）
set -e
cd "$(dirname "$0")"
npm install                       # three.js
pip install --break-system-packages pyopenjtalk numpy 2>/dev/null || pip install pyopenjtalk numpy
mkdir -p assets
if [ ! -d assets/openjtalk ]; then
  # Open JTalk の辞書と「Mei」の声（名古屋工業大学, CC BY 3.0）が入った npm パッケージ
  (cd assets && npm pack openjtalk@0.1.6 >/dev/null && tar xzf openjtalk-0.1.6.tgz && mv package openjtalk && rm openjtalk-0.1.6.tgz)
fi
node -e "require('playwright')" || { echo "playwright を入れてください: npm i -g playwright && npx playwright install chromium"; exit 1; }
echo "準備OK"
