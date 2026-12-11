import { getLocale } from 'next-intl/server';
import PageLayout from '~/components/layout/pageLayout';
import { Bookmarks } from '~/features/community/bookmarks';
export default async function Page() {
  const zh = (await getLocale()) === 'zh-CN';
  return (
    <PageLayout>
      <div className="ant-content">
        <h1 className="mb-6 text-3xl font-bold">{zh ? '收藏' : 'Bookmarks'}</h1>
        <Bookmarks />
      </div>
    </PageLayout>
  );
}
