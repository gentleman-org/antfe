'use client';

import { useEffect, useRef, type ReactNode } from 'react';

type Point = { x: number; y: number; z: number };
type Frame = { center: Point; normal: Point; binormal: Point };
type Segment = { points: Point[]; depth: number; strand: number };

const TURN = Math.PI * 2;
const STEPS = 288;
const STRANDS = 72;
const SEGMENT_LENGTH = 12;
const TUBE_RADIUS = 0.36;
const CAMERA_DISTANCE = 8;
const MAX_PIXEL_RATIO = 2;

function knot(t: number): Point {
  const radius: number = 1.54 + 0.48 * Math.cos(3 * t);
  return { x: radius * Math.cos(2 * t), y: radius * Math.sin(2 * t), z: 0.48 * Math.sin(3 * t) };
}

function unit(point: Point): Point {
  const length: number = Math.hypot(point.x, point.y, point.z);
  return { x: point.x / length, y: point.y / length, z: point.z / length };
}

function cross(a: Point, b: Point): Point {
  return { x: a.y * b.z - a.z * b.y, y: a.z * b.x - a.x * b.z, z: a.x * b.y - a.y * b.x };
}

function frame(t: number): Frame {
  const center: Point = knot(t);
  const next: Point = knot(t + TURN / STEPS);
  const tangent: Point = unit({ x: next.x - center.x, y: next.y - center.y, z: next.z - center.z });
  const binormal: Point = unit(cross(tangent, { x: Math.cos(2 * t), y: Math.sin(2 * t), z: 0 }));
  return { center, normal: cross(binormal, tangent), binormal };
}

function project(point: Point): Point {
  const tilt: number = 0.52;
  const rotation: number = -0.42;
  const y: number = point.y * Math.cos(tilt) - point.z * Math.sin(tilt);
  const z: number = point.y * Math.sin(tilt) + point.z * Math.cos(tilt);
  const zoom: number = CAMERA_DISTANCE / (CAMERA_DISTANCE - z);
  return {
    x: (point.x * Math.cos(rotation) - y * Math.sin(rotation)) * zoom,
    y: (point.x * Math.sin(rotation) + y * Math.cos(rotation)) * zoom,
    z,
  };
}

function strandPoint({ center, normal, binormal }: Frame, strand: number, step: number): Point {
  const angle: number = ((strand / STRANDS) * TURN + (step / STEPS) * TURN) % TURN;
  const radius: number = TUBE_RADIUS + 0.04 * Math.sin(strand * 17);
  const u: number = Math.cos(angle) * radius;
  const v: number = Math.sin(angle) * radius;
  return project({
    x: center.x + normal.x * u + binormal.x * v,
    y: center.y + normal.y * u + binormal.y * v,
    z: center.z + normal.z * u + binormal.z * v,
  });
}

function buildSegments(): Segment[] {
  const frames: Frame[] = Array.from({ length: STEPS + 1 }, (_, step) => frame((step / STEPS) * TURN));
  return Array.from({ length: STRANDS }, (_, strand) => {
    const points: Point[] = frames.map((item, step) => strandPoint(item, strand, step));
    return Array.from({ length: STEPS / SEGMENT_LENGTH }, (_, index) => {
      const start: number = index * SEGMENT_LENGTH;
      const segment: Point[] = points.slice(start, start + SEGMENT_LENGTH + 1);
      const depth: number = segment.reduce((sum, point) => sum + point.z, 0) / segment.length;
      return { points: segment, depth, strand };
    });
  })
    .flat()
    .sort((a, b) => a.depth - b.depth);
}

function draw(canvas: HTMLCanvasElement, segments: Segment[]): void {
  const context: CanvasRenderingContext2D | null = canvas.getContext('2d');
  const { width, height } = canvas.getBoundingClientRect();
  if (!context || !width || !height) return;

  const ratio: number = Math.min(window.devicePixelRatio, MAX_PIXEL_RATIO);
  canvas.width = Math.round(width * ratio);
  canvas.height = Math.round(height * ratio);
  const scale: number = Math.min(width, height) * 0.205;
  context.setTransform(ratio, 0, 0, ratio, canvas.width / 2, canvas.height / 2);
  context.lineCap = 'round';
  for (const { points, depth, strand } of segments) {
    const emphasis: boolean = strand % 11 === 0;
    const light: number = Math.max(0, Math.min(1, (depth + 0.8) / 1.8));
    context.strokeStyle = `hsla(${214 + light * 13}, 100%, ${48 + light * 33}%, ${0.19 + light * 0.62})`;
    context.lineWidth = emphasis ? 1.5 : 0.82;
    context.shadowBlur = emphasis ? 8 : 0;
    context.shadowColor = '#3e75ff';
    context.beginPath();
    points.forEach(({ x, y }, index) => {
      if (index === 0) context.moveTo(x * scale, y * scale);
      else context.lineTo(x * scale, y * scale);
    });
    context.stroke();
  }
}

export function HeroArt(): ReactNode {
  const canvas = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const element: HTMLCanvasElement | null = canvas.current;
    if (!element) return;
    const segments: Segment[] = buildSegments();
    const observer: ResizeObserver = new ResizeObserver(() => draw(element, segments));
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="home-hero-art" aria-hidden="true">
      <canvas ref={canvas} />
    </div>
  );
}
