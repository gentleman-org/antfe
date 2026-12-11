'use client';
import { useLocale } from 'next-intl';
import { useState } from 'react';
import useSWR from 'swr';
import { Button, ButtonLink } from '~/components/baseui/button';
import { Link } from '~/lib/i18n/navigation';
import { contentHref, contentLabel, request, type Page, type Content } from './api';
import { useSession } from './session';

export function Bookmarks() {
  const zh = useLocale() === 'zh-CN';
  const { token } = useSession();
  const [cursor, setCursor] = useState('');
  const { data, error } = useSWR(token ? ['/me/bookmarks', token, cursor] : null, ([path, value, cursor]) =>
    request<Page<Content>>(path + (cursor ? '?cursor=' + encodeURIComponent(cursor) : ''), { token: value })
  );
  if (!token) return <ButtonLink render={<Link href="/login" />}>{zh ? '登录查看收藏' : 'Sign in to view bookmarks'}</ButtonLink>;
  if (error)
    return (
      <p role="alert" className="text-destructive">
        {(error as Error).message}
      </p>
    );
  return (
    <>
      {data?.items.map((post) => (
        <Link href={contentHref(post)} key={post.contentId} className="ant-row block font-semibold">
          {contentLabel(post, zh)}
        </Link>
      ))}
      {data && !data.items.length && <p className="text-muted-foreground">{zh ? '暂无收藏。' : 'No bookmarks yet.'}</p>}
      {data?.nextCursor && (
        <Button className="mt-4" variant="outline" onClick={() => setCursor(data.nextCursor ?? '')}>
          {zh ? '下一页' : 'Next page'}
        </Button>
      )}
    </>
  );
}
