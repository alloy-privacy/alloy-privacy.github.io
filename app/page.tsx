import type { Metadata } from 'next';
import Link from 'next/link';
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Clock,
  Disc3,
  Globe,
  Hand,
  Lock,
  PictureInPicture2,
  Send,
  ShieldCheck,
  Sliders,
  Sparkles,
  WifiOff,
} from 'lucide-react';
import JsonLdScript from '@/components/JsonLdScript';
import NewsroomFeed from '@/components/NewsroomFeed';
import ProtectedSupportContact from '@/components/ProtectedSupportContact';
import { buildOrganizationJsonLd } from '@/lib/seo';
import {
  NEWS_ARTICLES,
  STUDIO_APPS,
  STUDIO_IDENTITY,
  STUDIO_PRINCIPLES,
  type CatalogHighlightIconKey,
} from '@/lib/studio-data';

export const metadata: Metadata = {
  title: 'alloy store — Privacy-First Software Studio & Pre-Launch Hub',
  description:
    'Official alloy store pre-launch hub, newsroom, and compliance portal. No @alloy apps are publicly published yet. Preview Zema Music Player (v1.2, Completed • Ready for Store Launch) and Cine Player (v1.0.0, In Active Development). Planned rollout: Palm Store first, then Google Play.',
  openGraph: {
    title: 'alloy store — Privacy-First Software Studio & Pre-Launch Hub',
    description:
      'Independent, local-first software queued for official store submission starting with Palm Store, followed by Google Play. Preview Zema Music Player v1.2 and Cine Player v1.0.0 by @alloy.',
    type: 'website',
  },
};

function HighlightIcon({ iconKey }: { iconKey: CatalogHighlightIconKey }) {
  switch (iconKey) {
    case 'wifi-off':
      return <WifiOff className="h-4 w-4 text-[#34A853]" aria-hidden="true" />;
    case 'globe':
      return <Globe className="h-4 w-4 text-[#4C8BF5]" aria-hidden="true" />;
    case 'sliders':
      return <Sliders className="h-4 w-4 text-[#4C8BF5]" aria-hidden="true" />;
    case 'sparkles':
      return <Sparkles className="h-4 w-4 text-[#F3F3F5]" aria-hidden="true" />;
    case 'shield':
      return <ShieldCheck className="h-4 w-4 text-[#34A853]" aria-hidden="true" />;
    case 'pip':
      return <PictureInPicture2 className="h-4 w-4 text-[#F3F3F5]" aria-hidden="true" />;
    case 'hand':
      return <Hand className="h-4 w-4 text-[#4C8BF5]" aria-hidden="true" />;
    case 'check':
    default:
      return <CheckCircle2 className="h-4 w-4 text-[#34A853]" aria-hidden="true" />;
  }
}

export default function HomePage() {
  const organizationJsonLd = buildOrganizationJsonLd();
  const flagshipApp = STUDIO_APPS[0];
  const inDevelopmentCount = STUDIO_APPS.filter((app) =>
    app.releaseStatus.startsWith('In Active Development')
  ).length;
  const readyCount = STUDIO_APPS.length - inDevelopmentCount;

  return (
    <>
      <JsonLdScript data={organizationJsonLd} />

      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-white/[0.08]">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <span className="font-display text-xl font-semibold tracking-tight text-[#4C8BF5]">
                  {STUDIO_IDENTITY.signature}
                </span>
                <p className="font-mono text-xs uppercase tracking-wider text-[#A8A8B2]">
                  Official Platform · {STUDIO_IDENTITY.brand}
                </p>
              </div>

              <h1 className="mt-4 text-[clamp(2.25rem,4.4vw,3.75rem)] font-semibold leading-[1.08] tracking-tight text-[#F3F3F5]">
                Local-first software built with zero developer servers.
              </h1>

              <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#A8A8B2] sm:text-lg">
                {STUDIO_IDENTITY.manifesto}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  href={`/apps/${flagshipApp.slug}`}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#F3F3F5] px-5 py-3 text-sm font-semibold text-[#111113] transition-colors hover:bg-white"
                >
                  <span>Explore {flagshipApp.name}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>

                <Link
                  href="/apps/cine-player"
                  prefetch={false}
                  className="inline-flex items-center gap-2 rounded-lg border border-white/[0.12] bg-[#1E1E21] px-4 py-3 text-sm font-medium text-[#F3F3F5] transition-colors hover:border-white/25 hover:bg-[#252526]"
                >
                  <Clock className="h-4 w-4 text-[#F59E0B]" aria-hidden="true" />
                  <span>Cine Player (In Development)</span>
                </Link>

                <Link
                  href="/privacy"
                  prefetch={false}
                  className="inline-flex items-center gap-2 px-1 py-2 text-sm font-medium text-[#A8A8B2] transition-colors hover:text-[#F3F3F5]"
                >
                  <ShieldCheck className="h-4 w-4 text-[#34A853]" aria-hidden="true" />
                  <span>Master Privacy Policy</span>
                </Link>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-white/[0.08] pt-6 text-xs text-[#A8A8B2]">
                <a
                  href={STUDIO_IDENTITY.telegramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-medium text-[#F3F3F5] transition-colors hover:text-[#4C8BF5]"
                >
                  <Send className="h-3.5 w-3.5 text-[#4C8BF5]" aria-hidden="true" />
                  <span>Official Telegram ({STUDIO_IDENTITY.telegramHandle})</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#A8A8B2]" aria-hidden="true" />
                </a>
                <span className="font-mono text-[#F59E0B]">
                  Pre-Launch: No Apps Publicly Published Yet
                </span>
                <span className="font-mono text-[#8E8E98]">
                  Palm Store First · Then Google Play
                </span>
              </div>
            </div>

            {/* Docked Pre-Launch Build Architectural Card */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-white/[0.1] bg-[#1E1E21] p-6 sm:p-7">
                <div className="flex items-center justify-between border-b border-white/[0.08] pb-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/[0.12] bg-[#111113]">
                      <Disc3 className="h-5 w-5 text-[#F3F3F5]" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="font-mono text-xs text-[#34A853]">
                        {flagshipApp.releaseStatus} · v{flagshipApp.latestVersion}
                      </p>
                      <h2 className="text-lg font-semibold tracking-tight text-[#F3F3F5]">
                        {flagshipApp.name}
                      </h2>
                    </div>
                  </div>
                  <WifiOff
                    className="h-4 w-4 text-[#34A853]"
                    aria-label="100% Air-Gapped Offline Architecture"
                  />
                </div>

                <p className="mt-4 text-sm leading-relaxed text-[#A8A8B2]">
                  {flagshipApp.tagline} Engineering is finalized and queued for Palm Store review
                  first, followed by Google Play.
                </p>

                <dl className="mt-5 grid grid-cols-2 gap-3 border-y border-white/[0.08] py-4">
                  {flagshipApp.keyMetrics.map((metric) => (
                    <div key={metric.label}>
                      <dt className="font-mono text-[11px] uppercase tracking-wide text-[#8E8E98]">
                        {metric.label}
                      </dt>
                      <dd className="mt-1 font-mono text-xs font-medium text-[#F3F3F5]">
                        {metric.value}
                      </dd>
                    </div>
                  ))}
                </dl>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                  <Link
                    href={`/apps/${flagshipApp.slug}`}
                    prefetch={false}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#F3F3F5] transition-colors hover:text-[#4C8BF5]"
                  >
                    <span>View App Overview &amp; Specs</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>

                  <Link
                    href={`/apps/${flagshipApp.slug}/privacy`}
                    prefetch={false}
                    className="font-mono text-xs text-[#A8A8B2] transition-colors hover:text-[#F3F3F5]"
                  >
                    /apps/{flagshipApp.slug}/privacy
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Apps Pre-Launch Catalog */}
      <section aria-labelledby="storefront-apps-heading" className="py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-mono text-xs uppercase tracking-wider text-[#A8A8B2]">
                Pre-Launch App Catalog
              </p>
              <h2
                id="storefront-apps-heading"
                className="mt-2 text-2xl font-semibold tracking-tight text-[#F3F3F5] sm:text-3xl"
              >
                Upcoming first-party apps on {STUDIO_IDENTITY.brand}
              </h2>
            </div>
            <p className="font-mono text-xs text-[#8E8E98]">
              {readyCount} Ready for Store Launch · {inDevelopmentCount} In Active Development · Not
              Yet Downloadable
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6">
            {STUDIO_APPS.map((app) => {
              const isInDevelopment = app.releaseStatus.startsWith('In Active Development');
              return (
                <article
                  key={app.slug}
                  className={`rounded-2xl border p-6 sm:p-8 ${
                    isInDevelopment
                      ? 'border-[#F59E0B]/25 bg-[#1B1B1F]'
                      : 'border-white/[0.08] bg-[#1E1E21]'
                  }`}
                >
                  <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
                    <div className="lg:col-span-7">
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

                      <h3 className="mt-3 text-2xl font-semibold tracking-tight text-[#F3F3F5] sm:text-3xl">
                        <Link
                          href={`/apps/${app.slug}`}
                          prefetch={false}
                          className="transition-colors hover:text-white"
                        >
                          {app.name}
                        </Link>
                      </h3>

                      <p className="mt-3 text-sm leading-relaxed text-[#A8A8B2] sm:text-base">
                        {app.shortDescription}
                      </p>

                      {app.preReleaseDisclaimer && (
                        <p className="mt-4 rounded-lg border border-[#F59E0B]/25 bg-[#F59E0B]/[0.06] px-3.5 py-2.5 text-xs leading-relaxed text-[#FDE68A]">
                          {app.preReleaseDisclaimer}
                        </p>
                      )}

                      <p className="mt-3 font-mono text-xs text-[#8E8E98]">
                        {isInDevelopment ? 'Status · ' : 'Submission Status · '}
                        {app.launchPrepNote}
                      </p>

                      <div className="mt-6 flex flex-wrap items-center gap-3">
                        <Link
                          href={`/apps/${app.slug}`}
                          prefetch={false}
                          className="inline-flex items-center gap-2 rounded-lg bg-[#F3F3F5] px-4 py-2.5 text-xs font-semibold text-[#111113] transition-colors hover:bg-white"
                        >
                          <span>
                            {isInDevelopment
                              ? 'View Pre-Launch Details'
                              : 'View App Overview & Specs'}
                          </span>
                          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </Link>

                        <Link
                          href={`/apps/${app.slug}/privacy`}
                          prefetch={false}
                          className="inline-flex items-center gap-2 rounded-lg border border-white/[0.12] bg-[#161618] px-4 py-2.5 text-xs font-medium text-[#F3F3F5] transition-colors hover:border-white/25 hover:bg-[#2D2D2F]"
                        >
                          <Lock className="h-3.5 w-3.5 text-[#34A853]" aria-hidden="true" />
                          <span>Permissions &amp; Privacy Page</span>
                        </Link>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-3 border-t border-white/[0.08] pt-6 sm:grid-cols-2 lg:col-span-5 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
                      {app.catalogHighlights.map((highlight) => (
                        <div
                          key={highlight.title}
                          className="rounded-xl border border-white/[0.06] bg-[#161618] p-4"
                        >
                          <HighlightIcon iconKey={highlight.iconKey} />
                          <h4 className="mt-2.5 text-sm font-semibold text-[#F3F3F5]">
                            {highlight.title}
                          </h4>
                          <p className="mt-1 text-xs leading-relaxed text-[#A8A8B2]">
                            {highlight.description}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Zero-Server Privacy Pledge */}
      <section
        aria-labelledby="principles-heading"
        className="border-t border-white/[0.08] bg-[#111113] py-16 lg:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-wider text-[#A8A8B2]">
              Zero-Server Privacy Pledge
            </p>
            <h2
              id="principles-heading"
              className="mt-2 text-2xl font-semibold tracking-tight text-[#F3F3F5] sm:text-3xl"
            >
              Four architectural boundaries every {STUDIO_IDENTITY.brand} product obeys
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {STUDIO_PRINCIPLES.map((principle) => (
              <div
                key={principle.id}
                className="rounded-xl border border-white/[0.08] bg-[#161618] p-6"
              >
                <div className="flex items-baseline gap-3">
                  <span className="font-mono text-xs font-semibold text-[#4C8BF5]">
                    {principle.index}
                  </span>
                  <h3 className="text-base font-semibold tracking-tight text-[#F3F3F5]">
                    {principle.title}
                  </h3>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-[#A8A8B2]">{principle.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Filterable News & Releases Feed */}
      <NewsroomFeed articles={NEWS_ARTICLES} />

      {/* Official Store & Channel Verification Notice */}
      <section
        aria-labelledby="verification-heading"
        className="border-t border-white/[0.08] bg-[#161618] py-16 lg:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="rounded-2xl border border-white/[0.1] bg-[#1E1E21] p-6 sm:p-8 lg:col-span-7">
              <div className="flex items-center gap-2.5 text-xs font-mono uppercase tracking-wider text-[#34A853]">
                <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                <span>Official Store &amp; Channel Verification</span>
              </div>

              <h2
                id="verification-heading"
                className="mt-3 text-2xl font-semibold tracking-tight text-[#F3F3F5]"
              >
                Pre-launch notice: No apps publicly released yet
              </h2>

              <p className="mt-3 text-sm leading-relaxed text-[#A8A8B2]">
                No {STUDIO_IDENTITY.signature} applications are publicly published or available for
                download yet. Initial submissions are queued for{' '}
                <strong className="font-semibold text-[#F3F3F5]">Palm Store</strong> first, followed
                by <strong className="font-semibold text-[#F3F3F5]">Google Play</strong> and other
                official platforms. Verified store links will be published here only after review
                and approval complete.
              </p>

              <p className="mt-3 text-sm leading-relaxed text-[#A8A8B2]">
                To protect your device against tampered repackages, never install unofficial mirror
                builds. Our sole official Telegram channel where live store links will be announced
                immediately upon approval is{' '}
                <a
                  href={STUDIO_IDENTITY.telegramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-[#F3F3F5] underline decoration-white/30 underline-offset-4 transition-colors hover:text-[#4C8BF5]"
                >
                  {STUDIO_IDENTITY.telegramUrl}
                </a>{' '}
                ({STUDIO_IDENTITY.telegramHandle}).
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a
                  href={STUDIO_IDENTITY.telegramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#F3F3F5] px-4 py-2.5 text-xs font-semibold text-[#111113] transition-colors hover:bg-white"
                >
                  <Send className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Open Official Telegram ({STUDIO_IDENTITY.telegramHandle})</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>

                <Link
                  href="/privacy"
                  prefetch={false}
                  className="inline-flex items-center gap-1.5 px-2 py-2 text-xs font-medium text-[#A8A8B2] transition-colors hover:text-[#F3F3F5]"
                >
                  <span>Read Governance Charter</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <ProtectedSupportContact subject="alloy store Official Verification & Support Inquiry" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
