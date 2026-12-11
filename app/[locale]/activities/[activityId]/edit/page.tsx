import { EditorPage } from '~/features/community/pages';

export default async function Page({ params }: { params: Promise<{ activityId: string }> }) {
  const { activityId } = await params;
  return <EditorPage resource="activity" id={activityId} />;
}
