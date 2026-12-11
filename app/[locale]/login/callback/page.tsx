import PageLayout from '~/components/layout/pageLayout';
import { OAuthCallback } from '~/features/community/sign-in';
export default function Page() {
  return (
    <PageLayout>
      <OAuthCallback />
    </PageLayout>
  );
}
