'use client';
import type { ComponentProps, ReactNode } from 'react';
import { Menubar as P } from '@base-ui/react/menubar';
import { mergeClassName } from '~/lib/ui/class-name';
import { ControlSizeProvider, useControlSize, type ControlSize } from '~/lib/ui/control-size';
import { DropdownMenuTrigger } from './dropdown-menu';
export {
  DropdownMenu as MenubarMenu,
  DropdownMenuContent as MenubarContent,
  DropdownMenuItem as MenubarItem,
  DropdownMenuSeparator as MenubarSeparator,
  DropdownMenuCheckboxItem as MenubarCheckboxItem,
  DropdownMenuRadioGroup as MenubarRadioGroup,
  DropdownMenuRadioItem as MenubarRadioItem,
  DropdownMenuSub as MenubarSub,
  DropdownMenuSubTrigger as MenubarSubTrigger,
  DropdownMenuSubContent as MenubarSubContent,
  DropdownMenuLabel as MenubarLabel,
  DropdownMenuShortcut as MenubarShortcut,
} from './dropdown-menu';
export function Menubar({ className, size, ...props }: ComponentProps<typeof P> & { size?: ControlSize }): ReactNode {
  const resolvedSize = useControlSize(size);
  return (
    <ControlSizeProvider value={resolvedSize}>
      <P
        data-slot="menubar"
        className={mergeClassName('border-border bg-card inline-flex w-fit max-w-full flex-wrap gap-1 rounded-(--radius-control) border p-1', className)}
        {...props}
      />
    </ControlSizeProvider>
  );
}

export function MenubarTrigger({ className, ...props }: ComponentProps<typeof DropdownMenuTrigger>): ReactNode {
  const size = useControlSize(undefined);
  return (
    <DropdownMenuTrigger
      data-size={size}
      className={mergeClassName('ui-trigger ui-toolbar-action hover:bg-accent data-popup-open:bg-accent cursor-pointer rounded-lg', className)}
      {...props}
    />
  );
}
