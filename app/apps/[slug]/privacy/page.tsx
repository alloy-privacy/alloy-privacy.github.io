import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
  Globe,
  Lock,
  Mail,
  MicOff,
  Send,
  ShieldCheck,
  WifiOff,
} from 'lucide-react';
import ProtectedSupportContact from '@/components/ProtectedSupportContact';
import {
  FUTURE_ADVERTISING_CLAUSE,
  getAppBySlug,
  STUDIO_APPS,
  STUDIO_IDENTITY,
} from '@/lib/studio-data';

interface AppPrivacyPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return STUDIO_APPS.map((app) => ({ slug: app.slug }));
}

export async function generateMetadata({
  params,
}: AppPrivacyPageProps): Promise<Metadata> {
  const { slug } = await params;
  const app = getAppBySlug(slug);

  if (!app) {
    return { title: 'Privacy Compliance Not Found' };
  }

  return {
    title: `${app.name} Privacy Policy & Permissions Compliance`,
    description: `Official App Store reviewer privacy and permissions disclosure for ${app.name} (v${app.latestVersion}) by ${STUDIO_IDENTITY.signature} on ${STUDIO_IDENTITY.brand}. ${app.privacySummary}`,
    openGraph: {
      title: `${app.name} Privacy & Permissions Compliance | ${STUDIO_IDENTITY.brand}`,
      description: app.privacySummary,
      type: 'article',
    },
  };
}

export default async function AppPrivacyPage({ params }: AppPrivacyPageProps) {
  const { slug } = await params;
  const app = getAppBySlug(slug);

  if (!app) {
    notFound();
  }

  const isInDevelopment = app.releaseStatus.startsWith('In Active Development');

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-20">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <Link
          href={`/apps/${app.slug}`}
          prefetch={false}
          className="inline-flex items-center gap-2 text-xs font-medium text-[#A8A8B2] transition-colors hover:text-[#F3F3F5]"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Back to {app.name} Overview &amp; Specs</span>
        </Link>

        <Link
          href="/privacy"
          prefetch={false}
          className="font-mono text-xs text-[#A8A8B2] transition-colors hover:text-[#F3F3F5]"
        >
          {STUDIO_IDENTITY.brand} Master Privacy Policy
        </Link>
      </div>

      {/* Compliance Header */}
      <header className="mt-6 border-b border-white/[0.08] pb-10">
        <p className="font-mono text-xs uppercase tracking-wider text-[#34A853]">
          App Store Reviewer Compliance Document · Palm Store · Google Play · Samsung · Amazon ·
          Huawei
        </p>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight text-[#F3F3F5] sm:text-4xl lg:text-5xl">
          {app.name} — Privacy &amp; Permissions Disclosure
        </h1>
        <p className="mt-4 max-w-3xl text-base leading-relaxed text-[#A8A8B2]">
          {app.reviewerSummary}
        </p>

        <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-xs text-[#8E8E98]">
          <span>
            Version Covered: v{app.latestVersion} (
            {isInDevelopment ? 'In Active Development' : 'Ready for Store Launch'})
          </span>
          <span aria-hidden="true">·</span>
          <span>Effective Date: {app.releaseDate}</span>
          <span aria-hidden="true">·</span>
          <span>
            Publisher: {STUDIO_IDENTITY.brand} (By {STUDIO_IDENTITY.signature})
          </span>
        </div>
      </header>

      {/* Adaptive Landscape 2-Pane Split Reviewer Workbench */}
      <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12">
        {/* Left Sticky Data Safety Attestation Column */}
        <aside className="space-y-6 lg:col-span-4">
          <div className="sticky top-24 space-y-6">
            <div className="rounded-xl border border-white/[0.1] bg-[#1E1E21] p-5">
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#34A853]">
                <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                <span>Data Safety Summary</span>
              </div>

              <dl className="mt-4 space-y-3.5 text-xs">
                <div className="border-b border-white/[0.06] pb-3">
                  <dt className="font-mono text-[#8E8E98]">Personal Data Collected</dt>
                  <dd className="mt-1 font-semibold text-[#34A853]">None (0 Categories)</dd>
                </div>
                <div className="border-b border-white/[0.06] pb-3">
                  <dt className="font-mono text-[#8E8E98]">Data Shared with Third Parties</dt>
                  <dd className="mt-1 font-semibold text-[#34A853]">None (0 SDKs / 0 Brokers)</dd>
                </div>
                <div className="border-b border-white/[0.06] pb-3">
                  <dt className="font-mono text-[#8E8E98]">INTERNET Permission</dt>
                  <dd
                    className={`mt-1 font-semibold ${
                      app.isAirGapped ? 'text-[#34A853]' : 'text-[#4C8BF5]'
                    }`}
                  >
                    {app.isAirGapped
                      ? 'Not Requested (Air-Gapped)'
                      : 'User-Initiated HTTPS/HLS/DASH/RTSP Only'}
                  </dd>
                </div>
                <div className="border-b border-white/[0.06] pb-3">
                  <dt className="font-mono text-[#8E8E98]">RECORD_AUDIO (Microphone)</dt>
                  <dd className="mt-1 font-semibold text-[#34A853]">
                    {app.isAirGapped
                      ? 'Optional (FFT Only — No Mic Recording)'
                      : 'Not Requested (Internal Audio Visualizer)'}
                  </dd>
                </div>
                <div className="border-b border-white/[0.06] pb-3">
                  <dt className="font-mono text-[#8E8E98]">Cloud Backup &amp; Transfer</dt>
                  <dd className="mt-1 font-medium text-[#F3F3F5]">
                    {app.isAirGapped ? 'Explicitly Disabled' : 'Vault & App Data Excluded'}
                  </dd>
                </div>
                <div className="border-b border-white/[0.06] pb-3">
                  <dt className="font-mono text-[#8E8E98]">Advertising &amp; Analytics</dt>
                  <dd className="mt-1 font-medium text-[#F3F3F5]">
                    Zero Ads in Pre-Release · Future Channel Builds May Support Ads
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

            {/* Dedicated App-Specific Reviewer Clarification Card */}
            {app.isAirGapped ? (
              <div className="rounded-xl border border-[#4C8BF5]/30 bg-[#1E1E21] p-5">
                <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#4C8BF5]">
                  <MicOff className="h-4 w-4" aria-hidden="true" />
                  <span>RECORD_AUDIO Clarification</span>
                </div>
                <p className="mt-2.5 text-xs leading-relaxed text-[#D4D4DC]">
                  {app.name} requests <span className="font-mono text-[#F3F3F5]">RECORD_AUDIO</span>{' '}
                  strictly on-demand ONLY when a user activates the live 24-band audio spectrum
                  visualizer. It attaches solely to Android’s playback audio session for FFT bar
                  rendering.
                </p>
                <p className="mt-2.5 text-xs leading-relaxed text-[#A8A8B2]">
                  The microphone is never opened, voice is never recorded, no audio capture is
                  saved, and the app has zero network permission. All music, equalizer, video-audio,
                  converter, and tag features work completely if declined.
                </p>
              </div>
            ) : (
              <div className="rounded-xl border border-[#4C8BF5]/30 bg-[#1E1E21] p-5">
                <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#4C8BF5]">
                  <Lock className="h-4 w-4" aria-hidden="true" />
                  <span>Vault &amp; Stream Clarification</span>
                </div>
                <p className="mt-2.5 text-xs leading-relaxed text-[#D4D4DC]">
                  <span className="font-mono text-[#F3F3F5]">RECORD_AUDIO</span> is{' '}
                  <strong className="font-semibold text-[#34A853]">NOT requested</strong>. The live
                  24-bar audio spectrum reads internal playback audio directly without touching the
                  microphone.
                </p>
                <p className="mt-2.5 text-xs leading-relaxed text-[#A8A8B2]">
                  <span className="font-mono text-[#F3F3F5]">INTERNET</span> is used strictly when
                  you open your own HTTPS, HLS, DASH, or RTSP stream URLs. Encrypted HTTPS is
                  enforced by default, and Private Vault media remains inside isolated app-private
                  internal storage excluded from OS backups.
                </p>
              </div>
            )}
          </div>
        </aside>

        {/* Right Detailed Compliance Register */}
        <div className="space-y-12 lg:col-span-8">
          {/* Section 1: Network & Data Architecture */}
          <section aria-labelledby="network-attestation">
            <div className="flex items-center gap-2.5">
              {app.isAirGapped ? (
                <WifiOff className="h-5 w-5 text-[#34A853]" aria-hidden="true" />
              ) : (
                <Globe className="h-5 w-5 text-[#4C8BF5]" aria-hidden="true" />
              )}
              <h2
                id="network-attestation"
                className="text-xl font-semibold tracking-tight text-[#F3F3F5] sm:text-2xl"
              >
                {app.isAirGapped
                  ? '1. Air-Gapped Offline Architecture & Zero Data Collection'
                  : '1. Zero Developer Servers & User-Initiated Stream Architecture'}
              </h2>
            </div>

            {app.isAirGapped ? (
              <>
                <p className="mt-3 text-sm leading-relaxed text-[#A8A8B2]">
                  {app.name} v{app.latestVersion} operates 100% offline. Because the application
                  does not declare the Android{' '}
                  <span className="font-mono text-[#F3F3F5]">INTERNET</span> permission, the Android
                  operating system blocks all outbound and inbound network sockets at the kernel
                  level. No telemetry, crash reports, usage metrics, listening history, or device
                  identifiers are collected or transmitted to {STUDIO_IDENTITY.brand} or any third
                  party.
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[#A8A8B2]">
                  Automatic OS cloud backup and device-to-device data extraction are explicitly
                  disabled. Your local catalog index, custom playlists, favorites, equalizer presets,
                  and Zema Vault conversions remain exclusively on your physical device.
                </p>
              </>
            ) : (
              <>
                <p className="mt-3 text-sm leading-relaxed text-[#A8A8B2]">
                  {app.name} v{app.latestVersion} operates with zero developer-owned servers and
                  collects zero personal user data. Unlike Zema Music Player (which is 100%
                  air-gapped with zero network permissions), {app.name} declares{' '}
                  <span className="font-mono text-[#F3F3F5]">INTERNET</span> and{' '}
                  <span className="font-mono text-[#F3F3F5]">ACCESS_NETWORK_STATE</span> strictly so
                  users can play adaptive network streams they enter themselves (HTTPS, HLS, DASH,
                  SmoothStreaming, and RTSP). Encrypted HTTPS is enforced by default, with
                  unencrypted HTTP disabled.
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[#A8A8B2]">
                  All media libraries, playback history, playlists, preferences, and Private Vault
                  files remain inside isolated local on-device storage and are explicitly excluded
                  from OS cloud backups and device-transfer extraction.
                </p>
              </>
            )}
          </section>

          {/* Section 2: Complete Transparent Permission Table */}
          <section
            aria-labelledby="permissions-register"
            className="border-t border-white/[0.08] pt-10"
          >
            <div className="flex items-center gap-2.5">
              <Lock className="h-5 w-5 text-[#4C8BF5]" aria-hidden="true" />
              <h2
                id="permissions-register"
                className="text-xl font-semibold tracking-tight text-[#F3F3F5] sm:text-2xl"
              >
                2. Complete Declared Permissions Disclosure
              </h2>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-[#A8A8B2]">
              Every Android permission declared (or intentionally omitted) by {app.name} is itemized
              below for users and store compliance reviewers:
            </p>

            <div className="mt-6 space-y-4">
              {app.permissions.map((perm) => {
                const isNotRequested = perm.requirement === 'Not Requested';
                const isOptional = perm.requirement === 'Optional (On-Demand)';
                return (
                  <article
                    key={perm.permission}
                    className="rounded-xl border border-white/[0.08] bg-[#1E1E21] p-5"
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-white/[0.06] pb-3">
                      <h3 className="font-mono text-sm font-semibold text-[#F3F3F5]">
                        {perm.permission}
                      </h3>
                      <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
                        <span
                          className={
                            isNotRequested
                              ? 'text-[#34A853]'
                              : isOptional
                                ? 'text-[#4C8BF5]'
                                : 'text-[#E4E4E7]'
                          }
                        >
                          {perm.requirement}
                        </span>
                        <span className="text-[#6E6E78]" aria-hidden="true">
                          ·
                        </span>
                        <span className="text-[#8E8E98]">{perm.scope}</span>
                      </div>
                    </div>

                    <div className="mt-3.5 space-y-2.5 text-xs leading-relaxed">
                      <p className="text-[#D4D4DC]">
                        <strong className="font-semibold text-[#F3F3F5]">Purpose: </strong>
                        {perm.purpose}
                      </p>
                      <p className="text-[#A8A8B2]">
                        <strong className="font-semibold text-[#34A853]">Safeguard: </strong>
                        {perm.safeguard}
                      </p>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>

          {/* Section 3: On-Device Security Safeguards */}
          <section
            aria-labelledby="security-safeguards"
            className="border-t border-white/[0.08] pt-10"
          >
            <h2
              id="security-safeguards"
              className="text-xl font-semibold tracking-tight text-[#F3F3F5] sm:text-2xl"
            >
              3. Local Storage &amp; Media Integrity Safeguards
            </h2>
            <ul className="mt-4 space-y-3">
              {app.securitySafeguards.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm leading-relaxed text-[#B4B4BE]"
                >
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#34A853]"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Section 4: Future Updates & Monetization Disclosure */}
          <section
            aria-labelledby="future-monetization"
            className="border-t border-white/[0.08] pt-10"
          >
            <h2
              id="future-monetization"
              className="text-xl font-semibold tracking-tight text-[#F3F3F5] sm:text-2xl"
            >
              4. Monetization Transparency &amp; Future Advertising Disclosure
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#A8A8B2]">
              {app.monetizationDisclosure}
            </p>
            <p className="mt-4 rounded-xl border border-white/[0.08] bg-[#1E1E21] p-4 text-sm leading-relaxed text-[#D4D4DC]">
              {FUTURE_ADVERTISING_CLAUSE}
            </p>
          </section>

          {/* Section 5: Official Verification & Reviewer Contact */}
          <section
            aria-labelledby="reviewer-contact"
            className="border-t border-white/[0.08] pt-10"
          >
            <h2
              id="reviewer-contact"
              className="text-xl font-semibold tracking-tight text-[#F3F3F5] sm:text-2xl"
            >
              5. App Store Reviewer &amp; User Support Contact
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#A8A8B2]">
              Store reviewers (Palm Store, Google Play, Samsung Galaxy Store, Amazon Appstore,
              Huawei AppGallery) and users with privacy questions can contact the official Data
              Protection &amp; Developer Contact directly at{' '}
              <a
                href={`mailto:${STUDIO_IDENTITY.supportEmail}`}
                className="font-mono text-[#F3F3F5] underline decoration-white/30 underline-offset-4 hover:text-[#4C8BF5]"
              >
                {STUDIO_IDENTITY.supportEmail}
              </a>
              , use the quick copy/compose control below, or verify official updates at{' '}
              <a
                href={STUDIO_IDENTITY.telegramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-mono text-[#F3F3F5] underline decoration-white/30 underline-offset-4 hover:text-[#4C8BF5]"
              >
                <Send className="h-3 w-3 text-[#4C8BF5]" aria-hidden="true" />
                <span>{STUDIO_IDENTITY.telegramHandle}</span>
                <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
              </a>
              .
            </p>

            <div className="mt-6">
              <ProtectedSupportContact
                subject={`${app.name} (v${app.latestVersion}) App Store Compliance & Privacy Inquiry`}
              />
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
