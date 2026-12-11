import { Avatar, AvatarFallback, AvatarImage } from '~/components/baseui/avatar';
import { Empty, EmptyTitle } from '~/components/baseui/empty';
import { getLocale } from 'next-intl/server';
import PageLayout from '~/components/layout/pageLayout';
import { Input } from '~/components/baseui/input';
import { Button, ButtonLink } from '~/components/baseui/button';
import { Link } from '~/lib/i18n/navigation';
import { publicRequest } from '~/features/community/server';
import { Unavailable } from '~/features/community/feed';
import type { Page, Person } from '~/features/community/api';

export default async function Developers({ searchParams }: { searchParams: Promise<{ query?: string; cursor?: string }> }) {
  const { query, cursor } = await searchParams;
  const zh = (await getLocale()) === 'zh-CN';
  const params = new URLSearchParams();
  if (query) params.set('query', query);
  if (cursor) params.set('cursor', cursor);
  const result = await publicRequest<Page<Person>>('/users?' + params.toString()).catch(() => null);
  if (result?.nextCursor) params.set('cursor', result.nextCursor);
  return (
    <PageLayout>
      <div className="ant-content">
        <h1 className="text-4xl font-bold">{zh ? '开发者' : 'Developers'}</h1>
        <form className="my-5 flex gap-2">
          <Input
            name="query"
            aria-label={zh ? '搜索开发者' : 'Search developers'}
            defaultValue={query}
            maxLength={80}
            placeholder={zh ? '昵称、公开 ID 或 GitHub 用户名' : 'Name, public ID, or GitHub username'}
          />
          <Button type="submit">{zh ? '搜索' : 'Search'}</Button>
        </form>
        {result ? (
          result.items.length ? (
            result.items.map((user) => (
              <Link className="ant-row flex items-start gap-3" key={user.userid} href={'/u/' + encodeURIComponent(user.userid)}>
                <Avatar size="large">
                  {user.avatarUrl && <AvatarImage src={user.avatarUrl} alt="" />}
                  <AvatarFallback>{Array.from(user.displayName.trim()).slice(0, 2).join('')}</AvatarFallback>
                </Avatar>
                <div className="min-w-0">
                  <div className="font-semibold">
                    {user.displayName} <span className="text-muted-foreground ml-2 font-mono text-sm">@{user.userid}</span>
                  </div>
                  {user.bio && <p className="text-muted-foreground mt-1 line-clamp-2 text-sm">{user.bio}</p>}
                </div>
              </Link>
            ))
          ) : (
            <Empty>
              <EmptyTitle>{zh ? '未找到开发者。' : 'No developers found.'}</EmptyTitle>
            </Empty>
          )
        ) : (
          <Unavailable zh={zh} />
        )}
        {result?.nextCursor && (
          <ButtonLink render={<Link href={'/developers?' + params.toString()} />} className="mt-5" variant="outline">
            {zh ? '下一页' : 'Next page'}
          </ButtonLink>
        )}
      </div>
    </PageLayout>
  );
}
