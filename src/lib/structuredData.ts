import { SITE_CONFIG } from '../config/site';
import { LOCALE_CODES } from '../i18n/languages';
import type { TranslationDictionary } from '../i18n';
import type { ReleaseInfo } from './releases';

interface HomeJsonLdParams {
  lang: string;
  siteBase: string | URL;
  canonicalUrl: string;
  imageUrl: string;
  t: TranslationDictionary;
  release: ReleaseInfo;
  youtubeId?: string | null;
}

interface LegalJsonLdParams {
  lang: string;
  siteBase: string | URL;
  canonicalUrl: string;
  title: string;
  description: string;
  kindLabel: string;
  homeLabel: string;
}

interface GuidesIndexJsonLdParams {
  lang: string;
  siteBase: string | URL;
  canonicalUrl: string;
  title: string;
  description: string;
  guidesLabel: string;
  homeLabel: string;
  items: ReadonlyArray<{ url: string; name: string }>;
}

interface GuideArticleJsonLdParams {
  lang: string;
  siteBase: string | URL;
  canonicalUrl: string;
  guidesUrl: string;
  title: string;
  description: string;
  imageUrl: string;
  guidesLabel: string;
  homeLabel: string;
  faqs: ReadonlyArray<{ q: string; a: string }>;
}

export function buildHomeJsonLd({
  lang,
  siteBase,
  canonicalUrl,
  imageUrl,
  t,
  release,
  youtubeId,
}: HomeJsonLdParams): Record<string, unknown> {
  const websiteId = new URL('/#website', siteBase).toString();
  const softwareId = new URL('/#software', siteBase).toString();
  const publisherId = new URL('/#publisher', siteBase).toString();
  const impressumUrl = new URL(`/${lang}/impressum/`, siteBase).toString();

  const graph: Record<string, unknown>[] = [
    {
      '@type': 'Person',
      '@id': publisherId,
      name: SITE_CONFIG.operator.name,
      url: impressumUrl,
    },
    {
      '@type': 'WebSite',
      '@id': websiteId,
      url: new URL('/', siteBase).toString(),
      name: `${SITE_CONFIG.brandName} — ${SITE_CONFIG.brandSubtitle}`,
      inLanguage: [...LOCALE_CODES],
      publisher: { '@id': publisherId },
    },
    {
      '@type': 'WebPage',
      '@id': `${canonicalUrl}#webpage`,
      url: canonicalUrl,
      name: t.meta.title,
      description: t.meta.description,
      inLanguage: lang,
      isPartOf: { '@id': websiteId },
      about: { '@id': softwareId },
    },
    {
      '@type': 'SoftwareApplication',
      '@id': softwareId,
      name: SITE_CONFIG.brandName,
      alternateName: `${SITE_CONFIG.brandName} — ${SITE_CONFIG.brandSubtitle}`,
      description: t.meta.description,
      applicationCategory: 'FinanceApplication',
      applicationSubCategory: 'Document Management',
      operatingSystem: 'Windows 10, Windows 11 (64-bit)',
      softwareVersion: release.version,
      url: canonicalUrl,
      downloadUrl: release.windowsUrl,
      releaseNotes: release.releasePageUrl,
      image: imageUrl,
      screenshot: imageUrl,
      inLanguage: [...LOCALE_CODES],
      featureList: t.modules.items.map((item) => item.title),
      publisher: { '@id': publisherId },
      offers: [
        {
          '@type': 'Offer',
          name: t.pricing.trial.title,
          description: t.pricing.trial.summary,
          price: '0',
          priceCurrency: 'CHF',
          availability: 'https://schema.org/InStock',
          url: `${canonicalUrl}#pricing`,
        },
        {
          '@type': 'Offer',
          name: t.pricing.annual.title,
          description: `${t.pricing.annual.summary} ${t.pricing.annual.taxNote}`,
          price: SITE_CONFIG.annualPriceChf,
          priceCurrency: 'CHF',
          availability: 'https://schema.org/InStock',
          url: `${canonicalUrl}#pricing`,
        },
      ],
    },
    {
      '@type': 'FAQPage',
      '@id': `${canonicalUrl}#faq`,
      inLanguage: lang,
      mainEntity: t.faq.items.map((item) => ({
        '@type': 'Question',
        name: item.q,
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.a,
        },
      })),
    },
  ];

  if (youtubeId) {
    graph.push({
      '@type': 'VideoObject',
      '@id': `${canonicalUrl}#promo-video`,
      name: t.video.heading,
      description: t.video.subheading,
      thumbnailUrl: `https://i.ytimg.com/vi/${encodeURIComponent(youtubeId)}/maxresdefault.jpg`,
      embedUrl: `https://www.youtube-nocookie.com/embed/${encodeURIComponent(youtubeId)}`,
      contentUrl: `https://www.youtube.com/watch?v=${encodeURIComponent(youtubeId)}`,
      inLanguage: lang,
      publisher: { '@id': publisherId },
    });
  }

  return {
    '@context': 'https://schema.org',
    '@graph': graph,
  };
}

export function buildLegalJsonLd({
  lang,
  siteBase,
  canonicalUrl,
  title,
  description,
  kindLabel,
  homeLabel,
}: LegalJsonLdParams): Record<string, unknown> {
  const homeUrl = new URL(`/${lang}/`, siteBase).toString();
  const websiteId = new URL('/#website', siteBase).toString();

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${canonicalUrl}#webpage`,
        url: canonicalUrl,
        name: title,
        description,
        inLanguage: lang,
        isPartOf: { '@id': websiteId },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: homeLabel,
            item: homeUrl,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: kindLabel,
            item: canonicalUrl,
          },
        ],
      },
    ],
  };
}

export function buildGuidesIndexJsonLd({
  lang,
  siteBase,
  canonicalUrl,
  title,
  description,
  guidesLabel,
  homeLabel,
  items,
}: GuidesIndexJsonLdParams): Record<string, unknown> {
  const homeUrl = new URL(`/${lang}/`, siteBase).toString();
  const websiteId = new URL('/#website', siteBase).toString();

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        '@id': `${canonicalUrl}#collection`,
        url: canonicalUrl,
        name: title,
        description,
        inLanguage: lang,
        isPartOf: { '@id': websiteId },
        mainEntity: {
          '@type': 'ItemList',
          itemListElement: items.map((item, idx) => ({
            '@type': 'ListItem',
            position: idx + 1,
            name: item.name,
            url: item.url,
          })),
        },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: homeLabel,
            item: homeUrl,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: guidesLabel,
            item: canonicalUrl,
          },
        ],
      },
    ],
  };
}

export function buildGuideArticleJsonLd({
  lang,
  siteBase,
  canonicalUrl,
  guidesUrl,
  title,
  description,
  imageUrl,
  guidesLabel,
  homeLabel,
  faqs,
}: GuideArticleJsonLdParams): Record<string, unknown> {
  const homeUrl = new URL(`/${lang}/`, siteBase).toString();
  const websiteId = new URL('/#website', siteBase).toString();
  const softwareId = new URL('/#software', siteBase).toString();
  const publisherId = new URL('/#publisher', siteBase).toString();

  const graph: Record<string, unknown>[] = [
    {
      '@type': 'TechArticle',
      '@id': `${canonicalUrl}#article`,
      headline: title,
      description,
      image: imageUrl,
      inLanguage: lang,
      dateModified: SITE_CONFIG.operator.lastUpdated,
      mainEntityOfPage: canonicalUrl,
      isPartOf: { '@id': websiteId },
      about: { '@id': softwareId },
      author: { '@id': publisherId },
      publisher: { '@id': publisherId },
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: homeLabel,
          item: homeUrl,
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: guidesLabel,
          item: guidesUrl,
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: title,
          item: canonicalUrl,
        },
      ],
    },
  ];

  if (faqs.length > 0) {
    graph.push({
      '@type': 'FAQPage',
      '@id': `${canonicalUrl}#faq`,
      inLanguage: lang,
      mainEntity: faqs.map((item) => ({
        '@type': 'Question',
        name: item.q,
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.a,
        },
      })),
    });
  }

  return {
    '@context': 'https://schema.org',
    '@graph': graph,
  };
}
