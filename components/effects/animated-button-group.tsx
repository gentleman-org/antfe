'use client';

import { useId, useState, type ReactNode } from 'react';
import { LayoutGroup, m } from 'motion/react';
import { ToggleGroup, ToggleGroupItem } from '~/components/baseui/toggle-group';
import { INSTANT, springs } from '~/components/motion/tokens';
import { useReducedMotionPreference } from '~/hooks/use-reduced-motion';
import type { ControlSize } from '~/lib/ui/control-size';

export type AnimatedGroupItem = { value: string; label: string; icon: ReactNode; disabled?: boolean };
type AnimatedGroupProps = {
  items: readonly AnimatedGroupItem[];
  value: string;
  onValueChange: (value: string) => void;
  label: string;
  appearance: 'joined' | 'expanding';
  size?: ControlSize;
};

// 复用旧站展开按钮组的交互思路，底层改用当前Base UI roving focus与尺寸。
export function AnimatedButtonGroup({ items, value, onValueChange, label, appearance, size }: AnimatedGroupProps): ReactNode {
  const scope = useId();
  const [hovered, setHovered] = useState<string | null>(null);
  const reduced = useReducedMotionPreference();
  return (
    <LayoutGroup id={scope}>
      <ToggleGroup
        size={size}
        value={[value]}
        onValueChange={(values) => {
          if (values[0]) onValueChange(values[0]);
        }}
        multiple={false}
        aria-label={label}
        onPointerLeave={() => setHovered(null)}
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) setHovered(null);
        }}>
        {items.map((item) => (
          <ToggleGroupItem
            key={item.value}
            value={item.value}
            disabled={item.disabled}
            aria-label={item.label}
            className="relative isolate gap-2"
            onPointerEnter={() => setHovered(item.value)}
            onFocus={() => setHovered(item.value)}>
            {value === item.value && (
              <m.span
                aria-hidden
                layoutId="group-highlight"
                className="bg-card pointer-events-none absolute inset-0 -z-1 rounded-[inherit] shadow-(--shadow-resting)"
                transition={reduced ? INSTANT : springs.snappy}
              />
            )}
            {item.icon}
            <m.span
              aria-hidden
              className="overflow-hidden whitespace-nowrap"
              initial={false}
              animate={{
                width: appearance === 'joined' || value === item.value || hovered === item.value ? 'auto' : 0,
                opacity: appearance === 'joined' || value === item.value || hovered === item.value ? 1 : 0,
              }}
              transition={reduced ? INSTANT : springs.snappy}>
              {item.label}
            </m.span>
          </ToggleGroupItem>
        ))}
      </ToggleGroup>
    </LayoutGroup>
  );
}
