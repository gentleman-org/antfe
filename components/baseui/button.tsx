'use client';
import type { ComponentProps, ReactNode } from 'react';
import { Button as P } from '@base-ui/react/button';
import { useRender } from '@base-ui/react/use-render';
import { cva, type VariantProps } from 'class-variance-authority';
import { mergeClassName } from '~/lib/ui/class-name';
import { cn } from '~/lib/utils';
import { useControlSize } from '~/lib/ui/control-size';
// 类型化变体只决定呈现，交互和 render 组合直接由原语维护。
export const buttonVariants = cva('ui-button', {
  variants: {
    variant: {
      default: 'border-transparent bg-primary text-primary-foreground hover:bg-(--primary-hover)',
      outline: 'border-border bg-card text-foreground hover:border-(--primary-border) hover:bg-accent',
      secondary: 'border-transparent bg-muted text-foreground hover:bg-(--surface-strong)',
      flat: 'border-transparent bg-accent text-(--primary-text) hover:bg-primary/15',
      bordered: 'border-(--primary-border) bg-transparent text-(--primary-text) hover:bg-accent',
      mono: 'border-transparent bg-foreground text-background hover:opacity-85',
      ghost: 'border-transparent bg-transparent text-muted-foreground hover:bg-muted hover:text-foreground',
      destructive: 'border-transparent bg-destructive/10 text-destructive hover:bg-destructive/15',
      link: 'border-transparent bg-transparent text-primary underline-offset-4 hover:underline',
    },
    size: {
      small: 'h-(--control-small) gap-1.5 px-2.5 text-(length:--control-font)',
      default: 'h-(--control-default) gap-2 px-3 text-(length:--control-font)',
      large: 'h-(--control-large) gap-2 px-3.5 text-(length:--control-font)',
    },
    icon: { true: 'ui-control-icon p-0', false: '' },
  },
});
export type ButtonProps = ComponentProps<typeof P> & VariantProps<typeof buttonVariants> & { appearance?: 'default' | 'plain' };
export function Button({ className, variant, size, icon, appearance, type, ...props }: ButtonProps): ReactNode {
  const resolvedSize = useControlSize(size ?? undefined);
  const classes: string = appearance === 'plain' ? 'ui-trigger' : buttonVariants({ variant: variant ?? 'default', size: resolvedSize, icon });
  return (
    <P
      data-slot="button"
      data-variant={variant ?? 'default'}
      data-size={resolvedSize}
      data-icon={icon || undefined}
      type={type ?? 'button'}
      className={mergeClassName(classes, className)}
      {...props}
    />
  );
}

// 导航保持真实链接语义，避免给 anchor 添加 action button 的 role 与空格行为。
export function ButtonLink({ render, ref, className, variant, size, icon, ...props }: useRender.ComponentProps<'a'> & VariantProps<typeof buttonVariants>): ReactNode {
  const resolvedSize = useControlSize(size ?? undefined);
  return useRender({
    defaultTagName: 'a',
    render,
    ref,
    props: {
      ...props,
      'data-slot': 'button-link',
      'data-variant': variant ?? 'default',
      'data-size': resolvedSize,
      'data-icon': icon || undefined,
      className: cn(buttonVariants({ variant: variant ?? 'default', size: resolvedSize, icon }), className),
    },
  });
}
