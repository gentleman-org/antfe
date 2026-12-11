'use client';

import { useLocale } from 'next-intl';
import { useState } from 'react';
import useSWR from 'swr';
import { Button, ButtonLink } from '~/components/baseui/button';
import { Link } from '~/lib/i18n/navigation';
import { request, type Page, type Post } from './api';
import { Editor } from './editor';
import { PostRows, Unavailable } from './feed';
import { useSession } from './session';

export function FollowingTimeline() {
  const { token } = useSession();
  const locale = useLocale();
  const zh = locale === 'zh-CN';
  const [cursor, setCursor] = useState('');
  const { data, error, mutate } = useSWR(token ? ['/me/following-posts', token, cursor] : null, ([path, value, next]) => {
    return request<Page<Post>>(path + (next ? '?cursor=' + encodeURIComponent(next) : ''), { token: value });
  });

  if (!token)
    return (
      <div className="p-5">
        <ButtonLink render={<Link href="/login" />}>{zh ? '登录查看关注动态' : 'Sign in to see followed posts'}</ButtonLink>
      </div>
    );
  return (
    <>
      <TimelineComposer
        onPublished={() => {
          setCursor('');
          void mutate();
        }}
      />
      {error ? (
        <Unavailable zh={zh} />
      ) : data ? (
        <PostRows posts={data.items} locale={locale} />
      ) : (
        <p role="status" className="text-muted-foreground p-5 text-sm">
          {zh ? '正在加载…' : 'Loading…'}
        </p>
      )}
      {data?.nextCursor && (
        <Button className="m-4" variant="outline" onClick={() => setCursor(data.nextCursor ?? '')}>
          {zh ? '下一页' : 'Next page'}
        </Button>
      )}
    </>
  );
}

export function TimelineComposer({ onPublished }: { onPublished?: () => void }) {
  return (
    <div className="hidden sm:block">
      <Editor resource="post" format="status" compact onPublished={onPublished} />
    </div>
  );
}
