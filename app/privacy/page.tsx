import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, Lock, Mail, Send, ShieldCheck } from 'lucide-react';
import ProtectedSupportContact from '@/components/ProtectedSupportContact';
import {
  FUTURE_ADVERTISING_CLAUSE,
  MONETIZATION_MODELS,
  STUDIO_APPS,
  STUDIO_IDENTITY,
  STUDIO_PRINCIPLES,
} from '@/lib/studio-data';

export const metadata: Metadata = {
  title: 'Master Privacy & Data Governance Policy',
  description:
    'Universal privacy architecture for alloy store software: zero developer servers, local-first device storage, transparent pre-launch monetization disclosures (zero ads in pre-release builds, future third-party advertising, paid listings, optional upgrades), and app-specific compliance pages.',
  openGraph: {
    title: 'alloy store Master Privacy & Data Governance Policy',
    description:
      'Universal zero-server privacy charter, neutral future advertising transparency, and third-party boundaries across all @alloy software on alloy store.',
    type: 'article',
  },
};

export default function MasterPrivacyPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-20">
      {/* Header */}
      <header className="border-b border-white/[0.08] pb-10">
        <p className="font-mono text-xs uppercase tracking-wider text-[#34A853]">
          Master Policy · Universal Data Governance
        </p>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight text-[#F3F3F5] sm:text-4xl lg:text-5xl">
          <span className="font-display">alloy store</span> Master Privacy &amp; Data Governance
          Policy
        </h1>
        <p className="mt-4 max-w-3xl text-base leading-relaxed text-[#A8A8B2]">
          This master policy defines the baseline privacy architecture, local-first storage model,
          monetization transparency rules, and third-party boundaries governing all software
          published by {STUDIO_IDENTITY.legalName}.
        </p>
        <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-xs text-[#8E8E98]">
          <span>Effective: December 18, 2026</span>
          <span aria-hidden="true">·</span>
          <span>Developer Infrastructure: Zero User-Data Servers</span>
          <span aria-hidden="true">·</span>
          <span>Publisher: {STUDIO_IDENTITY.brand} (First-Party Exclusive)</span>
        </div>
      </header>

      {/* Adaptive Landscape 2-Pane Split Compliance Layout */}
      <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12">
        {/* Docked Left Governance Attestation Rail */}
        <aside className="space-y-6 lg:col-span-4">
          <div className="sticky top-24 space-y-6">
            <div className="rounded-xl border border-white/[0.08] bg-[#1E1E21] p-5">
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#34A853]">
                <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                <span>Studio Attestation</span>
              </div>
              <dl className="mt-4 space-y-3.5 text-xs">
                <div className="border-b border-white/[0.06] pb-3">
                  <dt className="font-mono text-[#8E8E98]">Developer User-Data Servers</dt>
                  <dd className="mt-1 font-medium text-[#F3F3F5]">None (0 Owned or Rented)</dd>
                </div>
                <div className="border-b border-white/[0.06] pb-3">
                  <dt className="font-mono text-[#8E8E98]">Primary Storage Location</dt>
                  <dd className="mt-1 font-medium text-[#F3F3F5]">Strictly On-Device Local Storage</dd>
                </div>
                <div className="border-b border-white/[0.06] pb-3">
                  <dt className="font-mono text-[#8E8E98]">Publishing Model</dt>
                  <dd className="mt-1 font-medium text-[#F3F3F5]">
                    First-Party Official Stores Only
                  </dd>
                </div>
                <div className="border-b border-white/[0.06] pb-3">
                  <dt className="font-mono text-[#8E8E98]">Official Announcement Channel</dt>
                  <dd className="mt-1">
                    <a
                      href={STUDIO_IDENTITY.telegramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-mono text-[#4C8BF5] hover:underline"
                    >
                      <Send className="h-3 w-3" aria-hidden="true" />
                      <span>{STUDIO_IDENTITY.telegramHandle}</span>
                      <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-[#8E8E98]">
                    Data Protection &amp; Developer Contact
                  </dt>
                  <dd className="mt-1">
                    <a
                      href={`mailto:${STUDIO_IDENTITY.supportEmail}`}
                      className="inline-flex items-center gap-1.5 font-mono text-[#F3F3F5] underline decoration-white/25 underline-offset-4 transition-colors hover:text-[#4C8BF5]"
                    >
                      <Mail className="h-3 w-3 text-[#4C8BF5]" aria-hidden="true" />
                      <span>{STUDIO_IDENTITY.supportEmail}</span>
                    </a>
                  </dd>
                </div>
              </dl>
            </div>

            <div className="rounded-xl border border-white/[0.08] bg-[#1E1E21] p-5">
              <h2 className="text-xs font-semibold uppercase tracking-wider text-[#F3F3F5]">
                App-Specific Compliance Pages
              </h2>
              <p className="mt-2 text-xs leading-relaxed text-[#A8A8B2]">
                Each {STUDIO_IDENTITY.brand} app publishes its own reviewer-ready permission
                manifest and data safety table:
              </p>
              <div className="mt-4 space-y-2.5">
                {STUDIO_APPS.map((app) => (
                  <Link
                    key={app.slug}
                    href={`/apps/${app.slug}/privacy`}
                    prefetch={false}
                    className="flex items-center justify-between rounded-lg border border-white/[0.08] bg-[#161618] px-3.5 py-2.5 text-xs font-medium text-[#F3F3F5] transition-colors hover:border-white/25 hover:bg-[#2D2D2F]"
                  >
                    <span>{app.name} Privacy</span>
                    <ArrowRight className="h-3.5 w-3.5 text-[#4C8BF5]" aria-hidden="true" />
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </aside>

        {/* Main Policy Clauses */}
        <div className="space-y-12 lg:col-span-8">
          <section aria-labelledby="universal-architecture">
            <h2
              id="universal-architecture"
              className="text-xl font-semibold tracking-tight text-[#F3F3F5] sm:text-2xl"
            >
              1. Universal Zero-Server Privacy Architecture
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#A8A8B2]">
              {STUDIO_IDENTITY.brand} owns and rents zero backend servers or cloud databases for
              collecting, profiling, or monetizing personal user data. All application state—such as
              audio indexes, playlists, favorites, equalizer curves, and preferences—is created and
              retained strictly inside the private local storage of the user’s own device.
            </p>
            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {STUDIO_PRINCIPLES.map((item) => (
                <div
                  key={item.id}
                  className="rounded-xl border border-white/[0.08] bg-[#1E1E21] p-5"
                >
                  <p className="font-mono text-xs text-[#4C8BF5]">{item.index}</p>
                  <h3 className="mt-1.5 text-sm font-semibold text-[#F3F3F5]">{item.title}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#A8A8B2]">{item.detail}</p>
                </div>
              ))}
            </div>
          </section>

          <section
            aria-labelledby="monetization-transparency"
            className="border-t border-white/[0.08] pt-10"
          >
            <h2
              id="monetization-transparency"
              className="text-xl font-semibold tracking-tight text-[#F3F3F5] sm:text-2xl"
            >
              2. Transparent Monetization &amp; Lifecycle Disclosures
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#A8A8B2]">
              Depending on the specific application and future release cycles, {STUDIO_IDENTITY.brand}{' '}
              software may use one or more of the following transparent distribution models. Any
              monetization change in a future update is documented explicitly on that app’s dedicated
              privacy page and release announcement before rollout.
            </p>

            <div className="mt-6 overflow-hidden rounded-xl border border-white/[0.08] bg-[#1E1E21]">
              <div className="divide-y divide-white/[0.06]">
                {MONETIZATION_MODELS.map((entry) => (
                  <div key={entry.model} className="p-5">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="text-sm font-semibold text-[#F3F3F5]">{entry.model}</h3>
                      <span className="font-mono text-xs text-[#8E8E98]">{entry.scope}</span>
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-[#A8A8B2]">
                      {entry.disclosure}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-5 rounded-xl border border-[#4C8BF5]/25 bg-[#1E1E21] p-5">
              <p className="font-mono text-xs uppercase tracking-wider text-[#4C8BF5]">
                Forward-Looking Advertising Clause
              </p>
              <p className="mt-2 text-sm leading-relaxed text-[#D4D4DC]">
                {FUTURE_ADVERTISING_CLAUSE}
              </p>
            </div>
          </section>

          <section
            aria-labelledby="third-party-boundaries"
            className="border-t border-white/[0.08] pt-10"
          >
            <h2
              id="third-party-boundaries"
              className="text-xl font-semibold tracking-tight text-[#F3F3F5] sm:text-2xl"
            >
              3. Third-Party Platform &amp; API Boundaries
            </h2>
            <div className="mt-4 space-y-4 text-sm leading-relaxed text-[#A8A8B2]">
              <p>
                <strong className="font-semibold text-[#F3F3F5]">Air-Gapped Apps:</strong>{' '}
                Applications designated as 100% Air-Gapped (such as Zema Music Player v1.2) declare
                zero network permissions and integrate zero third-party analytics, advertising, or
                crash-reporting SDKs.
              </p>
              <p>
                <strong className="font-semibold text-[#F3F3F5]">
                  User-Initiated Streaming Apps:
                </strong>{' '}
                Applications that support direct media streaming (such as Cine Player v1.0.0,
                currently in active development and planned for Palm Store first) declare network
                access strictly for user-initiated encrypted HTTPS, HLS, DASH, or RTSP
                playback—with zero developer servers and transparent pre-release monetization
                disclosures on their dedicated compliance page.
              </p>
              <p>
                <strong className="font-semibold text-[#F3F3F5]">
                  Official App Store Platforms:
                </strong>{' '}
                When you download, purchase, or update an {STUDIO_IDENTITY.brand} application from
                Palm Store (our initial launch platform), Google Play, Samsung Galaxy Store, Amazon
                Appstore, or Huawei AppGallery, the store operator governs billing, update delivery,
                and platform-level diagnostics under its own privacy policy.
              </p>
              <p>
                <strong className="font-semibold text-[#F3F3F5]">
                  Future Third-Party Advertising or Store Billing Integrations:
                </strong>{' '}
                If a future {STUDIO_IDENTITY.brand} update or channel-specific build enables
                selected third-party advertising networks or official store in-app upgrades, those
                exact partner boundaries and consent controls will be explicitly itemized on that
                app’s dedicated <span className="font-mono text-[#F3F3F5]">/apps/[app-slug]/privacy</span>{' '}
                page prior to submission.
              </p>
            </div>
          </section>

          <section
            aria-labelledby="user-rights-and-contact"
            className="border-t border-white/[0.08] pt-10"
          >
            <h2
              id="user-rights-and-contact"
              className="text-xl font-semibold tracking-tight text-[#F3F3F5] sm:text-2xl"
            >
              4. User Control, Deletion &amp; Official Contact
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#A8A8B2]">
              Because {STUDIO_IDENTITY.brand} stores your application data strictly on your device,
              you retain immediate and complete ownership. Clearing an application’s local data or
              uninstalling it permanently removes its private database from your hardware without
              needing to submit a remote deletion request.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-[#A8A8B2]">
              For App Store reviewer inquiries, compliance verification, or user support, contact
              our studio directly at{' '}
              <a
                href={`mailto:${STUDIO_IDENTITY.supportEmail}`}
                className="font-mono text-[#F3F3F5] underline decoration-white/30 underline-offset-4 hover:text-[#4C8BF5]"
              >
                {STUDIO_IDENTITY.supportEmail}
              </a>{' '}
              (Official Data Protection &amp; Developer Contact) or verify notices on our official
              Telegram channel (
              <a
                href={STUDIO_IDENTITY.telegramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-[#F3F3F5] underline decoration-white/30 underline-offset-4 hover:text-[#4C8BF5]"
              >
                {STUDIO_IDENTITY.telegramHandle}
              </a>
              ).
            </p>

            <div className="mt-6">
              <ProtectedSupportContact subject="alloy store Master Privacy Policy Inquiry" />
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-4 rounded-xl border border-white/[0.08] bg-[#111113] p-5">
              <Lock className="h-5 w-5 shrink-0 text-[#34A853]" aria-hidden="true" />
              <div className="min-w-0 flex-1">
                <p className="text-sm font-medium text-[#F3F3F5]">
                  Looking for app-by-app permission disclosures?
                </p>
                <p className="mt-0.5 text-xs text-[#A8A8B2]">
                  Formatted directly for Palm Store, Google Play, Samsung, Amazon, and Huawei
                  review teams.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <Link
                  href="/apps/zema/privacy"
                  prefetch={false}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#F3F3F5] px-3.5 py-2 text-xs font-semibold text-[#111113] transition-colors hover:bg-white"
                >
                  <span>Zema Privacy</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
                <Link
                  href="/apps/cine-player/privacy"
                  prefetch={false}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.12] bg-[#1E1E21] px-3.5 py-2 text-xs font-medium text-[#F3F3F5] transition-colors hover:border-white/25 hover:bg-[#2D2D2F]"
                >
                  <span>Cine Player Privacy</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
