'use client';

import { useState, type ReactNode } from 'react';
import { ChevronDown, Menu } from 'lucide-react';
import Image from 'next/image';
import { useLocale, useTranslations } from 'next-intl';
import LocaleSwitcher from '~/components/langSelect/localeSwitcher';
import { ThemeToggle } from '~/components/themeToggle';
import { Button, ButtonLink } from '~/components/baseui/button';
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from '~/components/baseui/sheet';
import { Link, usePathname } from '~/lib/i18n/navigation';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '~/components/baseui/dropdown-menu';
import { useSession, useSessionRenewal } from '~/features/community/session';

type NavigationItem = { href: string; title: string; external?: boolean };

export default function Header(): ReactNode {
  const zh: boolean = useLocale() === 'zh-CN';
  const t = useTranslations();
  const pathname: string = usePathname();
  const { token } = useSession();
  const [menuOpen, setMenuOpen] = useState<boolean>(false);
  useSessionRenewal();

  const nav: NavigationItem[] = [
    { href: '/', title: t('header.navigation.home') },
    { href: '/community', title: zh ? '动态' : 'Timeline' },
    { href: '/projects', title: zh ? '项目' : 'Projects' },
    { href: '/activities', title: zh ? '活动' : 'Events' },
    { href: '/developers', title: t('header.navigation.developers') },
  ];
  const more: NavigationItem[] = [
    { href: '/tools', title: t('header.navigation.tools') },
    { href: '/ai', title: t('header.navigation.ai') },
    { href: '/design', title: zh ? '组件库' : 'Design system' },
    { href: 'https://github.com/gentleman-org/antfe', title: t('layout.github'), external: true },
  ];
  const account: NavigationItem = {
    href: token ? '/settings/account' : '/login',
    title: token ? (zh ? '个人中心' : 'Settings') : zh ? '登录' : 'Sign in',
  };
  const navLabel: string = zh ? '主导航' : 'Primary';

  function current(href: string): 'page' | undefined {
    return pathname === href || (href !== '/' && pathname.startsWith(href + '/')) ? 'page' : undefined;
  }

  return (
    <header className="ant-header">
      <div className="ant-header-inner mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex shrink-0 items-center gap-1.5">
          <Link href="/" className="ant-brand">
            <Image src="/logo.png" alt="AntFE" width={96} height={63} className="h-9 w-auto object-contain" />
          </Link>
          <ButtonLink render={<Link href="/" />} variant="ghost" size="small" className="ant-mobile-home ant-nav-link px-1.5" aria-current={current('/')}>
            {t('header.navigation.home')}
          </ButtonLink>
        </div>
        <nav className="ant-desktop-nav" aria-label={navLabel}>
          {nav.map(({ href, title, external }) => (
            <ButtonLink
              key={href}
              render={<Link href={href} target={external ? '_blank' : undefined} rel={external ? 'noreferrer' : undefined} />}
              variant="ghost"
              size="default"
              className="ant-nav-link relative px-2.5 xl:px-3"
              aria-current={current(href)}>
              {title}
            </ButtonLink>
          ))}
          <DropdownMenu>
            <DropdownMenuTrigger render={<Button variant="ghost" className="ant-nav-link px-2.5" aria-current={more.some(({ href }) => current(href)) ? 'page' : undefined} />}>
              {zh ? '更多' : 'More'}
              <ChevronDown size={14} aria-hidden />
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              {more.map(({ href, title, external }) => (
                <DropdownMenuItem key={href} nativeButton={false} render={<Link href={href} target={external ? '_blank' : undefined} rel={external ? 'noreferrer' : undefined} />}>
                  {title}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        </nav>
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <LocaleSwitcher />
          <ThemeToggle />
          <ButtonLink render={<Link href={account.href} />} className="ant-account" variant="outline" size="small" aria-current={current(account.href)}>
            {account.title}
          </ButtonLink>
          <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
            <SheetTrigger render={<Button variant="ghost" icon className="ant-mobile-menu" aria-label={zh ? '打开导航' : 'Open menu'} />}>
              <Menu size={18} aria-hidden="true" />
            </SheetTrigger>
            <SheetContent side="top" className="ant-mobile-drawer overflow-y-auto border-b p-4 sm:p-6">
              <SheetTitle className="px-3 text-sm font-semibold">{navLabel}</SheetTitle>
              <nav className="mx-auto grid w-full max-w-2xl grid-cols-2 gap-1" aria-label={navLabel}>
                {[...nav, ...more, account].map(({ href, title, external }) => (
                  <ButtonLink
                    key={href}
                    render={<Link href={href} target={external ? '_blank' : undefined} rel={external ? 'noreferrer' : undefined} />}
                    onClick={() => setMenuOpen(false)}
                    variant="ghost"
                    className="ant-nav-link justify-start px-3"
                    aria-current={current(href)}>
                    {title}
                  </ButtonLink>
                ))}
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
