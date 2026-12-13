'use client';

import { CalendarDays, House, Layers2, MessagesSquare, Plus, type LucideIcon } from 'lucide-react';
import { useLocale } from 'next-intl';
import type { ReactNode } from 'react';
import { Link, usePathname } from '~/lib/i18n/navigation';

type DockItem = { href: string; label: string; Icon: LucideIcon };

export default function MobileDock(): ReactNode {
  const zh: boolean = useLocale() === 'zh-CN';
  const pathname: string = usePathname();
  const items: DockItem[] = [
    { href: '/', label: zh ? '首页' : 'Home', Icon: House },
    { href: '/community', label: zh ? '动态' : 'Timeline', Icon: MessagesSquare },
    { href: '/projects', label: zh ? '项目' : 'Projects', Icon: Layers2 },
    { href: '/activities', label: zh ? '活动' : 'Events', Icon: CalendarDays },
  ];

  // 发布页与编辑页保留完整工作空间，避免 Dock 与编辑器操作栏争夺位置。
  const editing: boolean = /\/(new|edit)$/.test(pathname);
  if (editing) return null;

  return (
    <div className="ant-dock-wrap">
      <nav className="ant-dock" aria-label={zh ? '快捷导航' : 'Quick navigation'}>
        {items.map(({ href, label, Icon }, index: number) => (
          <Link
            key={href}
            href={href}
            className="ant-dock-item"
            style={{ gridColumn: index < 2 ? index + 1 : index + 2 }}
            aria-current={pathname === href || (href !== '/' && pathname.startsWith(href + '/')) ? 'page' : undefined}>
            <Icon size={21} strokeWidth={1.8} aria-hidden="true" />
            <span>{label}</span>
          </Link>
        ))}
        <Link href="/community/new" className="ant-dock-compose" aria-label={zh ? '发动态' : 'New post'}>
          <Plus size={26} strokeWidth={1.8} aria-hidden="true" />
        </Link>
      </nav>
    </div>
  );
}
