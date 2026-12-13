import type { ReactNode } from 'react';
import { useLocale } from 'next-intl';
import Header from './header';
import Footer from './footer';
import MobileDock from './mobileDock';

type PageLayoutProps = { children: ReactNode };

export default function PageLayout({ children }: PageLayoutProps): ReactNode {
  const zh: boolean = useLocale() === 'zh-CN';
  return (
    <div className="ant-page">
      <a href="#main" className="ant-skip-link">
        {zh ? '跳转到内容' : 'Skip to content'}
      </a>
      <Header />
      <main className="min-w-0 flex-1" id="main" tabIndex={-1}>
        {children}
      </main>
      <Footer />
      <MobileDock />
    </div>
  );
}
