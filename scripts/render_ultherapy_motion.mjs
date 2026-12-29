/**
 * Renders the 30fps seamless Ultherapy PRIME hardware + DeepSEE mechanism film
 * (`public/video/treatments/ultherapy-prime-ultrasound.mp4`) and matched poster
 * (`public/images/treatments/ultherapy-prime-ultrasound.jpg`).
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

const W = 1152;
const H = 864;
const FPS = 30;
const FRAMES = 180; // 6.0s seamless loop

const handpieceB64 = fs.readFileSync(path.join(ROOT, 'public', 'images', 'treatments', 'ultherapy-prime-handpiece.png')).toString('base64');
const skinDarkB64 = fs.readFileSync(path.join(ROOT, '.taste-skill', 'inspect', 'skin-dark-plate.jpg')).toString('base64');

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
const W = ${W}, H = ${H}, TAU = Math.PI * 2;
const clamp = (v, lo = 0, hi = 1) => Math.max(lo, Math.min(hi, v));

const hpImg = new Image();
hpImg.src = 'data:image/png;base64,${handpieceB64}';
const skinImg = new Image();
skinImg.src = 'data:image/jpeg;base64,${skinDarkB64}';

window.__ready = Promise.all([
  new Promise((r) => { hpImg.onload = r; }),
  new Promise((r) => { skinImg.onload = r; }),
]);

// Skin block source crop in 1152x864 dark plate: (84, 152, 984, 574)
const SKIN_SRC = { sx: 84, sy: 152, sw: 984, sh: 574 };
// Target placement on right/center stage
const STAGE = { x: 356, y: 452, w: 750, h: 378 };
// Epidermis contact Y & SMAS 4.5 mm fascia Y inside STAGE
const EPIDERMIS_Y = STAGE.y + 34; // ~486
const DERMIS_30_Y = STAGE.y + 150;
const SMAS_45_Y = STAGE.y + 278; // ~730

// Handpiece display scale (source 169x574)
const HP_H = 472;
const HP_W = Math.round(HP_H * (169 / 574)); // ~139px
// Acoustic tip center in cutout is at x=82/169 (~0.485), y=573/574
const HP_TIP_OFFSET_X = HP_W * (82 / 169);

// Precompute B-mode grayscale tissue texture tile for authentic DeepSEE ultrasound screen
const bCanvas = document.createElement('canvas');
bCanvas.width = 480; bCanvas.height = 280;
const bCtx = bCanvas.getContext('2d');
{
  const imgData = bCtx.createImageData(480, 280);
  const d = imgData.data;
  for (let y = 0; y < 280; y++) {
    const depth = y / 280; // 0..8 mm
    // Echogenicity profile matching human facial tissue on Ultherapy DeepSEE:
    // 0..0.06: bright epidermal entrance echo
    // 0.06..0.38: bright/mid speckled reticular dermis (1.5..3.0mm)
    // 0.38..0.52: darker hypoechoic subcutaneous fat with thin bright septa
    // 0.52..0.63: bright fibrous SMAS fascia band (~4.5 mm)
    // 0.63..0.85: deeper hypoechoic muscle / fascia
    // 0.85..0.95: bright periosteal / bone echo
    let base = 24;
    if (depth < 0.07) base = 185 - Math.abs(depth - 0.03) * 2600;
    else if (depth < 0.36) base = 112 - depth * 110;
    else if (depth < 0.52) base = 34 + Math.exp(-Math.pow((depth - 0.44) / 0.025, 2)) * 42;
    else if (depth < 0.62) base = 148 * Math.exp(-Math.pow((depth - 0.565) / 0.032, 2)) + 36;
    else if (depth < 0.84) base = 28;
    else base = 115 * Math.exp(-Math.pow((depth - 0.89) / 0.035, 2)) + 20;

    for (let x = 0; x < 480; x++) {
      // Pseudo-random deterministic ultrasound speckle + horizontal fiber streaks
      const h1 = Math.sin(x * 0.21 + y * 0.73) * Math.cos(x * 0.07 - y * 0.31);
      const h2 = Math.sin(x * 0.53 + y * 1.91) * 0.5;
      const streak = Math.sin(x * 0.032 + Math.sin(y * 0.14) * 1.6) * 24;
      const v = clamp((base + streak + h1 * 28 + h2 * 18) / 255, 0.04, 0.96);
      const g = Math.round(v * 240);
      const idx = (y * 480 + x) * 4;
      d[idx] = g;
      d[idx + 1] = g;
      d[idx + 2] = Math.min(255, g + 4);
      d[idx + 3] = 255;
    }
  }
  bCtx.putImageData(imgData, 0, 0);
}

function drawDeepSeeHud(p, focusNorm, activeTcps, totalTcps) {
  const bx = 42, by = 68, bw = 278, bh = 740;
  // Matte dark console housing
  ctx.save();
  ctx.fillStyle = '#1B1816';
  ctx.strokeStyle = 'rgba(234,215,197,0.16)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.roundRect(bx, by, bw, bh, 8);
  ctx.fill();
  ctx.stroke();

  // Top header bar (Merz / DeepSEE pill)
  ctx.fillStyle = '#25211E';
  ctx.fillRect(bx + 14, by + 16, bw - 28, 36);
  ctx.fillStyle = '#C99A3B';
  ctx.beginPath();
  ctx.roundRect(bx + 22, by + 22, 86, 24, 4);
  ctx.fill();
  ctx.font = '600 13px "Plus Jakarta Sans", sans-serif';
  ctx.fillStyle = '#14110F';
  ctx.fillText('DeepSEE', bx + 36, by + 39);

  ctx.font = '500 13px "Plus Jakarta Sans", sans-serif';
  ctx.fillStyle = '#E6DCD2';
  ctx.fillText('PRIME LIVE', bx + 122, by + 39);

  // Live B-mode ultrasound screen viewport
  const ux = bx + 48, uy = by + 74, uw = bw - 64, uh = 290;
  ctx.save();
  ctx.beginPath();
  ctx.roundRect(ux, uy, uw, uh, 4);
  ctx.clip();

  // Scroll subtle B-mode texture horizontally synced with handpiece glide
  const shift = Math.round(60 + 55 * Math.sin(p * TAU));
  ctx.drawImage(bCanvas, shift, 0, 260, 280, ux, uy, uw, uh);

  // Live vertical scan sweep beam across echogram
  const sweepX = ux + (0.5 + 0.42 * Math.sin(p * TAU)) * uw;
  const swGrad = ctx.createLinearGradient(sweepX - 28, 0, sweepX + 28, 0);
  swGrad.addColorStop(0, 'rgba(74,123,167,0)');
  swGrad.addColorStop(0.5, 'rgba(130,185,225,0.22)');
  swGrad.addColorStop(1, 'rgba(74,123,167,0)');
  ctx.fillStyle = swGrad;
  ctx.fillRect(sweepX - 28, uy, 56, uh);

  // Horizontal 4.5 mm targeting focal line + TCP ticks along the SMAS layer (depth 4.5/8 = 56.25%)
  const targetY = uy + uh * 0.5625;
  ctx.strokeStyle = '#6EE7B7';
  ctx.lineWidth = 2;
  ctx.setLineDash([7, 4]);
  ctx.beginPath(); ctx.moveTo(ux, targetY); ctx.lineTo(ux + uw, targetY); ctx.stroke();
  ctx.setLineDash([]);

  // Pulsing focal tick dots on the live ultrasound line
  for (let i = 0; i < totalTcps; i++) {
    const tx = ux + 20 + (i / (totalTcps - 1)) * (uw - 40);
    const active = i < activeTcps;
    ctx.fillStyle = active ? '#E8C58E' : 'rgba(110,231,183,0.35)';
    ctx.beginPath();
    ctx.arc(tx, targetY, active ? 3.2 : 1.6, 0, TAU);
    ctx.fill();
  }
  ctx.restore();

  // Screen frame outline
  ctx.strokeStyle = 'rgba(255,255,255,0.16)';
  ctx.lineWidth = 1;
  ctx.beginPath(); ctx.roundRect(ux, uy, uw, uh, 4); ctx.stroke();

  // Left millimeter scale ticks (0, 1.5, 3.0, 4.5, 8 mm)
  const ticks = [
    { mm: '0', f: 0.04, hi: false },
    { mm: '1.5', f: 0.19, hi: false },
    { mm: '3.0', f: 0.375, hi: false },
    { mm: '4.5', f: 0.5625, hi: true },
    { mm: '8.0', f: 0.94, hi: false },
  ];
  ctx.font = '600 12px "Plus Jakarta Sans", sans-serif';
  ticks.forEach((t) => {
    const ty = uy + uh * t.f;
    ctx.strokeStyle = t.hi ? '#6EE7B7' : 'rgba(234,215,197,0.35)';
    ctx.beginPath(); ctx.moveTo(ux - 7, ty); ctx.lineTo(ux, ty); ctx.stroke();
    ctx.fillStyle = t.hi ? '#6EE7B7' : 'rgba(234,215,197,0.65)';
    ctx.fillText(t.mm, bx + 12, ty + 4);
  });

  // Active transducer card (DS 4-4.5)
  const cy = uy + uh + 26;
  ctx.fillStyle = '#F5F2EE';
  ctx.beginPath(); ctx.roundRect(bx + 16, cy, bw - 32, 68, 5); ctx.fill();
  // 3 Steel Blue dots matching real DS 4-4.5 cartridge
  for (let i = 0; i < 3; i++) {
    ctx.fillStyle = '#4A7BA7';
    ctx.beginPath(); ctx.arc(bx + 36 + i * 13, cy + 23, 4.2, 0, TAU); ctx.fill();
  }
  ctx.font = '700 17px "Plus Jakarta Sans", sans-serif';
  ctx.fillStyle = '#1B1816';
  ctx.fillText('DS 4-4.5', bx + 84, cy + 29);
  ctx.font = '500 13px "Plus Jakarta Sans", sans-serif';
  ctx.fillStyle = '#59504A';
  ctx.fillText('4 MHz · SMAS Fascia · 4.5 mm', bx + 32, cy + 52);

  // Stacked inactive transducers (DS 7-3.0, DS 10-1.5)
  const others = [
    { name: 'DS 7-3.0', sub: '7 MHz · Deep Dermis · 3.0 mm', col: '#4E8C6F', y: cy + 80 },
    { name: 'DS 10-1.5', sub: '10 MHz · Upper Dermis · 1.5 mm', col: '#D4883A', y: cy + 142 },
  ];
  others.forEach((o) => {
    ctx.fillStyle = '#25211E';
    ctx.beginPath(); ctx.roundRect(bx + 16, o.y, bw - 32, 52, 5); ctx.fill();
    for (let i = 0; i < 3; i++) {
      ctx.fillStyle = o.col;
      ctx.beginPath(); ctx.arc(bx + 34 + i * 11, o.y + 20, 3.5, 0, TAU); ctx.fill();
    }
    ctx.font = '600 14px "Plus Jakarta Sans", sans-serif';
    ctx.fillStyle = '#EAE3DA';
    ctx.fillText(o.name, bx + 74, o.y + 24);
    ctx.font = '400 12px "Plus Jakarta Sans", sans-serif';
    ctx.fillStyle = 'rgba(234,215,197,0.6)';
    ctx.fillText(o.sub, bx + 30, o.y + 42);
  });

  // Bottom console telemetry bar (Energy / Length / Line Delivery Counter)
  const ty = cy + 214;
  ctx.fillStyle = '#25211E';
  ctx.beginPath(); ctx.roundRect(bx + 16, ty, bw - 32, 114, 5); ctx.fill();
  ctx.font = '500 12px "Plus Jakarta Sans", sans-serif';
  ctx.fillStyle = 'rgba(234,215,197,0.6)';
  ctx.fillText('LINE DELIVERY', bx + 30, ty + 24);
  ctx.fillText('ENERGY', bx + 166, ty + 24);
  ctx.font = '700 24px "Plus Jakarta Sans", sans-serif';
  ctx.fillStyle = '#F5F2EE';
  const countStr = String(activeTcps).padStart(2, '0') + ' / ' + String(totalTcps);
  ctx.fillText(countStr, bx + 30, ty + 54);
  ctx.fillText('0.90 J', bx + 166, ty + 54);

  // Progress meter bar
  ctx.fillStyle = 'rgba(255,255,255,0.1)';
  ctx.fillRect(bx + 30, ty + 72, bw - 60, 6);
  ctx.fillStyle = '#4A7BA7';
  ctx.fillRect(bx + 30, ty + 72, ((bw - 60) * activeTcps) / totalTcps, 6);

  ctx.font = '400 12px "Plus Jakarta Sans", sans-serif';
  ctx.fillStyle = 'rgba(234,215,197,0.68)';
  ctx.fillText('Length 25 mm · Epidermis intact', bx + 30, ty + 98);

  // Connecting thin beam guide from HUD focal line to tissue SMAS plane
  ctx.strokeStyle = 'rgba(110,231,183,0.22)';
  ctx.lineWidth = 1;
  ctx.setLineDash([4, 6]);
  ctx.beginPath();
  ctx.moveTo(bx + bw, targetY);
  ctx.lineTo(STAGE.x + 28, SMAS_45_Y);
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.restore();
}

window.renderFramePng = (p) => {
  ctx.fillStyle = '#14110F';
  ctx.fillRect(0, 0, W, H);

  // Subtle architectural grid
  ctx.save();
  ctx.strokeStyle = 'rgba(234,215,197,0.045)';
  ctx.lineWidth = 1;
  for (let x = 356; x < W - 40; x += 120) {
    ctx.beginPath(); ctx.moveTo(x, 36); ctx.lineTo(x, H - 36); ctx.stroke();
  }
  for (let y = 120; y < H - 40; y += 140) {
    ctx.beginPath(); ctx.moveTo(340, y); ctx.lineTo(W - 36, y); ctx.stroke();
  }
  ctx.restore();

  // Handpiece glides left-to-right smoothly over center of skin block (periodic cos loop)
  // Pass from left (-145) to right (+145) and smoothly return
  const glide = -Math.cos(p * TAU); // -1 at p=0 -> +1 at p=0.5 -> -1 at p=1
  const centerX = STAGE.x + STAGE.w * 0.5;
  const hpCenterX = centerX + glide * 165;

  // Draw engraved anatomical skin cross-section plate
  ctx.save();
  ctx.drawImage(
    skinImg,
    SKIN_SRC.sx, SKIN_SRC.sy, SKIN_SRC.sw, SKIN_SRC.sh,
    STAGE.x, STAGE.y, STAGE.w, STAGE.h
  );
  // Crisp outer edge fade on skin block
  ctx.strokeStyle = 'rgba(218,197,174,0.22)';
  ctx.lineWidth = 1;
  ctx.strokeRect(STAGE.x, STAGE.y, STAGE.w, STAGE.h);
  ctx.restore();

  // Acoustic tissue plane highlight along SMAS (4.5 mm)
  ctx.save();
  ctx.fillStyle = 'rgba(74,123,167,0.09)';
  ctx.fillRect(STAGE.x + 12, SMAS_45_Y - 12, STAGE.w - 24, 24);
  ctx.strokeStyle = 'rgba(232,197,142,0.25)';
  ctx.lineWidth = 1;
  ctx.beginPath(); ctx.moveTo(STAGE.x + 18, SMAS_45_Y); ctx.lineTo(STAGE.x + STAGE.w - 18, SMAS_45_Y); ctx.stroke();
  ctx.restore();

  // Microfocused ultrasound cone + DeepSEE sector underneath cartridge acoustic window
  ctx.save();
  // Soft DeepSEE wide imaging cone
  const deepGrad = ctx.createLinearGradient(0, EPIDERMIS_Y, 0, SMAS_45_Y + 46);
  deepGrad.addColorStop(0, 'rgba(74,123,167,0.20)');
  deepGrad.addColorStop(0.7, 'rgba(232,197,142,0.16)');
  deepGrad.addColorStop(1, 'rgba(74,123,167,0.02)');
  ctx.fillStyle = deepGrad;
  ctx.beginPath();
  ctx.moveTo(hpCenterX - 30, EPIDERMIS_Y);
  ctx.lineTo(hpCenterX + 30, EPIDERMIS_Y);
  ctx.lineTo(hpCenterX + 86, SMAS_45_Y + 46);
  ctx.lineTo(hpCenterX - 86, SMAS_45_Y + 46);
  ctx.closePath();
  ctx.fill();

  // Tapered focused acoustic beam converging on SMAS focal point
  const focusGrad = ctx.createLinearGradient(0, EPIDERMIS_Y, 0, SMAS_45_Y);
  focusGrad.addColorStop(0, 'rgba(245,232,212,0.18)');
  focusGrad.addColorStop(0.85, 'rgba(232,197,142,0.48)');
  focusGrad.addColorStop(1, 'rgba(255,244,218,0.85)');
  ctx.fillStyle = focusGrad;
  ctx.beginPath();
  ctx.moveTo(hpCenterX - 24, EPIDERMIS_Y);
  ctx.lineTo(hpCenterX + 24, EPIDERMIS_Y);
  ctx.lineTo(hpCenterX + 4, SMAS_45_Y);
  ctx.lineTo(hpCenterX - 4, SMAS_45_Y);
  ctx.closePath();
  ctx.fill();

  // Moving ultrasound wave arcs descending through dermis
  for (let a = 0; a < 4; a++) {
    const frac = ((p * 3 + a * 0.25) % 1);
    const wy = EPIDERMIS_Y + frac * (SMAS_45_Y - EPIDERMIS_Y);
    const hw = 24 * (1 - frac * 0.78);
    ctx.strokeStyle = 'rgba(232,197,142,' + (0.45 * (1 - frac)) + ')';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(hpCenterX - hw, wy);
    ctx.quadraticCurveTo(hpCenterX, wy + 7, hpCenterX + hw, wy);
    ctx.stroke();
  }
  ctx.restore();

  // Sequential 11 Thermal Coagulation Points (TCPs) along 25 mm SMAS focal line
  const totalTcps = 11;
  let activeCount = 0;
  for (let i = 0; i < totalTcps; i++) {
    const norm = i / (totalTcps - 1); // 0..1
    const tx = centerX - 165 + norm * 330;
    const dist = Math.abs(hpCenterX - tx);
    // Point activates cleanly as beam reaches it during pass, stays softly illuminated during cycle
    const fired = p <= 0.56 ? (hpCenterX >= tx - 14) : (p < 0.88);
    const fade = p >= 0.82 ? clamp(1 - (p - 0.82) / 0.16) : 1;
    const pulse = Math.exp(-Math.pow(dist / 24, 2));
    if (fired) activeCount++;

    ctx.save();
    if (fired && fade > 0.02) {
      const glowR = (11 + pulse * 10) * fade;
      const g = ctx.createRadialGradient(tx, SMAS_45_Y, 1, tx, SMAS_45_Y, glowR * 1.4);
      g.addColorStop(0, 'rgba(255,244,218,' + (0.95 * fade) + ')');
      g.addColorStop(0.45, 'rgba(232,197,142,' + (0.55 * fade) + ')');
      g.addColorStop(1, 'rgba(232,197,142,0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.ellipse(tx, SMAS_45_Y, glowR * 1.35, glowR * 0.95, 0, 0, TAU);
      ctx.fill();

      // Core thermal lesion point (ellipsoidal 60-70°C TCP)
      ctx.fillStyle = 'rgba(255,248,232,' + (0.95 * fade) + ')';
      ctx.beginPath();
      ctx.ellipse(tx, SMAS_45_Y, 4.2 + pulse * 1.8, 3.0 + pulse * 1.2, 0, 0, TAU);
      ctx.fill();
    } else {
      ctx.fillStyle = 'rgba(218,197,174,0.22)';
      ctx.beginPath();
      ctx.arc(tx, SMAS_45_Y, 2.2, 0, TAU);
      ctx.fill();
    }
    ctx.restore();
  }

  // Draw the REAL Ultherapy PRIME handpiece + snap-in DS cartridge resting on epidermis
  const hpX = hpCenterX - HP_TIP_OFFSET_X;
  const hpY = EPIDERMIS_Y - HP_H + 3;
  ctx.save();
  ctx.drawImage(hpImg, hpX, hpY, HP_W, HP_H);

  // Illuminate the 3 cartridge status LED dots in Steel Blue (#4A7BA7) matching DS 4-4.5!
  const scale = HP_H / 574;
  const dots = [
    [97 * scale, 553 * scale],
    [106 * scale, 552 * scale],
    [115 * scale, 551 * scale],
  ];
  dots.forEach(([dx, dy]) => {
    ctx.fillStyle = '#4A7BA7';
    ctx.beginPath();
    ctx.arc(hpX + dx, hpY + dy, 2.7, 0, TAU);
    ctx.fill();
    ctx.fillStyle = 'rgba(130,195,245,0.85)';
    ctx.beginPath();
    ctx.arc(hpX + dx - 0.5, hpY + dy - 0.5, 1.1, 0, TAU);
    ctx.fill();
  });
  ctx.restore();

  // Subtle depth labels in open dark margin cleanly outside cross-section hatching
  ctx.save();
  ctx.font = '500 13px "Plus Jakarta Sans", sans-serif';
  ctx.fillStyle = 'rgba(234,215,197,0.78)';
  ctx.fillText('Epidermis intact', STAGE.x + STAGE.w - 118, EPIDERMIS_Y - 14);
  ctx.fillStyle = '#E8C58E';
  ctx.fillText('4.5 mm · SMAS Fibromuscular Layer (60–70 °C TCPs)', STAGE.x + 12, STAGE.y + STAGE.h + 22);
  ctx.restore();

  // Draw synchronized live DeepSEE console monitor panel on left
  drawDeepSeeHud(p, 0.5625, Math.min(totalTcps, activeCount), totalTcps);

  return c.toDataURL('image/png').slice(22);
};
</script>
</body>
</html>`;

const vidOut = path.join(ROOT, 'public', 'video', 'treatments');
const imgOut = path.join(ROOT, 'public', 'images', 'treatments');
fs.mkdirSync(vidOut, { recursive: true });
fs.mkdirSync(imgOut, { recursive: true });

const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'bome-ultherapy-motion-'));
const htmlPath = path.join(tmpDir, 'stage.html');
fs.writeFileSync(htmlPath, HTML.replaceAll('"Plus Jakarta Sans", sans-serif', '"Segoe UI", system-ui, sans-serif'), 'utf8');

const browser = await Browser.launch({ width: W, height: H });
try {
  const page = await browser.newPage({ width: W, height: H, dsf: 1 });
  await page.goto(pathToFileURL(htmlPath).href, { settleMs: 250 });
  await page.eval('window.__ready');

  const mp4Path = path.join(vidOut, 'ultherapy-prime-ultrasound.mp4');
  const jpgPath = path.join(imgOut, 'ultherapy-prime-ultrasound.jpg');
  const posterPng = path.join(tmpDir, 'poster.png');

  const ff = spawn(FFMPEG, [
    '-y', '-f', 'image2pipe', '-vcodec', 'png', '-framerate', String(FPS), '-i', '-',
    '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '18', '-preset', 'medium',
    '-an', '-movflags', '+faststart', mp4Path,
  ], { stdio: ['pipe', 'ignore', 'pipe'] });

  let ffErr = '';
  ff.stderr.on('data', (d) => { ffErr += d.toString().slice(-300); });
  const ffDone = new Promise((resolve, reject) => {
    ff.on('close', (code) => (code === 0 ? resolve() : reject(new Error(`ffmpeg exit ${code}: ${ffErr}`))));
  });

  for (let f = 0; f < FRAMES; f++) {
    const p = f / FRAMES;
    const b64 = await page.eval((param) => window.renderFramePng(param), p);
    const buf = Buffer.from(b64, 'base64');
    if (f === 68) fs.writeFileSync(posterPng, buf);
    if (f === 0 || f === 68 || f === 120) {
      fs.writeFileSync(path.join(ROOT, '.taste-skill', 'inspect', `ultherapy-motion-f${f}.png`), buf);
    }
    if (!ff.stdin.write(buf)) {
      await new Promise((r) => ff.stdin.once('drain', r));
    }
  }
  ff.stdin.end();
  await ffDone;

  execFileSync(FFMPEG, ['-y', '-i', posterPng, '-q:v', '2', jpgPath], { stdio: 'ignore' });
  console.log(`Rendered Ultherapy PRIME hardware motion: mp4=${fs.statSync(mp4Path).size}B jpg=${fs.statSync(jpgPath).size}B`);
} finally {
  await browser.close();
  fs.rmSync(tmpDir, { recursive: true, force: true });
}
