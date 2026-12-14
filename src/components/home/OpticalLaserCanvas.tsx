'use client';

import { useEffect, useRef } from 'react';

type Props = {
  /** 0–1. Brightness of the beam; eased toward on every frame. */
  intensity?: number;
  /** 0–1. Horizontal position of the beam within the canvas. */
  x?: number;
  className?: string;
};

const VERT = `
attribute vec2 aPos;
void main() { gl_Position = vec4(aPos, 0.0, 1.0); }
`;

// A thin champagne optical beam with a soft taupe halo, faint atmospheric shimmer and a slow breath.
const FRAG = `
precision mediump float;
uniform vec2 uRes;
uniform float uTime;
uniform float uIntensity;
uniform float uX;

float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p) {
  vec2 i = floor(p); vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x), u.y);
}
float fbm(vec2 p) {
  float v = 0.0; float a = 0.5;
  for (int i = 0; i < 4; i++) { v += a * noise(p); p *= 2.03; a *= 0.5; }
  return v;
}

void main() {
  vec2 uv = gl_FragCoord.xy / uRes;
  float aspect = uRes.x / uRes.y;
  float dx = (uv.x - uX) * aspect;

  float breath = 0.82 + 0.18 * sin(uTime * 0.9);
  float drift = fbm(vec2(uv.y * 3.0 - uTime * 0.12, uTime * 0.05));
  dx += (drift - 0.5) * 0.012;

  float core = exp(-pow(abs(dx) / 0.0026, 1.6));
  float glow = exp(-abs(dx) / 0.028) * 0.55;
  float haze = exp(-abs(dx) / 0.16) * 0.22;

  float shimmer = fbm(vec2(dx * 9.0, uv.y * 5.0 - uTime * 0.35));
  haze *= 0.55 + 0.9 * shimmer;

  // Fade toward the top and bottom edges so the beam reads as light, not a drawn line.
  float vfade = smoothstep(0.0, 0.22, uv.y) * smoothstep(1.0, 0.7, uv.y);

  vec3 champagne = vec3(0.918, 0.843, 0.773);
  vec3 taupe = vec3(0.604, 0.514, 0.459);
  vec3 col = champagne * (core * 1.2 + glow) + taupe * haze;
  float a = clamp((core + glow * 0.8 + haze) * vfade * breath * uIntensity, 0.0, 1.0);
  gl_FragColor = vec4(col * vfade * breath * uIntensity, a);
}
`;

function compile(gl: WebGLRenderingContext, type: number, src: string) {
  const sh = gl.createShader(type);
  if (!sh) return null;
  gl.shaderSource(sh, src);
  gl.compileShader(sh);
  if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
    gl.deleteShader(sh);
    return null;
  }
  return sh;
}

/**
 * Raw WebGL optical beam. Decorative only: pointer-events none, aria-hidden.
 * Caps DPR at 2, pauses off-screen and in hidden tabs, renders one still frame under reduced motion,
 * and releases every GL resource on unmount. Without WebGL it renders nothing.
 */
export default function OpticalLaserCanvas({ intensity = 1, x = 0.5, className = '' }: Props) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const target = useRef({ intensity, x });
  const snapRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    target.current = { intensity, x };
    snapRef.current?.();
  }, [intensity, x]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const gl = canvas.getContext('webgl', { alpha: true, premultipliedAlpha: true, antialias: false });
    if (!gl) {
      canvas.style.display = 'none';
      return;
    }

    const vs = compile(gl, gl.VERTEX_SHADER, VERT);
    const fs = compile(gl, gl.FRAGMENT_SHADER, FRAG);
    const program = gl.createProgram();
    if (!vs || !fs || !program) {
      canvas.style.display = 'none';
      return;
    }
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      canvas.style.display = 'none';
      return;
    }
    gl.useProgram(program);

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const aPos = gl.getAttribLocation(program, 'aPos');
    gl.enableVertexAttribArray(aPos);
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

    const uRes = gl.getUniformLocation(program, 'uRes');
    const uTime = gl.getUniformLocation(program, 'uTime');
    const uIntensity = gl.getUniformLocation(program, 'uIntensity');
    const uX = gl.getUniformLocation(program, 'uX');

    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const state = { intensity: 0, x: target.current.x };
    let raf = 0;
    let visible = false;
    let start = performance.now();

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.max(1, Math.round(canvas.clientWidth * dpr));
      const h = Math.max(1, Math.round(canvas.clientHeight * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
      gl.viewport(0, 0, canvas.width, canvas.height);
    };

    const draw = (t: number) => {
      state.intensity += (target.current.intensity - state.intensity) * 0.06;
      state.x += (target.current.x - state.x) * 0.05;
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.uniform2f(uRes, canvas.width, canvas.height);
      gl.uniform1f(uTime, t);
      gl.uniform1f(uIntensity, state.intensity);
      gl.uniform1f(uX, state.x);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };

    const loop = (now: number) => {
      draw((now - start) / 1000);
      raf = requestAnimationFrame(loop);
    };

    const snap = () => {
      if (!reduced || !visible || document.hidden) return;
      state.intensity = target.current.intensity;
      state.x = target.current.x;
      draw(1.2);
    };
    snapRef.current = snap;

    const sync = () => {
      cancelAnimationFrame(raf);
      raf = 0;
      if (!visible || document.hidden) return;
      if (reduced) {
        snap();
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
      gl.deleteBuffer(buffer);
      gl.detachShader(program, vs);
      gl.detachShader(program, fs);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
      gl.deleteProgram(program);
      gl.getExtension('WEBGL_lose_context')?.loseContext();
    };
  }, []);

  return <canvas ref={canvasRef} aria-hidden className={`pointer-events-none block h-full w-full ${className}`} />;
}
