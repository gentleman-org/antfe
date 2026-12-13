import { ArrowUpRight, CalendarDays, CloudOff, Inbox, MapPin } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '~/components/baseui/avatar';
import { Badge } from '~/components/baseui/badge';
import { Surface } from '~/components/baseui/surface';
import { Link } from '~/lib/i18n/navigation';
import { ContentActions } from './actions';
import { contentHref, type Activity, type Content, type Media, type Post, type Project } from './api';
import { ExpandableStatus } from './expandable-status';

export function Author({ entry, locale }: { entry: Content; locale: string }) {
  const author = entry.author;
  return (
    <div className="flex min-w-0 items-start gap-3">
      <Link href={'/u/' + encodeURIComponent(author.userid)} aria-label={author.displayName}>
        <Avatar size="default">
          {author.avatarUrl && <AvatarImage src={author.avatarUrl} alt="" />}
          <AvatarFallback>{Array.from(author.displayName).slice(0, 2).join('')}</AvatarFallback>
        </Avatar>
      </Link>
      <div className="min-w-0">
        <Link href={'/u/' + encodeURIComponent(author.userid)} className="hover:text-primary block truncate font-semibold">
          {author.displayName}
        </Link>
        <div className="text-muted-foreground flex flex-wrap gap-x-2 text-xs">
          <span className="wrap-anywhere">@{author.userid}</span>
          <time dateTime={new Date(entry.createdAt).toISOString()}>
            {new Intl.DateTimeFormat(locale, { dateStyle: 'medium', timeStyle: 'short', timeZone: 'Asia/Shanghai' }).format(entry.createdAt)}
          </time>
        </div>
      </div>
    </div>
  );
}

export function MediaImage({ image, className }: { image: Media; className: string }) {
  // eslint-disable-next-line @next/next/no-img-element -- 媒体由 API 提供尺寸及公开地址。
  return <img src={image.url} alt={image.alt ?? ''} width={image.width} height={image.height} loading="lazy" className={className} />;
}

export function MediaGrid({ images }: { images: Media[] }) {
  if (!images.length) return null;
  return (
    <div className={'mt-3 grid gap-2 ' + (images.length > 1 ? 'grid-cols-2' : 'grid-cols-1')}>
      {images.map((image) => (
        <a
          href={image.url}
          key={image.mediaId}
          target="_blank"
          rel="noreferrer"
          aria-label={image.alt || undefined}
          className="border-border block min-w-0 overflow-hidden rounded-lg border">
          <MediaImage image={image} className="bg-muted max-h-112 w-full object-contain" />
        </a>
      ))}
    </div>
  );
}

export function PostRows({ posts, locale }: { posts: Post[]; locale: string }) {
  const zh = locale === 'zh-CN';
  if (!posts.length) return <EmptyItems>{zh ? '暂无动态。' : 'No posts yet.'}</EmptyItems>;
  const visibleIds = posts.map((entry) => entry.contentId).join(',');
  return (
    <div className="divide-border divide-y">
      {posts.map((post) => (
        <article key={post.contentId} className="min-w-0 px-4 py-4 sm:px-5">
          <Author entry={post} locale={locale} />
          <div className="mt-3 min-w-0 sm:ml-12">
            {post.format === 'article' ? (
              <Link href={contentHref(post)} className="group bg-muted block overflow-hidden rounded-(--radius-control)">
                {post.media[0] && <MediaImage image={post.media[0]} className="aspect-3/1 w-full object-cover" />}
                <div className="grid gap-2 px-4 py-3">
                  <h2 className="group-hover:text-primary font-semibold wrap-anywhere">{post.title}</h2>
                  <p className="text-muted-foreground line-clamp-3 text-sm wrap-anywhere">{post.summary}</p>
                  <span className="text-primary text-sm">{zh ? '阅读全文' : 'Read article'}</span>
                </div>
              </Link>
            ) : (
              <>
                {post.bodyText && <ExpandableStatus text={post.bodyText} zh={zh} />}
                <MediaGrid images={post.media} />
              </>
            )}
            <div className="mt-3">
              <ContentActions entry={post} visibleIds={visibleIds} timeline />
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}

export function ProjectCards({ items, locale }: { items: Project[]; locale: string }) {
  if (!items.length) return <EmptyItems>{locale === 'zh-CN' ? '没有找到项目。' : 'No projects found.'}</EmptyItems>;
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {items.map((project) => (
        <Surface key={project.contentId} className="group relative min-w-0 overflow-hidden">
          {project.media[0] && <MediaImage image={project.media[0]} className="border-border aspect-video w-full border-b object-cover" />}
          <div className="grid gap-3 p-4 sm:p-5">
            <Link href={contentHref(project)} className="hover:text-primary flex items-start justify-between gap-3 font-semibold after:absolute after:inset-0">
              <h2 className="text-lg wrap-anywhere">{project.name}</h2>
              <ArrowUpRight size={17} className="shrink-0" aria-hidden />
            </Link>
            {project.summary && <p className="text-muted-foreground line-clamp-2 text-sm wrap-anywhere">{project.summary}</p>}
            <Tags tags={project.tags} />
            <Link href={'/u/' + encodeURIComponent(project.author.userid)} className="text-muted-foreground hover:text-primary relative z-10 w-fit text-xs">
              {project.author.displayName}
            </Link>
          </div>
        </Surface>
      ))}
    </div>
  );
}

export function Tags({ tags }: { tags: string[] }) {
  return (
    tags.length > 0 && (
      <div className="flex flex-wrap gap-2">
        {tags.map((tag) => (
          <Badge key={tag} variant="secondary">
            {tag}
          </Badge>
        ))}
      </div>
    )
  );
}

export function activityDate(activity: Activity, locale: string, style: 'day' | 'time' | 'full') {
  const options =
    style === 'day' ? { dateStyle: 'full' as const } : style === 'time' ? { timeStyle: 'short' as const } : { dateStyle: 'long' as const, timeStyle: 'short' as const };
  return new Intl.DateTimeFormat(locale, { ...options, timeZone: activity.timeZone }).format(new Date(activity.startsAt));
}

export function ActivityStatus({ activity, zh }: { activity: Activity; zh: boolean }) {
  const labels = zh ? { ongoing: '进行中', canceled: '已取消', past: '已结束' } : { ongoing: 'In progress', canceled: 'Canceled', past: 'Ended' };
  if (activity.activityStatus === 'upcoming') return null;
  return <Badge variant={activity.canceled ? 'destructive' : 'secondary'}>{labels[activity.activityStatus]}</Badge>;
}

export function ActivityVenue({ activity, zh }: { activity: Activity; zh: boolean }) {
  const names = zh ? { online: '线上', inPerson: '线下', hybrid: '线上与线下' } : { online: 'Online', inPerson: 'In person', hybrid: 'Hybrid' };
  return (
    <span className="flex min-w-0 items-start gap-2">
      <MapPin size={16} className="mt-0.5 shrink-0" aria-hidden />
      <span className="wrap-anywhere">
        {names[activity.venueType]}
        {activity.location ? ' · ' + activity.location : ''}
      </span>
    </span>
  );
}

export function ActivityRows({ items, locale }: { items: Activity[]; locale: string }) {
  const zh = locale === 'zh-CN';
  if (!items.length) return <EmptyItems>{zh ? '这个时段暂无活动。' : 'No events in this period.'}</EmptyItems>;
  return (
    <div className="grid gap-5">
      {items.map((activity, index) => {
        const day = activityDate(activity, locale, 'day');
        const previous = items[index - 1];
        const showDate = !previous || activityDate(previous, locale, 'day') !== day;
        return (
          <div key={activity.contentId}>
            {showDate && (
              <h2 className="text-muted-foreground mb-2 flex items-center gap-2 text-sm font-semibold">
                <CalendarDays size={16} aria-hidden />
                {day}
              </h2>
            )}
            <Surface className="group relative grid min-w-0 gap-3 px-4 py-4 sm:grid-cols-[minmax(8rem,auto)_1fr_auto] sm:gap-5 sm:px-5">
              <div className="grid content-start gap-1">
                <time dateTime={activity.startsAt} className="text-primary font-semibold">
                  {activityDate(activity, locale, 'time')}
                </time>
                <span className="text-muted-foreground text-xs">{activity.timeZone}</span>
              </div>
              <div className="grid min-w-0 content-start gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  <Link href={contentHref(activity)} className="hover:text-primary font-semibold wrap-anywhere after:absolute after:inset-0">
                    <h3>{activity.name}</h3>
                  </Link>
                  <ActivityStatus activity={activity} zh={zh} />
                </div>
                <div className="text-muted-foreground text-sm">
                  <ActivityVenue activity={activity} zh={zh} />
                </div>
              </div>
              {activity.media[0] && <MediaImage image={activity.media[0]} className="aspect-video w-full rounded-lg object-cover sm:w-28" />}
            </Surface>
          </div>
        );
      })}
    </div>
  );
}

export function EmptyItems({ children }: { children: React.ReactNode }) {
  return (
    <div className="ant-empty-state" role="status">
      <span className="ant-glyph">
        <Inbox size={22} strokeWidth={1.6} aria-hidden="true" />
      </span>
      <p>{children}</p>
    </div>
  );
}

export function Unavailable({ zh }: { zh: boolean }) {
  return (
    <div className="ant-empty-state" role="status">
      <span className="ant-glyph">
        <CloudOff size={22} strokeWidth={1.6} aria-hidden="true" />
      </span>
      <p>{zh ? '暂时无法读取数据，请稍后再试。' : 'Temporarily unavailable. Try again shortly.'}</p>
    </div>
  );
}
