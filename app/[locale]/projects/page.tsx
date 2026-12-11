import { ProjectsPage } from '~/features/community/directories';

export default async function Page({ searchParams }: { searchParams: Promise<{ cursor?: string; q?: string }> }) {
  const query = await searchParams;
  return <ProjectsPage {...query} />;
}
