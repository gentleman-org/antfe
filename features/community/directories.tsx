import { Plus, Search } from 'lucide-react';
import { getLocale } from 'next-intl/server';
import { Button, ButtonLink } from '~/components/baseui/button';
import { Input } from '~/components/baseui/input';
import PageLayout from '~/components/layout/pageLayout';
import { Link } from '~/lib/i18n/navigation';
import { type Activity, type Page, type Project } from './api';
import { ActivityRows, ProjectCards, Unavailable } from './feed';
import { publicRequest } from './server';

export async function ProjectsPage({ cursor, q }: { cursor?: string; q?: string }) {
  const locale = await getLocale();
  const zh = locale === 'zh-CN';
  const query = new URLSearchParams();
  if (q) query.set('q', q);
  if (cursor) query.set('cursor', cursor);
  const data = await publicRequest<Page<Project>>('/projects?' + query).catch(() => null);
  if (data?.nextCursor) query.set('cursor', data.nextCursor);
  return (
    <PageLayout>
      <div className="ant-content">
        <div className="ant-page-heading">
          <h1 className="ant-page-title">{zh ? '开源项目' : 'Open-source projects'}</h1>
          <ButtonLink render={<Link href="/projects/new" />}>
            <Plus size={17} aria-hidden />
            {zh ? '发布项目' : 'Publish project'}
          </ButtonLink>
        </div>
        <form role="search" action={'/' + locale + '/projects'} className="mb-6 flex max-w-lg min-w-0 gap-2">
          <Input type="search" name="q" defaultValue={q} placeholder={zh ? '项目名称、简介或标签' : 'Name, description or tag'} aria-label={zh ? '搜索项目' : 'Search projects'} />
          <Button type="submit" variant="outline" aria-label={zh ? '搜索' : 'Search'}>
            <Search size={17} aria-hidden />
          </Button>
        </form>
        {data ? <ProjectCards items={data.items} locale={locale} /> : <Unavailable zh={zh} />}
        {data?.nextCursor && (
          <ButtonLink variant="outline" className="mt-5" render={<Link href={'/projects?' + query} />}>
            {zh ? '下一页' : 'Next page'}
          </ButtonLink>
        )}
      </div>
    </PageLayout>
  );
}

export async function ActivitiesPage({ cursor, period }: { cursor?: string; period?: string }) {
  const locale = await getLocale();
  const zh = locale === 'zh-CN';
  const past = period === 'past';
  const query = new URLSearchParams();
  if (past) query.set('period', 'past');
  if (cursor) query.set('cursor', cursor);
  const data = await publicRequest<Page<Activity>>('/activities?' + query).catch(() => null);
  if (data?.nextCursor) query.set('cursor', data.nextCursor);
  return (
    <PageLayout>
      <div className="ant-content">
        <div className="ant-page-heading">
          <h1 className="ant-page-title">{zh ? '活动' : 'Events'}</h1>
          <ButtonLink render={<Link href="/activities/new" />}>
            <Plus size={17} aria-hidden />
            {zh ? '发布活动' : 'Publish event'}
          </ButtonLink>
        </div>
        <nav className="ant-segments mb-6" aria-label={zh ? '活动时段' : 'Event periods'}>
          <ButtonLink variant="ghost" render={<Link href="/activities" />} aria-current={past ? undefined : 'page'}>
            {zh ? '近期活动' : 'Upcoming'}
          </ButtonLink>
          <ButtonLink variant="ghost" render={<Link href="/activities?period=past" />} aria-current={past ? 'page' : undefined}>
            {zh ? '往期活动' : 'Past events'}
          </ButtonLink>
        </nav>
        {data ? <ActivityRows items={data.items} locale={locale} /> : <Unavailable zh={zh} />}
        {data?.nextCursor && (
          <ButtonLink variant="outline" className="mt-5" render={<Link href={'/activities?' + query} />}>
            {zh ? '下一页' : 'Next page'}
          </ButtonLink>
        )}
      </div>
    </PageLayout>
  );
}
