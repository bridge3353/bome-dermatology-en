'use client';

import { useEffect, useRef } from 'react';

type Props = {
  /** Active clinical depth chapter: 0 surface, 1 dermis/SMAS, 2 muscle, 3 cellular recovery. */
  beatIndex: number;
  className?: string;
};

const TAU = Math.PI * 2;
const LAYERS = [
  { yRatio: 0.29, label: '0.05 mm · Epidermis', mobileLabel: '0.05 mm · Epidermis', baseAlpha: 0.36 },
  { yRatio: 0.46, label: '1.5–3.0 mm · Dermis Matrix', mobileLabel: '1.5–3.0 mm · Dermis', baseAlpha: 0.30 },
  { yRatio: 0.63, label: '4.5 mm · SMAS Fascia', mobileLabel: '4.5 mm · SMAS', baseAlpha: 0.34 },
  { yRatio: 0.79, label: 'Mimetic Muscle & Support', mobileLabel: 'Mimetic Muscle', baseAlpha: 0.26 },
] as const;

/**
 * Interactive histological & physical skin-depth canvas rendered over #14110F obsidian ground.
 * Visualizes anatomical target layers cleanly separated from interior architectural spaces.
 */
export default function SkinDepthOpticsCanvas({ beatIndex, className = '' }: Props) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const targetRef = useRef(beatIndex);
  const snapRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    targetRef.current = beatIndex;
    snapRef.current?.();
  }, [beatIndex]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const weights = [0, 0, 0, 0];
    weights[targetRef.current] = 1;

    let raf = 0;
    let visible = false;
    let w = 1;
    let h = 1;
    let dpr = 1;
    let start = performance.now();

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = Math.max(1, canvas.clientWidth);
      h = Math.max(1, canvas.clientHeight);
      const cw = Math.round(w * dpr);
      const ch = Math.round(h * dpr);
      if (canvas.width !== cw || canvas.height !== ch) {
        canvas.width = cw;
        canvas.height = ch;
      }
    };

    const draw = (t: number) => {
      for (let i = 0; i < 4; i++) {
        const tgt = i === targetRef.current ? 1 : 0;
        weights[i] += (tgt - weights[i]) * (reduced ? 1 : 0.075);
      }

      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.fillStyle = '#14110F';
      ctx.fillRect(0, 0, w, h);

      // Architectural coordinate columns kept very faint
      ctx.strokeStyle = 'rgba(234, 215, 197, 0.045)';
      ctx.lineWidth = 1;
      for (let gx = w * 0.14; gx < w * 0.92; gx += w * 0.18) {
        ctx.beginPath();
        ctx.moveTo(gx, h * 0.14);
        ctx.lineTo(gx, h * 0.92);
        ctx.stroke();
      }

      const [wMap, wHifu, wMuscle, wRecovery] = weights;
      const scanX = w * (0.24 + 0.52 * (0.5 + 0.5 * Math.sin(t * 0.65)));

      // 1. Subtle collagen & fascia undulating horizons + layer labels (placed clear of top-left badge)
      LAYERS.forEach((layer, idx) => {
        const emphasis =
          idx === 0
            ? Math.max(wMap * 0.95, wRecovery * 0.72)
            : idx === 1
              ? Math.max(wHifu * 0.85, wRecovery * 0.65)
              : idx === 2
                ? Math.max(wHifu * 1.0, wMuscle * 0.68)
                : wMuscle * 0.95;

        const baseY = h * layer.yRatio;
        const amp = idx === 0 ? 5 : idx === 2 ? 4 : 8;
        const liftShift = idx >= 2 ? -wMuscle * Math.max(0, Math.sin(t * 1.4)) * 5 : 0;

        ctx.beginPath();
        for (let x = w * 0.06; x <= w * 0.94; x += 6) {
          const wave = Math.sin(x * 0.012 + idx * 1.3 + t * 0.8) * amp;
          const y = baseY + wave + liftShift;
          if (x === w * 0.06) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        const alpha = layer.baseAlpha * 0.55 + emphasis * 0.55;
        ctx.strokeStyle = `rgba(234, 215, 197, ${alpha.toFixed(3)})`;
        ctx.lineWidth = 1 + emphasis * 1.4;
        ctx.stroke();

        // Fill delicate tissue sheen between epidermis & SMAS when dermal layers are active
        if (idx === 1 && wHifu + wRecovery > 0.08) {
          ctx.strokeStyle = `rgba(154, 131, 117, ${(0.12 * (wHifu + wRecovery)).toFixed(3)})`;
          ctx.lineWidth = 1;
          for (let sub = -1; sub <= 1; sub += 2) {
            ctx.beginPath();
            for (let x = w * 0.08; x <= w * 0.92; x += 10) {
              const y = baseY + sub * 24 + Math.sin(x * 0.018 - idx + t * 0.55) * 6;
              if (x === w * 0.08) ctx.moveTo(x, y);
              else ctx.lineTo(x, y);
            }
            ctx.stroke();
          }
        }

        // Depth caption along lower-left clear zone
        const labelX = w < 520 ? w * 0.06 : w * 0.07;
        ctx.font = `${emphasis > 0.35 ? 600 : 400} ${w < 520 ? 11 : 12}px "Plus Jakarta Sans", sans-serif`;
        ctx.fillStyle = `rgba(234, 215, 197, ${(0.36 + emphasis * 0.58).toFixed(3)})`;
        ctx.fillText(w < 520 ? layer.mobileLabel : layer.label, labelX, baseY - 10 + liftShift);
      });

      // 2. Beat 0: 3D Optical Surface Mapping sweep (0.05 mm)
      if (wMap > 0.02) {
        const surfY = h * LAYERS[0].yRatio;
        const surfGrad = ctx.createLinearGradient(scanX, surfY - 70, scanX, surfY + 28);
        surfGrad.addColorStop(0, `rgba(234, 215, 197, 0)`);
        surfGrad.addColorStop(0.75, `rgba(234, 215, 197, ${(0.58 * wMap).toFixed(3)})`);
        surfGrad.addColorStop(1, `rgba(234, 215, 197, 0)`);
        ctx.strokeStyle = surfGrad;
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.moveTo(scanX, surfY - 70);
        ctx.lineTo(scanX, surfY + 26);
        ctx.stroke();

        // Topographical surface measurement nodes illuminated as optical beam passes
        for (let i = 0; i < 9; i++) {
          const nx = w * 0.14 + i * ((w * 0.72) / 8);
          const ny = surfY + Math.sin(nx * 0.012 + t * 0.8) * 5;
          const hit = Math.exp(-Math.pow((nx - scanX) / (w * 0.14), 2));
          ctx.fillStyle = `rgba(245, 242, 238, ${((0.28 + hit * 0.72) * wMap).toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(nx, ny, 2 + hit * 3, 0, TAU);
          ctx.fill();
        }
      }

      // 3. Beat 1: Focused Ultrasound (4.5 mm SMAS) + Monopolar RF Dermis Warmth
      if (wHifu > 0.02) {
        const smasY = h * LAYERS[2].yRatio;
        const topSurfY = h * LAYERS[0].yRatio;

        // Focused acoustic beam descending from epidermis into SMAS
        const cone = ctx.createLinearGradient(scanX, topSurfY, scanX, smasY + 12);
        cone.addColorStop(0, `rgba(234, 215, 197, ${(0.08 * wHifu).toFixed(3)})`);
        cone.addColorStop(0.8, `rgba(234, 215, 197, ${(0.28 * wHifu).toFixed(3)})`);
        cone.addColorStop(1, `rgba(234, 215, 197, 0)`);
        ctx.fillStyle = cone;
        ctx.beginPath();
        ctx.moveTo(scanX - 38, topSurfY);
        ctx.lineTo(scanX + 38, topSurfY);
        ctx.lineTo(scanX + 6, smasY + 10);
        ctx.lineTo(scanX - 6, smasY + 10);
        ctx.closePath();
        ctx.fill();

        // Thermal coagulation focal nodes along 4.5 mm SMAS Fascia + 3.0 mm Dermis
        for (let k = -4; k <= 4; k++) {
          const fx = w * 0.5 + k * (w * 0.068);
          const fy = smasY + Math.sin(fx * 0.012 + 2 * 1.3 + t * 0.8) * 4;
          const prox = Math.exp(-Math.pow((fx - scanX) / (w * 0.12), 2));
          ctx.fillStyle = `rgba(234, 215, 197, ${((0.25 + prox * 0.75) * wHifu).toFixed(3)})`;
          ctx.beginPath();
          ctx.ellipse(fx, fy, 4 + prox * 3.5, 2.5 + prox * 2, 0, 0, TAU);
          ctx.fill();
          if (prox > 0.25) {
            ctx.strokeStyle = `rgba(154, 131, 117, ${(0.55 * prox * wHifu).toFixed(3)})`;
            ctx.lineWidth = 1.2;
            ctx.beginPath();
            ctx.ellipse(fx, fy, 11 * prox + 4, 6 * prox + 2, 0, 0, TAU);
            ctx.stroke();
          }
        }
      }

      // 4. Beat 2: Muscle Vector Contraction & Radial Acoustic Shockwave
      if (wMuscle > 0.02) {
        const my = h * LAYERS[3].yRatio;
        const cx = w * 0.48;
        const pulse = (t * 0.45) % 1;
        for (let rIdx = 0; rIdx < 3; rIdx++) {
          const phase = (pulse + rIdx / 3) % 1;
          const rad = 18 + phase * (w * 0.26);
          ctx.strokeStyle = `rgba(234, 215, 197, ${((1 - phase) * 0.48 * wMuscle).toFixed(3)})`;
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          ctx.ellipse(cx, my, rad, rad * 0.34, 0, 0, TAU);
          ctx.stroke();
        }
        // Upward vector lift markers toward dermis/SMAS
        for (let v = -1; v <= 1; v++) {
          const vx = cx + v * (w * 0.16);
          ctx.strokeStyle = `rgba(245, 242, 238, ${(0.5 * wMuscle).toFixed(3)})`;
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          ctx.moveTo(vx, my - 8);
          ctx.lineTo(vx, my - 46 - 8 * Math.sin(t * 2 + v));
          ctx.stroke();
        }
      }

      // 5. Beat 3: Cellular Recovery (Filtered broadband light + 10 MHz barrier wave)
      if (wRecovery > 0.02) {
        const epiY = h * LAYERS[0].yRatio;
        const dermY = h * LAYERS[1].yRatio;
        const waveMid = (epiY + dermY) * 0.5;
        ctx.strokeStyle = `rgba(234, 215, 197, ${(0.7 * wRecovery).toFixed(3)})`;
        ctx.lineWidth = 2;
        ctx.beginPath();
        for (let x = w * 0.1; x <= w * 0.9; x += 4) {
          const env = Math.sin(((x - w * 0.1) / (w * 0.8)) * Math.PI);
          const y = waveMid + Math.sin(x * 0.035 - t * 2.2) * 14 * env;
          if (x === w * 0.1) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }

      ctx.restore();
    };

    const snap = () => {
      if (!reduced || !visible || document.hidden) return;
      draw(1.2);
    };
    snapRef.current = snap;

    const loop = (now: number) => {
      draw((now - start) / 1000);
      raf = requestAnimationFrame(loop);
    };

    const sync = () => {
      cancelAnimationFrame(raf);
      raf = 0;
      if (!visible || document.hidden) return;
      if (reduced) {
        draw(1.2);
        return;
      }
      start = performance.now() - 1000;
      raf = requestAnimationFrame(loop);
    };

    const ro = new ResizeObserver(() => {
      resize();
      snap();
    });
    ro.observe(canvas);
    resize();

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    io.observe(canvas);
    document.addEventListener('visibilitychange', sync);

    return () => {
      snapRef.current = null;
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      document.removeEventListener('visibilitychange', sync);
    };
  }, []);

  return <canvas ref={canvasRef} aria-hidden className={`pointer-events-none block h-full w-full ${className}`} />;
}
