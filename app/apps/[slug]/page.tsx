import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Clock,
  Globe,
  Hand,
  Lock,
  Send,
  ShieldCheck,
  WifiOff,
} from 'lucide-react';
import JsonLdScript from '@/components/JsonLdScript';
import VersionHistoryAccordion from '@/components/VersionHistoryAccordion';
import { buildSoftwareApplicationJsonLd } from '@/lib/seo';
import { getAppBySlug, STUDIO_APPS, STUDIO_IDENTITY } from '@/lib/studio-data';

interface AppStorefrontPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return STUDIO_APPS.map((app) => ({ slug: app.slug }));
}

export async function generateMetadata({
  params,
}: AppStorefrontPageProps): Promise<Metadata> {
  const { slug } = await params;
  const app = getAppBySlug(slug);

  if (!app) {
    return { title: 'Application Not Found' };
  }

  const isInDevelopment = app.releaseStatus.startsWith('In Active Development');

  return {
    title: isInDevelopment
      ? `${app.name} (v${app.latestVersion}) — Pre-Release Preview`
      : `${app.name} (v${app.latestVersion}) — Pre-Launch Overview & Specs`,
    description: app.shortDescription,
    openGraph: {
      title: `${app.name} on ${STUDIO_IDENTITY.brand} — ${isInDevelopment ? 'In Active Development' : 'Ready for Store Launch'}`,
      description: app.shortDescription,
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: `${app.name} — By ${STUDIO_IDENTITY.signature} | ${STUDIO_IDENTITY.brand}`,
      description: app.shortDescription,
    },
  };
}

export default async function AppStorefrontPage({ params }: AppStorefrontPageProps) {
  const { slug } = await params;
  const app = getAppBySlug(slug);

  if (!app) {
    notFound();
  }

  const softwareJsonLd = buildSoftwareApplicationJsonLd(app);
  const isInDevelopment = app.releaseStatus.startsWith('In Active Development');
  const gestureGroups = Array.from(new Set(app.gestures.map((g) => g.surface)));

  return (
    <>
      <JsonLdScript data={softwareJsonLd} />

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-20">
        <Link
          href="/"
          prefetch={false}
          className="inline-flex items-center gap-2 text-xs font-medium text-[#A8A8B2] transition-colors hover:text-[#F3F3F5]"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Back to {STUDIO_IDENTITY.brand}</span>
        </Link>

        {/* Hero Showcase */}
        <header className="mt-6 border-b border-white/[0.08] pb-12">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs text-[#A8A8B2]">
                <span className={isInDevelopment ? 'text-[#F59E0B]' : 'text-[#34A853]'}>
                  {app.releaseStatus} · v{app.latestVersion}
                </span>
                <span aria-hidden="true">·</span>
                <span className="text-[#4C8BF5]">
                  By {STUDIO_IDENTITY.signature} on {STUDIO_IDENTITY.brand}
                </span>
                <span aria-hidden="true">·</span>
                <span>{app.category}</span>
                <span aria-hidden="true">·</span>
                <span>{app.priceModel}</span>
              </div>

              <h1 className="mt-3 text-3xl font-semibold tracking-tight text-[#F3F3F5] sm:text-5xl">
                {app.name}
              </h1>

              <p className="mt-4 max-w-3xl text-base leading-relaxed text-[#A8A8B2] sm:text-lg">
                {app.longDescription}
              </p>

              {app.preReleaseDisclaimer && (
                <div
                  role="note"
                  className="mt-5 max-w-3xl rounded-xl border border-[#F59E0B]/30 bg-[#F59E0B]/[0.07] px-4 py-3 text-xs leading-relaxed text-[#FDE68A] sm:text-sm"
                >
                  {app.preReleaseDisclaimer}
                </div>
              )}

              <p className="mt-4 font-mono text-xs text-[#8E8E98]">
                Not Yet Publicly Available · {app.launchPrepNote}
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <a
                  href={STUDIO_IDENTITY.telegramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#F3F3F5] px-5 py-3 text-xs font-semibold text-[#111113] transition-colors hover:bg-white"
                >
                  <Send className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Live Links Announced on {STUDIO_IDENTITY.telegramHandle}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>

                <Link
                  href={`/apps/${app.slug}/privacy`}
                  prefetch={false}
                  className="inline-flex items-center gap-2 rounded-lg border border-white/[0.12] bg-[#1E1E21] px-4 py-3 text-xs font-medium text-[#F3F3F5] transition-colors hover:border-white/25 hover:bg-[#2D2D2F]"
                >
                  <Lock className="h-3.5 w-3.5 text-[#34A853]" aria-hidden="true" />
                  <span>Privacy &amp; Permissions Compliance</span>
                </Link>

                <Link
                  href={`/news/${app.launchArticleSlug}`}
                  prefetch={false}
                  className="inline-flex items-center gap-1.5 px-2 py-2 text-xs font-medium text-[#A8A8B2] transition-colors hover:text-[#F3F3F5]"
                >
                  <span>
                    {isInDevelopment
                      ? 'View Pre-Release Preview Article'
                      : `View v${app.latestVersion} Pre-Launch Notes`}
                  </span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-4">
              <div className="rounded-xl border border-white/[0.08] bg-[#1E1E21] p-5">
                <div
                  className={`flex items-center gap-2 font-mono text-xs ${
                    app.isAirGapped ? 'text-[#34A853]' : 'text-[#4C8BF5]'
                  }`}
                >
                  {app.isAirGapped ? (
                    <WifiOff className="h-4 w-4" aria-hidden="true" />
                  ) : (
                    <Globe className="h-4 w-4" aria-hidden="true" />
                  )}
                  <span>
                    {app.isAirGapped ? 'Air-Gapped Spec Sheet' : 'Privacy & Streaming Spec Sheet'}
                  </span>
                </div>
                <dl className="mt-4 space-y-3 text-xs">
                  <div className="border-b border-white/[0.06] pb-2.5">
                    <dt className="font-mono text-[#8E8E98]">Network Posture</dt>
                    <dd className="mt-0.5 font-medium text-[#F3F3F5]">{app.networkPosture}</dd>
                  </div>
                  <div className="border-b border-white/[0.06] pb-2.5">
                    <dt className="font-mono text-[#8E8E98]">Compatibility</dt>
                    <dd className="mt-0.5 font-medium text-[#F3F3F5]">{app.operatingSystem}</dd>
                  </div>
                  <div className="border-b border-white/[0.06] pb-2.5">
                    <dt className="font-mono text-[#8E8E98]">OS Cloud Backup</dt>
                    <dd className="mt-0.5 font-medium text-[#F3F3F5]">{app.cloudBackupStatus}</dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[#8E8E98]">Supported Formats</dt>
                    <dd className="mt-1 font-mono text-[11px] leading-relaxed text-[#A8A8B2]">
                      Audio: {app.supportedAudioFormats.join(' · ')}
                      <br />
                      Video: {app.supportedVideoFormats.join(' · ')}
                      {app.supportedStreamProtocols && app.supportedStreamProtocols.length > 0 && (
                        <>
                          <br />
                          Streams: {app.supportedStreamProtocols.join(' · ')}
                        </>
                      )}
                      {app.supportedSubtitles && app.supportedSubtitles.length > 0 && (
                        <>
                          <br />
                          Subtitles: {app.supportedSubtitles.join(' · ')}
                        </>
                      )}
                    </dd>
                  </div>
                </dl>
              </div>
            </div>
          </div>
        </header>

        {/* Factual Release Metrics & Platform Summary */}
        <section
          aria-labelledby="release-specs-heading"
          className="border-b border-white/[0.08] py-12"
        >
          <p className="font-mono text-xs uppercase tracking-wider text-[#A8A8B2]">
            Release Overview
          </p>
          <h2
            id="release-specs-heading"
            className="mt-2 text-2xl font-semibold tracking-tight text-[#F3F3F5]"
          >
            Factual specifications &amp; architectural summary
          </h2>
          <dl className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {app.keyMetrics.map((metric) => (
              <div
                key={metric.label}
                className="rounded-xl border border-white/[0.08] bg-[#1E1E21] p-5"
              >
                <dt className="font-mono text-[11px] uppercase tracking-wider text-[#8E8E98]">
                  {metric.label}
                </dt>
                <dd className="mt-2 font-mono text-sm font-semibold text-[#F3F3F5]">
                  {metric.value}
                </dd>
              </div>
            ))}
          </dl>
        </section>

        {/* Feature Architecture Bento Grid */}
        <section
          aria-labelledby="features-heading"
          className="border-t border-white/[0.08] py-14"
        >
          <p className="font-mono text-xs uppercase tracking-wider text-[#A8A8B2]">
            Core Capabilities
          </p>
          <h2
            id="features-heading"
            className="mt-2 text-2xl font-semibold tracking-tight text-[#F3F3F5] sm:text-3xl"
          >
            {app.isAirGapped
              ? 'Engineered for local ownership, acoustics, and multi-device speed'
              : 'Engineered for universal playback, secure streaming, and private storage'}
          </h2>

          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-12">
            {app.features.map((feature) => (
              <article
                key={feature.id}
                className={`rounded-xl border border-white/[0.08] bg-[#1E1E21] p-6 ${
                  feature.span === 'wide' ? 'md:col-span-7' : 'md:col-span-5'
                }`}
              >
                <div className="flex items-baseline justify-between gap-4">
                  <span className="font-mono text-xs font-semibold text-[#4C8BF5]">
                    {feature.index}
                  </span>
                  <span className="font-mono text-[11px] text-[#8E8E98]">{feature.subtitle}</span>
                </div>

                <h3 className="mt-2.5 text-lg font-semibold tracking-tight text-[#F3F3F5]">
                  {feature.title}
                </h3>

                <p className="mt-2.5 text-sm leading-relaxed text-[#A8A8B2]">
                  {feature.description}
                </p>

                <p className="mt-4 border-t border-white/[0.06] pt-3 font-mono text-[11px] leading-relaxed text-[#D4D4DC]">
                  {feature.specs.join(' · ')}
                </p>
              </article>
            ))}
          </div>
        </section>

        {/* Gesture Controls Guide */}
        <section
          aria-labelledby="gestures-heading"
          className="border-t border-white/[0.08] py-14"
        >
          <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#A8A8B2]">
            <Hand className="h-4 w-4 text-[#4C8BF5]" aria-hidden="true" />
            <span>Ergonomic Controls</span>
          </div>
          <h2
            id="gestures-heading"
            className="mt-2 text-2xl font-semibold tracking-tight text-[#F3F3F5] sm:text-3xl"
          >
            {app.isAirGapped
              ? 'Cover-art, mini-player, and landscape orb gesture guide'
              : 'Video stage, cover-art, and floating PiP gesture guide'}
          </h2>

          <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {gestureGroups.map((surface) => {
              const items = app.gestures.filter((g) => g.surface === surface);
              return (
                <div
                  key={surface}
                  className="rounded-xl border border-white/[0.08] bg-[#1E1E21] p-6"
                >
                  <h3 className="border-b border-white/[0.08] pb-3 text-sm font-semibold text-[#F3F3F5]">
                    {surface}
                  </h3>
                  <dl className="mt-4 space-y-3.5">
                    {items.map((item) => (
                      <div key={`${item.surface}-${item.gesture}`}>
                        <dt className="font-mono text-xs font-medium text-[#4C8BF5]">
                          {item.gesture}
                        </dt>
                        <dd className="mt-1 text-xs leading-relaxed text-[#A8A8B2]">
                          {item.action}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              );
            })}
          </div>
        </section>

        {/* Official Store Distribution & Verification */}
        <section
          aria-labelledby="distribution-heading"
          className="border-t border-white/[0.08] py-14"
        >
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-mono text-xs uppercase tracking-wider text-[#34A853]">
                Verified Distribution
              </p>
              <h2
                id="distribution-heading"
                className="mt-2 text-2xl font-semibold tracking-tight text-[#F3F3F5] sm:text-3xl"
              >
                Official store channels &amp; launch roadmap
              </h2>
            </div>
            <Link
              href={`/apps/${app.slug}/privacy`}
              prefetch={false}
              className="inline-flex items-center gap-1.5 font-mono text-xs text-[#4C8BF5] hover:underline"
            >
              <span>Inspect Reviewer Compliance Page</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {app.storeDistribution.map((store, idx) => {
              const isVerified = store.status === 'Verified Official';
              const isLaunchFirst = store.status === 'Launch Prep — Coming First';
              return (
                <div
                  key={store.name}
                  className={`flex flex-col justify-between rounded-xl border p-5 ${
                    idx === 0
                      ? 'border-[#34A853]/30 bg-[#222226] md:col-span-2 lg:col-span-2'
                      : isLaunchFirst
                        ? 'border-[#F59E0B]/35 bg-[#22201C]'
                        : 'border-white/[0.08] bg-[#1E1E21]'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`font-mono text-[11px] ${
                          isVerified
                            ? 'text-[#34A853]'
                            : isLaunchFirst
                              ? 'text-[#F59E0B]'
                              : 'text-[#A8A8B2]'
                        }`}
                      >
                        {store.status}
                      </span>
                      {isVerified ? (
                        <ShieldCheck className="h-4 w-4 text-[#34A853]" aria-hidden="true" />
                      ) : (
                        <Clock
                          className={`h-4 w-4 ${
                            isLaunchFirst ? 'text-[#F59E0B]' : 'text-[#8E8E98]'
                          }`}
                          aria-hidden="true"
                        />
                      )}
                    </div>
                    <h3 className="mt-2 text-sm font-semibold text-[#F3F3F5]">{store.name}</h3>
                    <p className="mt-1 font-mono text-[11px] text-[#8E8E98]">{store.regionNote}</p>
                    <p className="mt-2.5 text-xs leading-relaxed text-[#A8A8B2]">
                      {store.verificationNote}
                    </p>
                  </div>

                  {store.url ? (
                    <a
                      href={store.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#F3F3F5] transition-colors hover:text-[#4C8BF5]"
                    >
                      <span>Open Official Channel</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  ) : (
                    <a
                      href={STUDIO_IDENTITY.telegramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 inline-flex items-center gap-1.5 font-mono text-[11px] text-[#A8A8B2] transition-colors hover:text-[#4C8BF5]"
                    >
                      <span>Track updates on {STUDIO_IDENTITY.telegramHandle}</span>
                      <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                    </a>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* Expandable Non-Destructive Version History */}
        <section
          aria-labelledby="changelog-heading"
          className="border-t border-white/[0.08] py-14"
        >
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-mono text-xs uppercase tracking-wider text-[#A8A8B2]">
                Release Archive
              </p>
              <h2
                id="changelog-heading"
                className="mt-2 text-2xl font-semibold tracking-tight text-[#F3F3F5] sm:text-3xl"
              >
                Version History &amp; Changelog
              </h2>
            </div>
            <p className="font-mono text-xs text-[#8E8E98]">
              Non-destructive release record · {app.versionHistory.length}{' '}
              {app.versionHistory.length === 1 ? 'Entry' : 'Releases'} Recorded
            </p>
          </div>

          <div className="mt-6">
            <VersionHistoryAccordion versions={app.versionHistory} />
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-white/[0.08] bg-[#111113] p-6">
            <div className="flex items-start gap-3">
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#34A853]" aria-hidden="true" />
              <div>
                <h3 className="text-sm font-semibold text-[#F3F3F5]">
                  Transparent App Store Permissions Compliance
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#A8A8B2]">
                  {app.isAirGapped
                    ? 'Review every declared Android permission—including why INTERNET is omitted and why optional RECORD_AUDIO never uses your microphone.'
                    : 'Review every declared Android permission—including why INTERNET is restricted to user-initiated encrypted streams, why RECORD_AUDIO is not requested, and how the Private Vault protects local media.'}
                </p>
              </div>
            </div>
            <Link
              href={`/apps/${app.slug}/privacy`}
              prefetch={false}
              className="inline-flex items-center gap-2 rounded-lg bg-[#F3F3F5] px-4 py-2.5 text-xs font-semibold text-[#111113] transition-colors hover:bg-white"
            >
              <span>Open /apps/{app.slug}/privacy</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </section>
      </div>
    </>
  );
}
