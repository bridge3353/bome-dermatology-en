/**
 * Procedural B-mode echogram: grayscale speckle shaped by the tissue strata a DeepSEE scan shows
 * between the skin surface and 8 mm. Illustrative only, never patient imaging.
 */

export const SCAN_DEPTH_MM = 8;

const TAU = Math.PI * 2;

/** Echo brightness by depth in mm: [depth, brightness], interpolated linearly. */
const STRATA: [number, number][] = [
  [0, 0.98], // epidermal entrance echo
  [0.28, 0.9],
  [0.45, 0.52], // papillary dermis
  [1.5, 0.6],
  [2.9, 0.46], // reticular dermis
  [3.2, 0.17], // subcutaneous fat, hypoechoic
  [4.15, 0.15],
  [4.38, 0.82], // SMAS fascia
  [4.66, 0.78],
  [4.95, 0.24], // muscle
  [6.9, 0.13],
  [7.15, 0.58], // periosteal echo
  [7.4, 0.52],
  [7.65, 0.07], // signal lost behind bone
  [8, 0.04],
];

function echoAt(mm: number): number {
  for (let i = 1; i < STRATA.length; i++) {
    const [d1, v1] = STRATA[i];
    if (mm <= d1) {
      const [d0, v0] = STRATA[i - 1];
      return v0 + ((v1 - v0) * (mm - d0)) / (d1 - d0);
    }
  }
  return STRATA[STRATA.length - 1][1];
}

function hash(x: number, y: number, seed: number): number {
  let n = Math.imul(x, 374761393) ^ Math.imul(y, 668265263) ^ Math.imul(seed, 1442695041);
  n = Math.imul(n ^ (n >>> 13), 1274126177);
  return ((n ^ (n >>> 16)) >>> 0) / 4294967295;
}

/** Smooth value noise in the 0..1 range. */
function noise(x: number, y: number, seed: number): number {
  const xi = Math.floor(x);
  const yi = Math.floor(y);
  const fx = x - xi;
  const fy = y - yi;
  const sx = fx * fx * (3 - 2 * fx);
  const sy = fy * fy * (3 - 2 * fy);
  const top = hash(xi, yi, seed) * (1 - sx) + hash(xi + 1, yi, seed) * sx;
  const bottom = hash(xi, yi + 1, seed) * (1 - sx) + hash(xi + 1, yi + 1, seed) * sx;
  return top * (1 - sy) + bottom * sy;
}

/** One tissue plate. Plates with different seeds share the same strata and differ only in speckle. */
function renderPlate(width: number, height: number, seed: number): HTMLCanvasElement | null {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;
  const image = ctx.createImageData(width, height);

  for (let x = 0; x < width; x++) {
    // The strata undulate slightly along the scan line; the skin surface stays flat against the probe.
    const wave = 0.13 * Math.sin((x / width) * TAU * 2 + 0.6) + 0.07 * Math.sin((x / width) * TAU * 5 + 2);
    for (let y = 0; y < height; y++) {
      const mm = (y / height) * SCAN_DEPTH_MM;
      const tissueMm = mm + wave * Math.min(1, mm / 1.5);
      const strands = noise(x / 26, y / 2.4, 11);
      const speckle = noise(x / 6, y / 1.5, seed);
      let v = echoAt(tissueMm) * (0.34 + 0.62 * strands + 0.5 * speckle * speckle);
      // Fibrous septa: faint oblique echoes crossing the fat.
      if (tissueMm > 3.1 && tissueMm < 4.3) v += 0.22 * Math.max(0, noise(x / 34 + y / 16, y / 5, 7) - 0.58) * 2.4;
      const level = Math.max(8, Math.min(238, Math.round(v * 232)));
      const i = (y * width + x) * 4;
      image.data[i] = level;
      image.data[i + 1] = level;
      image.data[i + 2] = level;
      image.data[i + 3] = 255;
    }
  }
  ctx.putImageData(image, 0, 0);
  return canvas;
}

export type EchogramFrame = (seconds: number) => void;

/** Prepares the plates once and returns a painter for a given moment of the scan. */
export function createEchogram(canvas: HTMLCanvasElement): EchogramFrame | null {
  const ctx = canvas.getContext('2d');
  const { width, height } = canvas;
  const plateWidth = Math.round(width * 1.5);
  const base = renderPlate(plateWidth, height, 23);
  const shimmer = renderPlate(plateWidth, height, 57);
  if (!ctx || !base || !shimmer) return null;

  return (seconds) => {
    // The probe slides slowly back and forth while the speckle breathes between two plates.
    const shift = -(plateWidth - width) * (0.5 - 0.5 * Math.cos(seconds * 0.42));
    ctx.globalAlpha = 1;
    ctx.drawImage(base, shift, 0);
    ctx.globalAlpha = 0.5 - 0.4 * Math.cos(seconds * 1.7);
    ctx.drawImage(shimmer, shift, 0);
    ctx.globalAlpha = 1;
  };
}
