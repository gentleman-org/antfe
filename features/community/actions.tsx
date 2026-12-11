'use client';
import { Bookmark, Ellipsis, Heart, MessageCircle, Share2 } from 'lucide-react';
import { useLocale } from 'next-intl';
import { useState } from 'react';
import useSWR from 'swr';
import { Button, ButtonLink } from '~/components/baseui/button';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '~/components/baseui/dropdown-menu';
import { getPathname, Link } from '~/lib/i18n/navigation';
import { type Locale } from '~/lib/i18n/routing';
import { contentHref, request, type Account, type Content } from './api';
import { useSession } from './session';

type Flags = { contentId: string; liked: boolean; bookmarked: boolean; likeCount?: number };

export function useAccount() {
  const { token } = useSession();
  return useSWR(token ? ['/me', token] : null, ([path, value]) => request<Account>(path, { token: value })).data;
}

export function ContentActions({ entry, visibleIds, timeline }: { entry: Content; visibleIds: string; timeline: boolean }) {
  const { token } = useSession();
  const locale = useLocale() as Locale;
  const zh = locale === 'zh-CN';
  const account = useAccount();
  const [error, setError] = useState('');
  const [shared, setShared] = useState(false);
  const [busy, setBusy] = useState(false);
  const { data, mutate } = useSWR(token ? ['content-states', token, visibleIds] : null, ([, value, ids]) =>
    request<{ items: Flags[] }>('/me/content-states?ids=' + ids, { token: value })
  );
  const flags = data?.items.find((item) => item.contentId === entry.contentId);
  const href = contentHref(entry);

  async function change(type: 'like' | 'bookmark') {
    if (!token || !flags || busy) return;
    setBusy(true);
    setError('');
    try {
      const active = type === 'like' ? flags.liked : flags.bookmarked;
      const result = await request<Partial<Flags>>('/content/' + entry.contentId + '/' + type, { token, method: active ? 'DELETE' : 'PUT' });
      await mutate((previous) => previous && { items: previous.items.map((item) => (item.contentId === entry.contentId ? { ...item, ...result } : item)) }, { revalidate: false });
    } catch (problem) {
      setError((problem as Error).message);
    } finally {
      setBusy(false);
    }
  }

  async function share() {
    const url = new URL(getPathname({ href, locale }), window.location.origin).href;
    try {
      if (navigator.share) await navigator.share({ url });
      else {
        await navigator.clipboard.writeText(url);
        setShared(true);
      }
      setError('');
    } catch (problem) {
      if (!(problem instanceof DOMException && problem.name === 'AbortError')) setError(zh ? '分享失败' : 'Unable to share');
    }
  }

  const like = zh ? '点赞' : 'Like';
  const bookmark = zh ? '收藏' : 'Save';
  const shareLabel = zh ? '分享' : 'Share';
  const actionClass = 'text-muted-foreground px-2';
  return (
    <div className="flex flex-wrap items-center gap-1 sm:gap-2">
      {timeline && (
        <ButtonLink render={<Link href={href + '#comments'} />} size="small" variant="ghost" className={actionClass} aria-label={zh ? '查看评论' : 'Read comments'}>
          <MessageCircle size={16} aria-hidden />
          {entry.commentCount}
        </ButtonLink>
      )}
      {token ? (
        <>
          <Button
            size="small"
            variant={flags?.liked ? 'secondary' : 'ghost'}
            disabled={busy || !flags}
            onClick={() => void change('like')}
            aria-pressed={flags?.liked ?? false}
            aria-label={like}>
            <Heart size={16} aria-hidden />
            {flags?.likeCount ?? entry.likeCount}
          </Button>
          <Button
            size="small"
            variant={flags?.bookmarked ? 'secondary' : 'ghost'}
            disabled={busy || !flags}
            onClick={() => void change('bookmark')}
            aria-pressed={flags?.bookmarked ?? false}
            aria-label={bookmark}>
            <Bookmark size={16} aria-hidden />
            {!timeline && bookmark}
          </Button>
        </>
      ) : (
        <>
          <ButtonLink render={<Link href="/login" />} size="small" variant="ghost" className={actionClass} aria-label={like}>
            <Heart size={16} aria-hidden />
            {entry.likeCount}
          </ButtonLink>
          <ButtonLink render={<Link href="/login" />} size="small" variant="ghost" className={actionClass} aria-label={bookmark}>
            <Bookmark size={16} aria-hidden />
            {!timeline && bookmark}
          </ButtonLink>
        </>
      )}
      <Button size="small" variant="ghost" onClick={() => void share()} aria-label={shareLabel} className={actionClass}>
        <Share2 size={16} aria-hidden />
        {!timeline && shareLabel}
      </Button>
      <DropdownMenu>
        <DropdownMenuTrigger render={<Button variant="ghost" size="small" aria-label={zh ? '更多操作' : 'More actions'} />}>
          <Ellipsis size={16} aria-hidden />
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          <DropdownMenuItem render={<Link href={href + '/history'} />} nativeButton={false}>
            {zh ? '编辑历史' : 'Revision history'}
          </DropdownMenuItem>
          {account?.userid === entry.author.userid && (
            <DropdownMenuItem render={<Link href={href + '/edit'} />} nativeButton={false}>
              {zh ? '编辑' : 'Edit'}
            </DropdownMenuItem>
          )}
        </DropdownMenuContent>
      </DropdownMenu>
      {shared && (
        <span role="status" className="text-muted-foreground text-xs">
          {zh ? '链接已复制' : 'Link copied'}
        </span>
      )}
      {error && (
        <p role="alert" className="text-destructive text-sm">
          {error}
        </p>
      )}
    </div>
  );
}

export function Follow({ userid, count }: { userid: string; count: number }) {
  const { token } = useSession();
  const zh = useLocale() === 'zh-CN';
  const [followers, setFollowers] = useState(count);
  const [error, setError] = useState('');
  const { data, mutate } = useSWR(token ? ['follow-states', token, userid] : null, ([, value, id]) =>
    request<{ following: string[] }>('/me/follow-states?ids=' + encodeURIComponent(id), { token: value })
  );
  const following = data?.following.includes(userid);
  async function change() {
    if (!token) return;
    try {
      const result = await request<{ followers: number }>('/users/' + encodeURIComponent(userid) + '/follow', { token, method: following ? 'DELETE' : 'PUT' });
      setFollowers(result.followers);
      await mutate();
    } catch (problem) {
      setError((problem as Error).message);
    }
  }
  return (
    <div className="flex flex-wrap items-center gap-3">
      <span className="text-muted-foreground text-sm">
        {followers} {zh ? '位关注者' : 'followers'}
      </span>
      {token && (
        <Button onClick={change} variant="outline" disabled={!data}>
          {following ? (zh ? '取消关注' : 'Unfollow') : zh ? '关注' : 'Follow'}
        </Button>
      )}
      {error && (
        <p role="alert" className="text-destructive text-sm">
          {error}
        </p>
      )}
    </div>
  );
}
