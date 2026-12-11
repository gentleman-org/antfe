import type { Metadata } from 'next';
import { getLocale } from 'next-intl/server';
import PageLayout from '~/components/layout/pageLayout';
import { DesignShowcase } from '~/features/design/showcase';
import '~/styles/design.css';

export async function generateMetadata(): Promise<Metadata> {
  const zh = (await getLocale()) === 'zh-CN';
  return {
    title: zh ? '组件库' : 'Component library',
    description: zh ? 'AntFE 的组件、主题与交互示例。' : 'Components, themes, and interactive examples for AntFE.',
  };
}

export default async function DesignPage() {
  const zh = (await getLocale()) === 'zh-CN';
  return (
    <PageLayout>
      <DesignShowcase zh={zh} />
    </PageLayout>
  );
}
