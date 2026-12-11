'use client';
import { createContext, useContext, useState, useEffect, useCallback, type ComponentProps, type CSSProperties, type ReactNode, type ReactElement } from 'react';
import { useRender } from '@base-ui/react/use-render';
import { PanelLeftIcon } from 'lucide-react';
import { useIsMobile } from '~/hooks/use-mobile';
import { Sheet, SheetContent, SheetTitle } from './sheet';
import { Button } from './button';
import { Tooltip, TooltipContent, TooltipTrigger } from './tooltip';
import { cn } from '~/lib/utils';
type SidebarState = {
  open: boolean;
  state: 'expanded' | 'collapsed';
  setOpen: (open: boolean) => void;
  openMobile: boolean;
  setOpenMobile: (open: boolean) => void;
  isMobile: boolean;
  toggleSidebar: () => void;
};
const SidebarContext = createContext<SidebarState | null>(null);
export function useSidebar(): SidebarState {
  const value = useContext(SidebarContext);
  if (!value) throw new Error('Sidebar 组件必须位于 SidebarProvider 内');
  return value;
}
// 桌面折叠与移动浮层分别持有状态，受控值优先且不修改调用方输入。
export function SidebarProvider({
  children,
  className,
  style,
  defaultOpen,
  open: on,
  onOpenChange,
  ...props
}: ComponentProps<'div'> & { defaultOpen?: boolean; open?: boolean; onOpenChange?: (value: boolean) => void }): ReactNode {
  const [local, setLocal] = useState<boolean>(defaultOpen ?? true);
  const [openMobile, setOpenMobile] = useState<boolean>(false);
  const isMobile = useIsMobile();
  const open = on ?? local;
  const setOpen = useCallback(
    (value: boolean): void => {
      if (onOpenChange) onOpenChange(value);
      else setLocal(value);
    },
    [onOpenChange]
  );
  const toggleSidebar = useCallback((): void => {
    if (isMobile) setOpenMobile(!openMobile);
    else setOpen(!open);
  }, [isMobile, openMobile, open, setOpen]);
  useEffect(() => {
    const handler = (event: KeyboardEvent): void => {
      if ((event.metaKey || event.ctrlKey) && event.key === 'b') {
        event.preventDefault();
        toggleSidebar();
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [toggleSidebar]);
  const variables: CSSProperties = { '--sidebar-width': '15rem', '--sidebar-width-icon': '3.5rem', ...style } as CSSProperties;
  return (
    <SidebarContext value={{ open, state: open ? 'expanded' : 'collapsed', setOpen, openMobile, setOpenMobile, isMobile, toggleSidebar }}>
      <div data-slot="sidebar-wrapper" className={cn('group/sidebar-wrapper flex min-h-svh w-full', className)} style={variables} {...props}>
        {children}
      </div>
    </SidebarContext>
  );
}
export function Sidebar({
  children,
  className,
  collapsible,
  side,
  variant,
  ...props
}: ComponentProps<'aside'> & { collapsible?: 'icon' | 'offcanvas' | 'none'; side?: 'left' | 'right'; variant?: 'sidebar' | 'floating' | 'inset' }): ReactNode {
  const state = useSidebar();
  if (state.isMobile)
    return (
      <Sheet open={state.openMobile} onOpenChange={state.setOpenMobile}>
        <SheetContent side={side ?? 'left'} className="w-72 p-0">
          <SheetTitle className="sr-only">Navigation</SheetTitle>
          <aside className={cn('flex h-full flex-col', className)} {...props}>
            {children}
          </aside>
        </SheetContent>
      </Sheet>
    );
  return (
    <aside
      data-slot="sidebar"
      data-sidebar="sidebar"
      data-state={state.state}
      data-collapsible={!state.open ? collapsible : undefined}
      data-variant={variant}
      className={cn('group group/sidebar bg-sidebar sticky top-0 flex h-svh shrink-0 flex-col overflow-hidden border-r transition-[width] duration-300', className)}
      style={{ width: state.open ? 'var(--sidebar-width)' : 'var(--sidebar-width-icon)' }}
      {...props}>
      {children}
    </aside>
  );
}
export function SidebarTrigger({ onClick, ...props }: ComponentProps<typeof Button>): ReactNode {
  const { toggleSidebar } = useSidebar();
  return (
    <Button
      variant="ghost"
      icon
      size="small"
      aria-label="Toggle sidebar"
      data-slot="sidebar-trigger"
      onClick={(event) => {
        onClick?.(event);
        toggleSidebar();
      }}
      {...props}>
      <PanelLeftIcon />
    </Button>
  );
}
export function SidebarRail(props: ComponentProps<'button'>): ReactNode {
  const { toggleSidebar } = useSidebar();
  return <button type="button" tabIndex={-1} aria-label="Toggle sidebar" className="absolute inset-y-0 right-0 w-1 cursor-col-resize" onClick={toggleSidebar} {...props} />;
}
type MenuButtonProps = useRender.ComponentProps<'button'> & {
  isActive?: boolean;
  tooltip?: string;
  size?: 'sm' | 'default' | 'lg';
  variant?: 'default' | 'outline';
};
export function SidebarMenuButton({ render, ref, className, isActive, tooltip, size, variant, ...props }: MenuButtonProps): ReactElement {
  const { state, isMobile } = useSidebar();
  const element: ReactElement = useRender({
    defaultTagName: 'button',
    render,
    ref,
    props: {
      ...props,
      type: 'button',
      'data-slot': 'sidebar-menu-button',
      'data-sidebar': 'menu-button',
      'data-active': isActive || undefined,
      'data-size': size,
      'data-variant': variant,
      title: tooltip,
      className: cn(
        'ui-trigger flex w-full items-center gap-3 overflow-hidden rounded-lg px-3 py-2.5 text-left text-sm text-muted-foreground hover:bg-accent data-active:bg-accent data-active:text-primary [&_svg]:size-4 [&_svg]:shrink-0',
        className
      ),
    },
  });
  // 折叠后保留可读名称和真正的键盘/悬停 Tooltip，触屏使用展开目录。
  if (!tooltip || state !== 'collapsed' || isMobile) return element;
  return (
    <Tooltip>
      <TooltipTrigger render={element} aria-label={tooltip} />
      <TooltipContent side="right">{tooltip}</TooltipContent>
    </Tooltip>
  );
}
export function SidebarInset({ className, ...props }: ComponentProps<'main'>): ReactNode {
  return <main data-slot="sidebar-inset" className={cn('min-w-0 flex-1', className)} {...props} />;
}
export function SidebarHeader({ className, ...props }: ComponentProps<'div'>): ReactNode {
  return <div data-slot="sidebar-header" className={cn('flex flex-col gap-2 p-4', className)} {...props} />;
}
export function SidebarFooter({ className, ...props }: ComponentProps<'div'>): ReactNode {
  return <div data-slot="sidebar-footer" className={cn('mt-auto p-4', className)} {...props} />;
}
export function SidebarContent({ className, ...props }: ComponentProps<'div'>): ReactNode {
  return <div data-slot="sidebar-content" className={cn('min-h-0 flex-1 overflow-y-auto p-2', className)} {...props} />;
}
export function SidebarGroup({ className, ...props }: ComponentProps<'div'>): ReactNode {
  return <div data-slot="sidebar-group" className={cn('relative grid gap-2 p-2', className)} {...props} />;
}
export function SidebarGroupContent({ className, ...props }: ComponentProps<'div'>): ReactNode {
  return <div data-slot="sidebar-group-content" className={cn('w-full', className)} {...props} />;
}
export function SidebarGroupLabel({ className, ...props }: ComponentProps<'div'>): ReactNode {
  return <div data-slot="sidebar-group-label" className={cn('text-muted-foreground px-3 text-xs', className)} {...props} />;
}
export function SidebarMenu({ className, ...props }: ComponentProps<'ul'>): ReactNode {
  return <ul data-slot="sidebar-menu" className={cn('grid list-none gap-1', className)} {...props} />;
}
export function SidebarMenuItem({ className, ...props }: ComponentProps<'li'>): ReactNode {
  return <li data-slot="sidebar-menu-item" className={cn('relative min-w-0', className)} {...props} />;
}
export function SidebarSeparator({ className, ...props }: ComponentProps<'hr'>): ReactNode {
  return <hr data-slot="sidebar-separator" className={cn('border-border mx-3', className)} {...props} />;
}
