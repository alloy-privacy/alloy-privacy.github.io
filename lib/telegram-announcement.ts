import {
  STUDIO_APPS,
  STUDIO_IDENTITY,
  NEWS_ARTICLES,
  type NewsArticle,
  type NewsCategory,
  type StudioApp,
} from './studio-data.ts';

export interface ReleaseHighlight {
  title?: string;
  description: string;
}

export interface ReleaseAnnouncementData {
  headline: string;
  category: NewsCategory;
  version?: string;
  appName?: string;
  signature: string;
  studioName: string;
  summary: string;
  highlights: ReleaseHighlight[];
  blockquote: string;
  linkLabel: string;
  articleUrl: string;
  telegramHandle: string;
}

export interface TelegramSendMessagePayload {
  chat_id: string;
  text: string;
  parse_mode: 'MarkdownV2';
  disable_web_page_preview: false;
}

const MARKDOWN_V2_RESERVED_PATTERN = /([\\_*[\]()~`>#+\-=|{}.!])/g;
const STOP_WORDS = new Set([
  'with',
  'from',
  'that',
  'this',
  'into',
  'your',
  'over',
  'when',
  'plus',
  'more',
  'only',
  'both',
  'free',
  'zero',
  'full',
  'alloy',
  'store',
  'version',
  'update',
  'release',
  'android',
]);

/**
 * Escapes all Telegram MarkdownV2 reserved characters inside dynamic text values.
 */
export function escapeMarkdownV2(value: string): string {
  return value.replace(MARKDOWN_V2_RESERVED_PATTERN, '\\$1');
}

/**
 * Escapes only backslash and closing parenthesis inside MarkdownV2 inline link URLs
 * so dots, hyphens, and paths remain valid clickable links.
 */
export function escapeMarkdownV2Url(url: string): string {
  if (!url.startsWith('https://')) {
    throw new Error(`Refusing to embed non-HTTPS URL in Telegram announcement: ${url}`);
  }
  return url.replace(/\\/g, '\\\\').replace(/\)/g, '\\)');
}

function normalizeVersion(version: string): string {
  const trimmed = version.trim();
  if (!trimmed) {
    return '';
  }
  return /^v/i.test(trimmed) ? `v${trimmed.slice(1)}` : `v${trimmed}`;
}

function extractFirstSentence(text: string): string {
  const normalized = text.replace(/\s+/g, ' ').trim();
  const match = normalized.match(/^(.+?[.!?])(?=\s+[A-Z]|$)/);
  return match ? match[1] : normalized;
}

function truncateCleanly(text: string, maxLength = 155): string {
  const normalized = text.replace(/\s+/g, ' ').trim();
  if (normalized.length <= maxLength) {
    return normalized;
  }
  const sliced = normalized.slice(0, maxLength - 1);
  const lastSpace = sliced.lastIndexOf(' ');
  const trimmed = lastSpace > 40 ? sliced.slice(0, lastSpace) : sliced;
  return `${trimmed.replace(/[,;:\s]+$/, '')}…`;
}

function tokenize(text: string): Set<string> {
  const matches = text.toLowerCase().match(/[a-z0-9]{3,}/g) ?? [];
  return new Set(matches.filter((token) => !STOP_WORDS.has(token)));
}

function parseHighlightEntry(raw: string): ReleaseHighlight {
  const cleaned = raw.replace(/\s+/g, ' ').trim();
  const colonIndex = cleaned.indexOf(':');
  if (colonIndex >= 3 && colonIndex <= 64) {
    const candidateTitle = cleaned.slice(0, colonIndex).trim();
    const candidateBody = truncateCleanly(cleaned.slice(colonIndex + 1).trim());
    // Avoid splitting URL schemes (e.g., https://...) as a title/description pair
    if (candidateTitle && candidateBody && !/^https?$/i.test(candidateTitle)) {
      return { title: candidateTitle, description: candidateBody };
    }
  }
  return {
    description: truncateCleanly(cleaned),
  };
}

function selectTopHighlights(
  preferredSource: string[],
  fallbackSource: string[],
  relevanceContext: string,
  limit = 5
): ReleaseHighlight[] {
  const boundedLimit = Math.min(Math.max(limit, 1), 5);
  const source = preferredSource.length > 0 ? preferredSource : fallbackSource;
  if (source.length === 0) {
    return [];
  }

  const contextTokens = tokenize(relevanceContext);

  const scored = source.map((raw, index) => {
    const parsed = parseHighlightEntry(raw);
    const titleTokens = tokenize(parsed.title ?? parsed.description);
    let overlap = 0;
    for (const token of titleTokens) {
      if (contextTokens.has(token)) {
        overlap += 1;
      }
    }
    const score = titleTokens.size > 0 ? overlap / Math.sqrt(titleTokens.size) : 0;
    return { parsed, index, score };
  });

  scored.sort((a, b) => {
    if (b.score !== a.score) {
      return b.score - a.score;
    }
    return a.index - b.index;
  });

  return scored.slice(0, boundedLimit).map((entry) => entry.parsed);
}

/**
 * Extracts announcement data dynamically from the newest Newsroom article
 * (or a specific article slug), supporting app updates, new app launches,
 * and studio policy/security announcements alike.
 */
export function extractLatestReleaseData(options?: {
  apps?: StudioApp[];
  articles?: NewsArticle[];
  articleSlug?: string;
  baseUrl?: string;
  studioName?: string;
  signature?: string;
  telegramHandle?: string;
  highlightLimit?: 4 | 5;
}): ReleaseAnnouncementData {
  const apps = options?.apps ?? STUDIO_APPS;
  const articles = options?.articles ?? NEWS_ARTICLES;
  const baseUrl = (options?.baseUrl ?? STUDIO_IDENTITY.defaultBaseUrl).replace(/\/+$/, '');
  const studioName = options?.studioName ?? STUDIO_IDENTITY.legalName;
  const signature = options?.signature ?? STUDIO_IDENTITY.signature;
  const telegramHandle = options?.telegramHandle ?? STUDIO_IDENTITY.telegramHandle;
  const highlightLimit = options?.highlightLimit ?? 5;

  if (articles.length === 0) {
    throw new Error('No articles found in NEWS_ARTICLES');
  }

  const targetArticle = options?.articleSlug
    ? articles.find((article) => article.slug === options.articleSlug)
    : articles[0];

  if (!targetArticle) {
    throw new Error(`Newsroom article not found for slug: "${options?.articleSlug}"`);
  }

  const relatedApp = targetArticle.relatedAppSlug
    ? apps.find((item) => item.slug === targetArticle.relatedAppSlug)
    : undefined;

  const isAppAnnouncement =
    Boolean(relatedApp) &&
    (targetArticle.category === 'Version Updates' || targetArticle.category === 'Releases');

  const titleAndSlugLower = `${targetArticle.title} ${targetArticle.slug}`.toLowerCase();
  const matchedVersionEntry =
    isAppAnnouncement && relatedApp
      ? relatedApp.versionHistory.find((entry) => {
          const normalized = normalizeVersion(entry.version).toLowerCase();
          const slugified = normalized.replace(/\./g, '-');
          return (
            titleAndSlugLower.includes(normalized) ||
            titleAndSlugLower.includes(slugified)
          );
        })
      : undefined;

  const latestVersionEntry =
    isAppAnnouncement && relatedApp
      ? (matchedVersionEntry ??
        relatedApp.versionHistory.find((entry) => entry.status === 'Ready for Launch') ??
        relatedApp.versionHistory[0])
      : undefined;

  const rawVersion = latestVersionEntry?.version || (isAppAnnouncement ? relatedApp?.latestVersion : undefined);
  const version = rawVersion ? normalizeVersion(rawVersion) : undefined;

  const summary = extractFirstSentence(
    targetArticle.summary || targetArticle.subtitle || latestVersionEntry?.headline || ''
  );

  const relevanceContext = `${targetArticle.title} ${targetArticle.summary}`;
  const preferredHighlights =
    isAppAnnouncement && latestVersionEntry?.highlights.length
      ? latestVersionEntry.highlights
      : targetArticle.keyTakeaways;
  const fallbackHighlights =
    targetArticle.keyTakeaways.length > 0
      ? targetArticle.keyTakeaways
      : (latestVersionEntry?.highlights ?? []);

  const highlights = selectTopHighlights(
    preferredHighlights,
    fallbackHighlights,
    relevanceContext,
    highlightLimit
  );

  const isAirGapped = Boolean(relatedApp && /air-gapped/i.test(relatedApp.networkPosture));
  const blockquote = isAirGapped
    ? '100% Air-Gapped • Zero Ads • Zero Developer Servers'
    : 'Zero Developer Servers • First-Party Publishing • Transparent Permissions';

  const linkLabel =
    targetArticle.category === 'Policy & Security'
      ? 'Read Full Policy & Governance Charter'
      : 'Read Full Release Notes & Changelog';

  const articleUrl = `${baseUrl}/news/${targetArticle.slug}`;

  return {
    headline: targetArticle.title.trim(),
    category: targetArticle.category,
    version,
    appName: relatedApp?.name,
    signature,
    studioName,
    summary,
    highlights,
    blockquote,
    linkLabel,
    articleUrl,
    telegramHandle,
  };
}

/**
 * Formats any Newsroom release, app launch, or policy announcement into
 * Telegram MarkdownV2 with full reserved-character escaping.
 */
export function formatTelegramMarkdownV2(data: ReleaseAnnouncementData): string {
  const safeHeadline = escapeMarkdownV2(data.headline);
  const metaParts = [`By ${data.signature}`, data.studioName, data.category];
  if (data.version && !data.headline.toLowerCase().includes(data.version.toLowerCase())) {
    metaParts.push(data.version);
  }
  const safeMeta = escapeMarkdownV2(metaParts.join(' • '));
  const safeSummary = escapeMarkdownV2(data.summary);
  const safeLinkLabel = escapeMarkdownV2(data.linkLabel);
  const safeArticleUrl = escapeMarkdownV2Url(data.articleUrl);
  const safeChannel = escapeMarkdownV2(data.telegramHandle);
  const safeQuote = escapeMarkdownV2(data.blockquote);

  const highlightLines = data.highlights.map((item) =>
    item.title
      ? `• *${escapeMarkdownV2(item.title)}:* ${escapeMarkdownV2(item.description)}`
      : `• ${escapeMarkdownV2(item.description)}`
  );

  const sections = [
    `🚀 *${safeHeadline}*`,
    `_${safeMeta}_`,
    '',
    safeSummary,
  ];

  if (highlightLines.length > 0) {
    sections.push('', ...highlightLines);
  }

  sections.push(
    '',
    `> 🔒 _${safeQuote}_`,
    '',
    `📖 [${safeLinkLabel}](${safeArticleUrl})`,
    `📢 Channel: ${safeChannel}`
  );

  return sections.join('\n');
}

/**
 * Builds the exact Telegram Bot API sendMessage JSON payload.
 */
export function buildTelegramPayload(
  chatId: string,
  text: string
): TelegramSendMessagePayload {
  return {
    chat_id: chatId,
    text,
    parse_mode: 'MarkdownV2',
    disable_web_page_preview: false,
  };
}
