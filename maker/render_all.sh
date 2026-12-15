#!/bin/bash
# 全エピソードを書き出す（2本ずつ同時）。例: ./render_all.sh   または  ./render_all.sh jidai_03 houritsu_02
cd "$(dirname "$0")"
EPS=${@:-$(ls episodes | grep -E '^(jidai|houritsu)_[0-9]+\.js$' | sed 's/\.js$//')}
for e in $EPS; do for p in a b; do echo "$e $p"; done; done | xargs -P 2 -L 1 bash -c 'node render.js episodes/$0.js $1 > build/log_$0$1.txt 2>&1 && echo "OK $0$1" || echo "NG $0$1"'
