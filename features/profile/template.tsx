import { Badge } from '~/components/baseui/badge';
import { Surface } from '~/components/baseui/surface';
import { contentHref, contentLabel, type Activity, type Content, type Home, type HomeSection, type Post, type Project } from '~/features/community/api';
import { Link } from '~/lib/i18n/navigation';
import { ProfileSection, ProjectGrid } from './parts';

type ProfileContent = { posts?: Post[]; projects: Project[]; activities?: Activity[]; featuredProjects?: Project[] };

export function ProfileTemplate({ home, posts = [], projects, activities = [], featuredProjects = projects, zh }: ProfileContent & { home: Home | null; zh: boolean }) {
  const template = home?.template ?? 'developer';
  const featured = (home?.featuredProjectIds ?? []).flatMap((id) => featuredProjects.find((project) => project.contentId === id) ?? []);
  const recentProjects = projects.filter((project) => !featured.some((item) => item.contentId === project.contentId));
  const statuses = posts.filter((post) => post.format === 'status');
  const articles = posts.filter((post) => post.format === 'article');
  const orders: Record<Home['template'], HomeSection[]> = {
    developer: ['about', 'skills', 'links', 'featured', 'posts'],
    portfolio: ['featured', 'posts', 'about', 'skills', 'links'],
    blog: ['about', 'featured', 'posts', 'skills', 'links'],
  };

  const children = {
    about: home?.bodyHtml && (
      <ProfileSection title={zh ? '关于我' : 'About'}>
        <div className="ant-rich prose dark:prose-invert max-w-none" dangerouslySetInnerHTML={{ __html: home.bodyHtml }} />
      </ProfileSection>
    ),
    skills: !!home?.skills.length && (
      <ProfileSection title={zh ? '技能' : 'Skills'}>
        <div className="flex flex-wrap gap-2">
          {home.skills.map((skill, index) => (
            <Badge key={skill + index} variant="outline">
              {skill}
            </Badge>
          ))}
        </div>
      </ProfileSection>
    ),
    links: !!home?.links.length && (
      <ProfileSection title={zh ? '链接' : 'Links'}>
        <div className="flex flex-wrap gap-3">
          {home.links.map((link, index) => (
            <a key={link.url + index} className="text-primary" href={link.url} rel="noreferrer">
              {link.label}
            </a>
          ))}
        </div>
      </ProfileSection>
    ),
    featured: !!featured.length && (
      <ProfileSection title={zh ? '精选项目' : 'Featured projects'}>
        <Cards items={featured} grid zh={zh} />
      </ProfileSection>
    ),
    posts: (
      <>
        {!!statuses.length && (
          <ProfileSection title={zh ? '动态' : 'Posts'}>
            <Cards items={statuses} grid={false} zh={zh} />
          </ProfileSection>
        )}
        {!!articles.length && (
          <ProfileSection title={zh ? '长文' : 'Articles'}>
            <Cards items={articles} grid={false} zh={zh} />
          </ProfileSection>
        )}
        {!!recentProjects.length && (
          <ProfileSection title={zh ? '项目' : 'Projects'}>
            <Cards items={recentProjects} grid zh={zh} />
          </ProfileSection>
        )}
        {!!activities.length && (
          <ProfileSection title={zh ? '活动' : 'Events'}>
            <Cards items={activities} grid={false} zh={zh} />
          </ProfileSection>
        )}
      </>
    ),
  };

  return <>{(home?.sections ?? orders[template]).map((section) => children[section] && <div key={section}>{children[section]}</div>)}</>;
}

function Cards({ items, grid, zh }: { items: Content[]; grid: boolean; zh: boolean }) {
  const cards = items.map((item) => {
    const label = contentLabel(item, zh);
    return (
      <Surface key={item.contentId} render={<Link href={contentHref(item)} />} className="block p-4">
        <span className="line-clamp-2 font-semibold wrap-anywhere">{label}</span>
        {item.summary && label !== item.summary.trim() && <p className="text-muted-foreground mt-1 line-clamp-2 text-sm wrap-anywhere">{item.summary}</p>}
      </Surface>
    );
  });
  return grid ? <ProjectGrid>{cards}</ProjectGrid> : <div className="grid gap-2">{cards}</div>;
}
