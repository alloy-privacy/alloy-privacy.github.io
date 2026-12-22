import type { Metadata } from 'next';
import { Advent_Pro, JetBrains_Mono, Plus_Jakarta_Sans } from 'next/font/google';
import RouteTransition from '@/components/RouteTransition';
import SiteFooter from '@/components/SiteFooter';
import SiteHeader from '@/components/SiteHeader';
import { getCanonicalBaseUrl } from '@/lib/seo';
import { STUDIO_IDENTITY } from '@/lib/studio-data';
import './globals.css';

const adventPro = Advent_Pro({
  subsets: ['latin'],
  variable: '--font-advent-pro',
  display: 'swap',
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-plus-jakarta',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
});

const SITE_TITLE = 'alloy store — Privacy-First Software Studio & Pre-Launch Hub';
const SITE_DESCRIPTION =
  'Official alloy store pre-launch hub, newsroom, and compliance portal. Zero developer servers, local-first software by @alloy, transparent permissions, and upcoming first-party apps including Zema Music Player and Cine Player.';

export const metadata: Metadata = {
  metadataBase: new URL(getCanonicalBaseUrl()),
  title: {
    default: SITE_TITLE,
    template: '%s | alloy store',
  },
  description: SITE_DESCRIPTION,
  applicationName: STUDIO_IDENTITY.brand,
  referrer: 'strict-origin-when-cross-origin',
  keywords: [
    'alloy store',
    '@alloy',
    'Zema Music Player',
    'offline music player Android',
    'zero internet music player',
    'privacy-first software studio',
    'local-first Android apps',
    'air-gapped audio player',
    'TagLib metadata editor',
  ],
  openGraph: {
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    type: 'website',
    siteName: STUDIO_IDENTITY.brand,
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${adventPro.variable} ${plusJakartaSans.variable} ${jetbrainsMono.variable}`}
    >
      <body
        suppressHydrationWarning
        className="flex min-h-screen flex-col bg-[#161618] text-[#F3F3F5] antialiased"
      >
        <SiteHeader />
        <main className="flex-1">
          <RouteTransition>{children}</RouteTransition>
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}
