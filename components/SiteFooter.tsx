import Link from 'next/link';
import { ArrowUpRight, Mail, Send, ShieldCheck } from 'lucide-react';
import { STUDIO_IDENTITY } from '@/lib/studio-data';
import ProtectedSupportContact from './ProtectedSupportContact';

export default function SiteFooter() {
  return (
    <footer className="border-t border-white/[0.08] bg-[#111113]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Link
              href="/"
              prefetch={false}
              className="inline-flex items-baseline gap-2.5 transition-opacity hover:opacity-85"
            >
              <span className="font-display text-2xl font-semibold tracking-tight text-[#F3F3F5]">
                {STUDIO_IDENTITY.brand}
              </span>
              <span className="font-mono text-xs text-[#8E8E98]">
                by {STUDIO_IDENTITY.signature}
              </span>
            </Link>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-[#A8A8B2]">
              Independent, privacy-first software studio. Zero developer user-data servers,
              strictly first-party store publishing, and transparent permission disclosures.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <a
                href={STUDIO_IDENTITY.telegramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-white/[0.12] bg-[#1E1E21] px-3.5 py-2 text-xs font-medium text-[#F3F3F5] transition-colors hover:border-white/25 hover:bg-[#252529]"
              >
                <Send className="h-3.5 w-3.5 text-[#4C8BF5]" aria-hidden="true" />
                <span>Official Telegram ({STUDIO_IDENTITY.telegramHandle})</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-[#A8A8B2]" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-2 lg:col-span-3">
            <div>
              <h2 className="text-xs font-semibold uppercase tracking-wider text-[#F3F3F5]">
                Storefront
              </h2>
              <ul className="mt-3 space-y-2.5 text-sm text-[#A8A8B2]">
                <li>
                  <Link href="/" prefetch={false} className="transition-colors hover:text-[#F3F3F5]">
                    Studio Home
                  </Link>
                </li>
                <li>
                  <Link href="/apps/zema" prefetch={false} className="transition-colors hover:text-[#F3F3F5]">
                    Zema Music Player
                  </Link>
                </li>
                <li>
                  <Link href="/apps/cine-player" prefetch={false} className="transition-colors hover:text-[#F3F3F5]">
                    Cine Player (In Development)
                  </Link>
                </li>
                <li>
                  <Link
                    href="/news/cine-player-v1-0-0-coming-soon"
                    prefetch={false}
                    className="transition-colors hover:text-[#F3F3F5]"
                  >
                    Cine Player Preview
                  </Link>
                </li>
                <li>
                  <Link
                    href="/news/zema-music-player-v1-2-update"
                    prefetch={false}
                    className="transition-colors hover:text-[#F3F3F5]"
                  >
                    Zema v1.2 Pre-Launch
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h2 className="text-xs font-semibold uppercase tracking-wider text-[#F3F3F5]">
                Compliance
              </h2>
              <ul className="mt-3 space-y-2.5 text-sm text-[#A8A8B2]">
                <li>
                  <Link href="/privacy" prefetch={false} className="transition-colors hover:text-[#F3F3F5]">
                    Master Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link
                    href="/apps/zema/privacy"
                    prefetch={false}
                    className="transition-colors hover:text-[#F3F3F5]"
                  >
                    Zema Permissions
                  </Link>
                </li>
                <li>
                  <Link
                    href="/apps/cine-player/privacy"
                    prefetch={false}
                    className="transition-colors hover:text-[#F3F3F5]"
                  >
                    Cine Player Privacy
                  </Link>
                </li>
                <li>
                  <Link
                    href="/news/alloy-zero-server-privacy-charter"
                    prefetch={false}
                    className="transition-colors hover:text-[#F3F3F5]"
                  >
                    Verification Charter
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="lg:col-span-4">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-[#F3F3F5]">
              Developer Support
            </h2>
            <div className="mt-3">
              <ProtectedSupportContact compact />
            </div>
            <div className="mt-3 border-t border-white/[0.06] pt-3">
              <p className="text-[11px] font-medium uppercase tracking-wider text-[#8E8E98]">
                Direct Developer Contact
              </p>
              <a
                href={`mailto:${STUDIO_IDENTITY.supportEmail}`}
                className="mt-1 inline-flex items-center gap-1.5 font-mono text-xs text-[#F3F3F5] underline decoration-white/25 underline-offset-4 transition-colors hover:text-[#4C8BF5]"
              >
                <Mail className="h-3.5 w-3.5 text-[#4C8BF5]" aria-hidden="true" />
                <span>{STUDIO_IDENTITY.supportEmail}</span>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/[0.06] pt-6 text-xs text-[#8E8E98] sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2">
            <ShieldCheck className="h-4 w-4 text-[#34A853]" aria-hidden="true" />
            <span>
              © {STUDIO_IDENTITY.foundedYear} {STUDIO_IDENTITY.brand}. Exclusively first-party
              published.
            </span>
          </div>
          <p className="font-mono text-[11px] text-[#8E8E98]">
            Verified Channel: {STUDIO_IDENTITY.telegramUrl}
          </p>
        </div>
      </div>
    </footer>
  );
}
