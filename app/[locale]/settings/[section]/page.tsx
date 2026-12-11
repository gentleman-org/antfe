import { ButtonLink } from '~/components/baseui/button';
import { getLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';
import PageLayout from '~/components/layout/pageLayout';
import { SettingsPanel } from '~/features/profile/settings';
import { Link } from '~/lib/i18n/navigation';

export default async function Page({ params }: { params: Promise<{ section: string }> }) {
  const { section } = await params;
  const zh = (await getLocale()) === 'zh-CN';
  const sections = { account: zh ? '账号' : 'Account', profile: zh ? '资料' : 'Profile', homepage: zh ? '个人主页' : 'Homepage' };
  if (!Object.hasOwn(sections, section)) notFound();
  return (
    <PageLayout>
      <div className="ant-content">
        <h1 className="text-3xl font-bold">{zh ? '个人中心' : 'Settings'}</h1>
        <nav className="mt-3 mb-6 flex flex-wrap gap-2">
          {Object.entries(sections).map(([key, label]) => (
            <ButtonLink
              render={<Link href={'/settings/' + key} />}
              key={key}

              aria-current={section === key ? 'page' : undefined}
              variant={section === key ? 'secondary' : 'ghost'}>
              {label}
            </ButtonLink>
          ))}
          <ButtonLink render={<Link href="/me/bookmarks" />} variant="ghost">
            {zh ? '收藏' : 'Bookmarks'}
          </ButtonLink>
        </nav>
        <SettingsPanel section={section} />
      </div>
    </PageLayout>
  );
}
