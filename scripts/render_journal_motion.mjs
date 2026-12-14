/**
 * Renders 5 seamless clinical motion graphics (Remotion/Canvas precision pipelines) into
 * MP4 looping videos (`public/video/journal/*.mp4`) and matched JPG posters (`public/images/journal/*.jpg`).
 */
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { execFileSync, spawn } from 'node:child_process';
import { pathToFileURL } from 'node:url';

const ROOT = path.resolve(import.meta.dirname, '..');
const FFMPEG = process.env.FFMPEG_PATH || 'C:\\Users\\USER\\AppData\\Local\\ffmpeg-avcodex64\\bin\\ffmpeg.exe';
const CDP_PATH = path.join(os.homedir(), '.claude', 'skills', 'design-taste-frontend', 'scripts', 'lib', 'cdp.mjs');
const { Browser } = await import(pathToFileURL(CDP_PATH).href);

const W = 1280;
const H = 854;
const FPS = 24;
const FRAMES = 120; // exact 5.0s periodic loop (p in [0, 1))

const HTML = String.raw`<!doctype html>
<html>
<head>
<meta charset="utf-8" />
<style>
  html, body { margin: 0; padding: 0; background: #14110F; overflow: hidden; }
  canvas { display: block; width: ${W}px; height: ${H}px; }
</style>
</head>
<body>
<canvas id="c" width="${W}" height="${H}"></canvas>
<script>
const c = document.getElementById('c');
const ctx = c.getContext('2d');
const W = ${W}, H = ${H};
const TAU = Math.PI * 2;
const clamp = (v, lo = 0, hi = 1) => Math.max(lo, Math.min(hi, v));
const easeInOut = (x) => 0.5 - 0.5 * Math.cos(Math.PI * clamp(x));

function drawSubtleGrid(dark, alpha = 0.06) {
  ctx.save();
  ctx.strokeStyle = dark ? ('rgba(234,215,197,' + alpha + ')') : ('rgba(27,24,22,' + alpha + ')');
  ctx.lineWidth = 1;
  for (let x = 120; x < W; x += 160) {
    ctx.beginPath(); ctx.moveTo(x, 60); ctx.lineTo(x, H - 60); ctx.stroke();
  }
  for (let y = 120; y < H; y += 160) {
    ctx.beginPath(); ctx.moveTo(80, y); ctx.lineTo(W - 80, y); ctx.stroke();
  }
  ctx.restore();
}

// Clean subtle scale callouts kept safely inside crop-safe zone (no heavy baked titles).
function callout(dark, text, x, y, muted = false) {
  ctx.save();
  ctx.font = '500 17px "Plus Jakarta Sans", sans-serif';
  ctx.fillStyle = dark
    ? (muted ? 'rgba(234,215,197,0.58)' : 'rgba(245,242,238,0.88)')
    : (muted ? 'rgba(27,24,22,0.52)' : '#1B1816');
  ctx.fillText(text, x, y);
  ctx.restore();
}

// Scene 1: Lower-face laxity vectors (Cutaneous recoil · Superficial fat · Mandibular SMAS)
function drawLowerFace(p) {
  ctx.fillStyle = '#171412';
  ctx.fillRect(0, 0, W, H);
  drawSubtleGrid(true, 0.055);

  const sway = Math.sin(p * TAU);
  const lift = 0.5 + 0.5 * Math.sin(p * TAU - Math.PI / 2);

  // Subtle volumetric halo behind profile
  const g = ctx.createRadialGradient(W * 0.54, H * 0.5, 20, W * 0.54, H * 0.5, 340);
  g.addColorStop(0, 'rgba(154,131,117,0.24)');
  g.addColorStop(1, 'rgba(23,20,18,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);

  // Three nested anatomical lower-face & jawline silhouettes (Skin, Fat Pad, Mandibular Fascia)
  const layers = [
    { offset: 0, width: 2.8, col: 'rgba(245,242,238,0.9)' },
    { offset: 30, width: 1.5, col: 'rgba(234,215,197,0.55)' },
    { offset: 64, width: 2.1, col: 'rgba(154,131,117,0.92)' },
  ];

  layers.forEach((L, idx) => {
    const dy = (1 - lift) * (12 + idx * 6);
    ctx.save();
    ctx.strokeStyle = L.col;
    ctx.lineWidth = L.width;
    ctx.beginPath();
    const ox = -L.offset * 0.9;
    const oy = L.offset * 0.25;
    ctx.moveTo(W * 0.34 + ox, H * 0.23 + oy);
    ctx.bezierCurveTo(
      W * 0.41 + ox, H * 0.42 + oy + dy * 0.4,
      W * 0.48 + ox, H * 0.59 + oy + dy,
      W * 0.65 + ox, H * 0.58 + oy - lift * 14
    );
    ctx.bezierCurveTo(
      W * 0.72 + ox, H * 0.57 + oy - lift * 10,
      W * 0.74 + ox, H * 0.62 + oy,
      W * 0.68 + ox, H * 0.66 + oy + dy * 0.6
    );
    ctx.bezierCurveTo(
      W * 0.56 + ox, H * 0.71 + oy + dy * 0.8,
      W * 0.43 + ox, H * 0.73 + oy + dy * 0.5,
      W * 0.38 + ox, H * 0.82 + oy
    );
    ctx.stroke();
    ctx.restore();
  });

  const anchors = [
    [0.54, 0.56, 0.46, 0.36, 'Cutaneous Recoil · 1.5 mm'],
    [0.62, 0.59, 0.56, 0.42, 'SMAS & Mandibular Axis · 4.5 mm'],
  ];
  anchors.forEach(([x1, y1, x2, y2, lbl], i) => {
    const prog = easeInOut(0.5 + 0.5 * Math.sin(p * TAU + i * 0.8));
    const ax1 = W * x1, ay1 = H * y1;
    const ax2 = W * x2, ay2 = H * y2;
    const cx = ax1 + (ax2 - ax1) * prog;
    const cy = ay1 + (ay2 - ay1) * prog;

    ctx.save();
    ctx.setLineDash([4, 6]);
    ctx.strokeStyle = 'rgba(234,215,197,0.45)';
    ctx.beginPath(); ctx.moveTo(ax1, ay1); ctx.lineTo(ax2, ay2); ctx.stroke();
    ctx.setLineDash([]);

    ctx.fillStyle = '#EAD7C5';
    ctx.beginPath(); ctx.arc(cx, cy, 4.5, 0, TAU); ctx.fill();
    ctx.strokeStyle = 'rgba(234,215,197,0.35)';
    ctx.beginPath(); ctx.arc(cx, cy, 13 + sway * 3, 0, TAU); ctx.stroke();

    callout(true, lbl, ax2 + 16, ay2 + 5);
    ctx.restore();
  });
}

// Scene 2: Real-time Focused Ultrasound Imaging & Depth Scan
function drawUltrasound(p) {
  ctx.fillStyle = '#ECE6DE';
  ctx.fillRect(0, 0, W, H);
  drawSubtleGrid(false, 0.055);

  const scanX = W * 0.24 + (W * 0.52) * (0.5 + 0.5 * Math.sin(p * TAU));

  const strata = [
    { y: H * 0.33, label: '0.05 mm Epidermis', waveAmp: 4, col: 'rgba(27,24,22,0.55)', w: 2 },
    { y: H * 0.46, label: '1.5 mm Papillary Dermis', waveAmp: 7, col: 'rgba(154,131,117,0.68)', w: 1.5 },
    { y: H * 0.59, label: '3.0 mm Deep Dermis', waveAmp: 8, col: 'rgba(154,131,117,0.82)', w: 1.7 },
    { y: H * 0.72, label: '4.5 mm SMAS Fascia', waveAmp: 5, col: '#1B1816', w: 2.3 },
  ];

  ctx.save();
  const topY = H * 0.25;
  const botY = H * 0.76;
  const beamGrad = ctx.createLinearGradient(0, topY, 0, botY);
  beamGrad.addColorStop(0, 'rgba(27,24,22,0.16)');
  beamGrad.addColorStop(0.75, 'rgba(154,131,117,0.22)');
  beamGrad.addColorStop(1, 'rgba(154,131,117,0.03)');
  ctx.fillStyle = beamGrad;
  ctx.beginPath();
  ctx.moveTo(scanX - 54, topY);
  ctx.lineTo(scanX + 54, topY);
  ctx.lineTo(scanX + 125, botY);
  ctx.lineTo(scanX - 125, botY);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = '#1B1816';
  ctx.fillRect(scanX - 56, topY - 40, 112, 32);
  ctx.fillStyle = '#9A8375';
  ctx.fillRect(scanX - 48, topY - 8, 96, 5);
  ctx.restore();

  strata.forEach((s, idx) => {
    ctx.save();
    ctx.beginPath();
    for (let x = W * 0.14; x <= W * 0.86; x += 6) {
      const n = Math.sin(x * 0.014 + idx * 1.4 + p * TAU) * s.waveAmp * (idx === 0 ? 0.5 : 1);
      const dist = Math.abs(x - scanX);
      const focusBoost = dist < 110 ? Math.cos((dist / 110) * Math.PI * 0.5) * 4 : 0;
      const y = s.y + n - focusBoost * 0.4;
      if (x === W * 0.14) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.strokeStyle = s.col;
    ctx.lineWidth = s.w;
    ctx.stroke();

    callout(false, s.label, W * 0.14, s.y - 12, idx !== 3);
    ctx.restore();
  });

  for (let k = -3; k <= 3; k++) {
    const fx = W * 0.5 + k * 54;
    const fy = H * 0.72 + Math.sin(fx * 0.014 + 3 * 1.4 + p * TAU) * 5;
    const proximity = Math.exp(-Math.pow((fx - scanX) / 85, 2));
    const r = 4.5 + proximity * 5.5;
    ctx.save();
    ctx.fillStyle = proximity > 0.35 ? '#9A8375' : 'rgba(27,24,22,0.35)';
    ctx.beginPath(); ctx.ellipse(fx, fy, r * 1.35, r * 0.9, 0, 0, TAU); ctx.fill();
    if (proximity > 0.25) {
      ctx.strokeStyle = 'rgba(154,131,117,' + (0.5 * proximity) + ')';
      ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.ellipse(fx, fy, r * 2.4, r * 1.6, 0, 0, TAU); ctx.stroke();
    }
    ctx.restore();
  }
}

// Scene 3: Chromatic Spectral Separation (515 nm Melanin vs 590 nm Vascular)
function drawPigmentVascular(p) {
  ctx.fillStyle = '#181513';
  ctx.fillRect(0, 0, W, H);
  drawSubtleGrid(true, 0.05);

  const pulse = 0.5 + 0.5 * Math.sin(p * TAU);
  const splitX = W * 0.36;
  const centerY = H * 0.48;

  ctx.save();
  const inGrad = ctx.createLinearGradient(W * 0.08, centerY, splitX, centerY);
  inGrad.addColorStop(0, 'rgba(245,242,238,0)');
  inGrad.addColorStop(1, 'rgba(245,242,238,0.88)');
  ctx.strokeStyle = inGrad;
  ctx.lineWidth = 22;
  ctx.beginPath(); ctx.moveTo(W * 0.08, centerY); ctx.lineTo(splitX, centerY); ctx.stroke();

  ctx.fillStyle = 'rgba(245,242,238,0.12)';
  ctx.strokeStyle = 'rgba(234,215,197,0.5)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(splitX - 24, centerY - 96);
  ctx.lineTo(splitX + 36, centerY - 56);
  ctx.lineTo(splitX + 36, centerY + 96);
  ctx.lineTo(splitX - 24, centerY + 64);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.restore();

  ctx.save();
  const upperY = H * 0.34;
  const gA = ctx.createLinearGradient(splitX + 20, centerY - 12, W * 0.72, upperY);
  gA.addColorStop(0, 'rgba(234,215,197,0.85)');
  gA.addColorStop(1, 'rgba(184,139,94,0.25)');
  ctx.strokeStyle = gA;
  ctx.lineWidth = 14 + pulse * 4;
  ctx.beginPath(); ctx.moveTo(splitX + 24, centerY - 14); ctx.lineTo(W * 0.74, upperY); ctx.stroke();

  for (let i = 0; i < 6; i++) {
    const px = W * 0.75 + (i % 3) * 32 + Math.sin(p * TAU + i) * 3;
    const py = upperY - 22 + Math.floor(i / 3) * 28;
    ctx.fillStyle = 'rgba(210,162,110,' + (0.55 + 0.35 * Math.sin(p * TAU + i)) + ')';
    ctx.beginPath(); ctx.arc(px, py, 8 + (i % 2) * 4, 0, TAU); ctx.fill();
  }
  ctx.font = '500 17px "Plus Jakarta Sans", sans-serif';
  ctx.fillStyle = '#EAD7C5';
  ctx.fillText('515–560 nm · Melanin Absorption (Epidermis)', splitX + 68, upperY - 36);
  ctx.restore();

  ctx.save();
  const lowerY = H * 0.65;
  const gB = ctx.createLinearGradient(splitX + 20, centerY + 18, W * 0.72, lowerY);
  gB.addColorStop(0, 'rgba(218,142,128,0.82)');
  gB.addColorStop(1, 'rgba(166,79,68,0.28)');
  ctx.strokeStyle = gB;
  ctx.lineWidth = 14 + (1 - pulse) * 4;
  ctx.beginPath(); ctx.moveTo(splitX + 24, centerY + 18); ctx.lineTo(W * 0.74, lowerY); ctx.stroke();

  ctx.strokeStyle = 'rgba(196,94,82,' + (0.62 + 0.25 * (1 - pulse)) + ')';
  ctx.lineWidth = 2.2;
  for (let v = -1; v <= 1; v++) {
    ctx.beginPath();
    ctx.moveTo(W * 0.73, lowerY + v * 10);
    ctx.bezierCurveTo(W * 0.79, lowerY + v * 28, W * 0.83, lowerY + v * 12, W * 0.88, lowerY + v * 34);
    ctx.stroke();
  }
  ctx.font = '500 17px "Plus Jakarta Sans", sans-serif';
  ctx.fillStyle = '#E5B4AC';
  ctx.fillText('590+ nm · Oxyhemoglobin Target (Dermal Vessels)', splitX + 68, lowerY + 46);
  ctx.restore();
}

// Scene 4: Skin Barrier Lipid Matrix & 10 MHz Soothing Equilibrium
function drawBarrier(p) {
  ctx.fillStyle = '#EFEAE3';
  ctx.fillRect(0, 0, W, H);
  drawSubtleGrid(false, 0.05);

  const waveX = W * (0.14 + 0.72 * p);
  const cols = 10, rows = 4;
  const startX = W * 0.16, cellW = (W * 0.68) / cols;
  const startY = H * 0.29, cellH = 66;

  for (let r = 0; r < rows; r++) {
    for (let c0 = 0; c0 < cols; c0++) {
      const cx = startX + c0 * cellW + (r % 2 === 1 ? cellW * 0.42 : 0);
      const cy = startY + r * (cellH + 14);
      const dist = cx - waveX;
      const active = Math.exp(-Math.pow(dist / 130, 2));
      const calm = 0.5 + 0.5 * Math.sin(p * TAU + c0 * 0.45 + r * 0.7);
      const gap = (1 - active) * (r === 0 ? 4.5 : 2.5) * (0.4 + 0.6 * calm);

      ctx.save();
      ctx.translate(cx, cy);
      ctx.fillStyle = active > 0.35
        ? 'rgba(154,131,117,0.34)'
        : 'rgba(27,24,22,' + (0.08 + r * 0.03) + ')';
      ctx.strokeStyle = active > 0.35 ? '#9A8375' : 'rgba(27,24,22,0.28)';
      ctx.lineWidth = active > 0.35 ? 2 : 1.2;

      const rx = cellW * 0.44 - gap * 0.6;
      const ry = cellH * 0.42 - gap * 0.4;
      ctx.beginPath();
      ctx.roundRect(-rx, -ry, rx * 2, ry * 2, 10);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }
  }

  ctx.save();
  ctx.strokeStyle = '#1B1816';
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  for (let x = W * 0.14; x <= W * 0.86; x += 4) {
    const env = Math.exp(-Math.pow((x - waveX) / 170, 2));
    const y = H * 0.73 - Math.sin(x * 0.045 - p * TAU * 2) * 16 * env;
    if (x === W * 0.14) ctx.moveTo(x, y); else ctx.lineTo(x, y);
  }
  ctx.stroke();
  callout(false, 'Intercellular lipid barrier · 3 / 10 MHz equilibrium wave', W * 0.16, H * 0.79, true);
  ctx.restore();
}

// Scene 5: Autologous PRP Density Stratification Column
function drawPrp(p) {
  ctx.fillStyle = '#1F1B18';
  ctx.fillRect(0, 0, W, H);
  drawSubtleGrid(true, 0.055);

  const settle = easeInOut(0.5 + 0.5 * Math.sin(p * TAU));
  const vx = W * 0.34, vw = 196, vt = H * 0.22, vb = H * 0.78;
  const vh = vb - vt;

  ctx.save();
  ctx.beginPath();
  ctx.roundRect(vx - vw / 2, vt, vw, vh, [14, 14, 84, 84]);
  ctx.clip();

  const pppH = vh * (0.42 + settle * 0.04);
  const buffyH = vh * 0.11;
  ctx.fillStyle = 'rgba(229,198,135,0.88)';
  ctx.fillRect(vx - vw / 2, vt + 30, vw, pppH);

  const buffyY = vt + 30 + pppH;
  ctx.fillStyle = '#F5EDE2';
  ctx.fillRect(vx - vw / 2, buffyY, vw, buffyH);

  for (let i = 0; i < 18; i++) {
    const px = vx - vw * 0.38 + ((i * 37) % (vw * 0.76)) + Math.sin(p * TAU + i) * 5;
    const py = buffyY + 12 + ((i * 19) % (buffyH - 24)) + Math.cos(p * TAU + i) * 3;
    ctx.fillStyle = '#9A8375';
    ctx.beginPath(); ctx.arc(px, py, 3.2, 0, TAU); ctx.fill();
  }

  ctx.fillStyle = '#6A231E';
  ctx.fillRect(vx - vw / 2, buffyY + buffyH, vw, vb - (buffyY + buffyH));
  ctx.restore();

  ctx.save();
  ctx.strokeStyle = 'rgba(245,242,238,0.68)';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.roundRect(vx - vw / 2, vt, vw, vh, [14, 14, 84, 84]);
  ctx.stroke();
  ctx.restore();

  const callouts = [
    { y: vt + 30 + vh * 0.21, title: 'Platelet-Poor Plasma (PPP)', sub: 'Low-density upper supernatant' },
    { y: vt + 30 + vh * 0.44 + vh * 0.055, title: 'Platelet Concentrate Coat (PRP)', sub: 'Targeted growth-factor signaling fraction', hi: true },
    { y: vt + 30 + vh * 0.74, title: 'Erythrocyte Fraction (RBC)', sub: 'High-density sediment separated below' },
  ];
  callouts.forEach((c0) => {
    ctx.save();
    ctx.strokeStyle = c0.hi ? '#EAD7C5' : 'rgba(245,242,238,0.28)';
    ctx.lineWidth = c0.hi ? 2 : 1;
    ctx.beginPath(); ctx.moveTo(vx + vw / 2 + 16, c0.y); ctx.lineTo(vx + vw / 2 + 100, c0.y); ctx.stroke();

    ctx.font = '400 28px "Cormorant Garamond", serif';
    ctx.fillStyle = c0.hi ? '#EAD7C5' : '#F5F2EE';
    ctx.fillText(c0.title, vx + vw / 2 + 116, c0.y + 4);

    ctx.font = '400 16px "Plus Jakarta Sans", sans-serif';
    ctx.fillStyle = 'rgba(245,242,238,0.68)';
    ctx.fillText(c0.sub, vx + vw / 2 + 116, c0.y + 30);
    ctx.restore();
  });
}

window.renderScene = (name, p) => {
  ctx.clearRect(0, 0, W, H);
  if (name === 'lower-face') drawLowerFace(p);
  else if (name === 'ultrasound') drawUltrasound(p);
  else if (name === 'pigment') drawPigmentVascular(p);
  else if (name === 'barrier') drawBarrier(p);
  else if (name === 'prp') drawPrp(p);
};
window.renderFramePng = (name, p) => {
  window.renderScene(name, p);
  return c.toDataURL('image/png').slice(22);
};
</script>
</body>
</html>`;

const SCENES = [
  { id: 'lower-face', file: 'journal-lower-face' },
  { id: 'ultrasound', file: 'journal-ultrasound' },
  { id: 'pigment', file: 'journal-pigment' },
  { id: 'barrier', file: 'journal-barrier' },
  { id: 'prp', file: 'journal-prp' },
];

const imgOut = path.join(ROOT, 'public', 'images', 'journal');
const vidOut = path.join(ROOT, 'public', 'video', 'journal');
fs.mkdirSync(imgOut, { recursive: true });
fs.mkdirSync(vidOut, { recursive: true });

const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'bome-motion-'));
const htmlPath = path.join(tmpDir, 'stage.html');
fs.writeFileSync(htmlPath, HTML.replaceAll('"Cormorant Garamond", serif', 'Georgia, "Times New Roman", serif').replaceAll('"Plus Jakarta Sans", sans-serif', '"Segoe UI", system-ui, sans-serif'), 'utf8');

const browser = await Browser.launch({ width: W, height: H });
try {
  const page = await browser.newPage({ width: W, height: H, dsf: 1 });
  await page.goto(pathToFileURL(htmlPath).href, { settleMs: 200 });

  for (const scene of SCENES) {
    const mp4Path = path.join(vidOut, `${scene.file}.mp4`);
    const jpgPath = path.join(imgOut, `${scene.file}.jpg`);
    const posterPng = path.join(tmpDir, `${scene.id}_poster.png`);

    const ff = spawn(FFMPEG, [
      '-y', '-f', 'image2pipe', '-vcodec', 'png', '-framerate', String(FPS), '-i', '-',
      '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '19', '-preset', 'fast',
      '-an', '-movflags', '+faststart', mp4Path,
    ], { stdio: ['pipe', 'ignore', 'pipe'] });

    let ffErr = '';
    ff.stderr.on('data', (d) => { ffErr += d.toString().slice(-300); });
    const ffDone = new Promise((resolve, reject) => {
      ff.on('close', (code) => (code === 0 ? resolve() : reject(new Error(`ffmpeg exit ${code}: ${ffErr}`))));
    });

    for (let f = 0; f < FRAMES; f++) {
      const p = f / FRAMES;
      const b64 = await page.eval(({ id, p }) => window.renderFramePng(id, p), { id: scene.id, p });
      const buf = Buffer.from(b64, 'base64');
      if (f === 32) fs.writeFileSync(posterPng, buf);
      if (!ff.stdin.write(buf)) {
        await new Promise((r) => ff.stdin.once('drain', r));
      }
    }
    ff.stdin.end();
    await ffDone;

    execFileSync(FFMPEG, ['-y', '-i', posterPng, '-q:v', '2', jpgPath], { stdio: 'ignore' });
    console.log(`Rendered ${scene.file}: mp4=${fs.statSync(mp4Path).size}B jpg=${fs.statSync(jpgPath).size}B`);
  }
} finally {
  await browser.close();
  fs.rmSync(tmpDir, { recursive: true, force: true });
}
