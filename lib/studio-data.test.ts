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
  assert.equal(
    buildSupportMailto('App Store Review'),
    'mailto:haileyesus605@gmail.com?subject=App%20Store%20Review'
  );
  assert.equal(getRedactedSupportHint().includes('@gmail.com'), false);
});

test('Zema Music Player catalog ingestion preserves required offline, DSP, converter, and permission details', () => {
  const zema = getAppBySlug('zema');
  assert.ok(zema, 'Zema app must exist in catalog');
  assert.equal(zema.latestVersion, '1.0');
  assert.ok(zema.versionHistory.length >= 1);
  assert.equal(zema.versionHistory[0]?.status, 'Latest Release');

  const internetPerm = zema.permissions.find((p) => p.permission === 'INTERNET');
  assert.ok(internetPerm, 'INTERNET permission disclosure must be present');
  assert.equal(internetPerm.requirement, 'Not Requested');

  const recordAudioPerm = zema.permissions.find((p) => p.permission === 'RECORD_AUDIO');
  assert.ok(recordAudioPerm, 'RECORD_AUDIO permission disclosure must be present');
  assert.equal(recordAudioPerm.requirement, 'Optional (On-Demand)');
  assert.match(recordAudioPerm.safeguard, /never activates the device microphone/i);
});

test('newsroom filtering returns exact category subsets and resolves launch article', () => {
  const launch = getNewsBySlug('zema-music-player-launch');
  assert.ok(launch, 'Launch announcement must exist');
  assert.equal(launch.category, 'Releases');

  const all = filterNewsByCategory(NEWS_ARTICLES, 'All');
  assert.equal(all.length, NEWS_ARTICLES.length);

  const policyOnly = filterNewsByCategory(NEWS_ARTICLES, 'Policy & Security');
  assert.ok(policyOnly.length >= 1);
  assert.ok(policyOnly.every((item) => item.category === 'Policy & Security'));
});

test('JSON-LD schemas contain valid Schema.org entities and official Telegram sameAs', () => {
  const org = buildOrganizationJsonLd();
  assert.equal(org['@type'], 'Organization');
  assert.equal(org.name, '@alloy');
  assert.deepEqual(org.sameAs, ['https://t.me/alloy_v1']);

  const zema = getAppBySlug('zema')!;
  const software = buildSoftwareApplicationJsonLd(zema);
  assert.equal(software['@type'], 'SoftwareApplication');
  assert.equal(software.name, 'Zema Music Player');

  const launch = getNewsBySlug('zema-music-player-launch')!;
  const article = buildArticleJsonLd(launch);
  assert.equal(article['@type'], 'Article');
  assert.equal(article.headline, launch.title);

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
    'AudioTagEngine',
    'ZemaAlloy2026',
    'build.gradle',
    'CMakeLists',
    'local-repo-converted',
    'haileyesus605@gmail.com',
  ];

  for (const pattern of forbiddenInternalPatterns) {
    assert.equal(
      serializedPublicData.includes(pattern),
      false,
      `Public catalog data must never contain forbidden string: ${pattern}`
    );
  }
});
