import { ActivitiesPage } from '~/features/community/directories';

export default async function Page({ searchParams }: { searchParams: Promise<{ cursor?: string; period?: string }> }) {
  const query = await searchParams;
  return <ActivitiesPage {...query} />;
}
