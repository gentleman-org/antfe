'use client';

import type { ComponentProps, ReactNode } from 'react';
import { Button, ButtonLink } from '~/components/baseui/button';
import { mergeClassName } from '~/lib/ui/class-name';

// 外观由封装固定；尺寸、ref、表单、禁用和 render 组合继续交给基础按钮。
export type GradientButtonProps = Omit<ComponentProps<typeof Button>, 'variant' | 'appearance'>;
export type GradientButtonLinkProps = Omit<ComponentProps<typeof ButtonLink>, 'variant'>;

// 不添加包装节点和装饰文字，保持原生 button 的焦点与可访问名称。
export function GradientButton({ className, ...props }: GradientButtonProps): ReactNode {
  return <Button {...props} variant="outline" className={mergeClassName('effects-gradient-button', className)} />;
}

// 导航保留真实 anchor 语义，不能用按钮的点击事件代替链接。
export function GradientButtonLink({ className, ...props }: GradientButtonLinkProps): ReactNode {
  return <ButtonLink {...props} variant="outline" className={mergeClassName('effects-gradient-button', className)} />;
}
