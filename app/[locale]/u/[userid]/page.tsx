import { Avatar, AvatarFallback, AvatarImage } from '~/components/baseui/avatar';
import { Surface } from '~/components/baseui/surface';
import { getLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';
import PageLayout from '~/components/layout/pageLayout';
import { CommunityError, type Activity, type Page, type Post, type Project, type PublicProfile } from '~/features/community/api';
import { Follow } from '~/features/community/actions';
import { Unavailable } from '~/features/community/feed';
import { publicRequest } from '~/features/community/server';
import { ProfileTemplate } from '~/features/profile/template';
import { profileMdxComponents } from '~/features/profile/parts';
import { profileRegistry } from '~/features/profile/registry.generated';

export default async function Page({ params }: { params: Promise<{ userid: string }> }) {
  const { userid } = await params;
  const zh = (await getLocale()) === 'zh-CN';
  const base = '/users/' + encodeURIComponent(userid);
  const profile = await publicRequest<PublicProfile>(base).catch((error: unknown) => {
    if (error instanceof CommunityError && error.status === 404) notFound();
    return null;
  });
  if (!profile)
    return (
      <PageLayout>
        <div className="ant-content">
          <Unavailable zh={zh} />
        </div>
      </PageLayout>
    );
  const Custom = profile.homepageMode === 'github' ? (await profileRegistry[profile.githubProfileKey]?.())?.default : undefined;
  const author = '?limit=12&author=' + encodeURIComponent(profile.userid);
  const [posts, projects, upcoming, past, featuredProjects] = Custom
    ? [null, null, null, null, []]
    : await Promise.all([
        publicRequest<Page<Post>>('/posts' + author).catch(() => null),
        publicRequest<Page<Project>>('/projects' + author).catch(() => null),
        publicRequest<Page<Activity>>('/activities' + author).catch(() => null),
        publicRequest<Page<Activity>>('/activities' + author + '&period=past').catch(() => null),
        Promise.all((profile.homepage?.featuredProjectIds ?? []).map((id) => publicRequest<Project>('/projects/' + encodeURIComponent(id)).catch(() => null))),
      ]);
  return (
    <PageLayout>
      <div className="ant-content">
        <Surface className="ant-hero mb-7 grid gap-3 p-6 sm:p-8">
          <Avatar className="size-[72px] rounded-2xl" size="large">
            {profile.avatarUrl && <AvatarImage src={profile.avatarUrl} alt="" />}
            <AvatarFallback className="text-lg font-semibold">{Array.from(profile.displayName.trim()).slice(0, 2).join('')}</AvatarFallback>
          </Avatar>
          <h1 className="text-4xl font-bold tracking-tight">{profile.displayName}</h1>
          <p className="text-muted-foreground font-mono text-sm">@{profile.userid}</p>
          {profile.bio && <p>{profile.bio}</p>}
          <Follow userid={profile.userid} count={profile.followers} />
        </Surface>
        {Custom ? (
          <div className="ant-rich prose dark:prose-invert max-w-none">
            <Custom components={profileMdxComponents} />
          </div>
        ) : (
          <ProfileTemplate
            home={profile.homepage}
            posts={posts?.items ?? []}
            projects={projects?.items ?? []}
            activities={[...(upcoming?.items ?? []), ...(past?.items ?? [])]}
            featuredProjects={featuredProjects.filter((project): project is Project => project !== null)}
            zh={zh}
          />
        )}
      </div>
    </PageLayout>
  );
}
