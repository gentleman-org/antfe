import { DetailPage } from '~/features/community/pages';

export default async function Page({ params }: { params: Promise<{ postId: string; version: string }> }) {
  const { postId, version } = await params;
  return <DetailPage resource="post" id={postId} version={version} />;
}
