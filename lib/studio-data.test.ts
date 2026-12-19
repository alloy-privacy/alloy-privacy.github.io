import assert from 'node:assert/strict';
import test from 'node:test';
import {
  assembleSupportEmail,
  buildSupportMailto,
  getRedactedSupportHint,
} from './contact-protection.ts';
import {
  buildArticleJsonLd,
  buildOrganizationJsonLd,
  buildSoftwareApplicationJsonLd,
  serializeJsonLd,
} from './seo.ts';
import {
  filterNewsByCategory,
  getAppBySlug,
  getNewsBySlug,
  MONETIZATION_MODELS,
  NEWS_ARTICLES,
  STUDIO_APPS,
  STUDIO_IDENTITY,
  STUDIO_PRINCIPLES,
} from './studio-data.ts';

test('anti-scraping support email assembles accurately on demand without leaking in redacted hint', () => {
  const assembled = assembleSupportEmail();
  assert.equal(assembled, 'haileyesus605@gmail.com');
  assert.equal(STUDIO_IDENTITY.supportEmail, 'haileyesus605@gmail.com');
  assert.equal(
    buildSupportMailto('App Store Review'),
    'mailto:haileyesus605@gmail.com?subject=App%20Store%20Review'
  );
  assert.equal(getRedactedSupportHint().includes('@gmail.com'), false);
});

test('Zema Music Player catalog ingestion promotes v1.1 while preserving v1.0 history and offline permission disclosures', () => {
  assert.equal(STUDIO_IDENTITY.defaultBaseUrl, 'https://alloy-privacy.github.io');

  const zema = getAppBySlug('zema');
  assert.ok(zema, 'Zema app must exist in catalog');
  assert.equal(zema.latestVersion, '1.1');
  assert.equal(zema.launchArticleSlug, 'zema-music-player-v1-1-update');
  assert.ok(zema.versionHistory.length >= 2, 'Past releases must be preserved non-destructively');
  assert.equal(zema.versionHistory[0]?.version, '1.1');
  assert.equal(zema.versionHistory[0]?.status, 'Latest Release');
  assert.equal(zema.versionHistory[0]?.highlights.length, 13);
  assert.equal(zema.versionHistory[1]?.version, '1.0');
  assert.equal(zema.versionHistory[1]?.status, 'Archived');

  const internetPerm = zema.permissions.find((p) => p.permission === 'INTERNET');
  assert.ok(internetPerm, 'INTERNET permission disclosure must be present');
  assert.equal(internetPerm.requirement, 'Not Requested');

  const recordAudioPerm = zema.permissions.find((p) => p.permission === 'RECORD_AUDIO');
  assert.ok(recordAudioPerm, 'RECORD_AUDIO permission disclosure must be present');
  assert.equal(recordAudioPerm.requirement, 'Optional (On-Demand)');
  assert.match(recordAudioPerm.safeguard, /never activates the device microphone/i);

  const liveUrls = zema.storeDistribution
    .map((store) => store.url)
    .filter((url): url is string => url !== null);
  assert.deepEqual(liveUrls, ['https://t.me/alloy_v1']);
  for (const store of zema.storeDistribution) {
    if (store.url === null) {
      assert.equal(store.status, 'Pending Verification');
      assert.match(store.regionNote, /Pending Verification/i);
    } else {
      assert.equal(store.status, 'Verified Official');
    }
  }
});

test('newsroom lists v1.1 release first while keeping v1.0 launch announcement intact', () => {
  assert.equal(NEWS_ARTICLES[0]?.slug, 'zema-music-player-v1-1-update');
  assert.equal(NEWS_ARTICLES[0]?.category, 'Version Updates');

  const v11Article = getNewsBySlug('zema-music-player-v1-1-update');
  assert.ok(v11Article, 'v1.1 release article must exist');
  assert.equal(v11Article.category, 'Version Updates');

  const launch = getNewsBySlug('zema-music-player-launch');
  assert.ok(launch, 'v1.0 launch announcement must remain intact');
  assert.equal(launch.category, 'Releases');

  const all = filterNewsByCategory(NEWS_ARTICLES, 'All');
  assert.equal(all.length, NEWS_ARTICLES.length);

  const versionUpdatesOnly = filterNewsByCategory(NEWS_ARTICLES, 'Version Updates');
  assert.ok(versionUpdatesOnly.length >= 1);
  assert.ok(versionUpdatesOnly.every((item) => item.category === 'Version Updates'));

  const policyOnly = filterNewsByCategory(NEWS_ARTICLES, 'Policy & Security');
  assert.ok(policyOnly.length >= 1);
  assert.ok(policyOnly.every((item) => item.category === 'Policy & Security'));
});

test('JSON-LD schemas contain valid Schema.org entities and official Telegram sameAs', () => {
  const org = buildOrganizationJsonLd();
  assert.equal(org['@type'], 'Organization');
  assert.equal(org.name, 'alloy store');
  assert.equal(org.alternateName, '@alloy');
  assert.equal(org.legalName, 'alloy store');
  assert.deepEqual(org.sameAs, ['https://t.me/alloy_v1']);

  const zema = getAppBySlug('zema')!;
  const software = buildSoftwareApplicationJsonLd(zema);
  assert.equal(software['@type'], 'SoftwareApplication');
  assert.equal(software.name, 'Zema Music Player');
  assert.equal(software.softwareVersion, '1.1');
  assert.equal(software.author.name, '@alloy');
  assert.equal(software.publisher.name, 'alloy store');

  const v11 = getNewsBySlug('zema-music-player-v1-1-update')!;
  const article = buildArticleJsonLd(v11);
  assert.equal(article['@type'], 'Article');
  assert.equal(article.headline, v11.title);

  const serialized = serializeJsonLd({ test: '</script><script>alert(1)</script>' });
  assert.equal(serialized.includes('</script>'), false);
});

test('zero internal leakage across all public studio data exports', () => {
  const serializedPublicData = JSON.stringify({
    STUDIO_IDENTITY,
    STUDIO_PRINCIPLES,
    MONETIZATION_MODELS,
    STUDIO_APPS,
    NEWS_ARTICLES,
  });

  const forbiddenInternalPatterns = [
    'zema_library.db',
    'com.aistudio',
    'ZemaPlaybackService',
    'ZemaDao',
    'ZemaDatabase',
    'ZemaViewModel',
    'ZemaSharedUi',
    'ZemaLibraryScreen',
    'ZemaTagEditorScreen',
    'ZemaAppsScreens',
    'MusicLibraryRepository',
    'TrackArtworkBox',
    'AlloyStorageManager',
    'PlaybackControllerManager',
    'DirectCanvasEmptyState',
    'AudioTagEngine',
    'MIGRATION_1_2',
    'MIGRATION_2_3',
    'Dispatchers.IO',
    'BitmapFactory',
    'requestLegacyExternalStorage',
    'versionCode',
    'ZemaAlloy2026',
    'build.gradle',
    'CMakeLists',
    'local-repo-converted',
  ];

  for (const pattern of forbiddenInternalPatterns) {
    assert.equal(
      serializedPublicData.includes(pattern),
      false,
      `Public catalog data must never contain forbidden string: ${pattern}`
    );
  }
});
