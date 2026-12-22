#!/usr/bin/env python3
"""声（Open JTalk「Mei」）・効果音・BGM を作って1本の音声にまとめる。

使い方:
  python3 audio.py tts  < lines.json   -> 各セリフの wav を作り、長さ(秒)を JSON で出す
  python3 audio.py mix  < mix.json     -> BGM + 声 + 効果音をまとめた wav を作る
効果音と BGM はすべてプログラムで合成する（外部の音源ファイルは使わない）。
"""
import hashlib
import json
import os
import re
import sys
import wave

import numpy as np

SR = 48000
HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
OJT = os.path.join(ROOT, "assets", "openjtalk")
VOICE_DIR = os.path.join(OJT, "voice", "mei")
CACHE = os.path.join(ROOT, "build", "voice_cache")
os.environ.setdefault("OPEN_JTALK_DICT_DIR", os.path.join(OJT, "dic", "open_jtalk_dic_utf_8-1.09"))


def write_wav(path, x):
    x = np.clip(x, -1, 1)
    with wave.open(path, "wb") as w:
        w.setnchannels(1)
        w.setsampwidth(2)
        w.setframerate(SR)
        w.writeframes((x * 32767).astype(np.int16).tobytes())


def read_wav(path):
    with wave.open(path, "rb") as w:
        n = w.getnframes()
        x = np.frombuffer(w.readframes(n), dtype=np.int16).astype(np.float32) / 32767
    return x


# ---------------------------------------------------------------- TTS
_engines = {}


def _engine(emotion):
    import pyopenjtalk  # noqa: F401  (辞書の場所を環境変数で先に決めておく)
    from pyopenjtalk import htsengine
    if emotion not in _engines:
        p = os.path.join(VOICE_DIR, f"mei_{emotion}.htsvoice")
        _engines[emotion] = htsengine.HTSEngine(p.encode())
    return _engines[emotion]


def clean_for_speech(text):
    t = re.sub(r"（[^）]*）", "", text)  # かっこ内（字幕だけの訳など）は読まない
    t = t.replace("♪", "").replace("／", "、").replace("\n", "")
    t = t.replace("〜", "ー").replace("…", "、").replace("——", "、").replace("—", "、")
    t = re.sub(r"、+", "、", t).strip("、 　")
    return t


def tts(line):
    import pyopenjtalk
    text = clean_for_speech(line.get("read") or line["text"])
    emo = line.get("voice", "normal")
    ht = float(line.get("ht", 0))
    sp = float(line.get("speed", 1.0))
    key = hashlib.md5(json.dumps([text, emo, ht, sp], ensure_ascii=False).encode()).hexdigest()[:16]
    os.makedirs(CACHE, exist_ok=True)
    path = os.path.join(CACHE, key + ".wav")
    if not os.path.exists(path):
        e = _engine(emo)
        e.set_speed(sp)
        e.add_half_tone(ht)
        labels = pyopenjtalk.extract_fullcontext(text)
        x = np.asarray(e.synthesize(labels), dtype=np.float32) / 32768.0
        e.add_half_tone(-ht)
        e.refresh()
        # 前後の無音をけずる
        nz = np.where(np.abs(x) > 0.01)[0]
        if len(nz):
            x = x[max(0, nz[0] - 600): nz[-1] + 2400]
        peak = np.max(np.abs(x)) or 1
        x = x / peak * 0.85
        write_wav(path, x)
    dur = len(read_wav(path)) / SR
    return {"id": line["id"], "file": path, "dur": round(dur, 3)}


# ---------------------------------------------------------------- 効果音
def env(n, a=0.005, r=None):
    t = np.arange(n) / SR
    e = np.minimum(1, t / max(a, 1e-4))
    if r:
        e *= np.exp(-t / r)
    return e


def sine(f, d, ph=0):
    t = np.arange(int(d * SR)) / SR
    if callable(f):
        return np.sin(2 * np.pi * np.cumsum(f(t)) / SR)
    return np.sin(2 * np.pi * f * t + ph)


def noise(d, seed=1):
    return np.random.default_rng(seed).uniform(-1, 1, int(d * SR))


def lowpass(x, a):
    y = np.zeros_like(x)
    acc = 0.0
    for i in range(len(x)):
        acc += a * (x[i] - acc)
        y[i] = acc
    return y


def sfx(name):
    d = None
    if name == "pop":
        x = sine(lambda t: 500 + 2500 * t, 0.14) * env(int(0.14 * SR), 0.002, 0.05)
    elif name == "notify":
        a = sine(880, 0.12) * env(int(0.12 * SR), 0.002, 0.08)
        b = sine(1320, 0.25) * env(int(0.25 * SR), 0.002, 0.12)
        x = np.concatenate([a, b])
    elif name == "ding":
        n = int(0.9 * SR)
        x = (sine(1320, 0.9) + 0.4 * sine(2640, 0.9)) * env(n, 0.002, 0.3)
    elif name == "boom":
        n = int(0.8 * SR)
        x = (sine(lambda t: 90 - 50 * t, 0.8) + 0.5 * lowpass(noise(0.8), 0.05)) * env(n, 0.003, 0.25)
    elif name == "stomp":
        one = (sine(lambda t: 70 - 30 * t, 0.35) + 0.6 * lowpass(noise(0.35, 3), 0.04)) * env(int(0.35 * SR), 0.002, 0.1)
        x = np.concatenate([one, np.zeros(int(0.25 * SR)), one])
    elif name == "whoosh":
        n = int(0.5 * SR)
        x = lowpass(noise(0.5, 5), 0.15) * np.sin(np.linspace(0, np.pi, n)) * 1.4
    elif name == "shock":  # ガーン
        n = int(0.9 * SR)
        x = sum(np.sign(sine(f, 0.9)) * 0.25 for f in (196, 233, 277)) * env(n, 0.003, 0.35)
        x = lowpass(x, 0.2) * 2
    elif name == "sparkle":
        parts = [sine(f, 0.12) * env(int(0.12 * SR), 0.002, 0.06) for f in (1568, 1976, 2349, 3136)]
        x = np.concatenate(parts)
    elif name == "stamp":
        x = (lowpass(noise(0.12, 7), 0.3) + sine(180, 0.12)) * env(int(0.12 * SR), 0.001, 0.03)
    elif name == "tick":
        one = lowpass(noise(0.03, 9), 0.5) * env(int(0.03 * SR), 0.0005, 0.006)
        gap = np.zeros(int(0.47 * SR))
        x = np.concatenate([one, gap, one * 0.7, gap, one, gap, one * 0.7])
    elif name == "siren":
        t = np.arange(int(1.6 * SR)) / SR
        f = np.where((t * 2.5).astype(int) % 2 == 0, 740, 960)
        x = np.sin(2 * np.pi * np.cumsum(f) / SR) * 0.35 * env(len(t), 0.05)
    elif name == "cheer":
        n = int(1.4 * SR)
        x = lowpass(noise(1.4, 11), 0.25) * np.sin(np.linspace(0, np.pi, n)) ** 0.5 * 1.2
    elif name == "pistol":
        x = noise(0.25, 13) * env(int(0.25 * SR), 0.0005, 0.04)
    elif name == "horagai":
        t = np.arange(int(1.3 * SR)) / SR
        f = 196 * (1 + 0.01 * np.sin(2 * np.pi * 5 * t))
        saw = 2 * ((np.cumsum(f) / SR) % 1) - 1
        x = lowpass(saw, 0.08) * np.minimum(1, t / 0.15) * np.minimum(1, (1.3 - t) / 0.3) * 1.5
    elif name == "chime":
        notes = [659, 523, 587, 392]
        parts = [(sine(f, 0.55) + 0.3 * sine(2 * f, 0.55)) * env(int(0.55 * SR), 0.003, 0.3) for f in notes]
        x = np.concatenate(parts) * 0.8
    elif name == "drumroll":
        n = int(1.0 * SR)
        x = lowpass(noise(1.0, 15), 0.3) * (0.5 + 0.5 * np.sign(np.sin(2 * np.pi * 18 * np.arange(n) / SR))) * np.linspace(0.3, 1, n)
    elif name == "tada":
        parts = [(sine(f, 0.18) + 0.3 * sine(f * 2, 0.18)) * env(int(0.18 * SR), 0.003, 0.15) for f in (523, 659, 784)]
        last = (sine(1047, 0.7) + 0.3 * sine(2094, 0.7)) * env(int(0.7 * SR), 0.003, 0.3)
        x = np.concatenate(parts + [last])
    elif name == "bells":  # 鈴（シャンシャン）
        one = sum(sine(f, 0.2) for f in (3200, 4150, 5300)) * 0.3 * env(int(0.2 * SR), 0.002, 0.05)
        x = np.concatenate([one, one * 0.6, one, one * 0.6, one])
    elif name == "buzzer":  # ブブー
        one = lowpass(np.sign(sine(155, 0.16)), 0.25) * 0.9
        long = lowpass(np.sign(sine(155, 0.42)), 0.25) * 0.9
        x = np.concatenate([one, np.zeros(int(0.05 * SR)), long])
    elif name == "zukko":  # ズコー
        x = sine(lambda t: 600 - 450 * t / 0.6, 0.6) * env(int(0.6 * SR), 0.003, 0.3)
    elif name == "heart":
        x = np.concatenate([sine(f, 0.16) * env(int(0.16 * SR), 0.002, 0.1) for f in (784, 1047)])
    elif name == "steam":
        n = int(1.0 * SR)
        x = lowpass(noise(1.0, 17), 0.5) * 0.4 * np.sin(np.linspace(0, np.pi, n))
    elif name == "splash":
        x = lowpass(noise(0.6, 19), 0.4) * env(int(0.6 * SR), 0.005, 0.15)
    elif name == "shutter":
        x = np.concatenate([lowpass(noise(0.05, 21), 0.6), np.zeros(int(0.05 * SR)), lowpass(noise(0.07, 23), 0.6)]) * 0.8
    elif name == "door":
        x = (lowpass(noise(0.3, 25), 0.1) + 0.5 * sine(110, 0.3)) * env(int(0.3 * SR), 0.003, 0.08)
    else:
        raise ValueError(name)
    return x.astype(np.float32) * 0.6


# ---------------------------------------------------------------- BGM（ゆるい明るいループ）
def bgm(kind, dur):
    bpm = 112 if kind == "jidai" else 100
    beat = 60 / bpm
    scale = [0, 2, 4, 7, 9, 12, 14, 16]
    root = 60 if kind == "jidai" else 62
    rng = np.random.default_rng(42 if kind == "jidai" else 7)
    n = int(dur * SR) + SR
    out = np.zeros(n, dtype=np.float32)

    def note(midi, start, length, vol, kind_):
        f = 440 * 2 ** ((midi - 69) / 12)
        s = int(start * SR)
        m = int(length * SR)
        if s >= n:
            return
        m = min(m, n - s)
        t = np.arange(m) / SR
        if kind_ == "mallet":
            w = (np.sin(2 * np.pi * f * t) + 0.25 * np.sin(2 * np.pi * 4 * f * t)) * np.exp(-t / 0.25)
        elif kind_ == "pluck":
            w = (np.sin(2 * np.pi * f * t) + 0.4 * np.sin(2 * np.pi * 2 * f * t)) * np.exp(-t / 0.18)
        else:  # bass
            w = np.sin(2 * np.pi * f * t) * np.exp(-t / 0.4)
        w *= np.minimum(1, t / 0.004)
        out[s:s + m] += (w * vol).astype(np.float32)

    phrase = [int(rng.integers(0, len(scale))) for _ in range(16)]
    chords = [0, 5, 3, 4] if kind == "jidai" else [0, 3, 5, 4]
    t = 0.0
    step = 0
    while t < dur + 1:
        bar = int(step / 8) % 4
        if step % 2 == 0:
            note(root - 24 + [0, 9, 5, 7][bar], t, beat * 0.9, 0.35, "bass")
        idx = phrase[step % 16]
        if rng.random() < 0.75:
            note(root + scale[idx] + (0 if chords[bar] < 4 else 2), t, beat, 0.22, "mallet" if kind == "jidai" else "pluck")
        t += beat / 2
        step += 1
    return out[: int(dur * SR)] * 0.18


# ---------------------------------------------------------------- まとめる
def mix(spec):
    dur = spec["dur"]
    n = int(dur * SR)
    out = np.zeros(n, dtype=np.float32)
    b = bgm(spec.get("bgm", "jidai"), dur)
    fade = np.ones(n, dtype=np.float32)
    k = int(1.0 * SR)
    fade[-k:] = np.linspace(1, 0, k)
    out[: len(b)] += b * fade[: len(b)]
    for ev in spec["events"]:
        if "file" in ev:
            x = read_wav(ev["file"])
        else:
            x = sfx(ev["sfx"])
        x = x * ev.get("gain", 1.0)
        s = int(ev["at"] * SR)
        if s >= n:
            continue
        m = min(len(x), n - s)
        out[s:s + m] += x[:m]
    peak = np.max(np.abs(out)) or 1
    if peak > 0.95:
        out = out / peak * 0.95
    write_wav(spec["out"], out)
    return {"out": spec["out"], "dur": dur}


if __name__ == "__main__":
    cmd = sys.argv[1]
    data = json.load(sys.stdin)
    if cmd == "tts":
        print(json.dumps([tts(l) for l in data], ensure_ascii=False))
    elif cmd == "mix":
        print(json.dumps(mix(data)))
