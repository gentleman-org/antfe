import { Feather, Plus } from 'lucide-react';
import { getLocale } from 'next-intl/server';
import { ButtonLink } from '~/components/baseui/button';
import { Surface } from '~/components/baseui/surface';
import PageLayout from '~/components/layout/pageLayout';
import { type Page, type Post } from '~/features/community/api';
import { PostRows, Unavailable } from '~/features/community/feed';
import { publicRequest } from '~/features/community/server';
import { FollowingTimeline, TimelineComposer } from '~/features/community/timeline';
import { Link } from '~/lib/i18n/navigation';

export default async function CommunityPage({ searchParams }: { searchParams: Promise<{ feed?: string; cursor?: string }> }) {
  const [{ feed, cursor }, locale] = await Promise.all([searchParams, getLocale()]);
  const zh = locale === 'zh-CN';
  const following = feed === 'following';
  const data = following ? null : await publicRequest<Page<Post>>('/posts' + (cursor ? '?cursor=' + encodeURIComponent(cursor) : '')).catch(() => null);
  return (
    <PageLayout>
      <div className="ant-content">
        <h1 className="sr-only">{zh ? '动态' : 'Timeline'}</h1>
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <nav className="flex gap-2" aria-label={zh ? '动态筛选' : 'Timeline filters'}>
            <ButtonLink render={<Link href="/community" scroll={false} />} variant={following ? 'ghost' : 'secondary'} aria-current={following ? undefined : 'page'}>
              {zh ? '最新' : 'Latest'}
            </ButtonLink>
            <ButtonLink render={<Link href="/community?feed=following" scroll={false} />} variant={following ? 'secondary' : 'ghost'} aria-current={following ? 'page' : undefined}>
              {zh ? '关注' : 'Following'}
            </ButtonLink>
          </nav>
          <div className="ml-auto flex flex-wrap justify-end gap-2">
            <ButtonLink variant="outline" render={<Link href="/community/new?format=article" />}>
              <Feather size={16} aria-hidden />
              {zh ? '写长文' : 'Write article'}
            </ButtonLink>
            <ButtonLink render={<Link href="/community/new" />}>
              <Plus size={16} aria-hidden />
              {zh ? '发动态' : 'New post'}
            </ButtonLink>
          </div>
        </div>
        <Surface className="overflow-hidden">
          {following ? (
            <FollowingTimeline />
          ) : (
            <>
              <TimelineComposer />
              {data ? <PostRows posts={data.items} locale={locale} /> : <Unavailable zh={zh} />}
              {data?.nextCursor && (
                <ButtonLink variant="outline" className="m-4" render={<Link href={'/community?cursor=' + encodeURIComponent(data.nextCursor)} />}>
                  {zh ? '下一页' : 'Next page'}
                </ButtonLink>
              )}
            </>
          )}
        </Surface>
      </div>
    </PageLayout>
  );
}
