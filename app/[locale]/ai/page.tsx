import { Badge } from '~/components/baseui/badge';
import { Surface } from '~/components/baseui/surface';
import { ArrowUpRight } from 'lucide-react';
import PageLayout from '~/components/layout/pageLayout';
import { getAiContent, type AiTokenStation } from '~/lib/ai';
import { generateStaticParams } from '~/lib/i18n/routing';

export { generateStaticParams };

function Stations({ title, items }: { title: string; items: AiTokenStation[] }) {
  if (!items.length) return null;
  return (
    <Surface render={<section />} className="p-4">
      <h2 className="mb-2 text-xl font-semibold">{title}</h2>
      {items.map((item) => (
        <a key={item.id} href={item.url} target="_blank" rel="noreferrer" className="ant-row flex items-center justify-between gap-3">
          <span>{item.name}</span>
          <Badge variant="outline" className="whitespace-normal">
            {item.categories}
          </Badge>
          <ArrowUpRight size={16} className="shrink-0" aria-hidden />
        </a>
      ))}
    </Surface>
  );
}

export default async function AIResources({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const zh = locale === 'zh-CN';
  const content = await getAiContent(locale);
  return (
    <PageLayout>
      <div className="ant-content">
        <h1 className="text-4xl font-bold tracking-tight">{zh ? 'AI 资源' : 'AI resources'}</h1>
        <div className="mt-8 grid gap-8 md:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
          <div className="grid content-start gap-8">
            <section>
              <h2 className="mb-2 text-xl font-semibold">{zh ? '工具' : 'Tools'}</h2>
              <div>
                {content.tools.map((tool) => (
                  <a className="ant-row flex items-start justify-between gap-3" key={tool.id} href={tool.url} target="_blank" rel="noreferrer">
                    <div>
                      <h3 className="font-semibold">{tool.name}</h3>
                      <p className="text-muted-foreground mt-1 text-sm">{tool.description}</p>
                    </div>
                    <ArrowUpRight size={17} className="shrink-0" aria-hidden />
                  </a>
                ))}
              </div>
            </section>
            {!!content.tips.length && (
              <section>
                <h2 className="mb-2 text-xl font-semibold">{zh ? '使用提示' : 'Tips'}</h2>
                {content.tips.map((tip) => (
                  <article key={tip.id} className="ant-row">
                    <h3 className="font-semibold">{tip.title}</h3>
                    <p className="text-muted-foreground mt-1 text-sm">{tip.description}</p>
                  </article>
                ))}
              </section>
            )}
          </div>
          <div className="grid content-start gap-8">
            <Stations title={zh ? '公共 API 服务' : 'Public API services'} items={content.tokens.public} />
            <Stations title={zh ? '商业 API 服务' : 'Commercial API services'} items={content.tokens.commercial} />
          </div>
        </div>
      </div>
    </PageLayout>
  );
}
