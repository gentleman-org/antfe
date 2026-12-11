import { ButtonLink } from '~/components/baseui/button';
import { getLocale } from 'next-intl/server';
import PageLayout from '~/components/layout/pageLayout';
import { Link } from '~/lib/i18n/navigation';

export default async function Offline() {
  const zh = (await getLocale()) === 'zh-CN';
  return (
    <PageLayout>
      <div className="ant-content">
        <h1 className="text-3xl font-bold">{zh ? '网络已断开' : 'You are offline'}</h1>
        <ButtonLink render={<Link href="/" />} className="mt-5">
          {zh ? '返回首页' : 'Back to home'}
        </ButtonLink>
      </div>
    </PageLayout>
  );
}
