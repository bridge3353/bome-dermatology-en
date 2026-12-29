/**
 * Renders 3 selective flagship mechanism motion films (`thermage-flx-rf.mp4`, `bbl-hero-light.mp4`,
 * `emface-hifes.mp4`) and matched posters into `public/video/treatments/` and `public/images/treatments/`.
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

const skinImg = new Image();
skinImg.src = 'data:image/jpeg;base64,${skinDarkB64}';
window.__ready = new Promise((r) => { skinImg.onload = r; });

const SKIN_SRC = { sx: 84, sy: 152, sw: 984, sh: 574 };
const STAGE = { x: 356, y: 452, w: 750, h: 378 };
const EPIDERMIS_Y = STAGE.y + 34;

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
  ctx.beginPath(); ctx.roundRect(bx + 22, by + 22, 92, 24, 4); ctx.fill();
  ctx.font = '600 12.5px "Plus Jakarta Sans", sans-serif';
  ctx.fillStyle = '#14110F';
  ctx.fillText(badgeText, bx + 32, by + 39);

  ctx.font = '500 13px "Plus Jakarta Sans", sans-serif';
  ctx.fillStyle = '#E6DCD2';
  ctx.fillText(titleText, bx + 124, by + 39);
  ctx.restore();
  return { bx, by, bw, bh };
}

// =========================================================================
// SCENE 1: THERMAGE FLX (Monopolar RF Bulk Heating + Cryogen Cooling)
// =========================================================================
function drawThermage(p) {
  ctx.fillStyle = '#14110F';
  ctx.fillRect(0, 0, W, H);
  drawGrid();
  drawSkinPlate();

  // Seamless periodic cycle: Cryogen cooling peak around p=0.15/0.85, RF heat peak at p=0.5
  const heat = 0.5 - 0.5 * Math.cos(p * TAU); // 0 -> 1 -> 0
  const cool = 0.45 + 0.55 * (0.5 + 0.5 * Math.cos(p * TAU));
  const cx = STAGE.x + STAGE.w * 0.5;
  const dermisTop = EPIDERMIS_Y + 26;
  const dermisBot = STAGE.y + 245;

  // Volumetric RF heating field (broad uniform dermal bulk heating column, NOT discrete points)
  ctx.save();
  const rfGrad = ctx.createRadialGradient(cx, (dermisTop + dermisBot) * 0.5, 18, cx, (dermisTop + dermisBot) * 0.5, 220);
  rfGrad.addColorStop(0, 'rgba(218,144,88,' + (0.48 * heat) + ')');
  rfGrad.addColorStop(0.55, 'rgba(182,114,68,' + (0.30 * heat) + ')');
  rfGrad.addColorStop(1, 'rgba(182,114,68,0)');
  ctx.fillStyle = rfGrad;
  ctx.beginPath();
  ctx.roundRect(cx - 195, dermisTop, 390, dermisBot - dermisTop, 18);
  ctx.fill();

  // Volumetric current arcs inside dermal zone
  for (let i = 0; i < 4; i++) {
    const ry = dermisTop + 34 + i * 38;
    const hw = 148 - i * 14;
    ctx.strokeStyle = 'rgba(240,185,134,' + (0.25 + 0.45 * heat) + ')';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(cx - hw, ry);
    ctx.quadraticCurveTo(cx, ry + 14 * Math.sin(p * TAU + i), cx + hw, ry);
    ctx.stroke();
  }

  // Cryogen epidermal cooling protection band across surface
  const coolGrad = ctx.createLinearGradient(0, EPIDERMIS_Y - 6, 0, EPIDERMIS_Y + 28);
  coolGrad.addColorStop(0, 'rgba(116,184,196,' + (0.58 * cool) + ')');
  coolGrad.addColorStop(1, 'rgba(116,184,196,0)');
  ctx.fillStyle = coolGrad;
  ctx.fillRect(cx - 110, EPIDERMIS_Y - 4, 220, 30);

  ctx.strokeStyle = 'rgba(146,214,226,' + (0.4 + 0.45 * cool) + ')';
  ctx.lineWidth = 1.8;
  ctx.beginPath(); ctx.moveTo(cx - 94, EPIDERMIS_Y + 4); ctx.lineTo(cx + 94, EPIDERMIS_Y + 4); ctx.stroke();
  ctx.restore();

  // Architectural Thermage FLX Handpiece + Teal Total Tip 4.0 resting flush on skin
  ctx.save();
  // Cable
  ctx.strokeStyle = '#9A948D';
  ctx.lineWidth = 9;
  ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(cx, 128); ctx.bezierCurveTo(cx, 72, cx + 52, 42, cx + 118, 22); ctx.stroke();
  // Handle strain relief
  ctx.fillStyle = '#8E8881';
  ctx.beginPath(); ctx.roundRect(cx - 20, 124, 40, 48, 8); ctx.fill();
  // Sculpted matte bone-white FLX handpiece body
  const bodyGrad = ctx.createLinearGradient(cx - 64, 0, cx + 64, 0);
  bodyGrad.addColorStop(0, '#D6D1CA');
  bodyGrad.addColorStop(0.45, '#F4F1EC');
  bodyGrad.addColorStop(1, '#BAB4AC');
  ctx.fillStyle = bodyGrad;
  ctx.strokeStyle = '#2A2521';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(cx - 46, 170);
  ctx.quadraticCurveTo(cx - 68, 280, cx - 52, 398);
  ctx.lineTo(cx + 52, 398);
  ctx.quadraticCurveTo(cx + 68, 280, cx + 46, 170);
  ctx.closePath();
  ctx.fill(); ctx.stroke();

  // Circular status trigger ring on handle
  ctx.fillStyle = '#CFC9C1';
  ctx.strokeStyle = '#6A635B';
  ctx.lineWidth = 1.2;
  ctx.beginPath(); ctx.arc(cx, 258, 22, 0, TAU); ctx.fill(); ctx.stroke();
  ctx.fillStyle = heat > 0.5 ? '#D4883A' : '#5EA4B2';
  ctx.beginPath(); ctx.arc(cx, 258, 6, 0, TAU); ctx.fill();

  // Teal/Slate Total Tip 4.0 cm² cartridge snapped at base
  ctx.fillStyle = '#2B707D';
  ctx.strokeStyle = '#14110F';
  ctx.beginPath(); ctx.roundRect(cx - 64, 398, 128, 56, 5); ctx.fill(); ctx.stroke();
  // Metallic contact collar + Kapton contact membrane on epidermis
  ctx.fillStyle = '#E5DFD7';
  ctx.fillRect(cx - 68, 454, 136, 14);
  ctx.fillStyle = '#C99A3B';
  ctx.fillRect(cx - 64, 468, 128, 18); // Resting on EPIDERMIS_Y = 486
  ctx.restore();

  // Labels outside skin block
  ctx.save();
  ctx.font = '500 13px "Plus Jakarta Sans", sans-serif';
  ctx.fillStyle = '#92D6E2';
  ctx.fillText('Cryogen epidermal cooling', STAGE.x + 12, STAGE.y - 12);
  ctx.fillStyle = '#E8C58E';
  ctx.fillText('Volumetric monopolar RF · 1.5–4.3 mm dermal field', STAGE.x + 12, STAGE.y + STAGE.h + 22);
  ctx.restore();

  // Left HUD Panel
  const { bx, by, bw } = drawHudFrame('AccuREP', '#74B8C4', 'THERMAGE FLX');
  // Impedance & Thermal Bar Chart inside HUD
  const ux = bx + 20, uy = by + 76, uw = bw - 40, uh = 232;
  ctx.save();
  ctx.fillStyle = '#14110F';
  ctx.strokeStyle = 'rgba(255,255,255,0.12)';
  ctx.beginPath(); ctx.roundRect(ux, uy, uw, uh, 5); ctx.fill(); ctx.stroke();

  // Epidermis cool bar vs Dermal heat curve
  ctx.font = '500 12px "Plus Jakarta Sans", sans-serif';
  ctx.fillStyle = '#92D6E2';
  ctx.fillText('SURFACE COOLING', ux + 16, uy + 26);
  ctx.fillStyle = 'rgba(116,184,196,0.22)';
  ctx.fillRect(ux + 16, uy + 36, uw - 32, 13);
  ctx.fillStyle = '#74B8C4';
  ctx.fillRect(ux + 16, uy + 36, (uw - 32) * cool, 13);

  ctx.fillStyle = '#E8C58E';
  ctx.fillText('DERMAL RF HEATING', ux + 16, uy + 78);
  ctx.fillStyle = 'rgba(218,144,88,0.22)';
  ctx.fillRect(ux + 16, uy + 88, uw - 32, 72);
  ctx.fillStyle = 'rgba(218,144,88,' + (0.25 + 0.65 * heat) + ')';
  ctx.fillRect(ux + 16, uy + 88, (uw - 32) * (0.2 + 0.8 * heat), 72);

  // AccuREP per-pulse impedance waveform
  ctx.fillStyle = 'rgba(234,215,197,0.65)';
  ctx.fillText('AccuREP™ IMPEDANCE CALIBRATION', ux + 16, uy + 186);
  ctx.strokeStyle = '#74B8C4';
  ctx.lineWidth = 2;
  ctx.beginPath();
  for (let x = 0; x <= uw - 32; x += 4) {
    const yy = uy + 208 + Math.sin(x * 0.08 - p * TAU * 2) * 8 * (0.3 + 0.7 * heat);
    if (x === 0) ctx.moveTo(ux + 16 + x, yy); else ctx.lineTo(ux + 16 + x, yy);
  }
  ctx.stroke();

  // Tip cards (uniform 66px height, clean spacing between title and subtitle)
  const cards = [
    { name: 'Total Tip 4.0', sub: 'Face & contour bulk field · 4.0 cm²', col: '#2B707D', active: true, y: uy + uh + 24 },
    { name: 'Eye Tip 0.25', sub: 'Periorbital shallow plane · 0.25 cm²', col: '#5EA4B2', active: false, y: uy + uh + 104 },
    { name: 'RF Mode', sub: heat > 0.45 ? 'Delivering uniform RF pulse' : 'Pre/post cryogen burst', col: '#D4883A', active: false, y: uy + uh + 184 },
  ];
  cards.forEach((cd) => {
    ctx.fillStyle = cd.active ? '#F5F2EE' : '#25211E';
    ctx.beginPath(); ctx.roundRect(bx + 18, cd.y, bw - 36, 66, 5); ctx.fill();
    ctx.fillStyle = cd.col;
    ctx.fillRect(bx + 30, cd.y + 15, 11, 11);
    ctx.font = '700 14.5px "Plus Jakarta Sans", sans-serif';
    ctx.fillStyle = cd.active ? '#1B1816' : '#EAE3DA';
    ctx.fillText(cd.name, bx + 49, cd.y + 25);
    ctx.font = '400 12px "Plus Jakarta Sans", sans-serif';
    ctx.fillStyle = cd.active ? '#59504A' : 'rgba(234,215,197,0.68)';
    ctx.fillText(cd.sub, bx + 30, cd.y + 47);
  });
  ctx.restore();
}

// =========================================================================
// SCENE 2: BBL HERO (Broadband Spectral Filters + Sapphire Contact Cooling)
// =========================================================================
function drawBblHero(p) {
  ctx.fillStyle = '#14110F';
  ctx.fillRect(0, 0, W, H);
  drawGrid();
  drawSkinPlate();

  // Handpiece glides left-to-right; first half highlights 515-560 nm Melanin, second half 590+ nm Vascular
  const glide = -Math.cos(p * TAU);
  const cx = STAGE.x + STAGE.w * 0.5 + glide * 145;
  const isVascular = p >= 0.5;
  const pulse = 0.5 + 0.5 * Math.sin(p * TAU * 4);
  const filterColor = isVascular ? '#D97B6C' : '#E0A95C';

  // Chromophores inside skin block (Melanin clusters in epidermis/DEJ, Dermal vessels below)
  ctx.save();
  // Epidermal melanin pigment foci (y ~ EPIDERMIS_Y + 28)
  for (let i = -3; i <= 3; i++) {
    const mx = STAGE.x + STAGE.w * 0.5 + i * 74;
    const my = EPIDERMIS_Y + 24 + (i % 2) * 8;
    const near = Math.exp(-Math.pow((mx - cx) / 95, 2));
    const glow = isVascular ? 0.15 : (0.35 + 0.65 * near * pulse);
    ctx.fillStyle = 'rgba(224,169,92,' + glow + ')';
    ctx.beginPath(); ctx.ellipse(mx, my, 12, 7, 0, 0, TAU); ctx.fill();
  }
  // Upper dermal micro-vessels (y ~ EPIDERMIS_Y + 95)
  for (let i = -2; i <= 2; i++) {
    const vx = STAGE.x + STAGE.w * 0.5 + i * 95;
    const vy = EPIDERMIS_Y + 96;
    const near = Math.exp(-Math.pow((vx - cx) / 110, 2));
    const glow = isVascular ? (0.35 + 0.65 * near * pulse) : 0.2;
    ctx.strokeStyle = 'rgba(217,123,108,' + glow + ')';
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.moveTo(vx - 26, vy);
    ctx.bezierCurveTo(vx - 8, vy - 12, vx + 8, vy + 14, vx + 28, vy - 4);
    ctx.stroke();
  }

  // Broadband light pulse from Sapphire window
  const targetY = isVascular ? EPIDERMIS_Y + 115 : EPIDERMIS_Y + 55;
  const beamGrad = ctx.createLinearGradient(0, EPIDERMIS_Y, 0, targetY);
  beamGrad.addColorStop(0, isVascular ? 'rgba(217,123,108,0.42)' : 'rgba(224,169,92,0.45)');
  beamGrad.addColorStop(1, 'rgba(20,17,15,0)');
  ctx.fillStyle = beamGrad;
  ctx.fillRect(cx - 64, EPIDERMIS_Y, 128, targetY - EPIDERMIS_Y);

  // Sapphire cooling window sheen on epidermis
  ctx.fillStyle = 'rgba(130,192,224,0.45)';
  ctx.fillRect(cx - 68, EPIDERMIS_Y - 5, 136, 7);
  ctx.restore();

  // Architectural Sciton BBL HEROic Handpiece + Snap-in Smart Filter Card
  ctx.save();
  // Cable angling right
  ctx.strokeStyle = '#6A6560';
  ctx.lineWidth = 10;
  ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(cx + 58, 250); ctx.quadraticCurveTo(cx + 124, 185, cx + 158, 72); ctx.stroke();
  // Sculpted angled white BBL HEROic head with ergonomic grip neck
  const hpGrad = ctx.createLinearGradient(cx - 82, 0, cx + 82, 0);
  hpGrad.addColorStop(0, '#D4CFC8');
  hpGrad.addColorStop(0.45, '#F5F2EE');
  hpGrad.addColorStop(1, '#B4ADA5');
  ctx.fillStyle = hpGrad;
  ctx.strokeStyle = '#24201D';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(cx - 72, 232);
  ctx.quadraticCurveTo(cx - 72, 186, cx - 32, 186);
  ctx.lineTo(cx + 38, 186);
  ctx.quadraticCurveTo(cx + 82, 196, cx + 72, 268);
  ctx.lineTo(cx + 68, 445);
  ctx.lineTo(cx - 68, 445);
  ctx.closePath();
  ctx.fill(); ctx.stroke();

  // Snap-in Smart Filter Adapter on front face
  ctx.fillStyle = filterColor;
  ctx.beginPath(); ctx.roundRect(cx - 52, 302, 104, 34, 4); ctx.fill();
  ctx.font = '700 14px "Plus Jakarta Sans", sans-serif';
  ctx.fillStyle = '#14110F';
  ctx.fillText(isVascular ? '590+ nm' : '515–560 nm', cx - 36, 324);

  // Bronze/Sapphire crystal chill plate resting on skin (y = 445..486)
  ctx.fillStyle = '#9E7458';
  ctx.fillRect(cx - 66, 445, 132, 26);
  ctx.fillStyle = '#B8D8E8';
  ctx.fillRect(cx - 64, 471, 128, 15);
  ctx.restore();

  // Captions cleanly above top skin edge
  ctx.save();
  ctx.font = '500 13px "Plus Jakarta Sans", sans-serif';
  ctx.fillStyle = '#B8D8E8';
  ctx.fillText('Sapphire contact cooling', STAGE.x + STAGE.w - 165, STAGE.y - 12);
  ctx.fillStyle = filterColor;
  ctx.fillText(isVascular ? '590+ nm filter · Dermal vascular target' : '515–560 nm filter · Epidermal melanin target', STAGE.x + 12, STAGE.y + STAGE.h + 22);
  ctx.restore();

  // Left HUD
  const { bx, by, bw } = drawHudFrame('BBL HERO', filterColor, 'SMART FILTERS');
  const ux = bx + 20, uy = by + 84, uw = bw - 40;
  ctx.save();
  // Spectral wavelength bar
  ctx.fillStyle = '#14110F';
  ctx.strokeStyle = 'rgba(255,255,255,0.12)';
  ctx.beginPath(); ctx.roundRect(ux, uy, uw, 210, 5); ctx.fill(); ctx.stroke();

  ctx.font = '500 12px "Plus Jakarta Sans", sans-serif';
  ctx.fillStyle = 'rgba(234,215,197,0.7)';
  ctx.fillText('ACTIVE SPECTRUM CUTOFF', ux + 16, uy + 28);

  const bands = [
    { label: '515–560 nm · Melanin', on: !isVascular, col: '#E0A95C', y: uy + 52 },
    { label: '590+ nm · Oxyhemoglobin', on: isVascular, col: '#D97B6C', y: uy + 108 },
    { label: 'Sapphire plate · 0–5 °C', on: true, col: '#82C0E0', y: uy + 164 },
  ];
  bands.forEach((b) => {
    ctx.fillStyle = b.on ? 'rgba(255,255,255,0.08)' : 'rgba(255,255,255,0.02)';
    ctx.fillRect(ux + 16, b.y, uw - 32, 34);
    ctx.fillStyle = b.on ? b.col : 'rgba(255,255,255,0.22)';
    ctx.fillRect(ux + 16, b.y, 6, 34);
    ctx.font = '600 12.5px "Plus Jakarta Sans", sans-serif';
    ctx.fillStyle = b.on ? '#F5F2EE' : 'rgba(234,215,197,0.45)';
    ctx.fillText(b.label, ux + 32, b.y + 22);
  });

  // Active target cards
  const c1y = uy + 236;
  ctx.fillStyle = !isVascular ? '#F5F2EE' : '#25211E';
  ctx.beginPath(); ctx.roundRect(bx + 18, c1y, bw - 36, 74, 5); ctx.fill();
  ctx.font = '700 15px "Plus Jakarta Sans", sans-serif';
  ctx.fillStyle = !isVascular ? '#1B1816' : '#EAE3DA';
  ctx.fillText('Pigment Pass (515 nm)', bx + 32, c1y + 28);
  ctx.font = '400 12.5px "Plus Jakarta Sans", sans-serif';
  ctx.fillStyle = !isVascular ? '#59504A' : 'rgba(234,215,197,0.6)';
  ctx.fillText('Selective melanin absorption', bx + 32, c1y + 50);

  const c2y = c1y + 88;
  ctx.fillStyle = isVascular ? '#F5F2EE' : '#25211E';
  ctx.beginPath(); ctx.roundRect(bx + 18, c2y, bw - 36, 74, 5); ctx.fill();
  ctx.font = '700 15px "Plus Jakarta Sans", sans-serif';
  ctx.fillStyle = isVascular ? '#1B1816' : '#EAE3DA';
  ctx.fillText('Vascular Pass (590 nm)', bx + 32, c2y + 28);
  ctx.font = '400 12.5px "Plus Jakarta Sans", sans-serif';
  ctx.fillStyle = isVascular ? '#59504A' : 'rgba(234,215,197,0.6)';
  ctx.fillText('Superficial telangiectasia & flush', bx + 32, c2y + 50);
  ctx.restore();
}

// =========================================================================
// SCENE 3: EMFACE (Synchronized RF Dermis + HIFES Facial Elevator Muscles)
// =========================================================================
function drawEmface(p) {
  ctx.fillStyle = '#14110F';
  ctx.fillRect(0, 0, W, H);
  drawGrid();

  const lift = 0.5 - 0.5 * Math.cos(p * TAU); // smooth contraction & release
  const rfGlow = 0.5 + 0.5 * Math.sin(p * TAU);
  const cx = 635, cy = 435;

  // Architectural Profile Silhouette + Forehead & Malar Cheek Pads
  ctx.save();
  const halo = ctx.createRadialGradient(cx, cy, 30, cx, cy, 340);
  halo.addColorStop(0, 'rgba(140,114,97,0.20)');
  halo.addColorStop(1, 'rgba(20,17,15,0)');
  ctx.fillStyle = halo;
  ctx.fillRect(340, 40, W - 340, H - 80);

  // Clean engraved facial profile contour (crown -> forehead -> brow -> nose -> lips -> chin -> jawline -> neck)
  ctx.strokeStyle = 'rgba(234,215,197,0.85)';
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.moveTo(cx - 88, 120);
  ctx.quadraticCurveTo(cx + 95, 130, cx + 122, 235);
  ctx.lineTo(cx + 128, 285);
  ctx.lineTo(cx + 165, 382);
  ctx.lineTo(cx + 136, 402);
  ctx.lineTo(cx + 144, 434);
  ctx.lineTo(cx + 136, 462);
  ctx.lineTo(cx + 138, 524);
  ctx.quadraticCurveTo(cx + 95, 588, cx - 10, 594);
  ctx.quadraticCurveTo(cx - 65, 625, cx - 72, 730);
  ctx.stroke();

  // Inner Dermal Layer line (Synchronized RF warms evenly)
  ctx.strokeStyle = 'rgba(224,158,104,' + (0.35 + 0.55 * rfGlow) + ')';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(cx + 98, 225);
  ctx.quadraticCurveTo(cx + 114, 300, cx + 118, 415);
  ctx.quadraticCurveTo(cx + 90, 535, cx - 5, 560);
  ctx.stroke();

  // Forehead Pad (Frontalis) & Malar Cheek Pad (Zygomaticus)
  ctx.fillStyle = 'rgba(245,242,238,0.14)';
  ctx.strokeStyle = '#7AA88E';
  ctx.lineWidth = 1.8;
  ctx.beginPath(); ctx.roundRect(cx + 14, 174 - lift * 6, 86, 56, 8); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.roundRect(cx - 18, 336 - lift * 8, 108, 76, 12); ctx.fill(); ctx.stroke();

  // Facial elevator muscle fibers
  ctx.strokeStyle = 'rgba(122,168,142,' + (0.45 + 0.55 * lift) + ')';
  ctx.lineWidth = 2.4;
  for (let i = 0; i < 4; i++) {
    const mx = cx + 28 + i * 18;
    ctx.beginPath();
    ctx.moveTo(mx, 272 - lift * 8);
    ctx.quadraticCurveTo(mx - 4, 220, mx + 2, 182 - lift * 6);
    ctx.stroke();
  }
  for (let i = 0; i < 4; i++) {
    const off = i * 14;
    ctx.beginPath();
    ctx.moveTo(cx + 70, 442 - lift * 12 + off * 0.4);
    ctx.quadraticCurveTo(cx + 30, 392 - lift * 10 + off * 0.6, cx - 14, 342 - lift * 8 + off);
    ctx.stroke();
  }

  // Upward lift arrows clearly to the right of facial silhouette
  const drawLiftArrow = (ax, ay, len) => {
    ctx.save();
    ctx.strokeStyle = '#7AA88E';
    ctx.fillStyle = '#7AA88E';
    ctx.lineWidth = 2;
    const tipY = ay - len - lift * 12;
    ctx.beginPath(); ctx.moveTo(ax, ay); ctx.lineTo(ax, tipY); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(ax, tipY - 4); ctx.lineTo(ax - 5, tipY + 6); ctx.lineTo(ax + 5, tipY + 6); ctx.closePath(); ctx.fill();
    ctx.restore();
  };
  drawLiftArrow(cx + 188, 255, 34);
  drawLiftArrow(cx + 188, 420, 42);

  // Clean anatomical captions with generous right margin
  ctx.font = '500 13.5px "Plus Jakarta Sans", sans-serif';
  ctx.fillStyle = '#9DC8B0';
  ctx.fillText('Frontalis elevation · HIFES™', cx + 206, 228);
  ctx.fillText('Zygomaticus midface lift', cx + 206, 396);
  ctx.fillStyle = '#E8C58E';
  ctx.fillText('Synchronized RF · Dermal collagen layer', cx - 16, 774);
  ctx.restore();

  // Left HUD
  const { bx, by, bw } = drawHudFrame('DUAL SYNC', '#7AA88E', 'BTL EMFACE');
  const ux = bx + 20, uy = by + 84, uw = bw - 40;
  ctx.save();
  ctx.fillStyle = '#14110F';
  ctx.strokeStyle = 'rgba(255,255,255,0.12)';
  ctx.beginPath(); ctx.roundRect(ux, uy, uw, 210, 5); ctx.fill(); ctx.stroke();

  ctx.font = '500 12px "Plus Jakarta Sans", sans-serif';
  ctx.fillStyle = '#E8C58E';
  ctx.fillText('SYNCHRONIZED RF (DERMIS)', ux + 16, uy + 32);
  ctx.fillStyle = 'rgba(232,197,142,0.22)';
  ctx.fillRect(ux + 16, uy + 44, uw - 32, 16);
  ctx.fillStyle = '#D4883A';
  ctx.fillRect(ux + 16, uy + 44, (uw - 32) * (0.35 + 0.65 * rfGlow), 16);

  ctx.fillStyle = '#9DC8B0';
  ctx.fillText('HIFES™ MUSCLE CONTRACTION', ux + 16, uy + 96);
  ctx.fillStyle = 'rgba(122,168,142,0.2)';
  ctx.fillRect(ux + 16, uy + 108, uw - 32, 16);
  ctx.fillStyle = '#7AA88E';
  ctx.fillRect(ux + 16, uy + 108, (uw - 32) * lift, 16);

  ctx.fillStyle = 'rgba(234,215,197,0.68)';
  ctx.fillText('NEEDLE-FREE APPLICATORS', ux + 16, uy + 158);
  ctx.font = '600 18px "Plus Jakarta Sans", sans-serif';
  ctx.fillStyle = '#F5F2EE';
  ctx.fillText('Forehead + Cheek Pads', ux + 16, uy + 186);

  const cards = [
    { name: 'Dermal Layer', sub: 'Synchronized RF collagen tightening', col: '#D4883A', y: uy + 236 },
    { name: 'Elevator Muscles', sub: 'HIFES supra-maximal contraction', col: '#7AA88E', y: uy + 318 },
  ];
  cards.forEach((cd) => {
    ctx.fillStyle = '#F5F2EE';
    ctx.beginPath(); ctx.roundRect(bx + 18, cd.y, bw - 36, 68, 5); ctx.fill();
    ctx.fillStyle = cd.col;
    ctx.fillRect(bx + 30, cd.y + 18, 12, 12);
    ctx.font = '700 15px "Plus Jakarta Sans", sans-serif';
    ctx.fillStyle = '#1B1816';
    ctx.fillText(cd.name, bx + 52, cd.y + 29);
    ctx.font = '400 12.5px "Plus Jakarta Sans", sans-serif';
    ctx.fillStyle = '#59504A';
    ctx.fillText(cd.sub, bx + 30, cd.y + 50);
  });
  ctx.restore();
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
fs.writeFileSync(htmlPath, HTML.replaceAll('"Plus Jakarta Sans", sans-serif', '"Segoe UI", system-ui, sans-serif'), 'utf8');

const browser = await Browser.launch({ width: W, height: H });
try {
  const page = await browser.newPage({ width: W, height: H, dsf: 1 });
  await page.goto(pathToFileURL(htmlPath).href, { settleMs: 200 });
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
      if (f === 75) fs.writeFileSync(posterPng, buf);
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
