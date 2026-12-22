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
  FUTURE_ADVERTISING_CLAUSE,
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

test('Zema Music Player catalog promotes v1.1 while preserving v1.0 history, air-gapped posture, and honest launch prep', () => {
  assert.equal(STUDIO_IDENTITY.defaultBaseUrl, 'https://alloy-privacy.github.io');

  const zema = getAppBySlug('zema');
  assert.ok(zema, 'Zema app must exist in catalog');
  assert.equal(zema.latestVersion, '1.1');
  assert.equal(zema.releaseStatus, 'Completed • Ready for Store Launch');
  assert.equal(zema.isAirGapped, true);
  assert.equal(zema.launchArticleSlug, 'zema-music-player-v1-1-update');
  assert.ok(zema.versionHistory.length >= 2, 'Past releases must be preserved non-destructively');
  assert.equal(zema.versionHistory[0]?.version, '1.1');
  assert.equal(zema.versionHistory[0]?.status, 'Ready for Launch');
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
  assert.equal(zema.storeDistribution[1]?.name, 'Palm Store');
  assert.equal(zema.storeDistribution[1]?.status, 'Launch Prep — Coming First');
  assert.equal(zema.storeDistribution[1]?.url, null);
  assert.equal(zema.storeDistribution[2]?.name, 'Google Play');
  assert.equal(zema.storeDistribution[2]?.status, 'Pending Verification');
  assert.equal(zema.storeDistribution[2]?.url, null);
});

test('Cine Player v1.0.0 is registered as Coming Soon on Palm Store with accurate stream-only and no-mic privacy disclosures', () => {
  const cine = getAppBySlug('cine-player');
  assert.ok(cine, 'Cine Player must exist in catalog');
  assert.equal(cine.latestVersion, '1.0.0');
  assert.equal(cine.releaseStatus, 'In Active Development • Pre-Release Specs Subject to Change');
  assert.equal(cine.isAirGapped, false);
  assert.ok(cine.preReleaseDisclaimer && /active development/i.test(cine.preReleaseDisclaimer));
  assert.match(cine.preReleaseDisclaimer, /may evolve or change/i);
  assert.equal(cine.launchArticleSlug, 'cine-player-v1-0-0-coming-soon');
  assert.equal(cine.features.length, 7);
  assert.equal(cine.versionHistory[0]?.status, 'In Active Development');

  const internetPerm = cine.permissions.find((p) => p.permission.includes('INTERNET'));
  assert.ok(internetPerm, 'INTERNET stream disclosure must be present');
  assert.equal(internetPerm.requirement, 'Required');
  assert.match(internetPerm.purpose, /HTTPS/i);

  const recordAudioPerm = cine.permissions.find((p) => p.permission === 'RECORD_AUDIO');
  assert.ok(recordAudioPerm, 'RECORD_AUDIO not-requested disclosure must be present');
  assert.equal(recordAudioPerm.requirement, 'Not Requested');

  const overlayPerm = cine.permissions.find((p) => p.permission === 'SYSTEM_ALERT_WINDOW');
  assert.ok(overlayPerm, 'SYSTEM_ALERT_WINDOW PiP disclosure must be present');
  assert.equal(overlayPerm.requirement, 'Optional (On-Demand)');

  assert.match(cine.monetizationDisclosure, /zero ads/i);
  assert.match(cine.monetizationDisclosure, /third-party advertising networks/i);

  // Palm Store launches first, followed by Google Play; only Telegram is live
  const liveUrls = cine.storeDistribution
    .map((store) => store.url)
    .filter((url): url is string => url !== null);
  assert.deepEqual(liveUrls, ['https://t.me/alloy_v1']);
  assert.equal(cine.storeDistribution[1]?.name, 'Palm Store');
  assert.equal(cine.storeDistribution[1]?.status, 'Launch Prep — Coming First');
  assert.equal(cine.storeDistribution[1]?.url, null);
  assert.equal(cine.storeDistribution[2]?.name, 'Google Play');
  assert.equal(cine.storeDistribution[2]?.status, 'Pending Verification');
  assert.equal(cine.storeDistribution[2]?.url, null);
});

test('newsroom lists Cine Player teaser first while preserving Zema v1.1, v1.0 launch, and privacy charter', () => {
  assert.equal(NEWS_ARTICLES[0]?.slug, 'cine-player-v1-0-0-coming-soon');
  assert.equal(NEWS_ARTICLES[0]?.category, 'Releases');

  const v11Article = getNewsBySlug('zema-music-player-v1-1-update');
  assert.ok(v11Article, 'v1.1 release article must exist');
  assert.equal(v11Article.category, 'Version Updates');

  const launch = getNewsBySlug('zema-music-player-launch');
  assert.ok(launch, 'v1.0 launch announcement must remain intact');
  assert.equal(launch.category, 'Releases');

  const charter = getNewsBySlug('alloy-zero-server-privacy-charter');
  assert.ok(charter, 'Privacy charter article must remain intact');
  assert.equal(charter.category, 'Policy & Security');

  const all = filterNewsByCategory(NEWS_ARTICLES, 'All');
  assert.equal(all.length, NEWS_ARTICLES.length);

  const versionUpdatesOnly = filterNewsByCategory(NEWS_ARTICLES, 'Version Updates');
  assert.ok(versionUpdatesOnly.length >= 1);
  assert.ok(versionUpdatesOnly.every((item) => item.category === 'Version Updates'));

  const policyOnly = filterNewsByCategory(NEWS_ARTICLES, 'Policy & Security');
  assert.ok(policyOnly.length >= 1);
  assert.ok(policyOnly.every((item) => item.category === 'Policy & Security'));
});

test('only https://t.me/alloy_v1 is marked as a live external URL across all apps', () => {
  for (const app of STUDIO_APPS) {
    const liveUrls = app.storeDistribution
      .map((s) => s.url)
      .filter((url): url is string => url !== null);
    assert.deepEqual(
      liveUrls,
      ['https://t.me/alloy_v1'],
      `App ${app.slug} must not list any unverified store URL as live`
    );
  }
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

  const cine = getAppBySlug('cine-player')!;
  const cineSoftware = buildSoftwareApplicationJsonLd(cine);
  assert.equal(cineSoftware['@type'], 'SoftwareApplication');
  assert.equal(cineSoftware.name, 'Cine Player');
  assert.equal(cineSoftware.softwareVersion, '1.0.0');

  const teaser = getNewsBySlug('cine-player-v1-0-0-coming-soon')!;
  const article = buildArticleJsonLd(teaser);
  assert.equal(article['@type'], 'Article');
  assert.equal(article.headline, teaser.title);

  const serialized = serializeJsonLd({ test: '</script><script>alert(1)</script>' });
  assert.equal(serialized.includes('</script>'), false);
});

test('zero internal leakage across all public studio data exports (Zema & Cine Player)', () => {
  const serializedPublicData = JSON.stringify({
    STUDIO_IDENTITY,
    STUDIO_PRINCIPLES,
    MONETIZATION_MODELS,
    STUDIO_APPS,
    NEWS_ARTICLES,
  });

  const forbiddenInternalPatterns = [
    // Zema confidential identifiers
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
    // Cine Player confidential identifiers
    'xqvrtm',
    'com.example',
    'cine_player_alloy.db',
    'cine_player_settings',
    'cine_player_pip',
    'backup_rules.xml',
    'data_extraction_rules.xml',
    'network_security_config.xml',
    'CinePlayerDatabase',
    'CinePlayerDao',
    'CinePlayerViewModel',
    'CinePlayerApplication',
    'PrivateVaultManager',
    'FloatingPipOverlayManager',
    'AudioWaveformTap',
    'AudioFxController',
    'PinCrypto',
    'BiometricHelper',
    'MediaRepository',
    'ThumbnailLoader',
    'InputGuard',
    'M3uParser',
    'ChannelAdProvider',
    'AdProvider',
    'TeeAudioProcessor',
    'MediaRecordEntity',
    'PlaylistItemCrossRef',
    'FLAG_SECURE',
    'usesCleartextTraffic',
    'private_vault',
    'filesDir',
    '.nomedia',
    'Jetpack Compose',
    'ExoPlayer',
    'Media3',
    'my-upload-key.jks',
    'debug.keystore',
    'proguard-rules',
    'libs.versions.toml',
    'RELEASE_KEYSTORE_BASE64',
    'play-store-aab',
    'palm-store-apk',
    'converted-repo',
    'Prod. by AI',
    'updateCycleCounter',
    'Documents/alloy/Cine Player',
    // Vendor-neutral advertising policy enforcement
    'AdMob',
    'Google AdMob',
  ];

  assert.match(FUTURE_ADVERTISING_CLAUSE, /Android Advertising ID/);
  assert.match(FUTURE_ADVERTISING_CLAUSE, /100% on-device with zero developer servers/);

  for (const pattern of forbiddenInternalPatterns) {
    assert.equal(
      serializedPublicData.includes(pattern),
      false,
      `Public catalog data must never contain forbidden string: ${pattern}`
    );
  }
});
