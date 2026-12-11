import { MetadataRoute } from 'next';
import { routing, Locale } from '~/lib/i18n/routing';
import { getPathname } from '~/lib/i18n/navigation';
import { sitemapPaths } from '~/lib/i18n/paths';
export default function sitemap(): MetadataRoute.Sitemap {
  return sitemapPaths.flatMap((path) => getEntries(path as Href));
}

type Href = Parameters<typeof getPathname>[0]['href'];

function getEntries(href: Href): MetadataRoute.Sitemap {
  return routing.locales.map((locale) => {
    const url = getUrl(href, locale);
    const entry: MetadataRoute.Sitemap[0] = {
      url,
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: href === '/' ? 1.0 : 0.8,
    };

    // 只有在有多个语言时才添加 alternates
    if (routing.locales.length > 1) {
      entry.alternates = {
        languages: Object.fromEntries(routing.locales.map((cur) => [cur, getUrl(href, cur)])),
      };
    }

    return entry;
  });
}

function getUrl(href: Href, locale: Locale): string {
  const pathname = getPathname({ locale, href });
  return 'https://antfe.com' + pathname;
}
