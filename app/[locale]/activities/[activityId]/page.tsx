import { DetailPage } from '~/features/community/pages';

export default async function Page({ params }: { params: Promise<{ activityId: string }> }) {
  const { activityId } = await params;
  return <DetailPage resource="activity" id={activityId} />;
}
