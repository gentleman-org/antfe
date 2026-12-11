import type { ReactNode } from 'react';
import Header from './header';
import Footer from './footer';

type PageLayoutProps = { children: ReactNode; footer?: ReactNode };

export default function PageLayout({ children, footer }: PageLayoutProps): ReactNode {
  return (
    <div className="ant-page">
      <Header />
      <main className="flex-1" id="main">
        {children}
      </main>
      {footer ?? <Footer />}
    </div>
  );
}
