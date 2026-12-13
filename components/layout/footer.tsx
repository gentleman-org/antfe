import type { ReactNode } from 'react';
import { ArrowRight } from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';
import { Link } from '~/lib/i18n/navigation';

const REPOSITORY_URL: string = 'https://github.com/gentleman-org/antfe';
type FooterGroup = { title: string; links: { href: string; label: string }[] };

export default function Footer(): ReactNode {
  const t = useTranslations();
  const zh: boolean = useLocale() === 'zh-CN';
  const groups: FooterGroup[] = [
    {
      title: zh ? '社区' : 'Community',
      links: [
        { href: '/community', label: zh ? '动态' : 'Timeline' },
        { href: '/projects', label: zh ? '开源项目' : 'Open-source projects' },
        { href: '/activities', label: t('header.navigation.events') },
      ],
    },
    {
      title: t('footer.resources.title'),
      links: [
        { href: '/tools', label: t('footer.resources.tools') },
        { href: '/ai', label: t('header.navigation.ai') },
        { href: '/design', label: zh ? '组件库' : 'Design' },
      ],
    },
    {
      title: zh ? '开源' : 'Open source',
      links: [
        { href: REPOSITORY_URL, label: t('footer.project.github') },
        { href: REPOSITORY_URL + '/issues', label: t('footer.community.issues') },
        { href: REPOSITORY_URL + '/blob/main/LICENSE', label: t('footer.legal.license') },
      ],
    },
  ];

  return (
    <footer className="ant-footer">
      <div className="ant-shell ant-footer-main">
        <div>
          <Link href="/" className="ant-footer-brand">
            AntFE
          </Link>
          <p className="ant-footer-description">{zh ? '与其他开发者分享经验、一起做项目。' : 'Share what you know and build with other developers.'}</p>
          <Link href="/community" className="ant-footer-join">
            {t('homePage.cta.joinCommunity')}
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
          <p className="ant-footer-copyright">{t('footer.copyright')}</p>
        </div>
        <nav aria-label={zh ? '页脚导航' : 'Footer'} className="ant-footer-links">
          {groups.map(({ title, links }) => (
            <div key={title}>
              <h2 className="text-sm font-semibold">{title}</h2>
              <ul className="mt-3 space-y-2.5">
                {links.map(({ href, label }) => (
                  <li key={href}>
                    <Link href={href} className="ant-footer-link">
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </div>
    </footer>
  );
}
