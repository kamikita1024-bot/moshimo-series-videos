// 画面の上の文字（看板・字幕・タイトル・エンド画面・吹き出し効果）
const OVERLAY_CSS = `
*{box-sizing:border-box;margin:0;padding:0}
body{width:1080px;height:1920px;overflow:hidden;background:#000;font-family:"Noto Sans CJK JP","Noto Sans JP",sans-serif;font-weight:900}
#c{position:absolute;left:0;top:0;width:1080px;height:1920px}
#ov{position:absolute;left:0;top:0;width:1080px;height:1920px;pointer-events:none}
.abs{position:absolute}
#hdr{left:0;right:0;top:78px;display:flex;flex-direction:column;align-items:center;z-index:20}
#hdr .ch{background:#ffd43b;border:5px solid #1e1e1e;border-radius:44px;padding:8px 40px 10px;font-size:46px;color:#1e1e1e;box-shadow:6px 7px 0 #1e1e1e;letter-spacing:2px}
#hdr .ep{margin-top:16px;background:#262626;color:#fff;border-radius:30px;padding:5px 24px 7px;font-size:30px}
#sub{left:70px;right:70px;top:1250px;z-index:15}
#sub .box{background:#fff;border:5px solid #1e1e1e;border-radius:28px;box-shadow:9px 10px 0 rgba(20,20,20,.9);padding:30px 34px 28px;font-size:50px;line-height:1.38;color:#1e1e1e;text-align:center}
#sub .tag{position:absolute;left:26px;top:-30px;border:4px solid #1e1e1e;border-radius:30px;padding:2px 22px 4px;font-size:32px;color:#1e1e1e;z-index:2}
#telop{left:0;right:0;top:360px;text-align:center;z-index:12}
#telop span{display:inline-block;background:rgba(25,25,30,.92);color:#fff;border-radius:16px;padding:12px 30px 14px;font-size:46px}
#badge{left:0;right:0;top:330px;text-align:center;z-index:12}
#badge span{display:inline-block;background:#e0322b;color:#fff;border-radius:12px;padding:8px 30px 10px;font-size:50px;border:4px solid #fff}
.burst{position:absolute;width:330px;height:330px;z-index:14;display:flex;align-items:center;justify-content:center}
.burst svg{position:absolute;left:0;top:0;width:100%;height:100%}
.burst span{position:relative;font-size:52px;color:#fff;-webkit-text-stroke:10px #1e1e1e;paint-order:stroke fill;text-align:center;line-height:1.15}
#title{left:0;right:0;top:420px;text-align:center;z-index:16}
#title .t{font-size:104px;line-height:1.28;color:#fff;-webkit-text-stroke:18px #1e1e1e;paint-order:stroke fill;text-shadow:0 8px 0 rgba(0,0,0,.35);white-space:pre-line}
#title .pill{display:inline-block;margin-top:56px;font-size:70px;color:#fff;-webkit-text-stroke:10px #1e1e1e;paint-order:stroke fill;border:6px solid #1e1e1e;border-radius:60px;padding:6px 50px 12px;box-shadow:6px 8px 0 #1e1e1e}
#endc{left:0;top:0;width:1080px;height:1920px;z-index:18;display:flex;flex-direction:column;align-items:center;padding-top:560px}
#endc .dim{position:absolute;left:0;top:0;width:100%;height:100%;background:rgba(15,10,20,.42)}
#endc .big{position:relative;font-size:82px;color:#fff;-webkit-text-stroke:14px #1e1e1e;paint-order:stroke fill;text-align:center;line-height:1.3;white-space:pre-line}
#endc .box{position:relative;margin-top:44px;border:6px solid #1e1e1e;border-radius:24px;padding:22px 40px 26px;font-size:60px;color:#1e1e1e;text-align:center;box-shadow:9px 10px 0 #1e1e1e;line-height:1.35;max-width:940px;white-space:pre-line}
#endc .small{position:relative;margin-top:44px;font-size:44px;color:#fff;-webkit-text-stroke:10px #1e1e1e;paint-order:stroke fill}
#endc .pill{position:relative;margin-top:44px;background:#ffd43b;border:5px solid #1e1e1e;border-radius:40px;padding:8px 40px 12px;font-size:46px;color:#1e1e1e;box-shadow:6px 7px 0 #1e1e1e}
#credit{right:26px;bottom:330px;font-size:22px;color:#fff;font-weight:500;text-shadow:0 0 6px rgba(0,0,0,.9);z-index:19}
#card{left:0;right:0;top:470px;display:flex;justify-content:center;z-index:13}
.timer{background:#fff;border:6px solid #1e1e1e;border-radius:22px;padding:6px 40px 10px;font-size:110px;color:#e0322b;box-shadow:8px 9px 0 #1e1e1e;letter-spacing:2px}
.clockc{background:#1d2333;border:6px solid #fff;border-radius:22px;padding:6px 40px 10px;font-size:110px;color:#7dffb0;letter-spacing:4px}
.phone{width:470px;background:#1e1e1e;border-radius:52px;padding:26px 20px 34px}
.phone .scr{background:#f4f7fb;border-radius:32px;min-height:560px;padding:22px 22px 28px;display:flex;flex-direction:column;gap:18px}
.phone .app{background:var(--c,#ff6b3d);color:#fff;border-radius:18px;padding:12px 18px;font-size:34px;text-align:center}
.phone .ln{background:#fff;border:3px solid #d7dde6;border-radius:18px;padding:16px 18px;font-size:34px;color:#1e1e1e;line-height:1.4;white-space:pre-line}
.phone .hl{background:#fff4c2;border-color:#f0c63b}
.paper{width:760px;background:#fffdf5;border:5px solid #1e1e1e;border-radius:10px;padding:34px 40px 40px;box-shadow:9px 10px 0 rgba(0,0,0,.6);position:relative}
.paper h3{font-size:50px;text-align:center;border-bottom:4px solid #1e1e1e;padding-bottom:12px;margin-bottom:20px;color:#1e1e1e}
.paper .row{display:flex;font-size:44px;border-bottom:3px dashed #999;padding:14px 4px;color:#1e1e1e}
.paper .row b{width:290px;color:#555;font-weight:700}
.paper .stamp{position:absolute;right:46px;bottom:30px;width:200px;height:200px;border:10px solid #e0322b;border-radius:50%;color:#e0322b;font-size:64px;display:flex;align-items:center;justify-content:center;transform:rotate(-14deg)}
.battery{display:flex;flex-direction:column;align-items:center;gap:10px}
.battery .b{width:330px;height:150px;border:10px solid #1e1e1e;border-radius:22px;background:#fff;position:relative;padding:12px}
.battery .b:after{content:'';position:absolute;right:-34px;top:42px;width:22px;height:50px;background:#1e1e1e;border-radius:0 8px 8px 0}
.battery .lvl{height:100%;background:#e0322b;border-radius:8px}
.battery .pct{font-size:70px;color:#e0322b;-webkit-text-stroke:8px #fff;paint-order:stroke fill}
.radar{width:620px;height:620px;border:8px solid #1e1e1e;border-radius:20px;background:#2c7be5;position:relative;overflow:hidden;box-shadow:9px 10px 0 rgba(0,0,0,.6)}
.radar .land{position:absolute;background:#7bd389;border-radius:40% 55% 45% 60%}
.radar .rain{position:absolute;border-radius:50%;background:radial-gradient(circle,#ff2d2d 0,#ff8a2d 35%,#ffe02d 60%,rgba(255,224,45,0) 72%)}
.radar .lbl{position:absolute;left:20px;top:16px;font-size:36px;color:#fff;-webkit-text-stroke:6px #1e1e1e;paint-order:stroke fill}
.post{width:820px;background:#fff;border:5px solid #1e1e1e;border-radius:28px;padding:26px 34px 22px;box-shadow:9px 10px 0 rgba(0,0,0,.6)}
.post .u{display:flex;align-items:center;gap:16px;font-size:38px;color:#1e1e1e}
.post .u i{width:64px;height:64px;border-radius:50%;background:var(--c,#f6a);border:4px solid #1e1e1e;display:block}
.post .tx{font-size:46px;line-height:1.5;margin:18px 0 12px;color:#1e1e1e;white-space:pre-line;font-family:"Noto Serif CJK JP",serif}
.post .f{font-size:34px;color:#e0507a}
.bigcard{background:#fff;border:6px solid #1e1e1e;border-radius:26px;padding:24px 46px 30px;font-size:78px;color:#1e1e1e;box-shadow:9px 10px 0 #1e1e1e;text-align:center;white-space:pre-line;line-height:1.3}
.notify{width:860px;background:#fff;border:5px solid #1e1e1e;border-radius:26px;padding:18px 26px;display:flex;gap:20px;align-items:center;box-shadow:8px 9px 0 rgba(0,0,0,.6)}
.notify i{width:84px;height:84px;border-radius:20px;background:var(--c,#ff6b3d);display:block;flex:none}
.notify div{font-size:38px;color:#1e1e1e;line-height:1.35}
.notify small{display:block;font-size:28px;color:#888}
.fx{position:absolute;z-index:14;font-size:90px}
.heart{color:#ff4f7b;-webkit-text-stroke:6px #fff;paint-order:stroke fill}
.note{color:#fff;-webkit-text-stroke:8px #1e1e1e;paint-order:stroke fill}
.zzz{color:#9ec5ff;-webkit-text-stroke:6px #1e1e1e;paint-order:stroke fill;font-size:70px}
.conf{position:absolute;width:22px;height:34px;z-index:14}
.snow{position:absolute;border-radius:50%;background:#fff;opacity:.85;z-index:1}
.sweat{color:#7cc8ff;-webkit-text-stroke:5px #1e1e1e;paint-order:stroke fill;font-size:70px}
#flash{left:0;top:0;width:1080px;height:1920px;background:#fff;z-index:30;opacity:0}
`;

const OV = {};
function ovInit(channel, epLabel) {
  const st = document.createElement('style'); st.textContent = OVERLAY_CSS; document.head.appendChild(st);
  const ov = document.getElementById('ov');
  ov.innerHTML = `<div id=hdr class=abs><div class=ch>${channel}</div><div class=ep>${epLabel}</div></div>
  <div id=telop class=abs></div><div id=badge class=abs></div><div id=card class=abs></div><div id=bursts></div><div id=fx></div>
  <div id=sub class=abs><div class=tag></div><div class=box></div></div>
  <div id=title class=abs><div class=t></div><div class=pill></div></div>
  <div id=endc class=abs></div><div id=credit class=abs></div><div id=flash class=abs></div>`;
  ['telop', 'badge', 'card', 'bursts', 'fx', 'sub', 'title', 'endc', 'credit', 'flash'].forEach(k => OV[k] = document.getElementById(k));
}

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
function starSVG(color) {
  const pts = []; const n = 14;
  for (let i = 0; i < n * 2; i++) { const r = i % 2 ? 0.66 : 1; const a = i / (n * 2) * Math.PI * 2 - Math.PI / 2; pts.push(`${50 + Math.cos(a) * 48 * r},${50 + Math.sin(a) * 48 * r}`); }
  return `<svg viewBox="0 0 100 100"><polygon points="${pts.join(' ')}" fill="${color}" stroke="#1e1e1e" stroke-width="3" stroke-linejoin="round"/></svg>`;
}

function cardHTML(c) {
  switch (c.type) {
    case 'timer': return `<div class=timer data-count="${c.count || ''}">${esc(c.text || '')}</div>`;
    case 'clock': return `<div class=clockc>${esc(c.text)}</div>`;
    case 'phone': return `<div class=phone style="--c:${c.color || '#ff6b3d'}"><div class=scr><div class=app>${esc(c.app || '')}</div>${(c.lines || []).map((l, i) => `<div class="ln ${c.hl === i ? 'hl' : ''}">${esc(l)}</div>`).join('')}</div></div>`;
    case 'paper': return `<div class=paper><h3>${esc(c.title || '')}</h3>${(c.rows || []).map(r => `<div class=row><b>${esc(r[0])}</b><span>${esc(r[1])}</span></div>`).join('')}${c.stamp ? `<div class=stamp data-at="${c.stampAt || 0}" style="white-space:nowrap;font-size:${c.stamp.length > 2 ? 46 : 64}px">${esc(c.stamp)}</div>` : ''}</div>`;
    case 'battery': return `<div class=battery><div class=b><div class=lvl style="width:${c.pct}%"></div></div><div class=pct>${c.pct}%</div></div>`;
    case 'radar': return `<div class=radar><div class=land style="left:120px;top:140px;width:300px;height:220px"></div><div class=land style="left:300px;top:300px;width:200px;height:240px"></div><div class=rain data-move="${c.move || 0}" style="left:${c.x || 160}px;top:${c.y || 120}px;width:380px;height:380px"></div><div class=lbl>${esc(c.label || '雨雲レーダー')}</div></div>`;
    case 'post': return `<div class=post style="--c:${c.color || '#f6a'}"><div class=u><i></i>${esc(c.user || '')}</div><div class=tx>${esc(c.text || '')}</div><div class=f>${esc(c.foot || '')}</div></div>`;
    case 'notify': return `<div class=notify style="--c:${c.color || '#ff6b3d'}"><i></i><div><small>${esc(c.app || '')}</small>${esc(c.text || '')}</div></div>`;
    case 'big': return `<div class=bigcard style="${c.color ? 'color:' + c.color : ''}">${esc(c.text)}</div>`;
    default: return '';
  }
}

function fmtCount(sec) { sec = Math.max(0, Math.round(sec)); return `${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, '0')}`; }

let OV_SHOT = -1;
function ovSetShot(shot, cast) {
  // 字幕
  const s = shot.say;
  if (s && s.text && !shot.title && !shot.end) {
    const c = cast[s.who] || { name: '', color: '#ffd43b' };
    const tag = shot.tag !== undefined ? shot.tag : (c.name + (s.inner ? '（心の声）' : ''));
    OV.sub.style.display = 'block';
    OV.sub.querySelector('.box').innerHTML = esc(s.text).replace(/\n/g, '<br>');
    const tg = OV.sub.querySelector('.tag'); tg.textContent = tag; tg.style.display = tag ? 'block' : 'none';
    tg.style.background = shot.tagColor || c.color || '#ffd43b';
    tg.style.color = c.dark ? '#fff' : '#1e1e1e';
    OV.sub.querySelector('.box').style.background = s.inner ? '#eef4ff' : '#fff';
  } else OV.sub.style.display = 'none';
  OV.telop.innerHTML = shot.telop ? `<span>${esc(shot.telop)}</span>` : '';
  OV.badge.innerHTML = shot.badge ? `<span style="background:${shot.badge === '続報' ? '#2f6fd6' : '#e0322b'}">${esc(shot.badge)}</span>` : '';
  OV.card.innerHTML = shot.card ? cardHTML(shot.card) : '';
  OV.card.style.top = (shot.card && shot.card.top || 470) + 'px';
  OV.bursts.innerHTML = (shot.burst || []).map(b => `<div class=burst data-at="${b.at || 0}" style="left:${b.x}px;top:${b.y}px;width:${b.w || 330}px;height:${b.w || 330}px">${starSVG(b.color || '#ff8a1f')}<span style="font-size:${b.size || 52}px">${esc(b.text).replace(/\n/g, '<br>')}</span></div>`).join('');
  // タイトル
  if (shot.title) {
    OV.title.style.display = 'block';
    const tt = OV.title.querySelector('.t'); tt.textContent = shot.title.text; const longest = Math.max(...shot.title.text.split('\n').map(l => l.length)); tt.style.fontSize = Math.min(104, Math.floor(960 / longest)) + 'px';
    const pill = OV.title.querySelector('.pill'); pill.textContent = shot.title.part; pill.style.background = shot.title.part === '前編' ? '#3f8fe0' : '#e5534b';
  } else OV.title.style.display = 'none';
  // エンド
  if (shot.end) {
    const e = shot.end;
    OV.endc.style.display = 'flex';
    OV.endc.innerHTML = `<div class=dim></div><div class=big>${esc(e.big)}</div>` +
      (e.box ? `<div class=box style="background:${e.boxColor || '#fff'}">${esc(e.box)}</div>` : '') +
      (e.pill ? `<div class=pill>${esc(e.pill)}</div>` : '') + (e.small ? `<div class=small>${esc(e.small)}</div>` : '');
    OV.credit.textContent = '音声: Open JTalk「Mei」(名古屋工業大学 CC BY 3.0) を加工';
  } else { OV.endc.style.display = 'none'; OV.credit.textContent = ''; }
  // 効果（ハート・音符・紙ふぶき など）
  let fx = '';
  const fxs = shot.fx || [];
  const R = rng(shot.index * 97 + 13);
  fxs.forEach(k => {
    if (k === 'confetti') for (let i = 0; i < 60; i++) fx += `<div class=conf data-k=conf data-x="${R() * 1080}" data-s="${0.6 + R() * 0.8}" data-d="${R() * 2}" style="background:${['#ff4f7b', '#ffd43b', '#3fc1ff', '#5ee07a', '#b57bff'][i % 5]}"></div>`;
    if (k === 'hearts') for (let i = 0; i < 7; i++) fx += `<div class="fx heart" data-k=float data-x="${180 + R() * 720}" data-y="${900 + R() * 300}" data-d="${R() * 1.2}">♥</div>`;
    if (k === 'snow') for (let i = 0; i < 45; i++) { const z = 8 + R() * 16; fx += `<div class=snow data-k=snow data-x="${R() * 1080}" data-s="${0.35 + R() * 0.5}" data-d="${R() * 9}" style="width:${z}px;height:${z}px"></div>`; }
    if (k === 'notes') for (let i = 0; i < 6; i++) fx += `<div class="fx note" data-k=float data-x="${200 + R() * 680}" data-y="${850 + R() * 300}" data-d="${R() * 1.2}">${i % 2 ? '♪' : '♫'}</div>`;
    if (k === 'zzz') fx += `<div class="fx zzz" data-k=float data-x="640" data-y="700" data-d="0">Zzz</div>`;
    if (k === 'sweat') fx += `<div class="fx sweat" data-k=drip data-x="700" data-y="560" data-d="0">💧</div>`;
    if (k === 'sparkle') for (let i = 0; i < 8; i++) fx += `<div class="fx note" data-k=twinkle data-x="${150 + R() * 780}" data-y="${450 + R() * 700}" data-d="${R()}" style="color:#ffe14d">✦</div>`;
  });
  OV.fx.innerHTML = fx;
  OV.flash.style.opacity = 0;
}

function pop(el, lt, at = 0) {
  const k = clamp01((lt - at) / 0.16);
  const s = k < 1 ? 0.6 + 0.5 * Math.sin(k * Math.PI * 0.6) : 1;
  el.style.opacity = lt < at ? 0 : 1;
  el.style.transform = `scale(${s.toFixed(3)})`;
}

function ovUpdate(shot, lt) {
  if (OV.sub.style.display !== 'none') { const b = OV.sub; const k = clamp01(lt / 0.12); b.style.opacity = k; b.style.transform = `translateY(${(1 - k) * 30}px)`; }
  if (shot.title) { pop(OV.title.querySelector('.t'), lt, 0); pop(OV.title.querySelector('.pill'), lt, 0.35); }
  if (shot.end) { [...OV.endc.children].forEach((el, i) => { if (i) pop(el, lt, (i - 1) * 0.3); }); }
  if (OV.telop.firstChild) pop(OV.telop.firstChild, lt, 0);
  if (OV.badge.firstChild) pop(OV.badge.firstChild, lt, 0);
  if (OV.card.firstChild) {
    pop(OV.card.firstChild, lt, shot.card.at || 0);
    const t = OV.card.querySelector('.timer[data-count]');
    if (t && t.dataset.count) { const [from, rate] = t.dataset.count.split(',').map(Number); t.textContent = fmtCount(from - lt * (rate || 1)); }
    const st = OV.card.querySelector('.stamp'); if (st) { const at = +st.dataset.at; const k = clamp01((lt - at) / 0.12); st.style.opacity = lt < at ? 0 : 1; st.style.transform = `rotate(-14deg) scale(${(1.8 - 0.8 * k).toFixed(3)})`; }
    const rn = OV.card.querySelector('.rain'); if (rn && +rn.dataset.move) { rn.style.transform = `translate(${ease(clamp01(lt / (shot.dur * 0.8))) * rn.dataset.move}px, ${-ease(clamp01(lt / (shot.dur * 0.8))) * 60}px)`; }
  }
  [...OV.bursts.children].forEach(b => pop(b, lt, +b.dataset.at));
  [...OV.fx.children].forEach(el => {
    const d = +el.dataset.d, x = +el.dataset.x, y = +el.dataset.y, k = el.dataset.k;
    const u = lt - d;
    if (k === 'conf') { const sp = +el.dataset.s; el.style.left = (x + Math.sin(lt * 3 + d * 5) * 40) + 'px'; el.style.top = (-60 + ((lt + d) * 520 * sp) % 2000) + 'px'; el.style.transform = `rotate(${(lt * 300 + d * 100) % 360}deg)`; }
    if (k === 'snow') { const sp = +el.dataset.s; el.style.left = (x + Math.sin(lt * 1.2 + d * 5) * 30) + 'px'; el.style.top = (-40 + ((lt + d) * 330 * sp) % 1980) + 'px'; }
    if (k === 'float') { el.style.opacity = u < 0 ? 0 : Math.max(0, 1 - u / 2.2); el.style.left = (x + Math.sin(u * 3) * 25) + 'px'; el.style.top = (y - u * 160) + 'px'; }
    if (k === 'drip') { el.style.left = x + 'px'; el.style.top = (y + (lt % 1) * 60) + 'px'; el.style.opacity = 1 - (lt % 1); }
    if (k === 'twinkle') { el.style.left = x + 'px'; el.style.top = y + 'px'; el.style.opacity = Math.abs(Math.sin((lt + d) * 4)); el.style.transform = `scale(${0.6 + Math.abs(Math.sin((lt + d) * 4)) * 0.6})`; }
  });
  if (shot.flash) OV.flash.style.opacity = Math.max(0, 1 - lt / 0.35);
}
