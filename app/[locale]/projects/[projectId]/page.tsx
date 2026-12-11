import { DetailPage } from '~/features/community/pages';

export default async function Page({ params }: { params: Promise<{ projectId: string }> }) {
  const { projectId } = await params;
  return <DetailPage resource="project" id={projectId} />;
}
