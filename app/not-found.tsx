import { ButtonLink } from '~/components/baseui/button';
import Link from 'next/link';
import '~/styles/globals.css';

export default function GlobalNotFound() {
  return (
    <html lang="en">
      <body>
        <main className="ant-content">
          <h1 className="text-4xl font-bold">Page not found</h1>
          <ButtonLink render={<Link href="/" />} className="mt-6">
            AntFE
          </ButtonLink>
        </main>
      </body>
    </html>
  );
}
