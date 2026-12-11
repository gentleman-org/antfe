'use client';
import type { ComponentProps, ReactNode } from 'react';
import { Select as P } from '@base-ui/react/select';
import { CheckIcon, ChevronDownIcon } from 'lucide-react';
import { mergeClassName } from '~/lib/ui/class-name';
import { usePortalContainer } from '~/lib/ui/portal';
import { useControlSize, type ControlSize } from '~/lib/ui/control-size';
// 值类型保持泛型，由调用方声明允许的选项。
export const Select = P.Root;
export const SelectGroup = P.Group;
export const SelectValue = P.Value;
export const SelectLabel = P.GroupLabel;
export const SelectSeparator = P.Separator;
export function SelectTrigger({ className, size, children, ...props }: ComponentProps<typeof P.Trigger> & { size?: ControlSize }): ReactNode {
  const resolvedSize = useControlSize(size);
  return (
    <P.Trigger
      data-slot="select-trigger"
      data-size={resolvedSize}
      className={mergeClassName('ui-input inline-flex w-auto items-center justify-between gap-3', className)}
      {...props}>
      {children}
      <P.Icon>
        <ChevronDownIcon className="text-muted-foreground size-4" />
      </P.Icon>
    </P.Trigger>
  );
}
type ContentProps = ComponentProps<typeof P.Popup> & Pick<ComponentProps<typeof P.Positioner>, 'side' | 'align' | 'sideOffset' | 'alignOffset'>;
// Select 首次交互后保留 DOM，关闭阶段由原语按动画结束状态管理。
export function SelectContent({ className, children, side, align, sideOffset, alignOffset, ...props }: ContentProps): ReactNode {
  const container = usePortalContainer();
  return (
    <P.Portal container={container}>
      <P.Positioner className="z-50 outline-none" alignItemWithTrigger={false} side={side} align={align ?? 'start'} sideOffset={sideOffset ?? 6} alignOffset={alignOffset}>
        <P.Popup data-slot="select-content" className={mergeClassName('ui-popup min-w-(--anchor-width) p-1', className)} {...props}>
          <P.List className="max-h-72 overflow-y-auto outline-none">{children}</P.List>
        </P.Popup>
      </P.Positioner>
    </P.Portal>
  );
}
export function SelectItem({ className, children, ...props }: ComponentProps<typeof P.Item>): ReactNode {
  return (
    <P.Item data-slot="select-item" className={mergeClassName('ui-menu-item justify-between', className)} {...props}>
      <P.ItemText>{children}</P.ItemText>
      <P.ItemIndicator>
        <CheckIcon className="size-4" />
      </P.ItemIndicator>
    </P.Item>
  );
}
