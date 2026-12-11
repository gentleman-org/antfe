import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { ArrowDown, ArrowRight, ArrowUpRight, Boxes, CalendarDays, Github, MessagesSquare, type LucideIcon } from 'lucide-react';
import { getLocale, getTranslations } from 'next-intl/server';
import { ButtonLink } from '~/components/baseui/button';
import { HeroArt } from '~/components/home/heroArt';
import HomeFooter from '~/components/layout/homeFooter';
import PageLayout from '~/components/layout/pageLayout';
import { contentHref, contentLabel, type Activity, type Content, type Page, type Post, type Project } from '~/features/community/api';
import { activityDate } from '~/features/community/feed';
import { publicRequest } from '~/features/community/server';
import { Link } from '~/lib/i18n/navigation';
import '~/styles/home.css';

const REPOSITORY_URL = 'https://github.com/gentleman-org/antfe';
type HomeSectionProps = { name: string; href: string; Icon: LucideIcon; items: Content[] | undefined; locale: string };

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations('homePage');
  return { title: t('title'), description: t('description') };
}

export default async function Home(): Promise<ReactNode> {
  const [locale, posts, projects, events] = await Promise.all([
    getLocale(),
    publicRequest<Page<Post>>('/posts?limit=3').catch(() => null),
    publicRequest<Page<Project>>('/projects?limit=3').catch(() => null),
    publicRequest<Page<Activity>>('/activities?limit=3').catch(() => null),
  ]);
  const zh: boolean = locale === 'zh-CN';
  const sections: HomeSectionProps[] = [
    { name: zh ? '最新动态' : 'Latest posts', href: '/community', Icon: MessagesSquare, items: posts?.items, locale },
    { name: zh ? '开源项目' : 'Open-source projects', href: '/projects', Icon: Boxes, items: projects?.items, locale },
    { name: zh ? '近期活动' : 'Upcoming events', href: '/activities', Icon: CalendarDays, items: events?.items, locale },
  ];
  return (
    <PageLayout footer={<HomeFooter />}>
      <HomeHero zh={zh} />
      <section id="home-activity" className="home-activity" aria-labelledby="home-activity-title">
        <div className="home-shell">
          <h2 id="home-activity-title" className="home-section-title">
            {zh ? '社区近况' : 'Around the community'}
          </h2>
          <div className="home-feeds">
            {sections.map((section) => (
              <HomeSection key={section.href} {...section} />
            ))}
          </div>
        </div>
      </section>
    </PageLayout>
  );
}

function HomeHero({ zh }: { zh: boolean }): ReactNode {
  return (
    <section className="home-hero" aria-labelledby="home-title">
      <HeroArt />
      <div className="home-hero-layout home-shell">
        <div className="home-hero-copy">
          <h1 id="home-title">
            <span className="home-wordmark">AntFE</span>
            <span className="home-hero-title">{zh ? '开发者社区' : 'Developer Community'}</span>
          </h1>
          <p>{zh ? '分享技术经验，寻找开源项目，参加开发者活动。' : 'Share what you build, discover open-source projects, and meet other developers.'}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink render={<Link href="/community" />} size="large" className="home-primary">
              {zh ? '浏览动态' : 'Browse timeline'}
              <ArrowRight aria-hidden="true" />
            </ButtonLink>
            <ButtonLink href={REPOSITORY_URL} target="_blank" rel="noreferrer" variant="outline" size="large" className="home-secondary">
              <Github aria-hidden="true" />
              GitHub
            </ButtonLink>
          </div>
        </div>
        <a href="#home-activity" className="home-jump">
          <ArrowDown size={15} aria-hidden="true" />
          {zh ? '社区近况' : 'Community updates'}
        </a>
      </div>
    </section>
  );
}

function HomeSection({ name, href, Icon, items, locale }: HomeSectionProps): ReactNode {
  const zh: boolean = locale === 'zh-CN';
  return (
    <section className="home-feed">
      <Icon className="text-primary size-5" aria-hidden="true" />
      <h3 className="mt-4">
        <Link href={href} className="home-feed-link">
          {name}
          <ArrowUpRight size={17} aria-hidden="true" />
        </Link>
      </h3>
      {items?.length ? (
        <ul className="divide-border mt-3 divide-y">
          {items.map((item) => (
            <li key={item.contentId} className="py-3">
              <Link href={contentHref(item)} className="hover:text-primary line-clamp-2 text-sm font-medium wrap-anywhere">
                {contentLabel(item, zh)}
              </Link>
              <p className="text-muted-foreground mt-1 text-xs">{item.resourceType === 'activity' ? activityDate(item, locale, 'full') : item.author.displayName}</p>
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-muted-foreground mt-3 text-sm">{items ? (zh ? '暂无内容。' : 'No entries yet.') : zh ? '暂时无法读取。' : 'Temporarily unavailable.'}</p>
      )}
    </section>
  );
}
