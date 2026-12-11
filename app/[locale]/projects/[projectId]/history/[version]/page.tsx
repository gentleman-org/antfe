import { DetailPage } from '~/features/community/pages';

export default async function Page({ params }: { params: Promise<{ projectId: string; version: string }> }) {
  const { projectId, version } = await params;
  return <DetailPage resource="project" id={projectId} version={version} />;
}
