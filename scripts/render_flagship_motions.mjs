/**
 * Renders 3 selective flagship mechanism motion films (`thermage-flx-rf.mp4`, `bbl-hero-light.mp4`,
 * `emface-hifes.mp4`) and matched posters into `public/video/treatments/` and `public/images/treatments/`.
 * Uses real hardware cutouts (`thermage-flx-handpiece.png`, `bbl-hero-handpiece.png`) and engraved
 * dark anatomical plates (`emface-anatomy-dark.jpg`, `skin-dark-plate.jpg` or inverted fallback).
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

const darkPlatePath = path.join(ROOT, '.taste-skill', 'inspect', 'skin-dark-plate.jpg');
const lightPlatePath = path.join(ROOT, 'public', 'images', 'treatments', 'ultherapy-prime-anatomy.jpg');
const hasDarkPlate = fs.existsSync(darkPlatePath);
const skinPlateB64 = fs.readFileSync(hasDarkPlate ? darkPlatePath : lightPlatePath).toString('base64');

const thermageHpB64 = fs.readFileSync(path.join(ROOT, 'public', 'images', 'treatments', 'thermage-flx-handpiece.png')).toString('base64');
const bblHpB64 = fs.readFileSync(path.join(ROOT, 'public', 'images', 'treatments', 'bbl-hero-handpiece.png')).toString('base64');
const emfaceAnatomyB64 = fs.readFileSync(path.join(ROOT, 'public', 'images', 'treatments', 'emface-anatomy-dark.jpg')).toString('base64');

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

const HAS_DARK_PLATE = ${hasDarkPlate};

const loadImg = (src) => new Promise((resolve, reject) => {
  const im = new Image();
  im.onload = () => resolve(im);
  im.onerror = reject;
  im.src = src;
});

let skinImg, thermageHp, bblHp, emfaceImg;

window.__ready = Promise.all([
  loadImg('data:image/jpeg;base64,${skinPlateB64}'),
  loadImg('data:image/png;base64,${thermageHpB64}'),
  loadImg('data:image/png;base64,${bblHpB64}'),
  loadImg('data:image/jpeg;base64,${emfaceAnatomyB64}'),
]).then(([rawSkin, tHp, bHp, eIm]) => {
  if (HAS_DARK_PLATE) {
    skinImg = rawSkin;
  } else {
    // Fallback: derive dark obsidian copperplate from tracked light anatomy illustration.
    const tmp = document.createElement('canvas');
    tmp.width = rawSkin.width; tmp.height = rawSkin.height;
    const tx = tmp.getContext('2d');
    tx.drawImage(rawSkin, 0, 0);
    const id = tx.getImageData(0, 0, tmp.width, tmp.height);
    const d = id.data;
    for (let i = 0; i < d.length; i += 4) {
      const lum = (0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2]) / 255;
      const ink = clamp((0.88 - lum) / 0.72);
      d[i] = Math.round(20 + ink * 212);
      d[i + 1] = Math.round(17 + ink * 190);
      d[i + 2] = Math.round(15 + ink * 165);
    }
    tx.putImageData(id, 0, 0);
    skinImg = tmp;
  }
  thermageHp = tHp;
  bblHp = bHp;
  emfaceImg = eIm;
  return true;
});

const SKIN_SRC = { sx: 84, sy: 152, sw: 984, sh: 574 };
const STAGE = { x: 356, y: 452, w: 750, h: 378 };
const EPIDERMIS_Y = STAGE.y + 34; // 486

function drawGrid() {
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
}

function drawSkinPlate() {
  ctx.save();
  ctx.drawImage(skinImg, SKIN_SRC.sx, SKIN_SRC.sy, SKIN_SRC.sw, SKIN_SRC.sh, STAGE.x, STAGE.y, STAGE.w, STAGE.h);
  ctx.strokeStyle = 'rgba(218,197,174,0.22)';
  ctx.lineWidth = 1;
  ctx.strokeRect(STAGE.x, STAGE.y, STAGE.w, STAGE.h);
  ctx.restore();
}

function drawHudFrame(badgeText, badgeBg, titleText) {
  const bx = 42, by = 68, bw = 278, bh = 740;
  ctx.save();
  ctx.fillStyle = '#1B1816';
  ctx.strokeStyle = 'rgba(234,215,197,0.16)';
  ctx.lineWidth = 1.5;
  ctx.beginPath(); ctx.roundRect(bx, by, bw, bh, 8); ctx.fill(); ctx.stroke();

  ctx.fillStyle = '#25211E';
  ctx.fillRect(bx + 14, by + 16, bw - 28, 36);
  ctx.fillStyle = badgeBg;
  ctx.beginPath(); ctx.roundRect(bx + 22, by + 22, 96, 24, 4); ctx.fill();
  ctx.font = '700 12.5px "Segoe UI", system-ui, sans-serif';
  ctx.fillStyle = '#14110F';
  ctx.fillText(badgeText, bx + 32, by + 39);

  ctx.font = '600 13px "Segoe UI", system-ui, sans-serif';
  ctx.fillStyle = '#EAE3DA';
  ctx.fillText(titleText, bx + 128, by + 39);
  ctx.restore();
  return { bx, by, bw, bh };
}

function drawTelemetryCard(bx, bw, y, h, leftLabel, rightLabel, leftVal, rightVal, progress, barColor, footText, rightX = 166, valSize = 20) {
  ctx.save();
  ctx.fillStyle = '#25211E';
  ctx.strokeStyle = 'rgba(255,255,255,0.06)';
  ctx.lineWidth = 1;
  ctx.beginPath(); ctx.roundRect(bx + 16, y, bw - 32, h, 5); ctx.fill(); ctx.stroke();

  ctx.font = '600 11.5px "Segoe UI", system-ui, sans-serif';
  ctx.fillStyle = 'rgba(234,215,197,0.62)';
  ctx.fillText(leftLabel, bx + 28, y + 26);
  ctx.fillText(rightLabel, bx + rightX, y + 26);

  ctx.font = '700 ' + valSize + 'px "Segoe UI", system-ui, sans-serif';
  ctx.fillStyle = '#F5F2EE';
  ctx.fillText(leftVal, bx + 28, y + 58);
  ctx.fillText(rightVal, bx + rightX, y + 58);

  ctx.fillStyle = 'rgba(255,255,255,0.1)';
  ctx.fillRect(bx + 28, y + 76, bw - 56, 7);
  ctx.fillStyle = barColor;
  ctx.fillRect(bx + 28, y + 76, Math.max(8, (bw - 56) * clamp(progress)), 7);

  ctx.font = '500 12px "Segoe UI", system-ui, sans-serif';
  ctx.fillStyle = 'rgba(234,215,197,0.72)';
  ctx.fillText(footText, bx + 28, y + 104);
  ctx.restore();
}

// =========================================================================
// SCENE 1: THERMAGE FLX (Real Handpiece + Volumetric RF + Cryogen Cooling)
// =========================================================================
function drawThermage(p) {
  ctx.fillStyle = '#14110F';
  ctx.fillRect(0, 0, W, H);
  drawGrid();
  drawSkinPlate();

  // Seamless periodic cycle: cryogen burst before & after, RF heat peak at p=0.5
  const heat = 0.5 - 0.5 * Math.cos(p * TAU);
  const cool = 0.45 + 0.55 * (0.5 + 0.5 * Math.cos(p * TAU));
  const microVib = Math.sin(p * TAU * 18) * 1.15 * heat; // Subtle FLX comfort vibration
  const cx = STAGE.x + STAGE.w * 0.5;
  const dermisTop = EPIDERMIS_Y + 24;
  const dermisBot = STAGE.y + 248;

  // Volumetric monopolar RF dermal heating field (uniform bulk column, distinct from discrete HIFU dots)
  ctx.save();
  const rfGrad = ctx.createRadialGradient(cx, (dermisTop + dermisBot) * 0.5, 22, cx, (dermisTop + dermisBot) * 0.5, 232);
  rfGrad.addColorStop(0, 'rgba(222,148,88,' + (0.54 * heat + 0.08) + ')');
  rfGrad.addColorStop(0.52, 'rgba(182,114,68,' + (0.34 * heat + 0.04) + ')');
  rfGrad.addColorStop(1, 'rgba(182,114,68,0)');
  ctx.fillStyle = rfGrad;
  ctx.beginPath();
  ctx.roundRect(cx - 210, dermisTop, 420, dermisBot - dermisTop, 20);
  ctx.fill();

  // Volumetric current distribution arcs descending through reticular dermis
  for (let i = 0; i < 4; i++) {
    const ry = dermisTop + 32 + i * 38;
    const hw = 152 - i * 14;
    ctx.strokeStyle = 'rgba(242,190,136,' + (0.2 + 0.52 * heat) + ')';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(cx - hw, ry);
    ctx.quadraticCurveTo(cx, ry + 15 * Math.sin(p * TAU + i * 0.8), cx + hw, ry);
    ctx.stroke();
  }

  // Faint downward field guides beneath the golden Kapton tip
  for (let i = -3; i <= 3; i++) {
    const ox = cx + i * 16;
    ctx.strokeStyle = 'rgba(232,197,142,' + (0.08 + 0.16 * heat) + ')';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(ox, EPIDERMIS_Y + 4);
    ctx.quadraticCurveTo(ox + i * 12, EPIDERMIS_Y + 90, ox + i * 24, dermisBot - 18);
    ctx.stroke();
  }

  // Cryogen epidermal cooling protection band across contact interface
  const coolGrad = ctx.createLinearGradient(0, EPIDERMIS_Y - 10, 0, EPIDERMIS_Y + 30);
  coolGrad.addColorStop(0, 'rgba(116,184,196,' + (0.64 * cool) + ')');
  coolGrad.addColorStop(1, 'rgba(116,184,196,0)');
  ctx.fillStyle = coolGrad;
  ctx.fillRect(cx - 118, EPIDERMIS_Y - 8, 236, 36);

  ctx.strokeStyle = 'rgba(156,220,232,' + (0.45 + 0.45 * cool) + ')';
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(cx - 98, EPIDERMIS_Y + 2); ctx.lineTo(cx + 98, EPIDERMIS_Y + 2); ctx.stroke();

  // Gentle side cryogen vapor plumes drifting horizontally outward
  for (let side of [-1, 1]) {
    const plumeX = cx + side * (56 + ((p * 2) % 1) * 44);
    const plumeA = (1 - ((p * 2) % 1)) * 0.28 * cool;
    const pGrad = ctx.createRadialGradient(plumeX, EPIDERMIS_Y - 4, 2, plumeX, EPIDERMIS_Y - 4, 28);
    pGrad.addColorStop(0, 'rgba(164,224,234,' + plumeA + ')');
    pGrad.addColorStop(1, 'rgba(164,224,234,0)');
    ctx.fillStyle = pGrad;
    ctx.beginPath(); ctx.arc(plumeX, EPIDERMIS_Y - 4, 28, 0, TAU); ctx.fill();
  }
  ctx.restore();

  // Composite REAL Thermage FLX handpiece cutout (source 220x1144, tip center x=109.5, bottom=1144)
  // Scale to display height ~486px -> reaches neatly from top margin (y=0) flush to EPIDERMIS_Y (486)
  ctx.save();
  const hpH = 540;
  const hpW = Math.round(hpH * (thermageHp.width / thermageHp.height)); // ~104px
  const hpX = cx - hpW * (109.5 / 220) + microVib;
  const hpY = EPIDERMIS_Y - hpH + 2; // Flat amber Kapton membrane sits flush on EPIDERMIS_Y
  // Subtle grounding glow behind Total Tip 4.0 during RF pulse
  const tipHalo = ctx.createRadialGradient(cx, EPIDERMIS_Y - 12, 8, cx, EPIDERMIS_Y - 12, 92);
  tipHalo.addColorStop(0, 'rgba(224,158,104,' + (0.28 * heat) + ')');
  tipHalo.addColorStop(1, 'rgba(20,17,15,0)');
  ctx.fillStyle = tipHalo;
  ctx.beginPath(); ctx.arc(cx, EPIDERMIS_Y - 12, 92, 0, TAU); ctx.fill();

  ctx.drawImage(thermageHp, hpX, hpY, hpW, hpH);
  // Subtle top vignette so cable melts softly into top obsidian border
  const topFade = ctx.createLinearGradient(0, 0, 0, 56);
  topFade.addColorStop(0, 'rgba(20,17,15,0.92)');
  topFade.addColorStop(1, 'rgba(20,17,15,0)');
  ctx.fillStyle = topFade;
  ctx.fillRect(cx - 40, 0, 80, 56);
  ctx.restore();

  // Crisp anatomical captions outside skin block
  ctx.save();
  ctx.font = '600 13.5px "Segoe UI", system-ui, sans-serif';
  ctx.fillStyle = '#92D6E2';
  ctx.fillText('Cryogen epidermal cooling', STAGE.x + 12, STAGE.y - 12);
  ctx.fillStyle = '#E8C58E';
  ctx.fillText('Volumetric monopolar RF · 1.5–4.3 mm dermal field', STAGE.x + 12, STAGE.y + STAGE.h + 23);
  ctx.restore();

  // Left HUD Panel (completely filled top-to-bottom)
  const { bx, by, bw } = drawHudFrame('AccuREP', '#74B8C4', 'THERMAGE FLX');
  const ux = bx + 20, uy = by + 76, uw = bw - 40, uh = 240;
  ctx.save();
  ctx.fillStyle = '#14110F';
  ctx.strokeStyle = 'rgba(255,255,255,0.12)';
  ctx.beginPath(); ctx.roundRect(ux, uy, uw, uh, 5); ctx.fill(); ctx.stroke();

  ctx.font = '600 12px "Segoe UI", system-ui, sans-serif';
  ctx.fillStyle = '#92D6E2';
  ctx.fillText('EPIDERMAL COOLING', ux + 16, uy + 26);
  ctx.fillStyle = 'rgba(116,184,196,0.22)';
  ctx.fillRect(ux + 16, uy + 36, uw - 32, 13);
  ctx.fillStyle = '#74B8C4';
  ctx.fillRect(ux + 16, uy + 36, (uw - 32) * cool, 13);

  ctx.fillStyle = '#E8C58E';
  ctx.fillText('DERMAL RF HEATING', ux + 16, uy + 76);
  ctx.fillStyle = 'rgba(218,144,88,0.2)';
  ctx.fillRect(ux + 16, uy + 86, uw - 32, 74);
  ctx.fillStyle = 'rgba(218,144,88,' + (0.28 + 0.64 * heat) + ')';
  ctx.fillRect(ux + 16, uy + 86, (uw - 32) * (0.22 + 0.78 * heat), 74);

  // Inner reference lines for 1.5–4.3 mm field
  ctx.font = '500 11.5px "Segoe UI", system-ui, sans-serif';
  ctx.fillStyle = 'rgba(245,242,238,0.82)';
  ctx.fillText('Uniform bulk field', ux + 26, uy + 128);

  ctx.fillStyle = 'rgba(234,215,197,0.68)';
  ctx.fillText('AccuREP™ IMPEDANCE WAVEFORM', ux + 16, uy + 188);
  ctx.strokeStyle = '#74B8C4';
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  for (let x = 0; x <= uw - 32; x += 3) {
    const yy = uy + 214 + Math.sin(x * 0.085 - p * TAU * 2) * (4 + 7 * heat);
    if (x === 0) ctx.moveTo(ux + 16 + x, yy); else ctx.lineTo(ux + 16 + x, yy);
  }
  ctx.stroke();

  // 3 compact tip cards filling middle band cleanly
  const cards = [
    { name: 'Total Tip 4.0', sub: 'Face bulk field · 4.0 cm²', col: '#2B707D', active: true, y: 404 },
    { name: 'Eye Tip 0.25', sub: 'Periorbital shallow · 0.25 cm²', col: '#5EA4B2', active: false, y: 482 },
    { name: 'Pulse Phase', sub: heat > 0.48 ? 'Delivering calibrated RF' : 'Pre/post cryogen burst', col: '#D4883A', active: false, y: 560 },
  ];
  cards.forEach((cd) => {
    ctx.fillStyle = cd.active ? '#F5F2EE' : '#25211E';
    ctx.beginPath(); ctx.roundRect(bx + 18, cd.y, bw - 36, 66, 5); ctx.fill();
    ctx.fillStyle = cd.col;
    ctx.fillRect(bx + 30, cd.y + 15, 11, 11);
    ctx.font = '700 15px "Segoe UI", system-ui, sans-serif';
    ctx.fillStyle = cd.active ? '#1B1816' : '#EAE3DA';
    ctx.fillText(cd.name, bx + 49, cd.y + 26);
    ctx.font = '500 12.5px "Segoe UI", system-ui, sans-serif';
    ctx.fillStyle = cd.active ? '#59504A' : 'rgba(234,215,197,0.7)';
    ctx.fillText(cd.sub, bx + 30, cd.y + 49);
  });
  ctx.restore();

  // Bottom telemetry card (fills y=654..790 cleanly)
  const repVal = (120 + Math.round(heat * 28)) + ' Ω';
  drawTelemetryCard(bx, bw, 652, 134, 'FOOTPRINT', 'IMPEDANCE', '4.0 cm²', repVal, 0.25 + 0.72 * heat, '#74B8C4', 'Feedback: AccuREP™ · Skin cooled');
}

// =========================================================================
// SCENE 2: BBL HERO (Real Sciton Handpiece + Spectral Filters + Sapphire)
// =========================================================================
function drawBblHero(p) {
  ctx.fillStyle = '#14110F';
  ctx.fillRect(0, 0, W, H);
  drawGrid();
  drawSkinPlate();

  // Glide gently across center-left/center so angled grip stays safely inside frame (x <= 1120)
  const glide = -Math.cos(p * TAU);
  const cx = STAGE.x + 295 + glide * 115;
  const isVascular = p >= 0.5;
  const pulse = 0.5 + 0.5 * Math.sin(p * TAU * 4);
  const filterColor = isVascular ? '#D97B6C' : '#E0A95C';

  // Chromophores inside skin block
  ctx.save();
  // Epidermal melanin foci
  for (let i = -3; i <= 3; i++) {
    const mx = STAGE.x + STAGE.w * 0.5 + i * 74;
    const my = EPIDERMIS_Y + 24 + (i % 2) * 8;
    const near = Math.exp(-Math.pow((mx - cx) / 100, 2));
    const glow = isVascular ? 0.14 : (0.34 + 0.66 * near * pulse);
    ctx.fillStyle = 'rgba(224,169,92,' + glow + ')';
    ctx.beginPath(); ctx.ellipse(mx, my, 12.5, 7, 0, 0, TAU); ctx.fill();
  }
  // Upper-dermal micro-vessels
  for (let i = -2; i <= 2; i++) {
    const vx = STAGE.x + STAGE.w * 0.5 + i * 98;
    const vy = EPIDERMIS_Y + 98;
    const near = Math.exp(-Math.pow((vx - cx) / 115, 2));
    const glow = isVascular ? (0.35 + 0.65 * near * pulse) : 0.18;
    ctx.strokeStyle = 'rgba(217,123,108,' + glow + ')';
    ctx.lineWidth = 2.8;
    ctx.beginPath();
    ctx.moveTo(vx - 28, vy);
    ctx.bezierCurveTo(vx - 8, vy - 12, vx + 8, vy + 14, vx + 28, vy - 4);
    ctx.stroke();
  }

  // Filtered broadband light beam from real crystal window (width ~110px at display scale)
  const targetY = isVascular ? EPIDERMIS_Y + 124 : EPIDERMIS_Y + 58;
  const beamW = 54 + 8 * pulse;
  const beamGrad = ctx.createLinearGradient(0, EPIDERMIS_Y, 0, targetY);
  beamGrad.addColorStop(0, isVascular ? 'rgba(217,123,108,' + (0.48 * (0.55 + 0.45 * pulse)) + ')' : 'rgba(224,169,92,' + (0.52 * (0.55 + 0.45 * pulse)) + ')');
  beamGrad.addColorStop(1, 'rgba(20,17,15,0)');
  ctx.fillStyle = beamGrad;
  ctx.beginPath();
  ctx.moveTo(cx - 50, EPIDERMIS_Y);
  ctx.lineTo(cx + 50, EPIDERMIS_Y);
  ctx.lineTo(cx + beamW + 18, targetY);
  ctx.lineTo(cx - beamW - 18, targetY);
  ctx.closePath();
  ctx.fill();

  // Sapphire chill contact sheen on epidermis
  ctx.fillStyle = 'rgba(130,192,224,0.58)';
  ctx.fillRect(cx - 60, EPIDERMIS_Y - 5, 120, 7);
  ctx.restore();

  // Composite REAL Sciton BBL HEROic handpiece cutout
  // Source 525x332: bronze/sapphire tip bottom center is x=231.5, bottom edge y=331
  ctx.save();
  const bScale = 0.88;
  const bW = Math.round(bblHp.width * bScale); // ~462px
  const bH = Math.round(bblHp.height * bScale); // ~292px
  const bX = cx - 231.5 * bScale;
  const bY = EPIDERMIS_Y - 331 * bScale + 3; // Tip rests cleanly on EPIDERMIS_Y

  // Subtle ambient backlight separating sculpted white shell from obsidian
  const hpGlow = ctx.createRadialGradient(cx, bY + 180, 12, cx, bY + 180, 195);
  hpGlow.addColorStop(0, isVascular ? 'rgba(217,123,108,0.14)' : 'rgba(224,169,92,0.14)');
  hpGlow.addColorStop(1, 'rgba(20,17,15,0)');
  ctx.fillStyle = hpGlow;
  ctx.beginPath(); ctx.arc(cx, bY + 180, 195, 0, TAU); ctx.fill();

  ctx.drawImage(bblHp, bX, bY, bW, bH);

  // Subtle active wavelength pill beside the real snap-in filter slot (left side of head)
  const tagW = 104, tagH = 28;
  const tagX = clamp(bX - 38, 344, W - tagW - 20);
  const tagY = bY + 150;
  ctx.fillStyle = filterColor;
  ctx.beginPath(); ctx.roundRect(tagX, tagY, tagW, tagH, 4); ctx.fill();
  ctx.font = '700 13px "Segoe UI", system-ui, sans-serif';
  ctx.fillStyle = '#14110F';
  ctx.fillText(isVascular ? '590+ nm' : '515–560 nm', tagX + 14, tagY + 19);
  ctx.restore();

  // Labels outside skin block (left edge avoids angled pistol grip on the right)
  ctx.save();
  ctx.font = '600 13.5px "Segoe UI", system-ui, sans-serif';
  ctx.fillStyle = '#B8D8E8';
  ctx.fillText('Sapphire cooling · 0–5 °C', STAGE.x + 12, STAGE.y - 12);
  ctx.fillStyle = filterColor;
  ctx.fillText(isVascular ? '590+ nm filter · Dermal vascular target' : '515–560 nm filter · Epidermal melanin target', STAGE.x + 12, STAGE.y + STAGE.h + 23);
  ctx.restore();

  // Left HUD (completely filled top-to-bottom)
  const { bx, by, bw } = drawHudFrame('BBL HERO', filterColor, 'SMART FILTERS');
  const ux = bx + 20, uy = by + 76, uw = bw - 40, uh = 240;
  ctx.save();
  ctx.fillStyle = '#14110F';
  ctx.strokeStyle = 'rgba(255,255,255,0.12)';
  ctx.beginPath(); ctx.roundRect(ux, uy, uw, uh, 5); ctx.fill(); ctx.stroke();

  ctx.font = '600 12px "Segoe UI", system-ui, sans-serif';
  ctx.fillStyle = 'rgba(234,215,197,0.72)';
  ctx.fillText('ACTIVE SPECTRUM CUTOFF', ux + 16, uy + 28);

  const bands = [
    { label: '515–560 nm · Melanin', on: !isVascular, col: '#E0A95C', y: uy + 50 },
    { label: '590+ nm · Oxyhemoglobin', on: isVascular, col: '#D97B6C', y: uy + 102 },
    { label: 'Sapphire plate · 0–5 °C', on: true, col: '#82C0E0', y: uy + 154 },
  ];
  bands.forEach((b) => {
    ctx.fillStyle = b.on ? 'rgba(255,255,255,0.09)' : 'rgba(255,255,255,0.025)';
    ctx.fillRect(ux + 16, b.y, uw - 32, 36);
    ctx.fillStyle = b.on ? b.col : 'rgba(255,255,255,0.22)';
    ctx.fillRect(ux + 16, b.y, 6, 36);
    ctx.font = '600 12.5px "Segoe UI", system-ui, sans-serif';
    ctx.fillStyle = b.on ? '#F5F2EE' : 'rgba(234,215,197,0.46)';
    ctx.fillText(b.label, ux + 32, b.y + 23);
  });

  // Mini wavelength progress ruler inside HUD box
  ctx.fillStyle = 'rgba(234,215,197,0.12)';
  ctx.fillRect(ux + 16, uy + 206, uw - 32, 6);
  ctx.fillStyle = filterColor;
  const rx = isVascular ? (ux + 16 + (uw - 32) * 0.56) : (ux + 16 + (uw - 32) * 0.2);
  ctx.fillRect(rx, uy + 206, (uw - 32) * 0.34, 6);

  // Target pass cards (3 rows balanced neatly down to y=636)
  const c1y = 404;
  const passCards = [
    { name: 'Pigment Pass (515 nm)', sub: 'Selective melanin absorption', active: !isVascular, col: '#E0A95C', y: c1y },
    { name: 'Vascular Pass (590 nm)', sub: 'Telangiectasia & flush target', active: isVascular, col: '#D97B6C', y: c1y + 78 },
    { name: 'Finesse Adapters', sub: 'Reduced spot for small zones', active: false, col: '#82C0E0', y: c1y + 156 },
  ];
  passCards.forEach((cd) => {
    ctx.fillStyle = cd.active ? '#F5F2EE' : '#25211E';
    ctx.beginPath(); ctx.roundRect(bx + 18, cd.y, bw - 36, 66, 5); ctx.fill();
    ctx.fillStyle = cd.col;
    ctx.fillRect(bx + 30, cd.y + 15, 11, 11);
    ctx.font = '700 14.5px "Segoe UI", system-ui, sans-serif';
    ctx.fillStyle = cd.active ? '#1B1816' : '#EAE3DA';
    ctx.fillText(cd.name, bx + 49, cd.y + 26);
    ctx.font = '500 12.5px "Segoe UI", system-ui, sans-serif';
    ctx.fillStyle = cd.active ? '#59504A' : 'rgba(234,215,197,0.7)';
    ctx.fillText(cd.sub, bx + 30, cd.y + 49);
  });
  ctx.restore();

  // Bottom telemetry card
  drawTelemetryCard(
    bx, bw, 652, 134,
    'FULL SPOT', 'SAPPHIRE',
    '15×45 mm', '0–5 °C',
    isVascular ? 0.85 : 0.45,
    filterColor,
    isVascular ? 'Target: Hemoglobin · Cooled tip' : 'Target: Melanin · Cooled tip',
    170,
    19
  );
}

// =========================================================================
// SCENE 3: EMFACE (Engraved Dark Anatomy + Dual Sync RF & HIFES Pads)
// =========================================================================
function drawEmface(p) {
  ctx.fillStyle = '#14110F';
  ctx.fillRect(0, 0, W, H);
  drawGrid();

  const lift = 0.5 - 0.5 * Math.cos(p * TAU);
  const rfGlow = 0.5 + 0.5 * Math.sin(p * TAU);

  // Place cropped dark anatomical head engraving cleanly in center-right (leaving x=855..1120 clean for labels!)
  const SX = 275, SY = 45, SW = 580, SH = 765;
  const DX = 350, DY = 62, DW = 516, DH = 681;
  const mapX = (x) => DX + ((x - SX) / SW) * DW;
  const mapY = (y) => DY + ((y - SY) / SH) * DH;

  // Soft warm ambient halo behind head
  ctx.save();
  const halo = ctx.createRadialGradient(mapX(585), mapY(400), 40, mapX(585), mapY(400), 310);
  halo.addColorStop(0, 'rgba(140,114,97,' + (0.14 + 0.08 * rfGlow) + ')');
  halo.addColorStop(1, 'rgba(20,17,15,0)');
  ctx.fillStyle = halo;
  ctx.fillRect(330, 30, 620, 760);

  ctx.drawImage(emfaceImg, SX, SY, SW, SH, DX, DY, DW, DH);

  // Soft edge feather blending neck & outer edges seamlessly into #14110F
  const botFade = ctx.createLinearGradient(0, DY + DH - 90, 0, DY + DH + 10);
  botFade.addColorStop(0, 'rgba(20,17,15,0)');
  botFade.addColorStop(1, 'rgba(20,17,15,1)');
  ctx.fillStyle = botFade;
  ctx.fillRect(DX - 10, DY + DH - 90, DW + 20, 100);
  ctx.restore();

  // Synchronized RF warm dermal sheen softly sweeping Frontalis + Cheek zones
  ctx.save();
  // Forehead Frontalis pad alignment (source x~668, y~228)
  const fx = mapX(668), fy = mapY(232) - lift * 4.5;
  const fRf = ctx.createRadialGradient(fx, fy, 10, fx, fy, 88);
  fRf.addColorStop(0, 'rgba(218,144,88,' + (0.34 * rfGlow + 0.08) + ')');
  fRf.addColorStop(1, 'rgba(218,144,88,0)');
  ctx.fillStyle = fRf;
  ctx.beginPath(); ctx.ellipse(fx, fy, 92, 62, -0.18, 0, TAU); ctx.fill();

  // Cheek Zygomaticus pad alignment (source x~585, y~458)
  const chx = mapX(588), chy = mapY(458) - lift * 5.5;
  const cRf = ctx.createRadialGradient(chx, chy, 12, chx, chy, 98);
  cRf.addColorStop(0, 'rgba(218,144,88,' + (0.36 * rfGlow + 0.08) + ')');
  cRf.addColorStop(1, 'rgba(218,144,88,0)');
  ctx.fillStyle = cRf;
  ctx.beginPath(); ctx.ellipse(chx, chy, 92, 66, 0.72, 0, TAU); ctx.fill();

  // Translucent sculpted EMFACE Forehead applicator outline (curved butterfly strip)
  ctx.save();
  ctx.translate(fx, fy);
  ctx.rotate(-0.14);
  ctx.fillStyle = 'rgba(122,168,142,' + (0.12 + 0.14 * lift) + ')';
  ctx.strokeStyle = 'rgba(157,200,176,' + (0.62 + 0.34 * lift) + ')';
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.roundRect(-64, -34, 128, 66, 16); ctx.fill(); ctx.stroke();
  // Subtle pulsing vertical HIFES frontalis fibers
  ctx.strokeStyle = 'rgba(157,200,176,' + (0.4 + 0.55 * lift) + ')';
  ctx.lineWidth = 2;
  for (let i = -3; i <= 3; i++) {
    const px = i * 16;
    ctx.beginPath();
    ctx.moveTo(px, 24);
    ctx.lineTo(px - i * 1.2, -22 - lift * 4);
    ctx.stroke();
  }
  ctx.restore();

  // Translucent sculpted EMFACE Malar Cheek applicator outline along Zygomaticus diagonal
  ctx.save();
  ctx.translate(chx, chy);
  ctx.rotate(0.76);
  ctx.fillStyle = 'rgba(122,168,142,' + (0.12 + 0.14 * lift) + ')';
  ctx.strokeStyle = 'rgba(157,200,176,' + (0.62 + 0.34 * lift) + ')';
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.roundRect(-58, -32, 116, 62, 18); ctx.fill(); ctx.stroke();
  // Pulsing upward HIFES contraction lines along diagonal muscle pull
  ctx.strokeStyle = 'rgba(157,200,176,' + (0.4 + 0.55 * lift) + ')';
  ctx.lineWidth = 2;
  for (let i = -2; i <= 2; i++) {
    const py = i * 10;
    ctx.beginPath();
    ctx.moveTo(42, py);
    ctx.lineTo(-42 - lift * 5, py);
    ctx.stroke();
  }
  ctx.restore();

  // Crisp upward vector arrows cleanly to the right of head silhouette (x = 870..1115)
  const drawLiftArrow = (ax, ay, len) => {
    ctx.save();
    ctx.strokeStyle = '#9DC8B0';
    ctx.fillStyle = '#9DC8B0';
    ctx.lineWidth = 2.2;
    const tipY = ay - len - lift * 14;
    ctx.beginPath(); ctx.moveTo(ax, ay); ctx.lineTo(ax, tipY); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(ax, tipY - 5); ctx.lineTo(ax - 5.5, tipY + 6); ctx.lineTo(ax + 5.5, tipY + 6); ctx.closePath(); ctx.fill();
    ctx.restore();
  };

  // Thin dotted anatomical leader lines from pads to right-margin labels
  ctx.strokeStyle = 'rgba(157,200,176,0.38)';
  ctx.lineWidth = 1;
  ctx.setLineDash([4, 5]);
  ctx.beginPath(); ctx.moveTo(fx + 62, fy); ctx.lineTo(868, fy); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(chx + 48, chy); ctx.lineTo(868, chy); ctx.stroke();
  ctx.setLineDash([]);

  drawLiftArrow(882, fy + 26, 36);
  drawLiftArrow(882, chy + 28, 42);

  ctx.font = '600 14px "Segoe UI", system-ui, sans-serif';
  ctx.fillStyle = '#9DC8B0';
  ctx.fillText('Frontalis elevation', 902, fy - 2);
  ctx.font = '500 12.5px "Segoe UI", system-ui, sans-serif';
  ctx.fillStyle = 'rgba(234,215,197,0.72)';
  ctx.fillText('HIFES™ brow elevator', 902, fy + 18);

  ctx.font = '600 14px "Segoe UI", system-ui, sans-serif';
  ctx.fillStyle = '#9DC8B0';
  ctx.fillText('Zygomaticus lift', 902, chy - 2);
  ctx.font = '500 12.5px "Segoe UI", system-ui, sans-serif';
  ctx.fillStyle = 'rgba(234,215,197,0.72)';
  ctx.fillText('Midface elevator fibers', 902, chy + 18);

  // RF dermal legend caption cleanly underneath the engraving
  ctx.font = '600 13.5px "Segoe UI", system-ui, sans-serif';
  ctx.fillStyle = '#E8C58E';
  ctx.fillText('Synchronized RF dermal heating + HIFES™ muscle activation', 368, 788);
  ctx.restore();

  // Left HUD (completely filled top-to-bottom)
  const { bx, by, bw } = drawHudFrame('DUAL SYNC', '#7AA88E', 'BTL EMFACE');
  const ux = bx + 20, uy = by + 76, uw = bw - 40, uh = 240;
  ctx.save();
  ctx.fillStyle = '#14110F';
  ctx.strokeStyle = 'rgba(255,255,255,0.12)';
  ctx.beginPath(); ctx.roundRect(ux, uy, uw, uh, 5); ctx.fill(); ctx.stroke();

  ctx.font = '600 12px "Segoe UI", system-ui, sans-serif';
  ctx.fillStyle = '#E8C58E';
  ctx.fillText('SYNCHRONIZED RF (DERMIS)', ux + 16, uy + 30);
  ctx.fillStyle = 'rgba(232,197,142,0.22)';
  ctx.fillRect(ux + 16, uy + 42, uw - 32, 16);
  ctx.fillStyle = '#D4883A';
  ctx.fillRect(ux + 16, uy + 42, (uw - 32) * (0.35 + 0.65 * rfGlow), 16);

  ctx.fillStyle = '#9DC8B0';
  ctx.fillText('HIFES™ CONTRACTION', ux + 16, uy + 94);
  ctx.fillStyle = 'rgba(122,168,142,0.2)';
  ctx.fillRect(ux + 16, uy + 106, uw - 32, 16);
  ctx.fillStyle = '#7AA88E';
  ctx.fillRect(ux + 16, uy + 106, (uw - 32) * lift, 16);

  // Dual waveform synchronization readout
  ctx.fillStyle = 'rgba(234,215,197,0.68)';
  ctx.fillText('CYCLING OUTPUT CURVE', ux + 16, uy + 158);
  ctx.strokeStyle = '#D4883A';
  ctx.lineWidth = 2;
  ctx.beginPath();
  for (let x = 0; x <= uw - 32; x += 4) {
    const yy = uy + 194 - Math.sin(x * 0.065 + p * TAU) * 16 * (0.35 + 0.65 * rfGlow);
    if (x === 0) ctx.moveTo(ux + 16 + x, yy); else ctx.lineTo(ux + 16 + x, yy);
  }
  ctx.stroke();
  ctx.strokeStyle = '#7AA88E';
  ctx.lineWidth = 2;
  ctx.beginPath();
  for (let x = 0; x <= uw - 32; x += 4) {
    const yy = uy + 206 - Math.cos(x * 0.065 - p * TAU) * 15 * lift;
    if (x === 0) ctx.moveTo(ux + 16 + x, yy); else ctx.lineTo(ux + 16 + x, yy);
  }
  ctx.stroke();

  // 3 stacked cards filling middle section cleanly
  const cards = [
    { name: 'Dermal Layer', sub: 'Synchronized RF collagen heating', col: '#D4883A', active: rfGlow >= 0.45, y: 404 },
    { name: 'Elevator Muscles', sub: 'HIFES supra-maximal pull', col: '#7AA88E', active: lift >= 0.45, y: 482 },
    { name: 'Surface Pads', sub: 'Forehead + malar cheek array', col: '#C99A3B', active: false, y: 560 },
  ];
  cards.forEach((cd) => {
    ctx.fillStyle = cd.active ? '#F5F2EE' : '#25211E';
    ctx.beginPath(); ctx.roundRect(bx + 18, cd.y, bw - 36, 66, 5); ctx.fill();
    ctx.fillStyle = cd.col;
    ctx.fillRect(bx + 30, cd.y + 15, 11, 11);
    ctx.font = '700 14.5px "Segoe UI", system-ui, sans-serif';
    ctx.fillStyle = cd.active ? '#1B1816' : '#EAE3DA';
    ctx.fillText(cd.name, bx + 49, cd.y + 26);
    ctx.font = '500 12.5px "Segoe UI", system-ui, sans-serif';
    ctx.fillStyle = cd.active ? '#59504A' : 'rgba(234,215,197,0.7)';
    ctx.fillText(cd.sub, bx + 30, cd.y + 49);
  });
  ctx.restore();

  // Bottom telemetry card
  drawTelemetryCard(
    bx, bw, 652, 134,
    'SESSION', 'INTERFACE',
    '20 min', 'Hands-free',
    0.2 + 0.78 * lift,
    '#7AA88E',
    'Needle-free pads · No downtime',
    144,
    18
  );
}

window.renderScene = (id, p) => {
  if (id === 'thermage') drawThermage(p);
  else if (id === 'bbl') drawBblHero(p);
  else if (id === 'emface') drawEmface(p);
  return c.toDataURL('image/png').slice(22);
};
</script>
</body>
</html>`;

const SCENES = [
  { id: 'thermage', file: 'thermage-flx-rf' },
  { id: 'bbl', file: 'bbl-hero-light' },
  { id: 'emface', file: 'emface-hifes' },
];

const vidOut = path.join(ROOT, 'public', 'video', 'treatments');
const imgOut = path.join(ROOT, 'public', 'images', 'treatments');
fs.mkdirSync(vidOut, { recursive: true });
fs.mkdirSync(imgOut, { recursive: true });

const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'bome-flagships-'));
const htmlPath = path.join(tmpDir, 'stage.html');
fs.writeFileSync(htmlPath, HTML, 'utf8');

const browser = await Browser.launch({ width: W, height: H });
try {
  const page = await browser.newPage({ width: W, height: H, dsf: 1 });
  await page.goto(pathToFileURL(htmlPath).href, { settleMs: 250 });
  await page.eval('window.__ready');

  for (const scene of SCENES) {
    const mp4Path = path.join(vidOut, `${scene.file}.mp4`);
    const jpgPath = path.join(imgOut, `${scene.file}.jpg`);
    const posterPng = path.join(tmpDir, `${scene.id}_poster.png`);

    const ff = spawn(FFMPEG, [
      '-y', '-f', 'image2pipe', '-vcodec', 'png', '-framerate', String(FPS), '-i', '-',
      '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '19', '-preset', 'medium',
      '-an', '-movflags', '+faststart', mp4Path,
    ], { stdio: ['pipe', 'ignore', 'pipe'] });

    let ffErr = '';
    ff.stderr.on('data', (d) => { ffErr += d.toString().slice(-300); });
    const ffDone = new Promise((resolve, reject) => {
      ff.on('close', (code) => (code === 0 ? resolve() : reject(new Error(`ffmpeg exit ${code}: ${ffErr}`))));
    });

    for (let f = 0; f < FRAMES; f++) {
      const p = f / FRAMES;
      const b64 = await page.eval(({ id, p }) => window.renderScene(id, p), { id: scene.id, p });
      const buf = Buffer.from(b64, 'base64');
      if (f === 84) fs.writeFileSync(posterPng, buf);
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
