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

/**
 * Verifies every reserved character outside intentional MarkdownV2 spans
 * (*bold*, _italic_, leading > blockquote, [label](url)) is properly escaped.
 */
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
  const url = 'https://alloy-privacy.github.io/news/zema-music-player-v1-1-update';
  assert.equal(escapeMarkdownV2Url(url), url);
  assert.equal(
    escapeMarkdownV2Url('https://example.com/a(b)\\c'),
    'https://example.com/a(b\\)\\\\c'
  );
  assert.throws(() => escapeMarkdownV2Url('http://insecure.example.com'));
});

test('extractLatestReleaseData pulls v1.1 release, article URL, summary, and 5 flagship highlights from studio-data.ts', () => {
  const data = extractLatestReleaseData();
  assert.equal(data.appName, 'Zema Music Player');
  assert.equal(data.version, 'v1.1');
  assert.equal(
    data.articleUrl,
    'https://alloy-privacy.github.io/news/zema-music-player-v1-1-update'
  );
  assert.equal(data.telegramHandle, '@alloy_v1');
  assert.equal(data.highlights.length, 5);
  assert.ok(data.highlights.some((h) => /crossfade/i.test(h.title)));
  assert.ok(data.summary.length > 20);
  assert.ok(data.summary.endsWith('.'));
});

test('formatTelegramMarkdownV2 produces the exact requested layout with zero unescaped characters', () => {
  const data = extractLatestReleaseData({ highlightLimit: 4 });
  const message = formatTelegramMarkdownV2(data);
  const lines = message.split('\n');

  assert.match(lines[0], /^🚀 \*Zema Music Player — v1\\\.1 Released\*$/);
  assert.equal(lines[1], '_@alloy Independent Software Studio_');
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

  const payload = buildTelegramPayload('@alloy_v1', message);
  assert.deepEqual(payload, {
    chat_id: '@alloy_v1',
    text: message,
    parse_mode: 'MarkdownV2',
    disable_web_page_preview: false,
  });

  // Confirm Telegram character limit compliance (4096 chars max)
  assert.ok(message.length < 4096);
});

test('formatTelegramMarkdownV2 works cleanly for future release data with heavy special characters', () => {
  const futureData = extractLatestReleaseData({
    apps: [
      {
        slug: 'zema',
        name: 'Zema Music Player (Pro+)',
        tagline: '',
        shortDescription: '',
        longDescription: '',
        category: 'Music & Audio',
        operatingSystem: 'Android 8.0 - 15+',
        latestVersion: '2.0-rc.1',
        releaseDate: '2027-01-10',
        priceModel: '',
        networkPosture: '',
        privacySummary: '',
        reviewerSummary: '',
        cloudBackupStatus: '',
        supportedAudioFormats: [],
        supportedVideoFormats: [],
        keyMetrics: [],
        features: [],
        gestures: [],
        permissions: [],
        securitySafeguards: [],
        storeDistribution: [],
        launchArticleSlug: 'zema-v2-0-release',
        versionHistory: [
          {
            version: '2.0-rc.1',
            releaseDate: 'January 10, 2027',
            status: 'Latest Release',
            headline: 'Next-gen audio engine!',
            compatibility: 'Android 8.0+',
            highlights: [
              'ReplayGain 2.0 (LUFS): Accurate +/-0.1 dB track_leveling [beta]!',
              '32-Bit Float Output: Zero clipping #headroom = max.',
              'CUE+FLAC Sheets: Split lossless images ~instant~.',
              'Backup | Restore: Encrypted local .json export!',
            ],
            privacyChanges: '',
          },
        ],
      },
    ],
    articles: [
      {
        slug: 'zema-v2-0-release',
        title: 'Zema v2.0-rc.1: ReplayGain 2.0, 32-Bit Float, CUE+FLAC & Backup',
        subtitle: '',
        category: 'Version Updates',
        publishedAt: '2027-01-10',
        publishedLabel: 'January 10, 2027',
        readTime: '3 min read',
        relatedAppSlug: 'zema',
        summary: 'Zema v2.0-rc.1 brings ReplayGain 2.0 (LUFS) + 32-bit float audio! More details inside.',
        keyTakeaways: [],
        sections: [],
      },
    ],
  });

  const message = formatTelegramMarkdownV2(futureData);
  assert.ok(message.includes('v2\\.0\\-rc\\.1'));
  assert.ok(message.includes('https://alloy-privacy.github.io/news/zema-v2-0-release'));
  assert.ok(message.includes('ReplayGain 2\\.0 \\(LUFS\\)'));
  assert.ok(message.includes('\\+/\\-0\\.1 dB'));
  assert.ok(message.includes('\\#headroom \\= max\\.'));
});
