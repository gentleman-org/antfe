import { HistoryPage } from '~/features/community/pages';

export default async function Page({ params }: { params: Promise<{ postId: string }> }) {
  const { postId } = await params;
  return <HistoryPage resource="post" id={postId} />;
}
