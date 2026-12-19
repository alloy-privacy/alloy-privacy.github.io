import type { Metadata } from 'next';
import Link from 'next/link';
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Disc3,
  Lock,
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
} from '@/lib/studio-data';

export const metadata: Metadata = {
  title: 'alloy store — Privacy-First Software Studio & Official Storefront',
  description:
    'Official alloy store storefront, newsroom, and compliance hub. Explore Zema Music Player (v1.1) — an @alloy 100% air-gapped offline Android music player with Smart Crossfade, Gentle Sleep Fade-Out, Bluetooth AVRCP, HD artwork, video-to-audio extraction, and batch tag editing.',
  openGraph: {
    title: 'alloy store — Privacy-First Software Studio & Official Storefront',
    description:
      'Independent, local-first software published exclusively on alloy store under official accounts. Discover Zema Music Player v1.1 by @alloy.',
    type: 'website',
  },
};

export default function HomePage() {
  const organizationJsonLd = buildOrganizationJsonLd();
  const flagshipApp = STUDIO_APPS[0];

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
                  href="/privacy"
                  className="inline-flex items-center gap-2 rounded-lg border border-white/[0.12] bg-[#1E1E21] px-4 py-3 text-sm font-medium text-[#F3F3F5] transition-colors hover:border-white/25 hover:bg-[#252529]"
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
                <span className="font-mono text-[#8E8E98]">Zero Third-Party White-Labeling</span>
                <span className="font-mono text-[#8E8E98]">100% On-Device Data Ownership</span>
              </div>
            </div>

            {/* Docked Flagship Release Telemetry-Free Architectural Card */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-white/[0.1] bg-[#1E1E21] p-6 sm:p-7">
                <div className="flex items-center justify-between border-b border-white/[0.08] pb-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/[0.12] bg-[#111113]">
                      <Disc3 className="h-5 w-5 text-[#F3F3F5]" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="font-mono text-xs text-[#4C8BF5]">
                        Flagship Release · v{flagshipApp.latestVersion} · By{' '}
                        {STUDIO_IDENTITY.signature}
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
                  {flagshipApp.tagline}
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
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#F3F3F5] transition-colors hover:text-[#4C8BF5]"
                  >
                    <span>Open App Storefront</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>

                  <Link
                    href={`/apps/${flagshipApp.slug}/privacy`}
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

      {/* Featured Apps Storefront Grid */}
      <section aria-labelledby="storefront-apps-heading" className="py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-mono text-xs uppercase tracking-wider text-[#A8A8B2]">
                Official App Catalog
              </p>
              <h2
                id="storefront-apps-heading"
                className="mt-2 text-2xl font-semibold tracking-tight text-[#F3F3F5] sm:text-3xl"
              >
                First-party releases on {STUDIO_IDENTITY.brand}
              </h2>
            </div>
            <p className="font-mono text-xs text-[#8E8E98]">
              {STUDIO_APPS.length} Published Release · Direct Store Verification
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6">
            {STUDIO_APPS.map((app) => (
              <article
                key={app.slug}
                className="rounded-2xl border border-white/[0.08] bg-[#1E1E21] p-6 sm:p-8"
              >
                <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
                  <div className="lg:col-span-7">
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs text-[#A8A8B2]">
                      <span className="text-[#34A853]">Latest Release · v{app.latestVersion}</span>
                      <span aria-hidden="true">·</span>
                      <span className="text-[#4C8BF5]">
                        An {STUDIO_IDENTITY.signature} release on {STUDIO_IDENTITY.brand}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{app.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{app.priceModel}</span>
                    </div>

                    <h3 className="mt-3 text-2xl font-semibold tracking-tight text-[#F3F3F5] sm:text-3xl">
                      <Link
                        href={`/apps/${app.slug}`}
                        className="transition-colors hover:text-white"
                      >
                        {app.name}
                      </Link>
                    </h3>

                    <p className="mt-3 text-sm leading-relaxed text-[#A8A8B2] sm:text-base">
                      {app.shortDescription}
                    </p>

                    <div className="mt-6 flex flex-wrap items-center gap-3">
                      <Link
                        href={`/apps/${app.slug}`}
                        className="inline-flex items-center gap-2 rounded-lg bg-[#F3F3F5] px-4 py-2.5 text-xs font-semibold text-[#111113] transition-colors hover:bg-white"
                      >
                        <span>View App Storefront</span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>

                      <Link
                        href={`/apps/${app.slug}/privacy`}
                        className="inline-flex items-center gap-2 rounded-lg border border-white/[0.12] bg-[#161618] px-4 py-2.5 text-xs font-medium text-[#F3F3F5] transition-colors hover:border-white/25 hover:bg-[#252529]"
                      >
                        <Lock className="h-3.5 w-3.5 text-[#34A853]" aria-hidden="true" />
                        <span>Permissions &amp; Privacy Page</span>
                      </Link>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-3 border-t border-white/[0.08] pt-6 sm:grid-cols-2 lg:col-span-5 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
                    <div className="rounded-xl border border-white/[0.06] bg-[#161618] p-4">
                      <WifiOff className="h-4 w-4 text-[#34A853]" aria-hidden="true" />
                      <h4 className="mt-2.5 text-sm font-semibold text-[#F3F3F5]">
                        Zero Network Access
                      </h4>
                      <p className="mt-1 text-xs leading-relaxed text-[#A8A8B2]">
                        No INTERNET permission declared. Cloud backup and device-transfer extraction
                        disabled.
                      </p>
                    </div>

                    <div className="rounded-xl border border-white/[0.06] bg-[#161618] p-4">
                      <Sliders className="h-4 w-4 text-[#4C8BF5]" aria-hidden="true" />
                      <h4 className="mt-2.5 text-sm font-semibold text-[#F3F3F5]">
                        5-Band EQ &amp; 24-Band FFT
                      </h4>
                      <p className="mt-1 text-xs leading-relaxed text-[#A8A8B2]">
                        Hardware equalizer with 6 presets, Bass Boost, Virtualizer, and 60fps
                        spectrum visualizer.
                      </p>
                    </div>

                    <div className="rounded-xl border border-white/[0.06] bg-[#161618] p-4">
                      <Sparkles className="h-4 w-4 text-[#F3F3F5]" aria-hidden="true" />
                      <h4 className="mt-2.5 text-sm font-semibold text-[#F3F3F5]">
                        Video-Audio &amp; Converter
                      </h4>
                      <p className="mt-1 text-xs leading-relaxed text-[#A8A8B2]">
                        Zero-copy background audio from video folders plus M4A, Lossless WAV, and
                        Stream Copy export.
                      </p>
                    </div>

                    <div className="rounded-xl border border-white/[0.06] bg-[#161618] p-4">
                      <CheckCircle2 className="h-4 w-4 text-[#34A853]" aria-hidden="true" />
                      <h4 className="mt-2.5 text-sm font-semibold text-[#F3F3F5]">
                        Native Batch TagLib
                      </h4>
                      <p className="mt-1 text-xs leading-relaxed text-[#A8A8B2]">
                        Atomic corruption-safe cover art and metadata editor across MP3, FLAC, M4A,
                        Opus, WAV, and more.
                      </p>
                    </div>
                  </div>
                </div>
              </article>
            ))}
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
                Verify app authenticity before you install or update
              </h2>

              <p className="mt-3 text-sm leading-relaxed text-[#A8A8B2]">
                {STUDIO_IDENTITY.brand} publishes software exclusively under its own official store
                accounts. To protect your device against tampered repackages, download and update{' '}
                {STUDIO_IDENTITY.brand} apps strictly through official store links listed on this
                website.
              </p>

              <p className="mt-3 text-sm leading-relaxed text-[#A8A8B2]">
                Our sole official Telegram channel for announcements, release notes, and verified
                store links is{' '}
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
