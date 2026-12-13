import type { Metadata, Viewport } from 'next';
import { ThemeProvider } from 'next-themes';
import '~/styles/globals.css';
import { NotificationProvider } from '~/components/baseui/toast';
import { Locale, routing } from '~/lib/i18n/routing';
import { getMessages, setRequestLocale } from 'next-intl/server';
import { NextIntlClientProvider } from 'next-intl';
import { notFound } from 'next/navigation';
import { SWRProvider } from '~/components/provider/swrProvider';
import { PWAProvider } from '~/components/provider/pwaProvider';
import Script from 'next/script';

export const metadata: Metadata = {
  title: {
    default: 'AntFE',
    template: '%s | AntFE',
  },
  description: 'Developer discussions, open source projects, and technology events.',
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f7f6f2' },
    { media: '(prefers-color-scheme: dark)', color: '#0b0b0c' },
  ],
  colorScheme: 'dark light',
  viewportFit: 'cover',
};

export default async function LocaleLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}>) {
  const { locale } = await params;
  if (!routing.locales.includes(locale as Locale)) {
    notFound();
  }

  // Enable static rendering
  setRequestLocale(locale);

  const messages = await getMessages();

  return (
    <html lang={locale} data-scroll-behavior="smooth" suppressHydrationWarning>
      <body className="antialiased">
        <PWAProvider>
          <NextIntlClientProvider messages={messages}>
            <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
              <SWRProvider>
                <NotificationProvider>{children}</NotificationProvider>
              </SWRProvider>
            </ThemeProvider>
          </NextIntlClientProvider>
        </PWAProvider>
        <Script async src="https://www.googletagmanager.com/gtag/js?id=G-NZ3Q906J1Z" />
        <Script
          id="gtag-init"
          dangerouslySetInnerHTML={{
            __html: `
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-NZ3Q906J1Z');
          `,
          }}
        />
      </body>
    </html>
  );
}
