import type { ReactNode } from 'react';
import { cn } from '~/lib/utils';

type SeriesPoint = { label: string; value: number; secondary?: number };
type SeriesChartProps = {
  points: readonly SeriesPoint[];
  label: string;
  secondaryLabel: string;
  kind: 'area' | 'bar' | 'line' | 'donut';
  className?: string;
};
type PlotPoint = { x: number; y: number };
const FULL_PERCENT = 100;
const LINE_WIDTH_PERCENT = 1;
const COLORS: readonly string[] = ['var(--chart-1)', 'var(--chart-2)', 'var(--chart-3)', 'var(--chart-4)', 'var(--chart-5)'];

function colorFor(index: number): string {
  return COLORS[index % COLORS.length];
}

function donutGradient(points: readonly SeriesPoint[]): string {
  const total: number = points.reduce((sum, point) => sum + Math.max(0, point.value), 0);
  if (total === 0) return 'var(--muted)';
  let start: number = 0;
  const segments: string[] = points.map((point, index) => {
    const end: number = start + (Math.max(0, point.value) / total) * FULL_PERCENT;
    const segment: string = colorFor(index) + ' ' + start + '% ' + end + '%';
    start = end;
    return segment;
  });
  return 'conic-gradient(' + segments.join(', ') + ')';
}

function plotPoints(values: readonly number[], position: (value: number) => number): PlotPoint[] {
  return values.map((value, index) => ({
    x: values.length === 1 ? FULL_PERCENT / 2 : (index / (values.length - 1)) * FULL_PERCENT,
    y: FULL_PERCENT - position(value),
  }));
}

function polygon(points: readonly PlotPoint[]): string {
  return 'polygon(' + points.map(({ x, y }) => x + '% ' + y + '%').join(', ') + ')';
}

function Trend({ points, color }: { points: readonly PlotPoint[]; color: string }): ReactNode {
  const top: PlotPoint[] = points.map(({ x, y }) => ({ x, y: y - LINE_WIDTH_PERCENT }));
  const bottom: PlotPoint[] = points.map(({ x, y }) => ({ x, y: y + LINE_WIDTH_PERCENT })).reverse();
  return <div className="absolute inset-0" style={{ background: color, clipPath: polygon([...top, ...bottom]) }} />;
}

export function SeriesChart({ points, label, secondaryLabel, kind, className }: SeriesChartProps): ReactNode {
  const values: number[] = points.map((point) => point.value);
  const secondary: number[] = points.map((point) => point.secondary ?? 0);
  const floor: number = Math.min(0, ...values, ...(kind === 'area' ? [] : secondary));
  const ceiling: number = Math.max(1, ...values, ...(kind === 'area' ? [] : secondary));
  const position = (value: number): number => ((value - floor) / (ceiling - floor)) * FULL_PERCENT;
  const trend: PlotPoint[] = plotPoints(values, position);
  const baseline: number = FULL_PERCENT - position(0);
  const summary: string = points.map((point) => [point.label, point.value, point.secondary].filter((value) => value !== undefined).join(' ')).join('，');

  return (
    <figure role="img" aria-label={[label, secondaryLabel, summary].join('，')} className={cn('grid gap-3', className)}>
      {kind === 'donut' ? (
        <div aria-hidden="true" className="grid size-40 place-items-center justify-self-center rounded-full" style={{ background: donutGradient(points) }}>
          <div className="bg-card size-24 rounded-full" />
        </div>
      ) : (
        <div aria-hidden="true" className="border-border relative mx-2 h-36 border-b">
          {kind === 'bar' && (
            <div className="absolute inset-0 flex justify-around gap-2">
              {points.map((point, index) => (
                <div key={index} className="relative h-full flex-1" title={[point.label, point.value, point.secondary].join(' ')}>
                  {[point.value, point.secondary ?? 0].map((value, series) => (
                    <div
                      key={series}
                      className={cn('absolute w-1/3 rounded-t-sm', series === 0 ? 'start-1/6' : 'start-1/2')}
                      style={{ bottom: Math.min(position(0), position(value)) + '%', height: Math.abs(position(value) - position(0)) + '%', background: colorFor(series) }}
                    />
                  ))}
                </div>
              ))}
            </div>
          )}
          {kind === 'area' && trend.length > 1 && (
            <div
              className="absolute inset-0 opacity-25"
              style={{ background: colorFor(0), clipPath: polygon([{ x: 0, y: baseline }, ...trend, { x: FULL_PERCENT, y: baseline }]) }}
            />
          )}
          {(kind === 'area' || kind === 'line') && <Trend points={trend} color={colorFor(0)} />}
          {kind === 'line' && <Trend points={plotPoints(secondary, position)} color={colorFor(1)} />}
        </div>
      )}
      <div aria-hidden="true" className="text-muted-foreground flex flex-wrap justify-around gap-2 text-xs">
        {points.map((point, index) => (
          <span key={index} title={String(point.value)}>
            {point.label}
          </span>
        ))}
      </div>
    </figure>
  );
}
