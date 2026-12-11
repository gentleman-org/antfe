import { HistoryPage } from '~/features/community/pages';

export default async function Page({ params }: { params: Promise<{ activityId: string }> }) {
  const { activityId } = await params;
  return <HistoryPage resource="activity" id={activityId} />;
}
