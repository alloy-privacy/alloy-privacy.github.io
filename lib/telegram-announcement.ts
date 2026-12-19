import {
  STUDIO_APPS,
  STUDIO_IDENTITY,
  NEWS_ARTICLES,
  type NewsArticle,
  type StudioApp,
} from './studio-data.ts';

export interface ReleaseHighlight {
  title: string;
  description: string;
}

export interface ReleaseAnnouncementData {
  appName: string;
  version: string;
  signature: string;
  studioName: string;
  summary: string;
  highlights: ReleaseHighlight[];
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
  'music',
  'player',
  'zema',
  'alloy',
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
    throw new Error('Release version must not be empty');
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
    const title = cleaned.slice(0, colonIndex).trim();
    const description = truncateCleanly(cleaned.slice(colonIndex + 1).trim());
    if (title && description) {
      return { title, description };
    }
  }
  return {
    title: 'Key Update',
    description: truncateCleanly(cleaned),
  };
}

function selectTopHighlights(
  versionHighlights: string[],
  fallbackTakeaways: string[],
  relevanceContext: string,
  limit = 5
): ReleaseHighlight[] {
  const boundedLimit = Math.min(Math.max(limit, 4), 5);
  const source = versionHighlights.length > 0 ? versionHighlights : fallbackTakeaways;
  if (source.length === 0) {
    throw new Error('No release highlights available to build Telegram announcement');
  }

  const contextTokens = tokenize(relevanceContext);

  const scored = source.map((raw, index) => {
    const parsed = parseHighlightEntry(raw);
    const titleTokens = tokenize(parsed.title);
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
 * Extracts the latest release article and app metadata directly from studio-data.ts.
 */
export function extractLatestReleaseData(options?: {
  apps?: StudioApp[];
  articles?: NewsArticle[];
  baseUrl?: string;
  studioName?: string;
  telegramHandle?: string;
  highlightLimit?: 4 | 5;
}): ReleaseAnnouncementData {
  const apps = options?.apps ?? STUDIO_APPS;
  const articles = options?.articles ?? NEWS_ARTICLES;
  const baseUrl = (options?.baseUrl ?? STUDIO_IDENTITY.defaultBaseUrl).replace(/\/+$/, '');
  const studioName = options?.studioName ?? STUDIO_IDENTITY.legalName;
  const telegramHandle = options?.telegramHandle ?? STUDIO_IDENTITY.telegramHandle;
  const highlightLimit = options?.highlightLimit ?? 5;

  const latestArticle = articles.find(
    (article) =>
      article.relatedAppSlug &&
      (article.category === 'Version Updates' || article.category === 'Releases')
  );

  if (!latestArticle || !latestArticle.relatedAppSlug) {
    throw new Error('Could not find a latest release news article in NEWS_ARTICLES');
  }

  const app = apps.find((item) => item.slug === latestArticle.relatedAppSlug);
  if (!app) {
    throw new Error(`Related app "${latestArticle.relatedAppSlug}" not found in STUDIO_APPS`);
  }

  const latestVersionEntry =
    app.versionHistory.find((entry) => entry.status === 'Latest Release') ?? app.versionHistory[0];

  if (!latestVersionEntry) {
    throw new Error(`No version history entries found for app "${app.slug}"`);
  }

  const version = normalizeVersion(latestVersionEntry.version || app.latestVersion);
  const summary = extractFirstSentence(latestArticle.summary || latestVersionEntry.headline);
  const relevanceContext = `${latestArticle.title} ${latestArticle.summary}`;
  const highlights = selectTopHighlights(
    latestVersionEntry.highlights,
    latestArticle.keyTakeaways,
    relevanceContext,
    highlightLimit
  );

  const articleUrl = `${baseUrl}/news/${latestArticle.slug}`;

  return {
    appName: app.name,
    version,
    signature: STUDIO_IDENTITY.signature,
    studioName,
    summary,
    highlights,
    articleUrl,
    telegramHandle,
  };
}

/**
 * Formats release data into the exact Telegram MarkdownV2 announcement template.
 */
export function formatTelegramMarkdownV2(data: ReleaseAnnouncementData): string {
  const safeAppName = escapeMarkdownV2(data.appName);
  const safeVersion = escapeMarkdownV2(data.version);
  const safeAttribution = escapeMarkdownV2(`By ${data.signature} • ${data.studioName}`);
  const safeSummary = escapeMarkdownV2(data.summary);
  const safeLinkLabel = escapeMarkdownV2('Read Full Release Notes & Changelog');
  const safeArticleUrl = escapeMarkdownV2Url(data.articleUrl);
  const safeChannel = escapeMarkdownV2(data.telegramHandle);
  const safeQuote = escapeMarkdownV2('100% Air-Gapped • Zero Ads • Zero Developer Servers');

  const highlightLines = data.highlights.map(
    (item) => `• *${escapeMarkdownV2(item.title)}:* ${escapeMarkdownV2(item.description)}`
  );

  return [
    `🚀 *${safeAppName} — ${safeVersion} Released*`,
    `_${safeAttribution}_`,
    '',
    safeSummary,
    '',
    ...highlightLines,
    '',
    `> 🔒 _${safeQuote}_`,
    '',
    `📖 [${safeLinkLabel}](${safeArticleUrl})`,
    `📢 Channel: ${safeChannel}`,
  ].join('\n');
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
