import { EditorPage } from '~/features/community/pages';

export default async function Page({ searchParams }: { searchParams: Promise<{ format?: string }> }) {
  const { format } = await searchParams;
  return <EditorPage resource="post" format={format === 'article' ? 'article' : 'status'} />;
}
