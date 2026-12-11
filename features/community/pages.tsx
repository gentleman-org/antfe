import { ArrowLeft, ArrowUpRight, CalendarDays } from 'lucide-react';
import { getLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { ButtonLink } from '~/components/baseui/button';
import { Surface } from '~/components/baseui/surface';
import PageLayout from '~/components/layout/pageLayout';
import { Link } from '~/lib/i18n/navigation';
import { ContentActions } from './actions';
import { collections, CommunityError, contentHref, type Content, type PostFormat, type Resource, type Revision } from './api';
import { Editor } from './editor';
import { ActivityStatus, ActivityVenue, Author, MediaGrid, Tags, Unavailable, activityDate } from './feed';
import { PlainText } from './plain-text';
import { publicRequest } from './server';
import { Thread } from './thread';

export function resourceName(resource: Resource, zh: boolean) {
  return zh ? { post: '动态', project: '项目', activity: '活动' }[resource] : { post: 'Timeline', project: 'Projects', activity: 'Events' }[resource];
}

async function load<T>(path: string) {
  return publicRequest<T>(path).catch((error: unknown) => {
    if (error instanceof CommunityError && [400, 404].includes(error.status)) notFound();
    return null;
  });
}

export async function DetailPage({ resource, id, version }: { resource: Resource; id: string; version?: string }) {
  const locale = await getLocale();
  const zh = locale === 'zh-CN';
  const { api, web } = collections[resource];
  const entry = await load<Content>(api + '/' + encodeURIComponent(id) + (version ? '/revisions/' + encodeURIComponent(version) : ''));
  return (
    <PageLayout>
      <div className="ant-content max-w-3xl">
        <ButtonLink variant="ghost" size="small" className="mb-4 px-0" render={<Link href={version ? web + '/' + id + '/history' : web} />}>
          <ArrowLeft size={16} aria-hidden />
          {version ? (zh ? '编辑历史' : 'Revision history') : resourceName(resource, zh)}
        </ButtonLink>
        {entry ? (
          <>
            {version && (
              <div className="text-muted-foreground mb-4 flex items-center justify-between gap-3 text-sm">
                <span>
                  {zh ? '发布版本' : 'Published version'} v{entry.version}
                </span>
                <Link className="text-primary" href={contentHref(entry)}>
                  {zh ? '查看当前版本' : 'View current version'}
                </Link>
              </div>
            )}
            <ContentDetails entry={entry} locale={locale} historical={Boolean(version)} />
            {!version && (
              <>
                <div className="border-border my-6 border-y py-3">
                  <ContentActions entry={entry} visibleIds={entry.contentId} timeline={false} />
                </div>
                <Thread post={entry.contentId} />
              </>
            )}
          </>
        ) : (
          <Unavailable zh={zh} />
        )}
      </div>
    </PageLayout>
  );
}

function ContentDetails({ entry, locale, historical }: { entry: Content; locale: string; historical: boolean }) {
  const zh = locale === 'zh-CN';
  const title = entry.resourceType === 'post' ? entry.title : entry.name;
  const text = entry.resourceType === 'post' ? entry.bodyText : entry.descriptionText;
  return (
    <article className="min-w-0">
      {title && <h1 className="mb-5 text-3xl font-bold tracking-tight wrap-anywhere sm:text-5xl">{title}</h1>}
      <Author entry={entry} locale={locale} />
      {entry.resourceType === 'project' && (
        <div className="my-5 grid gap-4">
          <Tags tags={entry.tags} />
          <div className="flex flex-wrap gap-2">
            <External href={entry.projectUrl}>{zh ? '访问项目' : 'Open project'}</External>
            {entry.repositoryUrl && <External href={entry.repositoryUrl}>{zh ? '代码仓库' : 'Repository'}</External>}
            {entry.demoUrl && <External href={entry.demoUrl}>{zh ? '在线演示' : 'Demo'}</External>}
          </div>
        </div>
      )}
      {entry.resourceType === 'activity' && (
        <Surface className="my-5 grid gap-3 p-4 sm:p-5">
          <div className="flex flex-wrap items-center gap-3">
            <CalendarDays size={18} aria-hidden />
            <time dateTime={entry.startsAt} className="font-semibold">
              {activityDate(entry, locale, 'full')}
            </time>
            <ActivityStatus activity={entry} zh={zh} />
          </div>
          <div className="text-muted-foreground text-sm">
            {entry.endsAt && (
              <time dateTime={entry.endsAt}>
                {zh ? '结束于 ' : 'Ends '}
                {new Intl.DateTimeFormat(locale, { dateStyle: 'medium', timeStyle: 'short', timeZone: entry.timeZone }).format(new Date(entry.endsAt))} ·{' '}
              </time>
            )}
            {entry.timeZone}
          </div>
          <ActivityVenue activity={entry} zh={zh} />
          {entry.organizer && (
            <p className="text-sm wrap-anywhere">
              {zh ? '主办方 ' : 'Organizer '}
              {entry.organizer}
            </p>
          )}
          {entry.registrationUrl && !entry.canceled && !historical && entry.activityStatus !== 'past' && (
            <div>
              <External href={entry.registrationUrl}>{zh ? '前往报名' : 'Register'}</External>
            </div>
          )}
          {historical && entry.registrationUrl && <p className="text-muted-foreground text-sm wrap-anywhere">{entry.registrationUrl}</p>}
        </Surface>
      )}
      {entry.resourceType !== 'post' && <MediaGrid images={entry.media} />}
      {text && <PlainText text={text} className="mt-5 leading-7" />}
      {entry.resourceType === 'post' && <MediaGrid images={entry.media} />}
    </article>
  );
}

function External({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <ButtonLink href={href} target="_blank" rel="noreferrer" variant="outline">
      {children}
      <ArrowUpRight size={16} aria-hidden />
    </ButtonLink>
  );
}

export async function HistoryPage({ resource, id }: { resource: Resource; id: string }) {
  const locale = await getLocale();
  const zh = locale === 'zh-CN';
  const { api, web } = collections[resource];
  const route = web + '/' + id;
  const result = await load<{ currentVersion: number; items: Revision[] }>(api + '/' + encodeURIComponent(id) + '/revisions');
  return (
    <PageLayout>
      <div className="ant-content max-w-3xl">
        <ButtonLink variant="ghost" size="small" className="mb-4 px-0" render={<Link href={route} />}>
          <ArrowLeft size={16} aria-hidden />
          {zh ? '返回详情' : 'Back to detail'}
        </ButtonLink>
        <h1 className="mb-4 text-3xl font-bold">{zh ? '编辑历史' : 'Revision history'}</h1>
        {result ? (
          result.items.map((revision) => (
            <Link className="ant-row flex flex-wrap justify-between gap-3" key={revision.version} href={route + '/history/' + revision.version}>
              <span>
                v{revision.version}
                {revision.version === result.currentVersion ? (zh ? ' · 最新' : ' · Current') : ''}
              </span>
              <span className="text-muted-foreground text-sm">
                {revision.author.displayName} ·{' '}
                {new Intl.DateTimeFormat(locale, { dateStyle: 'medium', timeStyle: 'short', timeZone: 'Asia/Shanghai' }).format(revision.publishedAt)}
              </span>
            </Link>
          ))
        ) : (
          <Unavailable zh={zh} />
        )}
      </div>
    </PageLayout>
  );
}

export async function EditorPage({ resource, id, format }: { resource: Resource; id?: string; format?: PostFormat }) {
  const zh = (await getLocale()) === 'zh-CN';
  const web = collections[resource].web;
  const label = id
    ? zh
      ? '编辑'
      : 'Edit'
    : resource === 'post'
      ? zh
        ? '发布内容'
        : 'Publish content'
      : zh
        ? '发布' + resourceName(resource, zh)
        : resource === 'project'
          ? 'Publish a project'
          : 'Publish an event';
  return (
    <PageLayout>
      <div className="ant-content max-w-3xl">
        <ButtonLink variant="ghost" size="small" className="mb-4 px-0" render={<Link href={id ? web + '/' + id : web} />}>
          <ArrowLeft size={16} aria-hidden />
          {id ? (zh ? '返回详情' : 'Back to detail') : resourceName(resource, zh)}
        </ButtonLink>
        <h1 className="mb-6 text-3xl font-bold">{label}</h1>
        <Editor resource={resource} id={id} format={format} />
      </div>
    </PageLayout>
  );
}
