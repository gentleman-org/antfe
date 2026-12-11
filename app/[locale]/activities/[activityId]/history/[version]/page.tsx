import { DetailPage } from '~/features/community/pages';

export default async function Page({ params }: { params: Promise<{ activityId: string; version: string }> }) {
  const { activityId, version } = await params;
  return <DetailPage resource="activity" id={activityId} version={version} />;
}
