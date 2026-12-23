#!/usr/bin/env node
// 使い方:
//   node render.js episodes/jidai_02.js a            -> ../videos/jidai_02a.mp4 を作る
//   node render.js episodes/jidai_02.js b --check    -> 各カットの真ん中の1コマだけ画像にする（確認用）
const fs = require('fs'), path = require('path'), { spawnSync, spawn } = require('child_process');
const { chromium } = require('playwright');
const CAST = require('./episodes/cast.js');

const ROOT = __dirname;
const FPS = 30;
const SPEED_K = 1.2; // 全体の話す速さ
const CH = { jidai: { name: 'もしも時代リミックス！', bgm: 'jidai' }, houritsu: { name: 'もしも法律！', bgm: 'houritsu' } };

function py(cmd, data) {
  const r = spawnSync('python3', [path.join(ROOT, 'tools/audio.py'), cmd], { input: JSON.stringify(data), maxBuffer: 1 << 26 });
  if (r.status !== 0) throw new Error(r.stderr.toString());
  return JSON.parse(r.stdout.toString());
}

function buildTimeline(ep, part) {
  const P = ep[part];
  const cast = Object.assign({}, CAST, ep.cast || {});
  const partName = part === 'a' ? '前編' : '後編';
  const shots = P.shots.map((s, i) => Object.assign({ index: i }, s));
  // 声を作る
  const lines = [];
  shots.forEach((s, i) => {
    if (s.title) { s.say = { who: 'narr', text: '', read: `${ep.title.replace(/\n/g, '')}。${partName}！` }; s.title = { text: ep.title, part: partName }; }
    if (s.end) s.say = { who: 'narr', text: '', read: s.end.read || `${s.end.big}${s.end.box ? '。' + s.end.box : ''}` };
    if (Array.isArray(s.say)) s.say = { who: s.say[0], text: s.say[1], read: s.say[2] };
    if (s.say && !s.say.silent) {
      const c = cast[s.say.who] || cast.narr;
      const v = Object.assign({ voice: 'normal', ht: 0, speed: 1.12 }, c.voice || {}, s.say.voice || {});
      v.speed = +(v.speed * (ep.speedK || SPEED_K)).toFixed(3);
      lines.push({ id: String(i), text: s.say.text, read: s.say.read, voice: v.voice, ht: v.ht, speed: v.speed });
    }
  });
  const res = lines.length ? py('tts', lines) : [];
  const byId = Object.fromEntries(res.map(r => [r.id, r]));
  let t = 0; const events = [];
  shots.forEach((s, i) => {
    const v = byId[String(i)];
    const off = s.title ? 0.3 : s.end ? 0.4 : 0.15;
    if (v && v.dur > 0.05) { s.say.offset = off; s.say.dur = v.dur; events.push({ file: v.file, at: t + off, gain: 1.0 }); }
    else if (s.say) { s.say.offset = 0; s.say.dur = 0; }
    const base = v ? off + v.dur + (s.hold !== undefined ? s.hold : 0.3) : (s.dur || 2.0);
    s.dur = Math.max(s.title ? 2.4 : s.end ? 3.2 : 1.4, s.end ? base + 1.2 : s.title ? base + 0.3 : base, s.minDur || 0);
    s.start = t;
    const sfx = typeof s.sfx === 'string' ? [{ name: s.sfx, at: 0.05 }] : (s.sfx || []);
    sfx.forEach(x => events.push({ sfx: x.name, at: t + (x.at || 0), gain: x.gain || 0.9 }));
    (s.burst || []).forEach(b => { if (!s.sfx) events.push({ sfx: 'pop', at: t + (b.at || 0), gain: 0.7 }); });
    if (s.title) events.push({ sfx: 'whoosh', at: t + 0.05, gain: 0.8 });
    if (s.end) events.push({ sfx: 'ding', at: t + 0.4, gain: 0.6 });
    t += s.dur;
  });
  const castOut = {};
  for (const k in cast) castOut[k] = { name: cast[k].name, color: cast[k].color, dark: cast[k].dark, model: cast[k].model, animal: cast[k].animal };
  return { fps: FPS, dur: t, channelName: CH[ep.channel].name, epLabel: `第${ep.no}話 ${partName}`, shots, cast: castOut, events, bgm: CH[ep.channel].bgm };
}

async function main() {
  const [epFile, part] = process.argv.slice(2);
  const check = process.argv.includes('--check');
  const ep = require(path.resolve(epFile));
  const tl = buildTimeline(ep, part);
  const name = `${ep.channel}_${String(ep.no).padStart(2, '0')}${part}`;
  const outDir = path.join(ROOT, 'build'); fs.mkdirSync(outDir, { recursive: true });
  console.log(`${name}: ${tl.shots.length}カット, ${tl.dur.toFixed(1)}秒`);
  const wav = path.join(outDir, name + '.wav');
  if (!check) py('mix', { dur: tl.dur, bgm: tl.bgm, events: tl.events, out: wav });

  const browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  const page = await browser.newPage({ viewport: { width: 1080, height: 1920 } });
  page.on('pageerror', e => console.error('PAGE ERROR', e.message));
  await page.setContent('<html><head><meta charset="utf-8"></head><body><canvas id=c width=1080 height=1920></canvas><div id=ov></div></body></html>');
  for (const f of ['node_modules/three/build/three.min.js', 'engine/lib.js', 'engine/characters.js', 'engine/props.js', 'engine/sets.js', 'engine/overlay.js', 'engine/main.js'])
    await page.addScriptTag({ path: path.join(ROOT, f) });
  await page.evaluate(tl => { setup(tl); }, tl);
  await page.evaluate(() => document.fonts.ready);
  const N = process.env.MAXF ? +process.env.MAXF : Math.round(tl.dur * FPS);

  if (check) {
    const dir = path.join(outDir, 'check', name); fs.mkdirSync(dir, { recursive: true });
    for (const s of tl.shots) {
      const f = Math.round((s.start + Math.min(s.dur * 0.6, (s.say && s.say.offset + s.say.dur * 0.6) || s.dur * 0.6)) * FPS);
      await page.evaluate(f => renderFrame(f), f);
      await page.screenshot({ path: path.join(dir, `${String(s.index).padStart(2, '0')}.jpg`), type: 'jpeg', quality: 80 });
    }
    await browser.close(); console.log('check ->', dir); return;
  }

  const out = path.join(ROOT, '..', 'videos', name + '.mp4');
  const ff = spawn('ffmpeg', ['-v', 'error', '-y', '-f', 'image2pipe', '-c:v', 'mjpeg', '-framerate', String(FPS), '-i', '-', '-i', wav,
    '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '21', '-pix_fmt', 'yuv420p', '-r', String(FPS),
    '-c:a', 'aac', '-b:a', '192k', '-ac', '1', '-ar', '48000', '-shortest', '-movflags', '+faststart', out], { stdio: ['pipe', 'inherit', 'inherit'] });
  const t0 = Date.now();
  for (let f = 0; f < N; f++) {
    await page.evaluate(f => renderFrame(f), f);
    const buf = await page.screenshot({ type: 'jpeg', quality: 90 });
    if (!ff.stdin.write(buf)) await new Promise(r => ff.stdin.once('drain', r));
    if (f % 150 === 0) console.log(`  ${name} ${f}/${N} (${((Date.now() - t0) / 1000).toFixed(0)}s)`);
  }
  ff.stdin.end();
  await new Promise(r => ff.on('close', r));
  await browser.close();
  console.log('done ->', out);
}
main().catch(e => { console.error(e); process.exit(1); });
