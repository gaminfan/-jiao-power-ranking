{
'use strict';
const $ = s => document.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const uid = () => Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-4);
const pad2 = n => String(n).padStart(2, '0');
const toast = (m, ms = 2600) => { const t = $('#toast'); const d = document.getElementById('dlg'); const host = d && d.open ? d : document.body; if (t.parentNode !== host) host.appendChild(t); t.textContent = m; t.style.display = 'block'; clearTimeout(toast.h); toast.h = setTimeout(() => t.style.display = 'none', ms); };

/* ---------- storage (IndexedDB, memory fallback) ---------- */
const mem = new Map();
let idbOK = true;
const idbP = new Promise(res => {
  try {
    const r = indexedDB.open('jiao-rank', 1);
    r.onupgradeneeded = () => r.result.createObjectStore('kv');
    r.onsuccess = () => res(r.result);
    r.onerror = () => { idbOK = false; res(null); };
  } catch (e) { idbOK = false; res(null); }
});
async function kv(mode, fn) {
  const d = await idbP;
  if (!d) return fn(null);
  return new Promise((res, rej) => {
    const t = d.transaction('kv', mode), s = t.objectStore('kv'); const r = fn(s);
    t.oncomplete = () => res(r && r.result); t.onerror = () => rej(t.error);
  });
}
const store = {
  get: k => idbOK ? kv('readonly', s => s.get(k)) : Promise.resolve(mem.get(k)),
  set: (k, v) => idbOK ? kv('readwrite', s => s.put(v, k)) : Promise.resolve(mem.set(k, v)),
  del: k => idbOK ? kv('readwrite', s => s.delete(k)) : Promise.resolve(mem.delete(k)),
  keys: () => idbOK ? kv('readonly', s => s.getAllKeys()) : Promise.resolve([...mem.keys()])
};
try { navigator.storage && navigator.storage.persist && navigator.storage.persist(); } catch (e) {}

/* ---------- default data ---------- */
const DEFAULT_TEXTS = {
  sub: 'JIAO POWER RANKING', title: '戰力積分榜', type: 'POWER RANKING', issued: 'JIAO TAIPEI', series: 'BATTLE SERIES',
  king: 'KING / 榜首', foot1: '種子選手一律加 10 分｜詳細規則如文', foot2: '積分榜前四強直入下屆種子；無法參加，由主辦安排或依排名往後詢問。',
  legend: '前四強直入下屆', brand: 'JIAO TAIPEI / BATTLE SERIES'
};
const TEXT_LABELS = { sub: '小標', title: '大標題', type: 'TYPE 欄', issued: 'ISSUED BY 欄', series: 'SERIES 欄', king: '榜首標籤', foot1: '底部第一行', foot2: '底部第二行', legend: 'NEXT SEED 說明', brand: '右下角文字' };
const SEED = [['BADNEWS',720,3,2],['黑人',510,0,2],['Evan',440,0,2],['JG',370,0,1],['芃妤',300,1,1],['布萊恩',280,0,0],['培源',280,1,1],['Grace',260,2,0],['大灰',240,1,0],['小伯',220,1,0],['澤元',190,1,0],['秀峰',180,1,0],['Ruru',170,1,0],['力喆',160,1,0],['河馬',160,1,0],['宜安',160,0,1]];
const SEED2 = [["大可", 150, 1, 0], ["鮪魚", 150, 0, 1], ["肯尼", 140, 0, 1], ["瑪雅", 140, 0, 1], ["爪爪", 120, 0, 0], ["TK", 120, 0, 0], ["Jennie", 120, 0, 1], ["Winnie", 110, 0, 0], ["谷焄", 110, 0, 0], ["Jasper", 110, 1, 0], ["Sunny", 110, 1, 0], ["木棉", 100, 0, 0], ["大雨", 100, 0, 0], ["白猴", 100, 1, 0], ["Yoga", 100, 1, 0], ["信安", 90, 0, 0], ["胡睿", 90, 0, 0], ["YC", 90, 0, 0], ["阿福", 80, 0, 1], ["志卉", 80, 0, 1], ["Anna", 80, 0, 0], ["郭具", 80, 0, 0], ["PJ", 80, 0, 0], ["陽陽", 80, 0, 1], ["阿謙", 80, 0, 1], ["阿哲", 70, 0, 0], ["凱凱", 70, 0, 1], ["高亦", 60, 0, 0], ["初哥哥", 60, 0, 0], ["Boogie KAI", 60, 0, 0], ["MEI", 50, 0, 0], ["AJA", 50, 0, 0], ["K-Waack", 50, 0, 0], ["皓子", 40, 0, 0], ["俊和", 40, 0, 0], ["放奇明", 40, 0, 0], ["霸子", 40, 0, 0], ["魚丸", 40, 0, 0], ["東東", 40, 0, 0], ["虹臻", 40, 0, 0], ["禹臻", 40, 0, 0], ["QUNI", 40, 0, 0], ["柯權訓", 40, 0, 0], ["楊頤", 40, 0, 0], ["何必問", 40, 0, 0], ["博臣", 40, 0, 0], ["1puwa", 40, 0, 0], ["傑驊", 40, 0, 0], ["小白", 40, 0, 0], ["JY", 40, 0, 0], ["恩竹", 40, 0, 0], ["呱吉", 40, 0, 0], ["季穎", 40, 0, 0], ["頤漩", 40, 0, 0], ["禹潔", 40, 0, 0], ["Nemo", 30, 0, 0], ["Simon", 30, 0, 0], ["小P", 30, 0, 0], ["Swag", 30, 0, 0], ["Wade", 30, 0, 0], ["Andy", 30, 0, 0], ["阿king", 30, 0, 0], ["波爾", 10, 0, 0], ["UU", 10, 0, 0], ["GIGI", 10, 0, 0], ["阿邱", 10, 0, 0], ["阿禾", 10, 0, 0], ["蜻蜓", 10, 0, 0], ["TZ", 10, 0, 0], ["芷儀", 10, 0, 0], ["柏鈞", 10, 0, 0], ["歐哥", 10, 0, 0]];
const SEED2_ALIAS = { "K-Waack": ["楷威"] };
function defaultState() {
  return {
    v: 1, texts: { ...DEFAULT_TEXTS },
    players: SEED.map(([name, score, gold, silver], i) => ({ id: uid(), name, aliases: [], photo: 'asset:assets/photo_card' + pad2(i + 1) + '.png', crop: { z: 1, x: 0, y: 0 }, base: { score, gold, silver, played: null } })),
    events: [], annual: { year: new Date().getFullYear(), locked: null, order17: [], confirmed17: false }
  };
}
const HALF = { '澤元': 'half_zeyuan', '力喆': 'half_lizhe', '小伯': 'half_xiaobo', '頤漩': 'half_yixuan' };
function mergeHalf(s) {
  if (s.halfV1) return false;
  s.players.forEach(p => { const h = HALF[p.name]; if (h && (!p.photo || p.photo.startsWith('asset:assets/photo_card'))) { p.photo = 'asset:assets/' + h + '.jpg'; p.crop = { z: 1, x: 0, y: -0.6 }; } });
  s.halfV1 = true; return true;
}
function mergeSeed2(s) {
  if (s.seed2) return false;
  const has = n => s.players.some(o => [o.name, ...(o.aliases || [])].some(m => norm(m) === norm(n)));
  SEED2.forEach(([name, score, gold, silver]) => { const al = SEED2_ALIAS[name] || []; if (has(name) || al.some(has)) return; s.players.push({ id: uid(), name, aliases: al, photo: null, crop: { z: 1, x: 0, y: 0 }, base: { score, gold, silver, played: null } }); });
  s.seed2 = true; return true;
}

let WS = 'main', S = null;
const photoCache = new Map(); // key -> HTMLImageElement
async function loadWS(ws) {
  WS = ws;
  let s = await store.get(ws + ':state');
  if (!s) { s = ws === 'main' ? defaultState() : JSON.parse(JSON.stringify(await store.get('main:state') || defaultState())); await store.set(ws + ':state', s); }
  { const a = mergeSeed2(s), b = mergeHalf(s); if (a || b) await store.set(ws + ':state', s); }
  s.texts = { ...DEFAULT_TEXTS, ...(s.texts || {}) };
  s.annual = s.annual || { year: new Date().getFullYear(), locked: null, order17: [], confirmed17: false };
  S = s; photoCache.clear();
  try { localStorage.setItem('jiao-ws', ws); } catch (e) {}
  const b = $('#wsBadge'); b.textContent = ws === 'main' ? '正式資料' : '測試副本'; b.classList.toggle('test', ws !== 'main');
}
let saveT;
function save() { clearTimeout(saveT); if (WS === 'main') CL.dirty = true; saveT = setTimeout(() => { const ws = WS; store.set(ws + ':state', S).then(() => { if (ws === 'main') { store.set('cloud:dirty', true); cloudPush(); } }).catch(() => toast('儲存失敗，請先下載備份')); }, 200); }

/* ---------- scoring ---------- */
const counted = e => !e.inBase && (e.kind === 'main' || e.inMain);
function evResult(e) {
  const r = {};
  const g = id => (r[id] = r[id] || { pts: 0, gold: 0, silver: 0, place: '' });
  if (e.recordOnly) { if (e.champion) Object.assign(g(e.champion), { pts: 100, gold: 1, place: '冠軍' }); return r; }
  const sl = e.slots || [], w = e.w || {};
  sl.forEach(id => { if (id) { const x = g(id); x.place = '參賽'; if ((e.seeds || []).includes(id)) x.pts += 10; } });
  for (let i = 0; i < 4; i++) { const a = sl[2 * i], b = sl[2 * i + 1], win = w.qf?.[i]; if (win && a && b) { const lo = win === a ? b : a; g(lo).pts += 30; g(lo).place = '八強'; } }
  for (let j = 0; j < 2; j++) { const a = w.qf?.[2 * j], b = w.qf?.[2 * j + 1], win = w.sf?.[j]; if (win && a && b) { const lo = win === a ? b : a; g(lo).pts += 50; g(lo).place = '四強'; } }
  { const a = w.sf?.[0], b = w.sf?.[1], win = w.f; if (win && a && b) { const lo = win === a ? b : a; g(lo).pts += 70; g(lo).silver += 1; g(lo).place = '亞軍'; g(win).pts += 100; g(win).gold += 1; g(win).place = '冠軍'; } }
  return r;
}
const evSorted = () => [...S.events].sort((a, b) => (a.date || '').localeCompare(b.date || '') || (a.created || 0) - (b.created || 0));
function compute() {
  const T = {};
  S.players.forEach(p => T[p.id] = { p, score: +p.base.score || 0, gold: +p.base.gold || 0, silver: +p.base.silver || 0, reached: -1, played: p.base.played == null || p.base.played === '' ? null : +p.base.played, lines: [] });
  evSorted().forEach((e, idx) => {
    const r = evResult(e), c = counted(e);
    Object.entries(r).forEach(([id, x]) => {
      const t = T[id]; if (!t) return;
      t.lines.push({ e, ...x, counted: c });
      if (!c) return;
      if (t.played != null) t.played += 1;
      if (x.pts > 0) { t.score += x.pts; t.reached = idx; }
      t.gold += x.gold; t.silver += x.silver;
    });
  });
  const list = Object.values(T).filter(t => t.score > 0).sort((a, b) => b.score - a.score || a.reached - b.reached || ((b.played ?? 0) - (a.played ?? 0)) || S.players.indexOf(a.p) - S.players.indexOf(b.p));
  const decided = (a, b) => {
    if (a.score !== b.score) return true;
    if (a.reached === -1 && b.reached === -1) return false;
    if (a.reached !== b.reached) return true;
    return a.played != null && b.played != null && a.played !== b.played;
  };
  let rank = 0;
  list.forEach((t, i) => { if (i === 0 || decided(list[i - 1], t)) rank++; t.rank = rank; t.pos = i + 1; });
  const warns = [];
  [[4, '前 4 名（下屆種子）'], [16, '前 16 名（年度直接晉級）']].forEach(([n, lab]) => {
    if (list.length > n && list[n - 1].rank === list[n].rank) {
      const g = list.filter(t => t.rank === list[n - 1].rank).map(t => t.p.name).join('、');
      warns.push(`第 ${n} 和第 ${n + 1} 位同分且分不出先後（${g}），剛好卡在${lab}的資格線，請主辦核對。`);
    }
  });
  if (list.length > 1 && list[0].rank === list[1].rank) warns.push('榜首同分分不出先後，請核對；圖上只會在第一位標 KING。');
  // duplicate names
  const seen = {};
  S.players.forEach(p => [p.name, ...(p.aliases || [])].forEach(n => { const k = norm(n); if (!k) return; if (seen[k] && seen[k] !== p.id) warns.push(`有兩筆舞者都叫「${n}」，可能是同一個人，請合併。`); seen[k] = p.id; }));
  return { T, list, warns: [...new Set(warns)] };
}
const norm = s => String(s || '').trim().toLowerCase().replace(/[\s\-_．.·]/g, '');
const P = id => S.players.find(p => p.id === id);

/* ---------- images ---------- */
function loadImg(src) { return new Promise((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = rej; i.src = src; }); }
const assetCache = new Map();
async function asset(path) {
  if (!assetCache.has(path)) assetCache.set(path, fetch(path).then(r => { if (!r.ok) throw new Error(path); return r.blob(); }).then(b => loadImg(URL.createObjectURL(b))));
  return assetCache.get(path);
}
async function photoSrc(ref) {
  if (!ref) return null;
  if (ref.startsWith('asset:')) return ref.slice(6);
  return await store.get(WS + ':photo:' + ref) || await store.get('main:photo:' + ref) || await cloudPhoto(ref);
}
async function photoImg(ref) {
  if (!ref) return null;
  if (photoCache.has(ref)) return photoCache.get(ref);
  let img = null;
  try { img = ref.startsWith('asset:') ? await asset(ref.slice(6)) : await loadImg(await photoSrc(ref)); } catch (e) { img = null; }
  photoCache.set(ref, img); return img;
}
async function fileToDataURL(file, max = 900) {
  const url = URL.createObjectURL(file);
  try {
    const img = await loadImg(url);
    const s = Math.min(1, max / Math.max(img.naturalWidth, img.naturalHeight));
    const c = document.createElement('canvas'); c.width = Math.round(img.naturalWidth * s); c.height = Math.round(img.naturalHeight * s);
    c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
    return c.toDataURL('image/jpeg', 0.9);
  } finally { URL.revokeObjectURL(url); }
}
async function setPhoto(p, file) {
  const d = await fileToDataURL(file); const id = uid();
  await store.set(WS + ':photo:' + id, d);
  if (p.photo && !p.photo.startsWith('asset:')) store.del(WS + ':photo:' + p.photo);
  p.photo = id; p.crop = { z: 1, x: 0, y: -0.6 }; save();
}

/* ---------- canvas drawing ---------- */
const W = 1800, H = 2250, GOLD = '#e8be6e', INK = '#0e0b12';
const F = { anton: s => `400 ${s}px Anton, sans-serif`, blk: s => `900 ${s}px "Noto Sans TC", sans-serif`, bold: s => `700 ${s}px "Noto Sans TC", sans-serif` };
const isAscii = s => /^[\x00-\x7f]*$/.test(s);
async function ensureFonts(text) {
  try { await Promise.all([document.fonts.load(F.anton(50), 'A0'), document.fonts.load(F.blk(56), text), document.fonts.load(F.bold(30), text + '×分')]); } catch (e) {}
}
function goldGrad(ctx, y, size) { const g = ctx.createLinearGradient(0, y - size * 0.78, 0, y + 2); g.addColorStop(0, '#ffe4a0'); g.addColorStop(.55, '#c88c32'); g.addColorStop(1, '#ffdc8c'); return g; }
function txt(ctx, s, x, y, o = {}) {
  ctx.save(); ctx.font = o.font; ctx.textAlign = o.align || 'left'; ctx.textBaseline = 'alphabetic';
  if (o.alpha != null) ctx.globalAlpha = o.alpha;
  if (o.shadow) { ctx.shadowColor = 'rgba(0,0,0,.8)'; ctx.shadowOffsetX = 6; ctx.shadowOffsetY = 8; ctx.shadowBlur = 16; }
  if (o.stroke) { ctx.lineJoin = 'round'; ctx.lineWidth = o.sw; ctx.strokeStyle = o.stroke; ctx.strokeText(s, x, y); ctx.shadowColor = 'transparent'; }
  else if (o.shadow) { ctx.fillStyle = 'rgba(0,0,0,0)'; }
  ctx.fillStyle = o.gold ? goldGrad(ctx, y, o.size) : (o.fill || '#fff');
  ctx.fillText(s, x, y); ctx.restore();
  ctx.font = o.font; return ctx.measureText(s).width;
}
function fitFont(ctx, s, mk, size, maxW, min = 20) { while (size > min) { ctx.font = mk(size); if (ctx.measureText(s).width <= maxW) break; size -= 2; } return size; }
function rr(ctx, x, y, w, h, r) { ctx.beginPath(); ctx.roundRect ? ctx.roundRect(x, y, w, h, r) : (ctx.moveTo(x + r, y), ctx.arcTo(x + w, y, x + w, y + h, r), ctx.arcTo(x + w, y + h, x, y + h, r), ctx.arcTo(x, y + h, x, y, r), ctx.arcTo(x, y, x + w, y, r), ctx.closePath()); }
function drawPhoto(ctx, img, x, y, w, h, crop, clip, name) {
  ctx.save(); clip(); ctx.clip();
  if (img) {
    if ((crop?.z || 1) < 1) { const g = ctx.createLinearGradient(x, y, x, y + h); g.addColorStop(0, '#2a1d3a'); g.addColorStop(1, '#120d18'); ctx.fillStyle = g; ctx.fillRect(x, y, w, h); }
    const z = crop?.z || 1, s = Math.max(w / img.naturalWidth, h / img.naturalHeight) * z, dw = img.naturalWidth * s, dh = img.naturalHeight * s;
    ctx.drawImage(img, x + (w - dw) / 2 - (crop?.x || 0) * (dw - w) / 2, y + (h - dh) / 2 - (crop?.y || 0) * (dh - h) / 2, dw, dh);
  } else {
    const g = ctx.createLinearGradient(x, y, x, y + h); g.addColorStop(0, '#3a2a4e'); g.addColorStop(1, '#1d1428'); ctx.fillStyle = g; ctx.fillRect(x, y, w, h);
    const ch = [...(name || '?')][0].toUpperCase(); const fs = Math.round(Math.min(w, h) * .5);
    ctx.font = isAscii(ch) ? F.anton(fs) : F.blk(fs); ctx.fillStyle = '#6d5a85'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(ch, x + w / 2, y + h / 2 + 4);
  }
  ctx.restore();
}
function medals(ctx, x, big, gold, silver, imgs, y0) {
  // big: king row; returns end x
  const items = [[1, gold], [2, silver]].filter(i => i[1] > 0);
  items.forEach(([k, n]) => {
    const im = imgs[(k === 1 ? 'g' : 's') + (big ? 24 : 15)];
    if (big) { ctx.drawImage(im, x - 4, 778, 56, 80); const xx = x + 54; const w1 = txt(ctx, '×', xx, 848, { font: F.bold(36) }); const cx = xx + w1 + 2; const w2 = txt(ctx, String(n), cx, 852, { font: F.anton(46) }); x = cx + w2 + 22; }
    else { ctx.drawImage(im, x - 5, y0 + 126, 38, 53); const xx = x + 36; const w1 = txt(ctx, '×', xx, y0 + 173, { font: F.bold(25) }); const cx = xx + w1 + 2; const w2 = txt(ctx, String(n), cx, y0 + 176, { font: F.anton(32) }); x = cx + w2 + 22; }
  });
}
async function medalImgs() { const [g24, s24, g15, s15] = await Promise.all(['gold_24', 'silver_24', 'gold_15', 'silver_15'].map(n => asset('assets/medal_' + n + '.png'))); return { g24, s24, g15, s15 }; }
function header(ctx, t, title, entries, series) {
  txt(ctx, t.sub, 484, 235, { font: F.anton(46), fill: '#ffebc8', stroke: '#281432', sw: 4 });
  const ts = fitFont(ctx, title, F.blk, 132, 1300 - 480, 60);
  txt(ctx, title, 480, 382, { font: F.blk(ts), fill: '#fff', stroke: '#281432', sw: 14, shadow: true });
  [[112, 'TYPE', t.type], [560, 'ENTRIES', entries], [900, 'ISSUED BY', t.issued], [1300, 'SERIES', series ?? t.series]].forEach(([x, k, v]) => {
    txt(ctx, k, x, 451, { font: F.anton(28), fill: '#966e32' });
    const s = fitFont(ctx, v, F.anton, 50, 360, 24); txt(ctx, v, x, 509, { font: F.anton(s), fill: '#fff' });
  });
}
function footer(ctx, t, f1, f2) {
  txt(ctx, f1 ?? t.foot1, 132, 2047, { font: F.blk(fitFont(ctx, f1 ?? t.foot1, F.blk, 40, 1540, 20)) });
  txt(ctx, f2 ?? t.foot2, 132, 2102, { font: F.bold(fitFont(ctx, f2 ?? t.foot2, F.bold, 34, 1540, 18)), fill: '#c3b9cd' });
  txt(ctx, 'NEXT SEED', 623.4, 2182, { font: F.anton(26), fill: INK, align: 'center' });
  txt(ctx, t.legend, 710, 2182, { font: F.bold(26), fill: '#c3b9cd' });
  txt(ctx, t.brand, 1690, 2182, { font: F.anton(28), fill: '#966e32', align: 'right' });
}
const kingClip = ctx => () => { ctx.beginPath(); ctx.moveTo(128, 544); ctx.lineTo(484, 544); ctx.lineTo(574, 886); ctx.lineTo(128, 886); ctx.arcTo(104, 886, 104, 862, 24); ctx.lineTo(104, 568); ctx.arcTo(104, 544, 128, 544, 24); ctx.closePath(); };

async function drawPoster(ctx, page, C) {
  const t = S.texts, items = C.list.slice(page * 16, page * 16 + 16), first = page === 0;
  await ensureFonts(items.map(i => i.p.name).join('') + Object.values(t).join('') + '下榜名單');
  const [bg, mi] = await Promise.all([asset(first ? 'assets/bg1.jpg' : 'assets/bg2.jpg'), medalImgs()]);
  const imgs = await Promise.all(items.map(i => photoImg(i.p.photo)));
  ctx.drawImage(bg, 0, 0, W, H);
  const a = page * 16 + 1, b = page * 16 + items.length;
  header(ctx, t, t.title, first ? `TOP ${Math.min(16, C.list.length)}` : `NO. ${a}–${b}`);
  // king / lead card
  const k = items[0];
  if (k) {
    drawPhoto(ctx, imgs[0], 104, 544, 470, 342, k.p.crop, kingClip(ctx), k.p.name);
    ctx.save(); ctx.strokeStyle = GOLD; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(484, 544); ctx.lineTo(574, 886); ctx.stroke(); ctx.restore();
    if (first) { ctx.fillStyle = GOLD; rr(ctx, 126, 824, 127, 40, 20); ctx.fill(); txt(ctx, 'NEXT SEED', 189.4, 856, { font: F.anton(26), fill: INK, align: 'center' }); }
    if (first) txt(ctx, t.king, 732, 626, { font: F.blk(44), fill: GOLD });
    else txt(ctx, `下榜名單 ${a}–${b}`, 640, 626, { font: F.blk(44), fill: GOLD });
    const nm = k.p.name, asc = isAscii(nm);
    const ns = fitFont(ctx, nm, asc ? F.anton : F.blk, asc ? 150 : 128, 1330 - 638, 50);
    txt(ctx, nm, 638, 770, { font: (asc ? F.anton : F.blk)(ns), fill: '#fff', stroke: '#281432', sw: 8, shadow: true });
    const sw = txt(ctx, String(k.score), 640, 864, { font: F.anton(92), gold: true, size: 92, stroke: INK, sw: 6, shadow: true });
    const fx = 640 + sw + 14; txt(ctx, '分', fx, 860, { font: F.blk(40), fill: GOLD });
    medals(ctx, fx + 90, true, k.gold, k.silver, mi);
    txt(ctx, 'RANK', 1640, 622, { font: F.anton(44), fill: '#ffe4a0', align: 'right' });
    txt(ctx, pad2(k.rank), 1644, 856, { font: F.anton(220), gold: true, size: 220, stroke: INK, sw: 8, shadow: true, align: 'right' });
  }
  for (let j = 0; j < 15; j++) {
    const it = items[j + 1]; if (!it) continue;
    const c = j % 3, r = Math.floor(j / 3), x0 = 100 + 540 * c, y0 = 920 + 210 * r, seed = first && j < 3;
    const rk = pad2(it.rank);
    ctx.save(); rr(ctx, x0, y0, 518, 196, 22); ctx.clip();
    txt(ctx, rk, x0 + 504, y0 + 150, { font: F.anton(230), fill: seed ? GOLD : '#c878ff', alpha: seed ? .102 : .063, align: 'right' });
    ctx.restore();
    drawPhoto(ctx, imgs[j + 1], x0 + 10, y0 + 10, 144, 176, it.p.crop, () => rr(ctx, x0 + 10, y0 + 10, 144, 176, 14), it.p.name);
    ctx.save(); ctx.strokeStyle = seed ? GOLD : '#965ad2'; ctx.lineWidth = 3; rr(ctx, x0 + 11.5, y0 + 11.5, 141, 173, 13); ctx.stroke(); ctx.restore();
    const tx = x0 + 176;
    txt(ctx, 'NO.', tx, y0 + 54, { font: F.anton(26), fill: seed ? '#966e32' : '#9678be' });
    txt(ctx, rk, tx + 44, y0 + 54, seed ? { font: F.anton(48), gold: true, size: 48 } : { font: F.anton(48), fill: '#e1c8ff' });
    if (seed) txt(ctx, 'NEXT SEED', x0 + 444.2, y0 + 48, { font: F.anton(22), fill: INK, align: 'center' });
    const nm = it.p.name, asc = isAscii(nm), maxW = x0 + 504 - tx;
    const ns = fitFont(ctx, nm, asc ? F.anton : F.blk, asc ? 64 : 56, maxW, 26);
    txt(ctx, nm, tx, y0 + 118, { font: (asc ? F.anton : F.blk)(ns), fill: '#fff', stroke: '#1e0f28', sw: 4 });
    const sw = txt(ctx, String(it.score), tx, y0 + 180, seed ? { font: F.anton(50), gold: true, size: 50 } : { font: F.anton(50), fill: '#ebd7ff' });
    const fx = tx + sw + 8; txt(ctx, '分', fx, y0 + 178, { font: F.bold(26), fill: seed ? GOLD : '#c3b9cd' });
    medals(ctx, fx + 44, false, it.gold, it.silver, mi, y0);
  }
  footer(ctx, t);
}
async function blurredBg(ctx, w, h) {
  const g = ctx.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#24142f'); g.addColorStop(.5, '#140c1b'); g.addColorStop(1, '#22122c'); ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
  [[w * .2, 140, '#7a2c8c'], [w * .85, h - 140, '#3b2a8c']].forEach(([x, y, c]) => { const r = ctx.createRadialGradient(x, y, 0, x, y, 520); r.addColorStop(0, c + '88'); r.addColorStop(1, c + '00'); ctx.fillStyle = r; ctx.fillRect(0, 0, w, h); });
}
// render any 1800x2250 drawing into the chosen output format
async function renderTo(canvas, fmt, drawFn) {
  const story = fmt === 'story';
  canvas.width = 1080; canvas.height = story ? 1920 : 1350;
  const ctx = canvas.getContext('2d'); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, canvas.width, canvas.height);
  if (story) { await blurredBg(ctx, 1080, 1920); ctx.setTransform(.6, 0, 0, .6, 0, 285); }
  else ctx.setTransform(.6, 0, 0, .6, 0, 0);
  await drawFn(ctx);
  ctx.setTransform(1, 0, 0, 1, 0, 0);
}
const toBlob = c => new Promise(r => c.toBlob(r, 'image/png'));

/* ---------- bracket image (graffiti style, symmetric) ---------- */
const NEON = { gold: '#ffd36b', pink: '#ff3fa4', purple: '#b44dff', cyan: '#2fe0d0', dim: '#4a3d5a' };
function glowLine(ctx, pts, col, w = 5) {
  ctx.save(); ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  ctx.shadowColor = col; ctx.shadowBlur = 18; ctx.strokeStyle = col; ctx.lineWidth = w;
  ctx.beginPath(); pts.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.stroke(); ctx.restore();
}
async function bCard(ctx, id, x, y, w, state, tag, pts, align) {
  const p = P(id), h = 96, col = state === 'win' ? NEON.gold : state === 'lose' ? NEON.dim : NEON.purple;
  ctx.save(); rr(ctx, x, y, w, h, 18); ctx.fillStyle = state === 'win' ? 'rgba(60,40,10,.95)' : 'rgba(14,10,20,.95)'; ctx.fill();
  if (state === 'win') { ctx.shadowColor = NEON.gold; ctx.shadowBlur = 22; }
  ctx.strokeStyle = col; ctx.lineWidth = state === 'win' ? 4 : 3; ctx.stroke(); ctx.restore();
  if (!p) { txt(ctx, '待定', x + w / 2, y + 62, { font: F.bold(34), fill: '#6d5a85', align: 'center' }); return; }
  const right = align === 'right', px = right ? x + w - 86 : x + 10;
  drawPhoto(ctx, await photoImg(p.photo), px, y + 10, 76, 76, p.crop, () => rr(ctx, px, y + 10, 76, 76, 12), p.name);
  if (state === 'lose') { ctx.save(); ctx.fillStyle = 'rgba(10,6,14,.55)'; rr(ctx, px, y + 10, 76, 76, 12); ctx.fill(); ctx.restore(); }
  const asc = isAscii(p.name), maxW = w - 112 - (pts ? 60 : 0), fs = fitFont(ctx, p.name, asc ? F.anton : F.blk, asc ? 50 : 42, maxW, 20);
  const nx = right ? x + w - 100 : x + 100;
  txt(ctx, p.name, nx, y + (tag ? 58 : 64), { font: (asc ? F.anton : F.blk)(fs), fill: state === 'lose' ? '#8a7b99' : '#fff', align: right ? 'right' : 'left' });
  if (tag) txt(ctx, tag, nx, y + 86, { font: F.anton(20), fill: NEON.cyan, align: right ? 'right' : 'left' });
  if (pts) txt(ctx, pts, right ? x + 16 : x + w - 16, y + 60, { font: F.anton(30), fill: state === 'win' ? NEON.gold : '#9678be', align: right ? 'left' : 'right' });
}
async function drawBracket(ctx, e) {
  const t = S.texts, names = (e.slots || []).map(id => P(id)?.name || '').join('') + (P(e.champion)?.name || '');
  await ensureFonts(names + e.name + '冠軍紀錄無完整對戰資料補登特別邀請賽主榜計入淘汰賽待定');
  const bg = await asset('assets/bracket_bg.jpg'); ctx.drawImage(bg, 0, 0, W, H);
  // panel
  ctx.save(); rr(ctx, 110, 630, 1580, 1100, 36); ctx.fillStyle = '#0a0710'; ctx.fill(); { const rg = ctx.createRadialGradient(900, 1000, 0, 900, 1000, 800); rg.addColorStop(0, 'rgba(120,40,160,.28)'); rg.addColorStop(1, 'rgba(120,40,160,0)'); ctx.fillStyle = rg; ctx.fill(); }
  const g = ctx.createLinearGradient(110, 640, 1690, 1720); g.addColorStop(0, NEON.pink); g.addColorStop(.5, NEON.purple); g.addColorStop(1, NEON.cyan);
  ctx.shadowColor = NEON.purple; ctx.shadowBlur = 30; ctx.strokeStyle = g; ctx.lineWidth = 6; ctx.stroke(); ctx.restore();
  // title banner
  const title = e.name || '淘汰賽', ts = fitFont(ctx, title, F.blk, 64, 900, 30);
  txt(ctx, title, 900, 722, { font: F.blk(ts), fill: '#fff', align: 'center', stroke: '#3a0f3f', sw: 10, shadow: true });
  const sub = [e.date, e.kind === 'main' ? 'MAIN BATTLE' : 'INVITATIONAL', e.recordOnly ? 'CHAMPION RECORD' : 'TOP 8'].filter(Boolean).join('  ·  ');
  txt(ctx, sub, 900, 766, { font: F.anton(30), fill: NEON.cyan, align: 'center' });
  const r = evResult(e), w = e.w || {}, cnt = counted(e);
  const ptsOf = id => id && cnt && r[id]?.pts ? '+' + r[id].pts : '';
  const st = (win, id) => !win || !id ? '' : win === id ? 'win' : 'lose';
  const champ = P(e.recordOnly ? e.champion : w.f);
  // champion block
  async function champBlock(cx, top, size) {
    txt(ctx, 'CHAMPION', cx, top + 4, { font: F.anton(size > 200 ? 64 : 44), fill: NEON.gold, align: 'center' });
    const py = top + 18, px = cx - size / 2;
    if (champ) {
      ctx.save(); ctx.shadowColor = NEON.gold; ctx.shadowBlur = 40; ctx.fillStyle = NEON.gold; rr(ctx, px - 6, py - 6, size + 12, size + 12, 26); ctx.fill(); ctx.restore();
      drawPhoto(ctx, await photoImg(champ.photo), px, py, size, size, champ.crop, () => rr(ctx, px, py, size, size, 22), champ.name);
      const asc = isAscii(champ.name), fs = fitFont(ctx, champ.name, asc ? F.anton : F.blk, size > 200 ? 110 : 62, 700, 24);
      txt(ctx, champ.name, cx, py + size + (size > 200 ? 110 : 62), { font: (asc ? F.anton : F.blk)(fs), fill: '#fff', align: 'center', stroke: '#3a0f3f', sw: 8, shadow: true });
    } else {
      ctx.save(); ctx.strokeStyle = NEON.dim; ctx.lineWidth = 3; ctx.setLineDash([10, 8]); rr(ctx, px, py, size, size, 22); ctx.stroke(); ctx.restore();
      txt(ctx, '?', cx, py + size / 2 + 30, { font: F.anton(90), fill: NEON.dim, align: 'center' });
    }
  }
  if (e.recordOnly) {
    await champBlock(900, 880, 380);
    txt(ctx, '冠軍紀錄（無完整對戰資料）', 900, 1600, { font: F.bold(38), fill: '#c3b9cd', align: 'center' });
  } else {
    await champBlock(900, 836, 150);
    const sl = e.slots || [], CW = 300, FW = 280;
    const QY = [1030, 1150, 1440, 1560], SY = [1090, 1500], FY = 1295;
    const side = async (k, right) => {
      const qx = right ? 1360 : 140, sx = right ? 1030 : 470, fx = right ? 920 : 600, al = right ? 'right' : 'left';
      for (let m = 0; m < 2; m++) {
        const qi = k * 2 + m, a = sl[2 * qi], b = sl[2 * qi + 1], win = w.qf?.[qi];
        const seedT = id => (e.seeds || []).includes(id) ? 'SEED +10' : '';
        // connectors QF -> SF
        const ex = right ? qx : qx + CW, jx = right ? qx - 15 : qx + CW + 15, tx = right ? sx + CW : sx;
        const y1 = QY[m * 2] + 48, y2 = QY[m * 2 + 1] + 48, ys = SY[m] + 48;
        glowLine(ctx, [[ex, y1], [jx, y1], [jx, y2], [ex, y2]], win ? NEON.gold : NEON.purple, 4);
        glowLine(ctx, [[jx, ys], [tx, ys]], win ? NEON.gold : NEON.purple, 4);
        await bCard(ctx, a, qx, QY[m * 2], CW, st(win, a), seedT(a), '', al);
        await bCard(ctx, b, qx, QY[m * 2 + 1], CW, st(win, b), seedT(b), '', al);
      }
      // SF -> finalist
      const swin = w.sf?.[k], lx = right ? 1160 : 640;
      glowLine(ctx, [[lx, SY[0] + 96], [lx, FY]], swin ? NEON.gold : NEON.purple, 4);
      glowLine(ctx, [[lx, SY[1]], [lx, FY + 96]], swin ? NEON.gold : NEON.purple, 4);
      for (let m = 0; m < 2; m++) { const id = w.qf?.[k * 2 + m]; await bCard(ctx, id, sx, SY[m], CW, st(swin, id), '', '', al); }
      await bCard(ctx, swin, fx, FY, FW, st(w.f, swin), right ? 'FINALIST' : 'FINALIST', '', al);
    };
    glowLine(ctx, [[740, FY], [740, 1260], [1060, 1260], [1060, FY]], w.f ? NEON.gold : NEON.purple, 4);
    glowLine(ctx, [[900, 1260], [900, 1085]], w.f ? NEON.gold : NEON.purple, 4);
    await side(0, false); await side(1, true);
    // points summary line
    const pl = Object.entries(r).filter(([, x]) => x.pts > 0).sort((a, b) => b[1].pts - a[1].pts).slice(0, 8).map(([id, x]) => `${P(id)?.name} +${x.pts}`).join('  ');
    if (false && pl) txt(ctx, pl, 900, 1650, { font: F.bold(fitFont(ctx, pl, F.bold, 30, 1480, 16)), fill: '#c3b9cd', align: 'center' });
  }
  const note = e.inBase ? '補登紀錄・積分已含在底分，不重複加分' : (e.kind !== 'main' && !e.inMain) ? '特別邀請賽・未計入主榜' : '冠軍 +100｜亞軍 +70｜四強 +50｜八強 +30｜種子 +10';
  txt(ctx, note, 900, 1700, { font: F.bold(fitFont(ctx, note, F.bold, 28, 1480, 16)), fill: NEON.cyan, align: 'center' });
  txt(ctx, t.brand, 900, 2205, { font: F.anton(34), fill: '#e1c8ff', align: 'center' });
}

/* ---------- annual image ---------- */
function annualSeats(C) {
  const A = S.annual; if (!A.locked) return null;
  const top = A.locked.top.slice(0, 16);
  const seats = [...top, ...A.order17.filter(id => !top.includes(id))].slice(0, 32);
  return seats;
}
async function drawAnnual(ctx, seats) {
  const t = S.texts;
  await ensureFonts(seats.map(id => P(id)?.name || '').join('') + '年度總冠軍賽待定');
  const bg = await asset('assets/bg1.jpg'); ctx.drawImage(bg, 0, 0, W, H);
  header(ctx, { ...t, sub: 'JIAO ANNUAL FINAL', type: 'ANNUAL FINAL' }, `${S.annual.year} 年度總冠軍賽`, 'TOP 32');
  ctx.save(); rr(ctx, 100, 540, 1600, 1420, 30); ctx.fillStyle = '#151019'; ctx.fill(); ctx.strokeStyle = GOLD; ctx.lineWidth = 5; ctx.stroke(); ctx.restore();
  for (let m = 0; m < 16; m++) {
    const c = m >> 3, r = m % 8, x = 140 + c * 790, y = 580 + r * 172;
    const a = m, b = 31 - m;
    ctx.save(); rr(ctx, x, y, 730, 150, 18); ctx.fillStyle = '#1d1527'; ctx.fill(); ctx.strokeStyle = m < 4 ? GOLD : '#3a2b4a'; ctx.lineWidth = 3; ctx.stroke(); ctx.restore();
    const one = (seat, xx, align) => {
      const p = P(seats[seat]); const n = p ? p.name : '待定';
      txt(ctx, pad2(seat + 1), align === 'left' ? xx : xx, y + 58, { font: F.anton(40), gold: true, size: 40, align });
      const asc = isAscii(n), fs = fitFont(ctx, n, asc ? F.anton : F.blk, asc ? 54 : 46, 270, 20);
      txt(ctx, n, xx, y + 122, { font: (asc ? F.anton : F.blk)(fs), fill: p ? '#fff' : '#6d5a85', align });
    };
    one(a, x + 28, 'left'); one(b, x + 702, 'right');
    txt(ctx, 'VS', x + 365, y + 96, { font: F.anton(44), fill: '#966e32', align: 'center' });
  }
  footer(ctx, t, '首輪配對：1 對 32、2 對 31……16 對 17', '年度鎖榜前 16 位及歷屆冠軍直接晉級，其餘名額由海選補齊；17–32 席順序由主辦確認。');
}

/* ---------- downloads ---------- */
let DL = null;
(async () => { try { DL = await window.claude?.use?.('downloads'); } catch (e) { DL = null; } updDlNote(); })();
function updDlNote() { $('#dlNote').textContent = DL || !window.claude ? '' : '這個畫面不能直接存檔時，會跳出圖片，長按圖片即可存到相簿。'; }
async function saveFile(filename, blob) {
  if (DL) {
    try { await DL.save({ filename, data: blob }); toast('已存檔：' + filename); return true; }
    catch (e) { if (e?.code === 'declined') { toast('已取消'); return false; } if (e?.code === 'rate_limited') { toast('請稍等一下再按'); return false; } }
  }
  // standalone (PWA): share sheet on iPhone, normal download elsewhere
  try {
    const file = new File([blob], filename, { type: blob.type || 'application/octet-stream' });
    if (/iPhone|iPad|iPod/.test(navigator.userAgent) && navigator.canShare && navigator.canShare({ files: [file] })) { await navigator.share({ files: [file] }); return true; }
  } catch (e) { if (e && e.name === 'AbortError') { toast('已取消'); return false; } }
  if (!window.claude) { const u = URL.createObjectURL(blob), a = document.createElement('a'); a.href = u; a.download = filename; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 4000); toast('已下載：' + filename); return true; }
  if (/\.png$/.test(filename)) { showImage(URL.createObjectURL(blob), filename); return true; }
  toast('這個畫面不能下載檔案，請在電腦或瀏覽器開啟這頁再試'); return false;
}
function showImage(url, name) {
  openDlg(`<h2>${esc(name)}</h2><p class="note">長按（或右鍵）圖片即可儲存。</p><div id="imgView"><img alt="${esc(name)}" src="${url}"></div><div class="row" style="margin-top:12px"><button data-close>關閉</button></div>`);
}

/* ---------- dialog ---------- */
const dlg = $('#dlg');
function openDlg(html, bind) { $('#dlgIn').innerHTML = '<button class="x" data-close aria-label="關閉">✕</button>' + html; dlg.showModal ? dlg.showModal() : dlg.setAttribute('open', ''); $('#dlgIn').querySelectorAll('[data-close]').forEach(b => b.onclick = closeDlg); bind && bind($('#dlgIn')); }
function closeDlg() { dlg.close ? dlg.close() : dlg.removeAttribute('open'); }
function ask(msg, okLabel = '確定', danger = false) {
  return new Promise(res => openDlg(`<p style="font-size:17px;white-space:pre-line">${esc(msg)}</p><div class="row"><button class="${danger ? 'dan' : 'pri'}" id="aOk">${esc(okLabel)}</button><button id="aNo">取消</button></div>`, el => {
    el.querySelector('#aOk').onclick = () => { closeDlg(); res(true); }; el.querySelector('#aNo').onclick = () => { closeDlg(); res(false); };
  }));
}

/* ---------- tabs ---------- */
let TAB = 'board';
document.querySelectorAll('nav button').forEach(b => b.onclick = () => { TAB = b.dataset.tab; document.querySelectorAll('nav button').forEach(x => x.setAttribute('aria-selected', x === b)); document.querySelectorAll('main section').forEach(s => s.hidden = s.id !== 'tab-' + TAB); render(); });

/* ---------- board tab ---------- */
let PAGE = 0, FMT = 'post', drawSeq = 0;
async function renderBoard() {
  const C = compute(); const pages = Math.max(1, Math.ceil(C.list.length / 16)); if (PAGE >= pages) PAGE = pages - 1;
  $('#boardWarn').innerHTML = C.warns.map(w => `<div class="warn">${esc(w)}</div>`).join('');
  $('#pages').innerHTML = Array.from({ length: pages }, (_, i) => `<button data-p="${i}" class="${i === PAGE ? 'pri' : ''}">第 ${i + 1} 張（${i * 16 + 1}–${Math.min(C.list.length, i * 16 + 16)}）</button>`).join('');
  $('#pages').querySelectorAll('button').forEach(b => b.onclick = () => { PAGE = +b.dataset.p; renderBoard(); });
  $('#boardTitle').textContent = `戰力榜 · 共 ${C.list.length} 位有分`;
  const items = C.list.slice(PAGE * 16, PAGE * 16 + 16);
  $('#pageList').innerHTML = items.map(it => plRow(it)).join('') || '<p class="note">還沒有任何舞者有分。</p>';
  bindRows($('#pageList'));
  fillThumbs($('#pageList'));
  const seq = ++drawSeq; const off = document.createElement('canvas');
  await renderTo(off, FMT, ctx => drawPoster(ctx, PAGE, C));
  if (seq !== drawSeq) return;
  const pv = $('#pv'); pv.width = off.width; pv.height = off.height; pv.getContext('2d').drawImage(off, 0, 0);
  pv._items = items;
}
function plRow(it) {
  const p = it.p, miss = !p.photo;
  return `<button class="pl" data-id="${p.id}"><span class="ph" data-ph="${esc(p.photo || '')}">${esc([...p.name][0] || '?')}</span><span class="nm">${it.rank ? `<span class="tag g">${pad2(it.rank)}</span> ` : ''}${esc(p.name)}${miss ? ' <span class="tag">缺照片</span>' : ''}<small>金 ${it.gold}・銀 ${it.silver}${it.played != null ? `・參加 ${it.played} 屆` : ''}</small></span><span class="sc">${it.score}</span></button>`;
}
function bindRows(el) { el.querySelectorAll('.pl').forEach(b => b.onclick = () => editPlayer(b.dataset.id)); }
async function fillThumbs(el) {
  for (const s of el.querySelectorAll('[data-ph]')) {
    const ref = s.dataset.ph; if (!ref) continue;
    const src = await photoSrc(ref); if (!src) continue;
    const i = new Image(); i.alt = ''; i.src = src; s.replaceWith(i);
  }
}
$('#pv').onclick = ev => {
  const c = ev.currentTarget, r = c.getBoundingClientRect();
  let x = (ev.clientX - r.left) / r.width * c.width, y = (ev.clientY - r.top) / r.height * c.height;
  if (c.height === 1920) y -= 285; x /= .6; y /= .6;
  const items = c._items || []; let idx = -1;
  if (y >= 540 && y <= 890 && x >= 100 && x <= 1700) idx = 0;
  else if (y >= 920 && y < 1960) { const col = Math.floor((x - 100) / 540), row = Math.floor((y - 920) / 210); if (col >= 0 && col < 3) idx = 1 + row * 3 + col; }
  if (items[idx]) editPlayer(items[idx].p.id);
};
document.querySelectorAll('#fmt button').forEach(b => b.onclick = () => { FMT = b.dataset.f; document.querySelectorAll('#fmt button').forEach(x => x.setAttribute('aria-pressed', x === b)); renderBoard(); });
const dateTag = () => { const d = new Date(); return `${d.getFullYear()}${pad2(d.getMonth() + 1)}${pad2(d.getDate())}`; };
$('#dlOne').onclick = async ev => {
  const b = ev.currentTarget; b.disabled = true;
  try { const C = compute(), c = document.createElement('canvas'); await renderTo(c, FMT, ctx => drawPoster(ctx, PAGE, C)); await saveFile(`JIAO_戰力榜_${dateTag()}_第${PAGE + 1}張_${FMT === 'post' ? 'IG貼文' : '限動'}.png`, await toBlob(c)); }
  finally { b.disabled = false; }
};
$('#dlZip').onclick = async ev => {
  const b = ev.currentTarget; b.disabled = true; const old = b.textContent;
  try {
    if (!window.JSZip) { toast('ZIP 元件沒載入，請重新整理'); return; }
    const C = compute(), z = new JSZip(), pages = Math.max(1, Math.ceil(C.list.length / 16));
    for (let p = 0; p < pages; p++) for (const f of ['post', 'story']) {
      b.textContent = `產生中 ${p + 1}/${pages}…`;
      const c = document.createElement('canvas'); await renderTo(c, f, ctx => drawPoster(ctx, p, C));
      z.file(`第${p + 1}張_${f === 'post' ? 'IG貼文_1080x1350' : '限動_1080x1920'}.png`, await toBlob(c));
    }
    b.textContent = '打包中…';
    await saveFile(`JIAO_戰力榜_${dateTag()}_整套.zip`, await z.generateAsync({ type: 'blob' }));
  } finally { b.disabled = false; b.textContent = old; }
};

/* ---------- players tab ---------- */
let PF = 'all';
document.querySelectorAll('#pf button').forEach(b => b.onclick = () => { PF = b.dataset.v; document.querySelectorAll('#pf button').forEach(x => x.setAttribute('aria-pressed', x === b)); renderPlayers(); });
$('#pq').oninput = () => renderPlayers();
function renderPlayers() {
  const C = compute(), q = norm($('#pq').value);
  const all = S.players.map(p => C.T[p.id]).sort((a, b) => (a.pos || 1e9) - (b.pos || 1e9) || a.p.name.localeCompare(b.p.name));
  const miss = all.filter(t => !t.p.photo);
  $('#pf [data-v=missing]').textContent = `缺照片（${miss.length}）`;
  const shown = (PF === 'missing' ? miss : all).filter(t => !q || [t.p.name, ...(t.p.aliases || [])].some(n => norm(n).includes(q)));
  $('#plist').innerHTML = shown.map(plRow).join('') || '<p class="note">沒有符合的舞者。</p>';
  bindRows($('#plist')); fillThumbs($('#plist'));
}
$('#addP').onclick = () => {
  const name = $('#pq').value.trim();
  const p = { id: uid(), name: name || '新舞者', aliases: [], photo: null, crop: { z: 1, x: 0, y: 0 }, base: { score: 0, gold: 0, silver: 0, played: null } };
  S.players.push(p); save(); editPlayer(p.id, true);
};
$('#pasteBtn').onclick = () => openDlg(`<h2>貼上舞者名單</h2><p class="note">一行一位：名字 分數 金牌 銀牌（用空白或逗號分開，金銀牌可省略）。例如：<br>楷威 60 0 0<br>已經有的舞者會跳過，不會重複新增或加分。</p><textarea id="pt" rows="10"></textarea><div class="row" style="margin-top:10px"><button class="pri" id="ptOk">加入</button><button data-close>取消</button></div><div id="ptRes"></div>`, el => {
  el.querySelector('#ptOk').onclick = () => {
    const added = [], skipped = [], bad = [];
    el.querySelector('#pt').value.split(/\n/).map(l => l.trim()).filter(Boolean).forEach(l => {
      const m = l.match(/^(.+?)[\s,，、\t]+(-?\d+)(?:[\s,，、\t]+(\d+))?(?:[\s,，、\t]+(\d+))?\s*$/);
      if (!m) { bad.push(l); return; }
      const name = m[1].trim();
      if (S.players.some(o => [o.name, ...(o.aliases || [])].some(n => norm(n) === norm(name)))) { skipped.push(name); return; }
      S.players.push({ id: uid(), name, aliases: [], photo: null, crop: { z: 1, x: 0, y: 0 }, base: { score: +m[2] || 0, gold: +m[3] || 0, silver: +m[4] || 0, played: null } }); added.push(name);
    });
    save(); render();
    el.querySelector('#ptRes').innerHTML = `<div class="okbox">新增 ${added.length} 位</div>` + (skipped.length ? `<div class="warn">已存在、跳過：${esc(skipped.join('、'))}</div>` : '') + (bad.length ? `<div class="warn">看不懂的行：${esc(bad.join('／'))}</div>` : '');
  };
});
$('#batchBtn').onclick = () => $('#batchIn').click();
$('#batchIn').onchange = async ev => {
  const files = [...ev.target.files]; ev.target.value = ''; if (!files.length) return;
  const ok = [], bad = [];
  for (const f of files) {
    const base = norm(f.name.replace(/\.[^.]+$/, ''));
    const p = S.players.find(p => [p.name, ...(p.aliases || [])].some(n => norm(n) === base));
    if (p) { try { await setPhoto(p, f); ok.push(p.name); } catch (e) { bad.push(f.name + '（讀不到）'); } } else bad.push(f.name);
  }
  photoCache.clear();
  $('#batchRes').innerHTML = `<div class="okbox">配對成功 ${ok.length} 張${ok.length ? '：' + esc(ok.join('、')) : ''}</div>` + (bad.length ? `<div class="warn">找不到對應舞者 ${bad.length} 張：${esc(bad.join('、'))}。可以改檔名再匯入，或到舞者頁單筆上傳。</div>` : '');
  renderPlayers();
};
function editPlayer(id, isNew) {
  const p = P(id); if (!p) return; const C = compute(), t = C.T[id];
  const lines = t.lines.map(l => `<tr><td>${esc(l.e.date || '')} ${esc(l.e.name)}</td><td>${esc(l.place)}</td><td>${l.counted ? '+' + l.pts : `<span class="note">不計（${l.e.inBase ? '已含在底分' : '邀請賽'}）</span>`}</td></tr>`).join('');
  openDlg(`
    <h2>${isNew ? '新增舞者' : '編輯舞者'}</h2>
    <div class="row" style="align-items:flex-start;gap:14px">
      <canvas id="pc" class="thumb" width="288" height="352"></canvas>
      <div style="flex:1 1 200px">
        <button class="pri" id="upB">${p.photo ? '換照片' : '上傳照片'}</button>
        ${p.photo ? '<button class="dan" id="rmB">移除照片</button>' : ''}
        <p class="note" style="margin:6px 0 0">建議上傳半身照（腰部以上），預設會對齊上方，讓頭和上半身都入鏡。</p><label style="margin-top:8px">放大 <input type="range" id="cz" min="0.6" max="3" step=".02" value="${p.crop?.z || 1}"></label>
        <label>左右 <input type="range" id="cx" min="-1" max="1" step=".02" value="${p.crop?.x || 0}"></label>
        <label>上下 <input type="range" id="cy" min="-1" max="1" step=".02" value="${p.crop?.y || 0}"></label>
      </div>
    </div>
    <div class="grid2" style="margin-top:12px">
      <label>名字（圖上顯示）<input id="fn" value="${esc(p.name)}"></label>
      <label>別名／同一人（用逗號分開）<input id="fa" value="${esc((p.aliases || []).join(', '))}" placeholder="例如：楷威, K-Waack"></label>
      <label>底分（接手前已有的積分）<input id="fs" type="number" inputmode="numeric" value="${p.base.score}"></label>
      <label>底分金牌<input id="fg" type="number" inputmode="numeric" value="${p.base.gold}"></label>
      <label>底分銀牌<input id="fv" type="number" inputmode="numeric" value="${p.base.silver}"></label>
      <label>接手前參加屆數（不確定就空白）<input id="fp" type="number" inputmode="numeric" value="${p.base.played ?? ''}"></label>
    </div>
    <h3>積分明細</h3>
    <p class="note">底分 ${p.base.score}，目前總分 <b class="big">${t.score}</b>，金 ${t.gold}・銀 ${t.silver}</p>
    ${lines ? `<table>${lines}</table>` : '<p class="note">還沒有新登錄的賽果。</p>'}
    <div class="row" style="margin-top:14px"><button class="pri" id="svB">儲存</button><button data-close>取消</button><button class="dan" id="delB">刪除這位舞者</button></div>`, async el => {
    const pc = el.querySelector('#pc'), cz = el.querySelector('#cz'), cx = el.querySelector('#cx'), cy = el.querySelector('#cy');
    let ref = p.photo, img = await photoImg(ref);
    const draw = () => { const ctx = pc.getContext('2d'); ctx.clearRect(0, 0, 288, 352); drawPhoto(ctx, img, 0, 0, 288, 352, { z: +cz.value, x: +cx.value, y: +cy.value }, () => rr(ctx, 0, 0, 288, 352, 28), el.querySelector('#fn').value); };
    draw(); [cz, cx, cy].forEach(i => i.oninput = draw); el.querySelector('#fn').oninput = draw;
    el.querySelector('#upB').onclick = () => { const fi = $('#oneIn'); fi.onchange = async () => { const f = fi.files[0]; fi.value = ''; if (!f) return; await setPhoto(p, f); photoCache.clear(); ref = p.photo; img = await photoImg(ref); cz.value = 1; cx.value = 0; cy.value = -0.6; draw(); toast('照片已更新'); render(); }; fi.click(); };
    el.querySelector('#rmB') && (el.querySelector('#rmB').onclick = async () => { if (!await ask('移除這位舞者的照片？', '移除', true)) return; if (!p.photo.startsWith('asset:')) store.del(WS + ':photo:' + p.photo); p.photo = null; save(); render(); });
    el.querySelector('#svB').onclick = () => {
      const nm = el.querySelector('#fn').value.trim(); if (!nm) { toast('名字不能空白'); return; }
      const aliases = el.querySelector('#fa').value.split(/[,，、]/).map(s => s.trim()).filter(Boolean);
      const clash = S.players.find(o => o.id !== p.id && [o.name, ...(o.aliases || [])].some(n => [nm, ...aliases].some(m => norm(m) === norm(n))));
      if (clash) {
        const used = S.events.some(e => (e.slots || []).includes(p.id) || e.champion === p.id);
        const keep = p, other = clash;
        const sum = { score: (+el.querySelector('#fs').value || 0) + (+other.base.score || 0), gold: (+el.querySelector('#fg').value || 0) + (+other.base.gold || 0), silver: (+el.querySelector('#fv').value || 0) + (+other.base.silver || 0) };
        const msg = `「${other.name}」已經是另一筆舞者。要合併成同一人嗎？\n合併後名字用「${nm}」，底分 ${sum.score}、金 ${sum.gold}、銀 ${sum.silver}（兩筆相加），賽果紀錄、照片和別名也會合在一起。`;
        const crop = { z: +cz.value, x: +cx.value, y: +cy.value }, played = el.querySelector('#fp').value;
        ask(msg, '合併成同一人').then(ok => {
          if (!ok) { editPlayer(p.id); return; }
          keep.name = nm; keep.crop = crop;
          keep.aliases = [...new Set([...aliases, other.name, ...(other.aliases || [])].filter(a => norm(a) !== norm(nm)))];
          const pl = played === '' ? null : +played, op = other.base.played;
          keep.base = { ...sum, played: pl == null && op == null ? null : (pl || 0) + (op || 0) };
          if (!keep.photo && other.photo) { keep.photo = other.photo; keep.crop = other.crop; }
          const sw = id => id === other.id ? keep.id : id;
          S.events.forEach(e => { e.slots = (e.slots || []).map(sw); e.seeds = [...new Set((e.seeds || []).map(sw))]; e.champion = sw(e.champion); if (e.w) { e.w.qf = e.w.qf.map(sw); e.w.sf = e.w.sf.map(sw); e.w.f = sw(e.w.f); } });
          if (S.annual) { S.annual.order17 = [...new Set((S.annual.order17 || []).map(sw))]; if (S.annual.locked) { S.annual.locked.top = S.annual.locked.top.map(sw); S.annual.locked.champs = [...new Set(S.annual.locked.champs.map(sw))]; } }
          S.players = S.players.filter(x => x.id !== other.id);
          save(); render(); toast(`已合併：${nm}（底分 ${sum.score}）`);
        });
        return;
      }
      p.name = nm; p.aliases = aliases;
      p.base = { score: +el.querySelector('#fs').value || 0, gold: +el.querySelector('#fg').value || 0, silver: +el.querySelector('#fv').value || 0, played: el.querySelector('#fp').value === '' ? null : +el.querySelector('#fp').value };
      p.crop = { z: +cz.value, x: +cx.value, y: +cy.value };
      save(); closeDlg(); render(); toast('已儲存');
    };
    el.querySelector('#delB').onclick = async () => {
      const used = S.events.some(e => (e.slots || []).includes(p.id) || e.champion === p.id || (e.w && (e.w.f === p.id)));
      if (used) { toast('這位舞者有賽果紀錄，不能刪除；要合併請改名或加別名'); return; }
      if (!await ask(`確定刪除「${p.name}」？`, '刪除', true)) return;
      S.players = S.players.filter(x => x.id !== p.id); save(); render();
    };
  });
}

/* ---------- events tab ---------- */
let OPEN_E = null;
$('#addE').onclick = () => {
  const n = S.events.filter(e => e.kind === 'main').length + 1, d = new Date();
  const e = { id: uid(), created: Date.now(), name: `第 ${n} 屆`, date: `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`, kind: 'main', inMain: false, inBase: false, recordOnly: false, champion: null, seeds: [], slots: Array(8).fill(null), w: { qf: [null, null, null, null], sf: [null, null], f: null } };
  // suggest seeds: current top 4
  S.events.push(e); OPEN_E = e.id; save(); renderEvents();
};
function setWin(e, round, i, id) {
  const w = e.w; const old = round === 'f' ? w.f : w[round][i];
  if (old === id) return;
  if (round === 'qf') { w.qf[i] = id; const j = i >> 1; if (old && w.sf[j] === old) { if (w.f === old) w.f = null; w.sf[j] = null; } }
  else if (round === 'sf') { w.sf[i] = id; if (old && w.f === old) w.f = null; }
  else w.f = id;
}
function setSlot(e, k, id) {
  const old = e.slots[k]; if (old === id) return;
  const m = k >> 1; if (old && e.w.qf[m] === old) setWin(e, 'qf', m, null);
  if (old) e.seeds = (e.seeds || []).filter(x => x !== old);
  e.slots[k] = id;
}
function playerOptions(sel, exclude) {
  const ps = [...S.players].sort((a, b) => a.name.localeCompare(b.name));
  return `<option value="">— 選舞者 —</option>` + ps.filter(p => p.id === sel || !exclude.includes(p.id)).map(p => `<option value="${p.id}" ${p.id === sel ? 'selected' : ''}>${esc(p.name)}</option>`).join('') + `<option value="__new">＋ 新增舞者…</option>`;
}
function renderEvents() {
  const evs = [...evSorted()].reverse();
  $('#elist').innerHTML = evs.map(e => {
    const r = evResult(e), done = e.recordOnly ? !!e.champion : !!e.w.f;
    const champ = P(e.recordOnly ? e.champion : e.w.f)?.name;
    const head = `<div class="row" style="justify-content:space-between"><div><b style="font-size:18px">${esc(e.name)}</b> <span class="note">${esc(e.date)}</span> ${e.kind === 'main' ? '' : `<span class="tag">${e.inMain ? '邀請賽・已確認計入主榜' : '邀請賽・不計主榜'}</span>`} ${e.inBase ? '<span class="tag g">補登・不加分</span>' : ''} ${done ? `<span class="tag g">冠軍 ${esc(champ)}</span>` : '<span class="tag">進行中</span>'}</div><button data-open="${e.id}">${OPEN_E === e.id ? '收起' : '打開'}</button></div>`;
    if (OPEN_E !== e.id) return `<div class="card">${head}</div>`;
    const sl = e.slots, w = e.w;
    const mBtn = (round, i, id, win) => { const p = P(id); if (!id) return `<button disabled>待定</button>`; const pts = r[id]?.pts; return `<button class="${win ? (win === id ? 'win' : 'lose') : ''}" data-win="${round}:${i}:${id}">${esc(p?.name || '?')}${(e.seeds || []).includes(id) && round === 'qf' ? ' <small>種子</small>' : ''}<small>${win === id ? '勝' : ''}</small></button>`; };
    const match = (round, i, a, b, win, lbl) => `<div class="match"><div class="lbl">${lbl}</div>${mBtn(round, i, a, win)}${mBtn(round, i, b, win)}</div>`;
    const pts = Object.entries(r).filter(([, x]) => x.pts > 0).sort((a, b) => b[1].pts - a[1].pts).map(([id, x]) => `<tr><td>${esc(P(id)?.name)}</td><td>${esc(x.place)}</td><td>${counted(e) ? '+' + x.pts : '<span class="note">不計</span>'}</td></tr>`).join('');
    return `<div class="card" data-e="${e.id}">${head}
      <div class="grid2" style="margin-top:10px">
        <label>名稱<input data-f="name" value="${esc(e.name)}"></label>
        <label>日期<input type="date" data-f="date" value="${esc(e.date)}"></label>
        <label>類型<select data-f="kind"><option value="main" ${e.kind === 'main' ? 'selected' : ''}>主賽</option><option value="invite" ${e.kind !== 'main' ? 'selected' : ''}>特別邀請賽</option></select></label>
      </div>
      ${e.kind !== 'main' ? `<label class="chk"><input type="checkbox" data-f="inMain" ${e.inMain ? 'checked' : ''}> 主辦已確認：這場邀請賽要計入主榜</label>` : ''}
      <label class="chk"><input type="checkbox" data-f="inBase" ${e.inBase ? 'checked' : ''}> 補登的歷屆紀錄（積分已含在底分，不再加分）</label>
      <label class="chk"><input type="checkbox" data-f="recordOnly" ${e.recordOnly ? 'checked' : ''}> 只有冠軍紀錄，沒有完整對戰資料</label>
      ${e.recordOnly ? `<label>冠軍<select data-champ>${playerOptions(e.champion, [])}</select></label>` : `
      <h3>八強名單（上下兩格為一組對戰）</h3>
      <div class="grid2">${sl.map((id, k) => `<label>第 ${(k >> 1) + 1} 組・${k % 2 ? 'B' : 'A'}<select data-slot="${k}">${playerOptions(id, sl.filter((x, j) => x && j !== k))}</select>${id ? `<span class="chk" style="min-height:36px"><input type="checkbox" data-seed="${id}" ${(e.seeds || []).includes(id) ? 'checked' : ''}> 種子 +10</span>` : ''}</label>`).join('')}</div>
      <h3>點勝者</h3>
      <div class="br">
        <div>${[0, 1, 2, 3].map(i => match('qf', i, sl[2 * i], sl[2 * i + 1], w.qf[i], `八強 第 ${i + 1} 組`)).join('')}</div>
        <div>${[0, 1].map(j => match('sf', j, w.qf[2 * j], w.qf[2 * j + 1], w.sf[j], `四強 第 ${j + 1} 組`)).join('')}</div>
        <div>${match('f', 0, w.sf[0], w.sf[1], w.f, '冠軍戰')}</div>
      </div>`}
      <h3>這屆積分</h3>${pts ? `<table>${pts}</table>` : '<p class="note">還沒有結果。</p>'}
      <div class="row" style="margin-top:12px"><button class="pri" data-dl="post">下載對戰圖（IG 貼文）</button><button data-dl="story">限動版</button><button class="dan" data-del>刪除這屆</button></div>
    </div>`;
  }).join('') || '<p class="note">還沒有任何一屆。按「新增一屆」開始，或補登歷屆紀錄。</p>';
  $('#elist').querySelectorAll('[data-open]').forEach(b => b.onclick = () => { OPEN_E = OPEN_E === b.dataset.open ? null : b.dataset.open; renderEvents(); });
  const card = $('#elist [data-e]'); if (!card) return;
  const e = S.events.find(x => x.id === card.dataset.e);
  const commit = () => { save(); renderEvents(); };
  card.querySelectorAll('[data-f]').forEach(i => i.onchange = async () => {
    const f = i.dataset.f, v = i.type === 'checkbox' ? i.checked : i.value;
    if (f === 'recordOnly' && v && (e.slots.some(Boolean)) && !await ask('改成「只有冠軍紀錄」會清掉這屆的對戰資料，確定？', '確定', true)) { i.checked = false; return; }
    e[f] = v; if (f === 'recordOnly' && v) { e.slots = Array(8).fill(null); e.w = { qf: [null, null, null, null], sf: [null, null], f: null }; e.seeds = []; }
    if (f === 'kind' && v === 'main') e.inMain = false; commit();
  });
  const pickNew = async sel => { const name = await new Promise(res => openDlg(`<h3>新增舞者</h3><label>名字<input id="nn"></label><div class="row" style="margin-top:10px"><button class="pri" id="nOk">新增</button><button data-close>取消</button></div>`, el => { el.querySelector('#nn').focus(); el.querySelector('#nOk').onclick = () => { const v = el.querySelector('#nn').value.trim(); closeDlg(); res(v); }; })); if (!name) return null; const ex = S.players.find(o => [o.name, ...(o.aliases || [])].some(n => norm(n) === norm(name))); if (ex) { toast(`「${ex.name}」已存在，直接選用`); return ex.id; } const p = { id: uid(), name, aliases: [], photo: null, crop: { z: 1, x: 0, y: 0 }, base: { score: 0, gold: 0, silver: 0, played: null } }; S.players.push(p); return p.id; };
  card.querySelectorAll('[data-slot]').forEach(s => s.onchange = async () => { let v = s.value; if (v === '__new') v = await pickNew(); setSlot(e, +s.dataset.slot, v || null); commit(); });
  card.querySelector('[data-champ]') && (card.querySelector('[data-champ]').onchange = async ev => { let v = ev.target.value; if (v === '__new') v = await pickNew(); e.champion = v || null; commit(); });
  card.querySelectorAll('[data-seed]').forEach(c => c.onchange = () => { const id = c.dataset.seed; e.seeds = (e.seeds || []).filter(x => x !== id); if (c.checked) e.seeds.push(id); commit(); });
  card.querySelectorAll('[data-win]').forEach(b => b.onclick = () => { const [round, i, id] = b.dataset.win.split(':'); setWin(e, round, +i, id); commit(); });
  card.querySelectorAll('[data-dl]').forEach(b => b.onclick = async () => { b.disabled = true; try { const c = document.createElement('canvas'); await renderTo(c, b.dataset.dl, ctx => drawBracket(ctx, e)); await saveFile(`JIAO_對戰圖_${e.date}_${e.name}_${b.dataset.dl === 'post' ? 'IG貼文' : '限動'}.png`.replace(/\s+/g, ''), await toBlob(c)); } finally { b.disabled = false; } });
  card.querySelector('[data-del]').onclick = async () => { if (!await ask(`刪除「${e.name}」？這屆的積分會一起扣掉。`, '刪除', true)) return; S.events = S.events.filter(x => x.id !== e.id); OPEN_E = null; commit(); };
}
$('#dlAllBr').onclick = async ev => {
  const b = ev.currentTarget; if (!S.events.length) { toast('還沒有任何一屆'); return; } if (!window.JSZip) { toast('ZIP 元件沒載入，請重新整理'); return; }
  b.disabled = true; const old = b.textContent;
  try { const z = new JSZip(); let n = 0; for (const e of evSorted()) { b.textContent = `產生中 ${++n}/${S.events.length}…`; const c = document.createElement('canvas'); await renderTo(c, 'post', ctx => drawBracket(ctx, e)); z.file(`${e.date}_${e.name}.png`.replace(/[\\/:*?"<>|\s]/g, ''), await toBlob(c)); } await saveFile(`JIAO_歷屆對戰圖_${dateTag()}.zip`, await z.generateAsync({ type: 'blob' })); }
  finally { b.disabled = false; b.textContent = old; }
};

/* ---------- annual tab ---------- */
function renderAnnual() {
  const C = compute(), A = S.annual, box = $('#annualBox');
  const champsNow = C.list.filter(t => t.gold > 0).map(t => t.p.id);
  if (!A.locked) {
    box.innerHTML = `<div class="card"><p>年度鎖榜時，前 16 位和曾拿過冠軍的人直接晉級（同一人不重複占位），剩下名額由海選補齊。首輪 1 對 32、2 對 31……16 對 17。</p>
      ${C.warns.filter(w => w.includes('16')).map(w => `<div class="warn">${esc(w)}</div>`).join('')}
      <div class="row"><label style="flex:0 1 160px">年度<input id="ay" type="number" value="${A.year}"></label><button class="pri" id="lock" style="align-self:flex-end">用目前戰力榜鎖榜</button></div></div>`;
    box.querySelector('#ay').onchange = ev => { A.year = +ev.target.value || A.year; save(); };
    box.querySelector('#lock').onclick = async () => { if (!await ask(`用目前戰力榜鎖定 ${A.year} 年度名單？之後的賽果不會改變已鎖定的前 16 位。`, '鎖榜')) return; const top = C.list.slice(0, 16).map(t => t.p.id); A.locked = { at: new Date().toLocaleString('zh-TW'), top, champs: champsNow.filter(id => !top.includes(id)) }; A.order17 = [...A.locked.champs]; A.confirmed17 = false; save(); renderAnnual(); };
    return;
  }
  const top = A.locked.top, rest = A.order17.filter(id => !top.includes(id)), seats = [...top, ...rest];
  const need = 32 - seats.length;
  const seat = (id, i, movable) => `<div class="seat"><b>${pad2(i + 1)}</b><span>${esc(P(id)?.name || '?')} ${A.locked.champs.includes(id) ? '<span class="tag g">歷屆冠軍</span>' : i >= 16 ? '<span class="tag">海選</span>' : ''}</span>${movable ? `<button data-up="${id}" aria-label="往上">▲</button><button data-dn="${id}" aria-label="往下">▼</button>${A.locked.champs.includes(id) ? '' : `<button class="dan" data-rm="${id}" aria-label="移除">✕</button>`}` : ''}</div>`;
  const pairs = seats.length === 32 && A.confirmed17 ? Array.from({ length: 16 }, (_, m) => `<tr><td>${pad2(m + 1)} ${esc(P(seats[m])?.name)}</td><td>VS</td><td>${pad2(32 - m)} ${esc(P(seats[31 - m])?.name)}</td></tr>`).join('') : '';
  box.innerHTML = `<div class="card"><p><b>${A.year} 年度</b>・鎖榜於 ${esc(A.locked.at)}</p><button class="dan" id="unlock">解除鎖榜重來</button></div>
    <div class="card"><h3 style="margin-top:0">第 1–16 席（鎖榜前 16 位）</h3>${top.map((id, i) => seat(id, i, false)).join('')}</div>
    <div class="card"><h3 style="margin-top:0">第 17–32 席（順序由主辦確認）</h3>
      <p class="note">歷屆冠軍已自動放進來；其餘名額加入海選晉級者，再用 ▲▼ 排好順序。${need > 0 ? `還差 <b>${need}</b> 位。` : need < 0 ? `<b style="color:var(--red)">超過 32 位 ${-need} 人，請核對。</b>` : '已滿 32 位。'}</p>
      ${rest.map((id, i) => seat(id, 16 + i, true)).join('')}
      ${need > 0 ? `<div class="row" style="margin-top:8px"><select id="addSeat" style="flex:1 1 220px">${playerOptions(null, seats)}</select></div>` : ''}
      <label class="chk"><input type="checkbox" id="conf" ${A.confirmed17 ? 'checked' : ''} ${seats.length !== 32 ? 'disabled' : ''}> 主辦已確認第 17–32 席的順序</label>
    </div>
    <div class="card"><h3 style="margin-top:0">首輪配對</h3>${pairs ? `<table>${pairs}</table><div class="row" style="margin-top:10px"><button class="pri" data-adl="post">下載配對圖（IG 貼文）</button><button data-adl="story">限動版</button></div>` : '<p class="note">32 位到齊、而且主辦確認 17–32 席順序後才會產生配對。</p>'}</div>`;
  box.querySelector('#unlock').onclick = async () => { if (!await ask('解除鎖榜？17–32 席的排序也會清掉。', '解除', true)) return; A.locked = null; A.order17 = []; A.confirmed17 = false; save(); renderAnnual(); };
  box.querySelectorAll('[data-up],[data-dn]').forEach(b => b.onclick = () => { const id = b.dataset.up || b.dataset.dn, i = A.order17.indexOf(id), j = i + (b.dataset.up ? -1 : 1); if (j < 0 || j >= A.order17.length) return; [A.order17[i], A.order17[j]] = [A.order17[j], A.order17[i]]; A.confirmed17 = false; save(); renderAnnual(); });
  box.querySelectorAll('[data-rm]').forEach(b => b.onclick = () => { A.order17 = A.order17.filter(x => x !== b.dataset.rm); A.confirmed17 = false; save(); renderAnnual(); });
  const as = box.querySelector('#addSeat'); as && (as.onchange = async () => { let v = as.value; if (v === '__new') { const name = await new Promise(res => openDlg(`<h3>新增海選舞者</h3><label>名字<input id="nn"></label><div class="row" style="margin-top:10px"><button class="pri" id="nOk">新增</button><button data-close>取消</button></div>`, el => { el.querySelector('#nOk').onclick = () => { const x = el.querySelector('#nn').value.trim(); closeDlg(); res(x); }; })); if (!name) return renderAnnual(); const ex = S.players.find(o => [o.name, ...(o.aliases || [])].some(n => norm(n) === norm(name))); if (ex) v = ex.id; else { const p = { id: uid(), name, aliases: [], photo: null, crop: { z: 1, x: 0, y: 0 }, base: { score: 0, gold: 0, silver: 0, played: null } }; S.players.push(p); v = p.id; } } if (v && !seats.includes(v)) { A.order17.push(v); A.confirmed17 = false; save(); } renderAnnual(); });
  box.querySelector('#conf').onchange = ev => { A.confirmed17 = ev.target.checked; save(); renderAnnual(); };
  box.querySelectorAll('[data-adl]').forEach(b => b.onclick = async () => { b.disabled = true; try { const c = document.createElement('canvas'); await renderTo(c, b.dataset.adl, ctx => drawAnnual(ctx, seats)); await saveFile(`JIAO_${A.year}年度總冠軍賽_32強配對_${b.dataset.adl === 'post' ? 'IG貼文' : '限動'}.png`, await toBlob(c)); } finally { b.disabled = false; } });
}

/* ---------- backup tab ---------- */
function renderBackup() {
  $('#texts').innerHTML = Object.keys(DEFAULT_TEXTS).map(k => `<label>${TEXT_LABELS[k]}<input data-t="${k}" value="${esc(S.texts[k])}"></label>`).join('') + `<div class="row" style="align-self:end"><button id="tReset">恢復預設文字</button></div>`;
  $('#texts').querySelectorAll('[data-t]').forEach(i => i.onchange = () => { S.texts[i.dataset.t] = i.value; save(); toast('已更新'); });
  $('#tReset').onclick = () => { S.texts = { ...DEFAULT_TEXTS }; save(); renderBackup(); };
  renderCloud();
  $('#storeInfo').textContent = idbOK ? `目前：${WS === 'main' ? '正式資料' : '測試副本'}，${S.players.length} 位舞者、${S.events.length} 屆賽果。` : '⚠ 這個瀏覽器不能長期存資料，關掉頁面就會消失，請務必下載備份。';
}
$('#bkOut').onclick = async ev => {
  const b = ev.currentTarget; b.disabled = true;
  try {
    const photos = {};
    for (const p of S.players) if (p.photo) {
      if (p.photo.startsWith('asset:')) { const bl = await (await fetch(p.photo.slice(6))).blob(); photos[p.photo] = await new Promise(r => { const fr = new FileReader(); fr.onload = () => r(fr.result); fr.readAsDataURL(bl); }); }
      else { const d = await photoSrc(p.photo); if (d) photos[p.photo] = d; }
    }
    const out = { app: 'jiao-power-ranking', format: 1, exportedAt: new Date().toISOString(), workspace: WS, state: S, photos };
    await saveFile(`JIAO_戰力積分簿_備份_${WS === 'main' ? '正式' : '測試'}_${dateTag()}.json`, new Blob([JSON.stringify(out)], { type: 'application/json' }));
  } finally { b.disabled = false; }
};
$('#bkInBtn').onclick = () => $('#bkIn').click();
$('#bkIn').onchange = async ev => {
  const f = ev.target.files[0]; ev.target.value = ''; if (!f) return;
  let d; try { d = JSON.parse(await f.text()); } catch (e) { toast('這不是有效的備份檔'); return; }
  if (d?.app !== 'jiao-power-ranking' || !d.state?.players) { toast('這不是戰力積分簿的備份檔'); return; }
  if (!await ask(`用這份備份（${d.state.players.length} 位舞者、${(d.state.events || []).length} 屆）覆蓋目前的「${WS === 'main' ? '正式資料' : '測試副本'}」？建議先下載一份現在的備份。`, '還原', true)) return;
  const st = d.state;
  for (const p of st.players) {
    if (!p.photo) continue; const data = d.photos?.[p.photo];
    if (p.photo.startsWith('asset:')) continue;
    if (data) await store.set(WS + ':photo:' + p.photo, data); else p.photo = null;
  }
  S = st; S.texts = { ...DEFAULT_TEXTS, ...(S.texts || {}) }; S.events = S.events || []; S.annual = S.annual || { year: new Date().getFullYear(), locked: null, order17: [], confirmed17: false };
  photoCache.clear(); await store.set(WS + ':state', S); if (WS === 'main') save(); toast('已還原'); render();
};
$('#wsMain').onclick = async () => { await loadWS('main'); render(); toast('已切到正式資料'); };
$('#wsTest').onclick = async () => { await loadWS('test'); render(); toast('已切到測試副本'); };
$('#wsCopy').onclick = async () => {
  if (!await ask('用正式資料覆蓋測試副本？測試副本現有的內容會被取代。', '複製')) return;
  const m = await store.get('main:state') || defaultState(); const keys = await store.keys();
  for (const k of keys) if (String(k).startsWith('test:photo:')) await store.del(k);
  for (const k of keys) if (String(k).startsWith('main:photo:')) await store.set('test' + String(k).slice(4), await store.get(k));
  await store.set('test:state', JSON.parse(JSON.stringify(m))); await loadWS('test'); render(); toast('測試副本已建立，現在用的是測試副本');
};

/* ---------- cloud sync (Supabase) ---------- */
const SB_URL = 'https://zdlbukaspgdssarljssh.supabase.co', SB_KEY = 'sb_publishable_0fseQa2mCto7gvyec0-6yw_5Nu57msl';
const sb = (() => { try { return window.supabase.createClient(SB_URL, SB_KEY, { auth: { persistSession: false, autoRefreshToken: false } }); } catch (e) { return null; } })();
const CL = { ver: 0, dirty: false, pushing: false, again: false, status: 'init', pinSet: null, at: null, by: null, pending: null, warned: false, uploaded: new Set(), photoReq: new Map() };
const lsGet = k => { try { return localStorage.getItem(k) || ''; } catch (e) { return ''; } };
const lsSet = (k, v) => { try { v ? localStorage.setItem(k, v) : localStorage.removeItem(k); } catch (e) {} };
const PIN = () => lsGet('jiao-pin'), WHO = () => lsGet('jiao-who'), ROLE = () => lsGet('jiao-role');
const CAN = () => !!PIN() && (ROLE() === 'ok' || ROLE() === 'admin');
function logout(msg) { lsSet('jiao-pin', ''); lsSet('jiao-role', ''); if (msg) toast(msg, 4200); setSync('ro'); }
function normState(s) {
  s.texts = { ...DEFAULT_TEXTS, ...(s.texts || {}) }; s.events = s.events || []; s.players = s.players || [];
  s.annual = s.annual || { year: new Date().getFullYear(), locked: null, order17: [], confirmed17: false };
  return s;
}
function setSync(st) {
  CL.status = st;
  const b = $('#syncBadge'); if (!b) return;
  const m = { init: ['☁ 連線中', ''], ok: ['☁ 已同步', 'ok'], busy: ['☁ 同步中…', ''], off: ['☁ 離線，連線後自動同步', 'bad'], ro: ['☁ 唯讀・修改不會同步', 'bad'], err: ['☁ 同步失敗', 'bad'], conflict: ['☁ 有衝突，點我處理', 'bad'] }[st] || ['☁', ''];
  b.textContent = m[0]; b.className = m[1];
  const np = ROLE() === 'admin' && MEMBERS ? MEMBERS.filter(x => x.role === 'pending').length : 0; if (np && st !== 'conflict') { b.textContent = `☁ ${np} 人等你核准`; b.className = 'bad'; }
  if (TAB === 'backup' && !dlg.open) renderCloud();
}
async function cloudPhoto(ref) {
  if (!sb || !ref || ref.startsWith('asset:')) return null;
  if (!CL.photoReq.has(ref)) CL.photoReq.set(ref, (async () => {
    try {
      const { data, error } = await sb.from('photo').select('data').eq('id', ref).maybeSingle();
      if (error || !data) { CL.photoReq.delete(ref); return null; }
      CL.uploaded.add(ref); store.set('main:photo:' + ref, data.data); return data.data;
    } catch (e) { CL.photoReq.delete(ref); return null; }
  })());
  return CL.photoReq.get(ref);
}
async function uploadPhotos(st) {
  for (const p of st.players) {
    const ref = p.photo; if (!ref || ref.startsWith('asset:') || CL.uploaded.has(ref)) continue;
    const d = await store.get('main:photo:' + ref); if (!d) continue;
    const { data, error } = await sb.rpc('put_photo', { p_id: ref, p_data: d, p_pin: PIN(), p_by: WHO() });
    if (error) throw error; if (!data) throw Object.assign(new Error('pin'), { pin: true });
    CL.uploaded.add(ref);
  }
  store.set('cloud:uploaded', [...CL.uploaded]);
}
async function cloudPush(force = false) {
  if (!sb || !CL.dirty && !force) return;
  if (!CAN()) { setSync('ro'); if (!CL.warned) { CL.warned = true; toast(PIN() ? '還在等管理者核准，修改先存在這支手機' : '這支手機還沒登入，修改只存在這支手機（到「備份與設定」登入）', 4200); } return; }
  if (!navigator.onLine) { setSync('off'); return; }
  if (CL.pushing) { CL.again = true; return; }
  CL.pushing = true; CL.again = false; setSync('busy');
  try {
    const st = JSON.parse(JSON.stringify(await store.get('main:state') || S));
    await uploadPhotos(st);
    const { data, error } = await sb.rpc('save_workspace', { p_id: 'main', p_state: st, p_base: CL.ver, p_pin: PIN(), p_by: WHO(), p_force: force });
    if (error) throw error;
    if (data.ok) { CL.ver = data.version; CL.at = new Date().toISOString(); CL.by = lsGet('jiao-who') || null; if (!CL.again) { CL.dirty = false; await store.set('cloud:dirty', false); } await store.set('cloud:ver', CL.ver); setSync('ok'); }
    else if (data.error === 'pin') { await refreshRole(); setSync('ro'); }
    else if (data.error === 'conflict') { setSync('conflict'); CL.pushing = false; return resolveConflict(); }
  } catch (e) {
    if (e && e.pin) { await refreshRole(); setSync('ro'); }
    else setSync(navigator.onLine ? 'err' : 'off');
  } finally { CL.pushing = false; }
  if (CL.again) cloudPush();
}
async function fetchRemote() {
  const { data, error } = await sb.from('workspace').select('state,version,updated_at,updated_by').eq('id', 'main').maybeSingle();
  if (error) throw error; return data;
}
async function applyRemote(row) {
  if (!row || CL.pushing || row.version <= CL.ver && !CL.dirty) return;
  if (CL.dirty && !CAN()) { CL.dirty = false; await store.set('cloud:dirty', false); toast('這支手機沒有編輯權限，已換成雲端最新資料', 3600); }
  if (CL.dirty) { if (row.version > CL.ver) { setSync('conflict'); resolveConflict(row); } return; }
  if (WS === 'main' && dlg.open) { CL.pending = row; return; }
  CL.ver = row.version; CL.at = row.updated_at; CL.by = row.updated_by;
  const st = normState(row.state); await store.set('main:state', st); await store.set('cloud:ver', CL.ver);
  if (WS === 'main') { S = st; photoCache.clear(); render(); }
  setSync('ok');
}
let conflictOpen = false;
async function resolveConflict(row) {
  if (conflictOpen) return; conflictOpen = true;
  try {
    row = row || await fetchRemote();
    if (!row) { conflictOpen = false; return cloudPush(true); }
    const who = row.updated_by ? `（${row.updated_by}）` : '';
    const useCloud = await new Promise(res => openDlg(`<h3>資料有衝突</h3><p style="white-space:pre-line">另一支手機${esc(who)}在 ${esc(new Date(row.updated_at).toLocaleString())} 改過資料，而這支手機也有還沒同步的修改。\n要用哪一份？</p><div class="row"><button class="pri" id="cCloud">用雲端最新的（放棄這支手機的修改）</button><button class="dan" id="cMine">用這支手機的（覆蓋雲端）</button></div>`, el => { el.querySelector('#cCloud').onclick = () => { closeDlg(); res(true); }; el.querySelector('#cMine').onclick = () => { closeDlg(); res(false); }; el.querySelector('.x').onclick = () => { closeDlg(); res(null); }; }));
    conflictOpen = false;
    if (useCloud === null) return;
    if (useCloud) { CL.dirty = false; await store.set('cloud:dirty', false); CL.ver = 0; await applyRemote(row); toast('已載入雲端最新資料'); }
    else { CL.ver = row.version; await cloudPush(true); toast('已用這支手機的資料覆蓋雲端'); }
  } catch (e) { conflictOpen = false; setSync('err'); }
}
async function cloudSync() {
  if (!sb) return;
  if (!navigator.onLine) return setSync('off');
  try {
    const row = await fetchRemote();
    if (!row) { if (CAN()) { CL.dirty = true; return cloudPush(); } return setSync('ro'); }
    if (CL.dirty) { if (row.version === CL.ver) return cloudPush(); return applyRemote(row); }
    if (row.version !== CL.ver) { CL.ver = 0; await applyRemote(row); } else { CL.at = row.updated_at; CL.by = row.updated_by; setSync(CAN() ? 'ok' : 'ro'); }
  } catch (e) { setSync(navigator.onLine ? 'err' : 'off'); }
}
async function cloudInit() {
  if (!sb) { setSync('err'); return; }
  CL.ver = +(await store.get('cloud:ver')) || 0; CL.dirty = !!(await store.get('cloud:dirty'));
  (await store.get('cloud:uploaded') || []).forEach(x => CL.uploaded.add(x));
  // first run after the update: this phone's existing data counts as unsynced so the first editor can upload it
  if (!CL.ver && (await store.get('cloud:seen')) == null) { CL.dirty = !!(await store.get('main:state')); await store.set('cloud:seen', 1); await store.set('cloud:dirty', CL.dirty); }
  await refreshRole();
  await cloudSync();
  sb.channel('ws-main').on('postgres_changes', { event: '*', schema: 'public', table: 'workspace', filter: 'id=eq.main' }, async p => {
    const n = p.new; if (!n || !n.version || n.version === CL.ver || CL.pushing) return;
    try { applyRemote(n.state ? n : await fetchRemote()); } catch (e) {}
  }).subscribe();
  addEventListener('online', () => cloudSync());
  setInterval(() => { if (!document.hidden && (CL.status === 'err' || CL.status === 'off' || CL.dirty && CL.status !== 'ro' && CL.status !== 'conflict')) cloudSync(); }, 60000);
  addEventListener('offline', () => setSync('off'));
  document.addEventListener('visibilitychange', async () => { if (!document.hidden) { if (PIN()) { MEMBERS = null; await refreshRole(); } cloudSync(); } });
  dlg.addEventListener('close', () => { if (CL.pending) { const r = CL.pending; CL.pending = null; setTimeout(() => applyRemote(r), 50); } });
  $('#syncBadge').onclick = () => { if (CL.status === 'conflict') return resolveConflict(); document.querySelector('nav button[data-tab="backup"]').click(); };
}
async function refreshRole() {
  if (!sb || !PIN() || !WHO()) return;
  try {
    const { data, error } = await sb.rpc('member_login', { p_name: WHO(), p_pw: PIN() });
    if (error) return;
    if (!data) { logout('你的編輯權限已被移除或密碼不對，請重新登入'); return; }
    const was = ROLE(); lsSet('jiao-role', data);
    if (was === 'pending' && (data === 'ok' || data === 'admin')) { toast('管理者已核准，你現在可以編輯了', 4200); CL.warned = false; }
    if (data === 'admin') loadMembers();
  } catch (e) {}
}
let MEMBERS = null;
async function loadMembers() {
  if (ROLE() !== 'admin') { MEMBERS = null; return; }
  try {
    const { data, error } = await sb.rpc('member_list', { p_name: WHO(), p_pw: PIN() });
    if (!error) { MEMBERS = data || []; const n = MEMBERS.filter(m => m.role === 'pending').length; const b = $('#syncBadge'); if (b && n) { b.textContent = `☁ ${n} 人等你核准`; b.className = 'bad'; } }
  } catch (e) {}
  if (TAB === 'backup' && !dlg.open) renderCloud(true);
}
function renderCloud(noFetch) {
  const box = $('#cloudBox'); if (!box) return;
  const pin = PIN(), who = WHO(), role = ROLE();
  const st = { init: '連線中…', ok: '已同步', busy: '同步中…', off: '離線中，連上網路後會自動同步', ro: '唯讀（修改不會傳到其他手機）', err: '同步失敗，稍後會再試', conflict: '有衝突，請選擇要用哪一份' }[CL.status] || '';
  const last = CL.at ? `雲端最後更新：${new Date(CL.at).toLocaleString()}${CL.by ? '・' + CL.by : ''}` : '';
  const roleName = { admin: '管理者', ok: '可編輯', pending: '等待管理者核准' }[role] || '';
  let html = `<p class="note">正式資料會自動同步到每一支打開這個 App 的手機。要修改的人用自己的名字和密碼申請，管理者核准後就能改；沒登入的手機只能看。測試副本只存在各自手機。</p>
    <p><b>狀態：</b>${esc(st)}${last ? `<br><span class="note">${esc(last)}</span>` : ''}</p>`;
  if (!pin) html += `<p class="note">第一次用：輸入你的名字和自己想的密碼（至少 4 碼）送出申請。已經申請過的人，輸入一樣的名字和密碼就會登入。第一個申請的人會自動成為管理者。</p>
      <div class="grid2"><label>名字<input id="mName" value="${esc(who)}" autocomplete="username"></label><label>密碼（至少 4 碼）<input id="mPw" type="password" autocomplete="current-password"></label></div>
      <div class="row"><button class="pri" id="mGo">登入／申請編輯權限</button><button id="cPull">從雲端重新載入</button></div>`;
  else {
    html += `<p>已登入：<b>${esc(who)}</b>（${esc(roleName)}）</p>`;
    if (role === 'pending') html += `<p class="warn">已送出申請，請管理者打開 App 的「備份與設定」按核准。核准後這裡會自動變成可編輯。</p><div class="row"><button class="pri" id="mChk">重新檢查</button><button id="mOut">登出</button></div>`;
    else html += `<div class="row"><button id="mOut">登出（這支手機改成唯讀）</button><button id="cPull">從雲端重新載入</button><button class="dan" id="cForce">用這支手機的資料覆蓋雲端</button></div>`;
    if (role === 'admin') {
      const ms = MEMBERS || [];
      const pend = ms.filter(m => m.role === 'pending'), rest = ms.filter(m => m.role !== 'pending');
      html += `<h3>成員管理</h3>` + (MEMBERS === null ? '<p class="note">載入中…</p>' :
        (pend.length ? `<p><b>等你核准（${pend.length}）</b></p>` + pend.map(m => `<div class="row" style="align-items:center"><span style="flex:1">${esc(m.name)} <small class="note">${esc(new Date(m.at).toLocaleString())}</small></span><button class="pri" data-mid="${m.id}" data-r="ok">核准</button><button class="dan" data-mid="${m.id}" data-r="remove">拒絕</button></div>`).join('') : '<p class="note">目前沒有人等待核准。</p>') +
        `<p><b>已核准</b></p>` + rest.map(m => `<div class="row" style="align-items:center"><span style="flex:1">${esc(m.name)}${m.role === 'admin' ? ' <span class="tag g">管理者</span>' : ''}</span>${m.name.toLowerCase() === who.toLowerCase() ? '' : `<button class="dan" data-mid="${m.id}" data-r="remove">移除</button>`}</div>`).join('')) +
        `<div class="row"><button id="mRef">重新整理名單</button></div>`;
    }
  }
  box.innerHTML = html;
  if (role === 'admin' && !noFetch && MEMBERS === null) loadMembers();
  const on = (id, fn) => { const e = box.querySelector('#' + id); if (e) e.onclick = fn; };
  on('mGo', async () => {
    const n = box.querySelector('#mName').value.trim(), w = box.querySelector('#mPw').value;
    if (!n) return toast('請輸入名字'); if (w.length < 4) return toast('密碼至少 4 碼');
    try {
      const { data, error } = await sb.rpc('member_register', { p_name: n, p_pw: w });
      if (error) { const m = String(error.message || ''); return toast(m.includes('name taken') ? '這個名字已經有人用了，或密碼不對' : m.includes('locked') ? '輸錯太多次，請 10 分鐘後再試' : '連不上雲端，請確認網路'); }
      lsSet('jiao-who', n); lsSet('jiao-pin', w); lsSet('jiao-role', data); CL.warned = false; MEMBERS = null;
      if (data === 'admin') {
        toast('你是管理者，可以編輯了', 3600);
        const row = await fetchRemote().catch(() => null);
        if (!row && await ask(`把這支手機現在的正式資料（${(await store.get('main:state') || S).players.length} 位舞者）設為雲端正式資料，之後所有手機都會看到這份？`, '確定')) { CL.dirty = true; await cloudPush(true); }
        else await cloudSync();
      } else if (data === 'ok') { toast('已登入，修改會同步到所有手機'); await cloudSync(); }
      else toast('已送出申請，等管理者核准', 3600);
    } catch (e) { toast('連不上雲端，請確認網路'); }
    renderCloud();
  });
  on('mChk', async () => { await refreshRole(); if (CAN()) await cloudSync(); else toast('還沒被核准'); renderCloud(); });
  on('mOut', () => { logout(); MEMBERS = null; renderCloud(); });
  on('mRef', () => { MEMBERS = null; renderCloud(); });
  box.querySelectorAll('[data-mid]').forEach(b => b.onclick = async () => {
    const r = b.dataset.r; if (r === 'remove' && !await ask('確定要移除這個人的編輯權限？', '移除', true)) return;
    try { const { error } = await sb.rpc('member_set', { p_name: WHO(), p_pw: PIN(), p_id: +b.dataset.mid, p_role: r }); if (error) throw error; toast(r === 'ok' ? '已核准' : '已移除'); } catch (e) { toast('操作失敗，請再試一次'); }
    MEMBERS = null; renderCloud();
  });
  on('cPull', async () => {
    if (CL.dirty && !await ask('這支手機有還沒同步的修改，重新載入會放棄這些修改。確定？', '重新載入', true)) return;
    try { const row = await fetchRemote(); if (!row) return toast('雲端還沒有資料'); CL.dirty = false; await store.set('cloud:dirty', false); CL.ver = 0; await applyRemote(row); toast('已載入雲端資料'); } catch (e) { toast('連不上雲端，請確認網路'); }
  });
  on('cForce', async () => { if (!await ask('用這支手機的正式資料覆蓋雲端？其他手機會跟著變成這一份。', '覆蓋', true)) return; CL.dirty = true; await cloudPush(true); toast('已覆蓋雲端'); });
}

/* ---------- main ---------- */
function render() {
  if (TAB === 'board') renderBoard(); else if (TAB === 'players') renderPlayers(); else if (TAB === 'events') renderEvents(); else if (TAB === 'annual') renderAnnual(); else renderBackup();
  if (TAB !== 'board') { /* keep board fresh next time */ }
}
(async () => {
  let ws = 'main'; try { ws = localStorage.getItem('jiao-ws') || 'main'; } catch (e) {}
  await loadWS(ws); render(); cloudInit();
  // expose for automated checks
  window.__jiao = { compute: () => compute(), S: () => S, drawPoster, drawBracket, drawAnnual, renderTo, setWin, setSlot, evResult };
})();
}
