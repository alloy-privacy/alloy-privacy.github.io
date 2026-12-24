'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, Send, X } from 'lucide-react';
import { STUDIO_IDENTITY } from '@/lib/studio-data';

const NAV_LINKS = [
  { href: '/', label: 'Storefront' },
  { href: '/apps/zema', label: 'Zema' },
  { href: '/apps/cine-player', label: 'Cine Player' },
  { href: '/news/zema-music-player-v1-2-update', label: 'Newsroom' },
  { href: '/privacy', label: 'Privacy' },
] as const;

export default function SiteHeader() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/';
    if (href.startsWith('/apps/')) return pathname.startsWith(href);
    if (href.startsWith('/news')) return pathname.startsWith('/news');
    return pathname === href;
  };

  return (
    <header className="sticky top-0 z-50 border-b border-white/[0.08] bg-[#252526]">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          prefetch={false}
          className="inline-flex items-baseline gap-2 whitespace-nowrap transition-opacity hover:opacity-85"
          aria-label="alloy store Official Storefront Home"
        >
          <span className="font-display text-2xl font-semibold tracking-tight text-[#F3F3F5]">
            {STUDIO_IDENTITY.brand}
          </span>
          <span className="hidden font-mono text-[11px] font-medium text-[#8E8E98] sm:inline">
            by {STUDIO_IDENTITY.signature}
          </span>
        </Link>

        <nav
          className="hidden items-center gap-8 md:flex"
          aria-label="Primary Navigation"
        >
          {NAV_LINKS.map((link) => {
            const active = isActive(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                prefetch={false}
                className={`whitespace-nowrap text-sm font-medium transition-colors ${
                  active
                    ? 'text-[#F3F3F5]'
                    : 'text-[#A8A8B2] hover:text-[#F3F3F5]'
                }`}
                aria-current={active ? 'page' : undefined}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center md:flex">
          <a
            href={STUDIO_IDENTITY.telegramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 whitespace-nowrap rounded-lg bg-[#F3F3F5] px-3.5 py-2 text-xs font-semibold text-[#111113] transition-colors hover:bg-white"
            aria-label="Open Official alloy store Telegram Channel @alloy_v1"
          >
            <Send className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Telegram {STUDIO_IDENTITY.telegramHandle}</span>
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          className="inline-flex items-center justify-center rounded-lg border border-white/[0.1] bg-[#2D2D2F] p-2 text-[#F3F3F5] transition-colors hover:bg-[#363639] md:hidden cursor-pointer"
          aria-expanded={mobileMenuOpen}
          aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
        >
          {mobileMenuOpen ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </div>

      {mobileMenuOpen && (
        <div className="border-t border-white/[0.08] bg-[#252526] px-4 pb-5 pt-3 md:hidden">
          <nav className="flex flex-col gap-1" aria-label="Mobile Navigation">
            {NAV_LINKS.map((link) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  prefetch={false}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                    active
                      ? 'bg-[#2D2D2F] text-[#F3F3F5]'
                      : 'text-[#A8A8B2] hover:bg-[#2D2D2F] hover:text-[#F3F3F5]'
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
            <a
              href={STUDIO_IDENTITY.telegramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex items-center justify-center gap-2 rounded-lg bg-[#F3F3F5] px-4 py-2.5 text-xs font-semibold text-[#111113] transition-colors hover:bg-white"
            >
              <Send className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Official Telegram ({STUDIO_IDENTITY.telegramHandle})</span>
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
