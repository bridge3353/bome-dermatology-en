'use client';

import { useEffect, useRef } from 'react';
import { createEchogram, SCAN_DEPTH_MM, type EchogramFrame } from './echogram';

/** Thermal coagulation points along the focal line, as percentages of its width. */
const TCP_POINTS = [6, 17, 28, 39, 50, 61, 72, 83, 94];
/** Matches the scanSweepX duration in globals.css, so each point lights as the sweep crosses it. */
const SWEEP_SECONDS = 3.6;
const FRAME_MS = 1000 / 24;

type Props = {
  depthMm: number;
  color: string;
  /** Diagnostic imaging: the whole window is active and no focal line is drawn. */
  scan?: boolean;
  running: boolean;
  /** Canvas resolution in pixels. */
  resolution: [number, number];
  /** Focal line thickness and point diameter in CSS px. */
  lineWidth?: number;
  pointSize?: number;
};

/** Animated DeepSEE echogram with a sweeping scan line and the focal line of the active transducer. */
export default function DeepSeeViewport({
  depthMm,
  color,
  scan = false,
  running,
  resolution,
  lineWidth = 2,
  pointSize = 7,
}: Props) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const paintRef = useRef<EchogramFrame | null>(null);
  const clockRef = useRef(0);

  useEffect(() => {
    if (!canvasRef.current) return;
    paintRef.current = createEchogram(canvasRef.current);
    paintRef.current?.(clockRef.current);
  }, []);

  useEffect(() => {
    if (!running) return;
    let frame = 0;
    let last = performance.now();
    const tick = (now: number) => {
      frame = requestAnimationFrame(tick);
      const elapsed = now - last;
      if (elapsed < FRAME_MS) return;
      last = now;
      clockRef.current += Math.min(elapsed, 100) / 1000;
      paintRef.current?.(clockRef.current);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [running]);

  const depth = `${(depthMm / SCAN_DEPTH_MM) * 100}%`;

  return (
    <div aria-hidden className="absolute inset-0 overflow-hidden">
      <canvas ref={canvasRef} width={resolution[0]} height={resolution[1]} className="absolute inset-0 h-full w-full" />

      {/* Active imaging window: opens to the full 8 mm during a diagnostic scan */}
      <div
        className="absolute inset-x-0 top-0 transition-[height,opacity] duration-700 ease-quiet"
        style={{ height: scan ? '100%' : depth, backgroundColor: color, opacity: scan ? 0.12 : 0.05 }}
      />

      <div className="scan-sweep absolute inset-0">
        <span className="absolute inset-y-0 left-0 w-[9%] -translate-x-full bg-field-ink opacity-[0.07]" />
        <span className="absolute inset-y-0 left-0 w-[3.5%] -translate-x-full bg-field-ink opacity-[0.12]" />
      </div>

      <div
        className="absolute inset-x-0 transition-[top,opacity] duration-700 ease-quiet"
        style={{ top: depth, opacity: scan ? 0 : 1 }}
      >
        <span className="absolute inset-x-0 -translate-y-1/2" style={{ height: lineWidth, backgroundColor: color }} />
        {TCP_POINTS.map((x) => (
          <span key={x} className="absolute -translate-x-1/2 -translate-y-1/2" style={{ left: `${x}%` }}>
            <span
              className="tcp-point block rounded-full bg-field-ink"
              style={{
                width: pointSize,
                height: pointSize,
                animationDelay: `${((x / 100 - 1) * SWEEP_SECONDS).toFixed(2)}s`,
              }}
            />
          </span>
        ))}
      </div>
    </div>
  );
}
