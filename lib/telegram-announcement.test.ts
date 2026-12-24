import assert from 'node:assert/strict';
import test from 'node:test';
import {
  buildTelegramPayload,
  escapeMarkdownV2,
  escapeMarkdownV2Url,
  extractLatestReleaseData,
  formatTelegramMarkdownV2,
} from './telegram-announcement.ts';

const ALL_RESERVED_CHARS = ['\\', '_', '*', '[', ']', '(', ')', '~', '`', '>', '#', '+', '-', '=', '|', '{', '}', '.', '!'];

function assertNoUnescapedReservedChars(segment: string, context: string): void {
  for (let i = 0; i < segment.length; i += 1) {
    const ch = segment[i];
    if (ch === '\\') {
      assert.ok(i + 1 < segment.length, `Dangling backslash in ${context}`);
      i += 1;
      continue;
    }
    assert.equal(
      ALL_RESERVED_CHARS.includes(ch),
      false,
      `Found unescaped MarkdownV2 reserved character "${ch}" in ${context}: ${segment}`
    );
  }
}

test('escapeMarkdownV2 escapes every Telegram reserved character including backslash', () => {
  const sample = String.raw`v1.1 (beta) _test_ *bold* [a](b) ~c~ ` + '`d`' + ' >e #f +g -h =i |j {k} !\\';
  const escaped = escapeMarkdownV2(sample);
  assertNoUnescapedReservedChars(escaped, 'escaped string');
  assert.equal(escaped.includes('\\.'), true);
  assert.equal(escaped.includes('\\_'), true);
  assert.equal(escaped.includes('\\-'), true);
  assert.equal(escaped.includes('\\\\'), true);
});

test('escapeMarkdownV2Url escapes only backslash and closing paren while preserving HTTPS URLs', () => {
  const url = 'https://alloy-privacy.github.io/news/cine-player-v1-0-0-coming-soon';
  assert.equal(escapeMarkdownV2Url(url), url);
  assert.equal(
    escapeMarkdownV2Url('https://example.com/a(b)\\c'),
    'https://example.com/a(b\\)\\\\c'
  );
  assert.throws(() => escapeMarkdownV2Url('http://insecure.example.com'));
});

test('extractLatestReleaseData dynamically pulls newest Newsroom article (Zema Music Player v1.2) with air-gapped blockquote', () => {
  const data = extractLatestReleaseData();
  assert.equal(
    data.headline,
    'Zema Music Player v1.2: Synced Lyrics, Smart Playlists, 5 Home Widgets & ReplayGain'
  );
  assert.equal(data.category, 'Version Updates');
  assert.equal(data.version, 'v1.2');
  assert.equal(
    data.articleUrl,
    'https://alloy-privacy.github.io/news/zema-music-player-v1-2-update'
  );
  assert.equal(data.telegramHandle, '@alloy_v1');
  assert.equal(data.highlights.length, 5);
  assert.equal(
    data.blockquote,
    '100% Air-Gapped • Zero Ads • Zero Developer Servers'
  );

  const message = formatTelegramMarkdownV2(data);
  const lines = message.split('\n');
  assert.equal(
    lines[0],
    '🚀 *Zema Music Player v1\\.2: Synced Lyrics, Smart Playlists, 5 Home Widgets & ReplayGain*'
  );
  assert.equal(lines[1], '_By @alloy • alloy store • Version Updates_');
  assert.equal(lines[2], '');
  assertNoUnescapedReservedChars(lines[3], 'summary line');
  assert.ok(message.includes('> 🔒 _100% Air\\-Gapped • Zero Ads • Zero Developer Servers_'));
  assert.ok(
    message.includes(
      '📖 [Read Full Release Notes & Changelog](https://alloy-privacy.github.io/news/zema-music-player-v1-2-update)'
    )
  );
  assert.ok(message.includes('📢 Channel: @alloy\\_v1'));
  assert.ok(message.length < 4096);

  const payload = buildTelegramPayload('@alloy_v1', message);
  assert.deepEqual(payload, {
    chat_id: '@alloy_v1',
    text: message,
    parse_mode: 'MarkdownV2',
    disable_web_page_preview: false,
  });
});

test('extractLatestReleaseData formats Cine Player v1.0.0 teaser accurately when selected by slug', () => {
  const data = extractLatestReleaseData({
    articleSlug: 'cine-player-v1-0-0-coming-soon',
  });
  assert.equal(
    data.headline,
    'In Active Development: Cine Player v1.0.0 — Pre-Release Preview (Specs Subject to Change)'
  );
  assert.equal(data.category, 'Releases');
  assert.equal(data.version, 'v1.0.0');
  assert.equal(
    data.articleUrl,
    'https://alloy-privacy.github.io/news/cine-player-v1-0-0-coming-soon'
  );
  assert.equal(
    data.blockquote,
    'Zero Developer Servers • First-Party Publishing • Transparent Permissions'
  );

  const message = formatTelegramMarkdownV2(data);
  assert.equal(message.includes('100% Air'), false);
  assert.ok(message.includes('> 🔒 _Zero Developer Servers • First\\-Party Publishing • Transparent Permissions_'));
  assert.ok(message.includes('https://alloy-privacy.github.io/news/cine-player-v1-0-0-coming-soon'));
  assert.ok(message.length < 4096);
});

test('formatTelegramMarkdownV2 formats archived Zema Music Player v1.1 accurately when selected by slug', () => {
  const data = extractLatestReleaseData({
    articleSlug: 'zema-music-player-v1-1-update',
    highlightLimit: 4,
  });
  const message = formatTelegramMarkdownV2(data);
  const lines = message.split('\n');

  assert.equal(
    lines[0],
    '🚀 *Zema Music Player v1\\.1: Smart Crossfade, Gentle Sleep Fade\\-Out, Bluetooth AVRCP & HD Artwork*'
  );
  assert.equal(lines[1], '_By @alloy • alloy store • Version Updates_');
  assert.equal(lines[2], '');
  assertNoUnescapedReservedChars(lines[3], 'summary line');
  assert.equal(lines[4], '');

  for (let i = 5; i < 9; i += 1) {
    const match = lines[i].match(/^• \*([^*]+):\* (.+)$/);
    assert.ok(match, `Highlight line ${i} did not match bullet format: ${lines[i]}`);
    assertNoUnescapedReservedChars(match[1], `highlight title ${i}`);
    assertNoUnescapedReservedChars(match[2], `highlight description ${i}`);
  }

  assert.equal(lines[9], '');
  assert.equal(lines[10], '> 🔒 _100% Air\\-Gapped • Zero Ads • Zero Developer Servers_');
  assert.equal(lines[11], '');
  assert.equal(
    lines[12],
    '📖 [Read Full Release Notes & Changelog](https://alloy-privacy.github.io/news/zema-music-player-v1-1-update)'
  );
  assert.equal(lines[13], '📢 Channel: @alloy\\_v1');
  assert.ok(message.length < 4096);
});

test('dynamically announces studio Policy & Security newsroom articles without a related app', () => {
  const policyData = extractLatestReleaseData({
    articleSlug: 'alloy-zero-server-privacy-charter',
  });
  assert.equal(
    policyData.headline,
    'The alloy store Privacy Charter: Zero Developer Servers & Official Channel Verification'
  );
  assert.equal(policyData.category, 'Policy & Security');
  assert.equal(policyData.version, undefined);
  assert.equal(
    policyData.articleUrl,
    'https://alloy-privacy.github.io/news/alloy-zero-server-privacy-charter'
  );

  const message = formatTelegramMarkdownV2(policyData);
  const lines = message.split('\n');
  assert.equal(
    lines[0],
    '🚀 *The alloy store Privacy Charter: Zero Developer Servers & Official Channel Verification*'
  );
  assert.equal(lines[1], '_By @alloy • alloy store • Policy & Security_');
  assert.ok(message.includes('Read Full Policy & Governance Charter'));
  assert.ok(message.includes('https://alloy-privacy.github.io/news/alloy-zero-server-privacy-charter'));
  assert.ok(message.includes('> 🔒 _Zero Developer Servers • First\\-Party Publishing • Transparent Permissions_'));
  // Ensure takeaway URLs aren't broken into fake "https:" bold titles
  assert.equal(message.includes('*https:*'), false);
});

test('dynamically announces a brand-new @alloy app launch with special characters', () => {
  const futureData = extractLatestReleaseData({
    apps: [
      {
        slug: 'kana-notes',
        name: 'Kana Notes (Pro+)',
        releaseStatus: 'Completed • Ready for Store Launch',
        isAirGapped: true,
        tagline: 'Local encrypted markdown notes.',
        shortDescription: '',
        longDescription: '',
        category: 'Productivity',
        operatingSystem: 'Android 9.0+',
        latestVersion: '1.0-beta.2',
        releaseDate: '2027-02-01',
        priceModel: 'Free',
        networkPosture: '100% Air-Gapped (Zero INTERNET Permission)',
        privacySummary: '',
        reviewerSummary: '',
        cloudBackupStatus: '',
        monetizationDisclosure: '',
        launchPrepNote: '',
        supportedAudioFormats: [],
        supportedVideoFormats: [],
        keyMetrics: [],
        catalogHighlights: [],
        features: [],
        gestures: [],
        permissions: [],
        securitySafeguards: [],
        storeDistribution: [],
        launchArticleSlug: 'kana-notes-launch',
        versionHistory: [
          {
            version: '1.0-beta.2',
            releaseDate: 'February 1, 2027',
            status: 'Ready for Launch',
            headline: 'Initial release!',
            compatibility: 'Android 9.0+',
            highlights: [
              'Zero-Cloud Vault: Encrypted local notes [AES-256]!',
              'Instant Markdown: Live preview #tags = fast.',
              'Backup | Restore: Portable .json archive.',
              'Ethiopic Script Ready: Crisp diacritic line-height.',
            ],
            privacyChanges: '',
          },
        ],
      },
    ],
    articles: [
      {
        slug: 'kana-notes-launch',
        title: 'Introducing Kana Notes — Local Markdown for Android',
        subtitle: '',
        category: 'Releases',
        publishedAt: '2027-02-01',
        publishedLabel: 'February 1, 2027',
        readTime: '3 min read',
        relatedAppSlug: 'kana-notes',
        summary: 'Kana Notes v1.0-beta.2 brings offline encrypted markdown notes to alloy store!',
        keyTakeaways: [],
        sections: [],
      },
    ],
  });

  const message = formatTelegramMarkdownV2(futureData);
  assert.ok(message.startsWith('🚀 *Introducing Kana Notes — Local Markdown for Android*\n'));
  // Version appears in subtitle when omitted from article headline
  assert.ok(message.includes('_By @alloy • alloy store • Releases • v1\\.0\\-beta\\.2_'));
  assert.ok(message.includes('https://alloy-privacy.github.io/news/kana-notes-launch'));
  assert.ok(message.includes('\\[AES\\-256\\]\\!'));
  assert.ok(message.includes('\\#tags \\= fast\\.'));
  assert.ok(message.includes('> 🔒 _100% Air\\-Gapped • Zero Ads • Zero Developer Servers_'));
});
