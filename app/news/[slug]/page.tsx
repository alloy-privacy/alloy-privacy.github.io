import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Lock,
  Send,
  ShieldCheck,
} from 'lucide-react';
import JsonLdScript from '@/components/JsonLdScript';
import { buildArticleJsonLd } from '@/lib/seo';
import {
  getAppBySlug,
  getNewsBySlug,
  NEWS_ARTICLES,
  STUDIO_IDENTITY,
} from '@/lib/studio-data';

interface NewsArticlePageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return NEWS_ARTICLES.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: NewsArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = getNewsBySlug(slug);

  if (!article) {
    return {
      title: 'Article Not Found',
    };
  }

  return {
    title: article.title,
    description: article.summary,
    openGraph: {
      title: article.title,
      description: article.summary,
      type: 'article',
      publishedTime: article.publishedAt,
    },
    twitter: {
      card: 'summary_large_image',
      title: article.title,
      description: article.summary,
    },
  };
}

export default async function NewsArticlePage({ params }: NewsArticlePageProps) {
  const { slug } = await params;
  const article = getNewsBySlug(slug);

  if (!article) {
    notFound();
  }

  const relatedApp = article.relatedAppSlug ? getAppBySlug(article.relatedAppSlug) : undefined;
  const otherArticles = NEWS_ARTICLES.filter((item) => item.slug !== article.slug);
  const articleJsonLd = buildArticleJsonLd(article);

  return (
    <>
      <JsonLdScript data={articleJsonLd} />

      <article className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-20">
        <Link
          href="/"
          prefetch={false}
          className="inline-flex items-center gap-2 text-xs font-medium text-[#A8A8B2] transition-colors hover:text-[#F3F3F5]"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Back to {STUDIO_IDENTITY.brand} Newsroom</span>
        </Link>

        <header className="mt-6 border-b border-white/[0.08] pb-10">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs text-[#A8A8B2]">
            <span className="text-[#4C8BF5]">{article.category}</span>
            <span aria-hidden="true">·</span>
            <time dateTime={article.publishedAt}>{article.publishedLabel}</time>
            <span aria-hidden="true">·</span>
            <span>{article.readTime}</span>
          </div>

          <h1 className="mt-4 max-w-4xl text-3xl font-semibold leading-tight tracking-tight text-[#F3F3F5] sm:text-4xl lg:text-5xl">
            {article.title}
          </h1>

          <p className="mt-4 max-w-3xl text-base leading-relaxed text-[#A8A8B2] sm:text-lg">
            {article.subtitle}
          </p>

          {relatedApp?.preReleaseDisclaimer && (
            <div
              role="note"
              className="mt-5 max-w-3xl rounded-xl border border-[#F59E0B]/30 bg-[#F59E0B]/[0.07] px-4 py-3 text-xs leading-relaxed text-[#FDE68A] sm:text-sm"
            >
              {relatedApp.preReleaseDisclaimer}
            </div>
          )}
        </header>

        {/* Adaptive Landscape 2-Pane Article & Context Rail */}
        <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="space-y-10 lg:col-span-8">
            <div className="rounded-xl border border-white/[0.08] bg-[#1E1E21] p-6">
              <h2 className="font-mono text-xs uppercase tracking-wider text-[#A8A8B2]">
                Executive Summary
              </h2>
              <ul className="mt-4 space-y-2.5">
                {article.keyTakeaways.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-[#E4E4E7]"
                  >
                    <span
                      className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#4C8BF5]"
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            {article.sections.map((section) => (
              <section key={section.heading} className="space-y-4">
                <h2 className="text-xl font-semibold tracking-tight text-[#F3F3F5] sm:text-2xl">
                  {section.heading}
                </h2>
                {section.paragraphs.map((paragraph) => (
                  <p
                    key={paragraph}
                    className="text-sm leading-relaxed text-[#B4B4BE] sm:text-base"
                  >
                    {paragraph}
                  </p>
                ))}
                {section.bullets && (
                  <ul className="space-y-2 pt-1">
                    {section.bullets.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-[#D4D4DC]"
                      >
                        <span
                          className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#34A853]"
                          aria-hidden="true"
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>

          <aside className="space-y-6 lg:col-span-4">
            <div className="sticky top-24 space-y-6">
              {relatedApp && (
                <div className="rounded-xl border border-white/[0.1] bg-[#1E1E21] p-6">
                  <p
                    className={`font-mono text-xs ${
                      relatedApp.releaseStatus.startsWith('In Active Development')
                        ? 'text-[#F59E0B]'
                        : 'text-[#34A853]'
                    }`}
                  >
                    {relatedApp.releaseStatus} · v{relatedApp.latestVersion}
                  </p>
                  <h2 className="mt-1.5 text-lg font-semibold text-[#F3F3F5]">
                    {relatedApp.name}
                  </h2>
                  <p className="mt-2 text-xs leading-relaxed text-[#A8A8B2]">
                    {relatedApp.tagline}
                  </p>
                  <div className="mt-5 flex flex-col gap-2.5">
                    <Link
                      href={`/apps/${relatedApp.slug}`}
                      prefetch={false}
                      className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#F3F3F5] px-4 py-2.5 text-xs font-semibold text-[#111113] transition-colors hover:bg-white"
                    >
                      <span>
                        {relatedApp.releaseStatus.startsWith('In Active Development')
                          ? 'View Pre-Launch Details'
                          : 'View App Overview & Specs'}
                      </span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                    <Link
                      href={`/apps/${relatedApp.slug}/privacy`}
                      prefetch={false}
                      className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/[0.12] bg-[#161618] px-4 py-2.5 text-xs font-medium text-[#F3F3F5] transition-colors hover:border-white/25 hover:bg-[#2D2D2F]"
                    >
                      <Lock className="h-3.5 w-3.5 text-[#34A853]" aria-hidden="true" />
                      <span>Permissions &amp; Privacy Page</span>
                    </Link>
                  </div>
                </div>
              )}

              <div className="rounded-xl border border-white/[0.08] bg-[#1E1E21] p-6">
                <div className="flex items-center gap-2 font-mono text-xs text-[#34A853]">
                  <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                  <span>Official Channel Verification</span>
                </div>
                <p className="mt-2.5 text-xs leading-relaxed text-[#A8A8B2]">
                  Follow release checksums and official store links exclusively via our sole
                  Telegram channel:
                </p>
                <a
                  href={STUDIO_IDENTITY.telegramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-lg border border-white/[0.12] bg-[#161618] px-4 py-2.5 text-xs font-semibold text-[#F3F3F5] transition-colors hover:border-white/25 hover:bg-[#252529]"
                >
                  <Send className="h-3.5 w-3.5 text-[#4C8BF5]" aria-hidden="true" />
                  <span>Official Telegram ({STUDIO_IDENTITY.telegramHandle})</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#A8A8B2]" aria-hidden="true" />
                </a>
              </div>

              {otherArticles.length > 0 && (
                <div className="rounded-xl border border-white/[0.08] bg-[#1E1E21] p-6">
                  <h2 className="text-xs font-semibold uppercase tracking-wider text-[#F3F3F5]">
                    More from Newsroom
                  </h2>
                  <ul className="mt-4 space-y-4">
                    {otherArticles.map((other) => (
                      <li
                        key={other.slug}
                        className="border-b border-white/[0.06] pb-3.5 last:border-b-0 last:pb-0"
                      >
                        <p className="font-mono text-[11px] text-[#8E8E98]">
                          {other.category} · {other.publishedLabel}
                        </p>
                        <Link
                          href={`/news/${other.slug}`}
                          prefetch={false}
                          className="mt-1 block text-xs font-medium leading-snug text-[#F3F3F5] transition-colors hover:text-[#4C8BF5]"
                        >
                          {other.title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </aside>
        </div>
      </article>
    </>
  );
}
