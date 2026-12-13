'use client';

import { useEffect, useRef, type ReactNode } from 'react';
import { useTheme } from 'next-themes';

type DuneBand = { base: number; tilt: number; phase: number; top: string; lip: string; lightTop: string; lightLip: string };

const FULL_TURN: number = Math.PI * 2;
const CURVE_STEPS: number = 100;
const MAX_PIXEL_RATIO: number = 2;
const WAVE_AMPLITUDE: number = 0.065;
// 从远至近绘制七个完整纸层，暖灰仅在中间一层露出。
const BANDS: readonly DuneBand[] = [
  { base: 0.9, tilt: -0.1, phase: 0.6, top: '#141619', lip: '#292d32', lightTop: '#d2d4d0', lightLip: '#e4e6e1' },
  { base: 0.76, tilt: -0.07, phase: 1.2, top: '#1f2429', lip: '#363d45', lightTop: '#afb5b2', lightLip: '#d3d8d4' },
  { base: 0.63, tilt: -0.02, phase: 1.9, top: '#121315', lip: '#24272b', lightTop: '#d7d7d0', lightLip: '#e9e9e2' },
  { base: 0.5, tilt: 0.02, phase: 2.4, top: '#4c4944', lip: '#8a857c', lightTop: '#9a9282', lightLip: '#c8c0af' },
  { base: 0.37, tilt: 0.05, phase: 2.7, top: '#1f2429', lip: '#363d45', lightTop: '#b9bfbb', lightLip: '#d8ddd7' },
  { base: 0.24, tilt: 0.08, phase: 3.2, top: '#121315', lip: '#24272b', lightTop: '#deded7', lightLip: '#f0efe9' },
  { base: 0.1, tilt: 0.11, phase: 3.6, top: '#101113', lip: '#24272b', lightTop: '#e4e3dc', lightLip: '#f5f4ee' },
];

function drawBand(context: CanvasRenderingContext2D, band: DuneBand, dimensions: { width: number; height: number; dark: boolean }): void {
  const { width, height, dark } = dimensions;
  const gradient: CanvasGradient = context.createLinearGradient(0, height * (band.base - 0.22), 0, height * (band.base + 0.08));
  gradient.addColorStop(0, dark ? band.top : band.lightTop);
  gradient.addColorStop(1, dark ? band.lip : band.lightLip);
  context.fillStyle = gradient;
  context.shadowColor = dark ? '#0000009e' : '#57504442';
  context.shadowBlur = height * 0.035;
  context.shadowOffsetY = height * 0.022;
  context.beginPath();
  context.moveTo(-width * 0.1, -height * 0.2);
  context.lineTo(width * 1.1, -height * 0.2);
  for (let step: number = CURVE_STEPS; step >= 0; step -= 1) {
    const position: number = (step / CURVE_STEPS) * 1.2 - 0.1;
    const curve: number = band.base + band.tilt * position + WAVE_AMPLITUDE * Math.sin(FULL_TURN * position * 0.8 + band.phase);
    context.lineTo(position * width, curve * height);
  }
  context.closePath();
  context.fill();
}

function drawDunes(canvas: HTMLCanvasElement, dark: boolean): void {
  const context: CanvasRenderingContext2D | null = canvas.getContext('2d');
  const width: number = canvas.clientWidth;
  const height: number = canvas.clientHeight;
  if (!context || !width || !height) return;

  const ratio: number = Math.min(window.devicePixelRatio, MAX_PIXEL_RATIO);
  canvas.width = Math.round(width * ratio);
  canvas.height = Math.round(height * ratio);
  context.scale(ratio, ratio);
  context.fillStyle = dark ? '#141619' : '#dedbd3';
  context.fillRect(0, 0, width, height);
  BANDS.forEach((band: DuneBand) => drawBand(context, band, { width, height, dark }));
}

export function HeroArt(): ReactNode {
  const canvas = useRef<HTMLCanvasElement>(null);
  const { resolvedTheme } = useTheme();
  useEffect(() => {
    const element: HTMLCanvasElement | null = canvas.current;
    if (!element) return;
    // 静态绘制，仅在尺寸变化时重绘，避免持续动画占用移动端电量。
    const dark: boolean = resolvedTheme === 'dark';
    drawDunes(element, dark);
    const observer: ResizeObserver = new ResizeObserver(() => drawDunes(element, dark));
    observer.observe(element);
    return () => observer.disconnect();
  }, [resolvedTheme]);

  return (
    <div className="dune-field" aria-hidden="true">
      <canvas ref={canvas} />
    </div>
  );
}
