import { NewsArticle, STUDIO_IDENTITY, StudioApp } from './studio-data';

export function getCanonicalBaseUrl(): string {
  const configured = process.env.APP_URL?.trim();
  if (configured && /^https?:\/\//i.test(configured)) {
    return configured.replace(/\/+$/, '');
  }
  return STUDIO_IDENTITY.defaultBaseUrl;
}

export function buildAbsoluteUrl(pathname: string): string {
  const base = getCanonicalBaseUrl();
  const cleanPath = pathname.startsWith('/') ? pathname : `/${pathname}`;
  return `${base}${cleanPath}`;
}

export function buildOrganizationJsonLd() {
  const baseUrl = getCanonicalBaseUrl();
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: STUDIO_IDENTITY.brand,
    alternateName: STUDIO_IDENTITY.signature,
    legalName: STUDIO_IDENTITY.legalName,
    url: baseUrl,
    description: STUDIO_IDENTITY.manifesto,
    sameAs: [STUDIO_IDENTITY.telegramUrl],
  };
}

export function buildSoftwareApplicationJsonLd(app: StudioApp) {
  return {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: app.name,
    applicationCategory: 'MultimediaApplication',
    operatingSystem: app.operatingSystem,
    softwareVersion: app.latestVersion,
    datePublished: app.releaseDate,
    description: app.shortDescription,
    url: buildAbsoluteUrl(`/apps/${app.slug}`),
    author: {
      '@type': 'Organization',
      name: STUDIO_IDENTITY.signature,
      sameAs: [STUDIO_IDENTITY.telegramUrl],
    },
    publisher: {
      '@type': 'Organization',
      name: STUDIO_IDENTITY.brand,
      url: getCanonicalBaseUrl(),
    },
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
    },
    featureList: app.features.map((feature) => feature.title),
  };
}

export function buildArticleJsonLd(article: NewsArticle) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.title,
    description: article.summary,
    datePublished: article.publishedAt,
    dateModified: article.publishedAt,
    articleSection: article.category,
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': buildAbsoluteUrl(`/news/${article.slug}`),
    },
    author: {
      '@type': 'Organization',
      name: STUDIO_IDENTITY.brand,
      url: getCanonicalBaseUrl(),
    },
    publisher: {
      '@type': 'Organization',
      name: STUDIO_IDENTITY.brand,
      url: getCanonicalBaseUrl(),
    },
  };
}

/**
 * Safely serializes JSON-LD while mitigating closing script tag injection.
 */
export function serializeJsonLd(payload: Record<string, unknown>): string {
  return JSON.stringify(payload).replace(/</g, '\\u003c');
}
