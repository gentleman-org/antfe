import type { Metadata, Viewport } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import { ThemeProvider } from 'next-themes';
import '~/styles/globals.css';
import { Toaster } from '~/components/ui/sonner';
import { SWRProvider } from '~/components/provider/swrProvider';
import { PWAProvider } from '~/components/provider/pwaProvider';
import Script from 'next/script';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
  display: 'swap', // ensure font display optimization
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
  display: 'swap', // ensure font display optimization
});

// extract shared configuration as constant
const THEME_COLORS = [
  { media: '(prefers-color-scheme: light)', color: 'white' },
  { media: '(prefers-color-scheme: dark)', color: '#141414' },
];

export const metadata: Metadata = {
  title: {
    default: 'AntFE Developer Community',
    template: '%s | AntFE Developer Community',
  },
  description: 'Personal homepage in AntFE Developer Community',
};

export const viewport: Viewport = { themeColor: THEME_COLORS };

export default async function LocaleLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <PWAProvider>
          <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
            <SWRProvider>
              {children}
              <Toaster />
            </SWRProvider>
          </ThemeProvider>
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
