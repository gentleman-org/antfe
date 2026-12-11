import type { ReactNode } from 'react';
import { ArrowRight, ArrowUp, Github } from 'lucide-react';
import { getLocale, getTranslations } from 'next-intl/server';
import { ButtonLink } from '~/components/baseui/button';
import { Link } from '~/lib/i18n/navigation';

const REPOSITORY_URL = 'https://github.com/gentleman-org/antfe';

export default async function HomeFooter(): Promise<ReactNode> {
  const t = await getTranslations();
  const zh: boolean = (await getLocale()) === 'zh-CN';
  const groups = [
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
    <footer className="home-footer">
      <div className="home-shell">
        <div className="home-footer-main">
          <div>
            <Link href="/" className="home-footer-brand">
              AntFE
            </Link>
            <p className="home-footer-description">{zh ? '与其他开发者分享经验、一起做项目。' : 'Share what you know and build with other developers.'}</p>
            <ButtonLink render={<Link href="/community" />} size="large" className="home-primary mt-5">
              {t('homePage.cta.joinCommunity')}
              <ArrowRight aria-hidden="true" />
            </ButtonLink>
          </div>
          <nav aria-label={zh ? '页脚导航' : 'Footer'} className="home-footer-links">
            {groups.map(({ title, links }) => (
              <div key={title}>
                <h2 className="text-sm font-semibold">{title}</h2>
                <ul className="mt-3 space-y-2.5">
                  {links.map(({ href, label }) => (
                    <li key={href}>
                      <Link href={href} className="home-footer-link">
                        {label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>
        <div className="home-footer-bottom">
          <p>{t('footer.copyright')}</p>
          <div className="flex items-center gap-2">
            <ButtonLink href={REPOSITORY_URL} target="_blank" rel="noreferrer" variant="outline" className="home-secondary" icon aria-label={t('layout.github')}>
              <Github aria-hidden="true" />
            </ButtonLink>
            <ButtonLink href="#main" variant="outline" className="home-secondary" icon aria-label={t('footer.backToTop')}>
              <ArrowUp aria-hidden="true" />
            </ButtonLink>
          </div>
        </div>
      </div>
    </footer>
  );
}
