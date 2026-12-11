import { Surface } from '~/components/baseui/surface';
import { ArrowUpRight, Code2, Image as ImageIcon } from 'lucide-react';
import { getTranslations } from 'next-intl/server';
import { getTools } from '~/lib/tools';
import PageLayout from '~/components/layout/pageLayout';
import { Link } from '~/lib/i18n/navigation';
import { generateStaticParams } from '~/lib/i18n/routing';

export { generateStaticParams };

export default async function ToolsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const [t, tools] = await Promise.all([getTranslations('toolsPage'), getTools(locale)]);
  return (
    <PageLayout>
      <div className="ant-content">
        <h1 className="text-4xl font-bold tracking-tight">{t('title')}</h1>
        <Surface className="mt-6 px-4 sm:px-6">
          {tools.map((tool) => {
            const Icon = tool.url.endsWith('base64') ? Code2 : ImageIcon;
            return (
              <Link href={tool.url} className="ant-row hover:text-primary flex items-start gap-4" key={tool.url}>
                <span className="bg-primary/10 text-primary grid size-10 shrink-0 place-items-center rounded-lg">
                  <Icon size={20} aria-hidden />
                </span>
                <div className="flex-1">
                  <h2 className="text-lg font-semibold">{tool.name}</h2>
                  <p className="text-muted-foreground mt-1 text-sm">{tool.description}</p>
                </div>
                <ArrowUpRight size={18} className="mt-1 shrink-0" aria-hidden />
              </Link>
            );
          })}
        </Surface>
      </div>
    </PageLayout>
  );
}
