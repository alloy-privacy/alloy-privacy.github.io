'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight, ArrowUpRight, Send } from 'lucide-react';
import {
  filterNewsByCategory,
  NEWS_CATEGORIES,
  NewsArticle,
  NewsCategory,
  STUDIO_IDENTITY,
} from '@/lib/studio-data';

interface NewsroomFeedProps {
  articles: NewsArticle[];
}

export default function NewsroomFeed({ articles }: NewsroomFeedProps) {
  const [selectedCategory, setSelectedCategory] = useState<'All' | NewsCategory>('All');
  const filteredArticles = filterNewsByCategory(articles, selectedCategory);
  const [activeSlug, setActiveSlug] = useState<string>(articles[0]?.slug ?? '');
  const prefersReducedMotion = useReducedMotion();

  const activeArticle =
    filteredArticles.find((item) => item.slug === activeSlug) ?? filteredArticles[0];

  const handleCategorySelect = (category: 'All' | NewsCategory) => {
    setSelectedCategory(category);
    const nextList = filterNewsByCategory(articles, category);
    if (nextList.length > 0 && !nextList.some((a) => a.slug === activeSlug)) {
      setActiveSlug(nextList[0].slug);
    }
  };

  return (
    <section aria-labelledby="newsroom-heading" className="border-t border-white/[0.08] py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-mono text-xs uppercase tracking-wider text-[#A8A8B2]">
              Newsroom &amp; Releases
            </p>
            <h2
              id="newsroom-heading"
              className="mt-2 text-2xl font-semibold tracking-tight text-[#F3F3F5] sm:text-3xl"
            >
              Verified announcements and version releases
            </h2>
          </div>

          <div
            className="flex flex-wrap items-center gap-2"
            role="tablist"
            aria-label="Filter newsroom articles by category"
          >
            {NEWS_CATEGORIES.map((category) => {
              const selected = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => handleCategorySelect(category)}
                  className={`rounded-lg px-3.5 py-2 text-xs font-medium transition-colors cursor-pointer ${
                    selected
                      ? 'bg-[#F3F3F5] text-[#111113]'
                      : 'border border-white/[0.08] bg-[#1E1E21] text-[#A8A8B2] hover:border-white/20 hover:text-[#F3F3F5]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Adaptive Landscape Split Workspace (lg+) / Focused Single-Column Flow (Portrait) */}
        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="space-y-3 lg:col-span-6">
            {filteredArticles.map((article) => {
              const isSelected = activeArticle?.slug === article.slug;
              return (
                <article
                  key={article.slug}
                  className={`rounded-xl border transition-colors ${
                    isSelected
                      ? 'border-white/20 bg-[#232327]'
                      : 'border-white/[0.08] bg-[#1E1E21] hover:border-white/[0.16]'
                  }`}
                >
                  {/* Desktop split-pane selector + direct link on portrait */}
                  <div className="p-5 sm:p-6">
                    <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-xs text-[#A8A8B2]">
                      <span className="text-[#4C8BF5]">{article.category}</span>
                      <span aria-hidden="true">·</span>
                      <time dateTime={article.publishedAt}>{article.publishedLabel}</time>
                      <span aria-hidden="true">·</span>
                      <span>{article.readTime}</span>
                    </div>

                    <h3 className="mt-2.5 text-lg font-semibold leading-snug tracking-tight text-[#F3F3F5]">
                      <Link
                        href={`/news/${article.slug}`}
                        className="transition-colors hover:text-white"
                      >
                        {article.title}
                      </Link>
                    </h3>

                    <p className="mt-2 text-sm leading-relaxed text-[#A8A8B2]">
                      {article.summary}
                    </p>

                    <div className="mt-4 flex flex-wrap items-center justify-between gap-3 pt-1">
                      <Link
                        href={`/news/${article.slug}`}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#F3F3F5] transition-colors hover:text-[#4C8BF5]"
                      >
                        <span>Read full article</span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>

                      <button
                        type="button"
                        onClick={() => setActiveSlug(article.slug)}
                        className={`hidden text-xs font-medium transition-colors lg:inline-flex cursor-pointer ${
                          isSelected
                            ? 'text-[#4C8BF5]'
                            : 'text-[#8E8E98] hover:text-[#F3F3F5]'
                        }`}
                      >
                        {isSelected ? 'Previewing in pane' : 'Inspect brief'}
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Docked Landscape Split Preview Pane */}
          {activeArticle && (
            <aside
              aria-label="Selected release executive brief"
              className="hidden lg:col-span-6 lg:block"
            >
              <motion.div
                key={activeArticle.slug}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.2 }}
                className="sticky top-24 rounded-2xl border border-white/[0.1] bg-[#1E1E21] p-7"
              >
                <div className="flex items-center justify-between border-b border-white/[0.08] pb-4">
                  <div className="font-mono text-xs text-[#A8A8B2]">
                    <span className="text-[#4C8BF5]">{activeArticle.category}</span>
                    <span className="mx-2">·</span>
                    <time dateTime={activeArticle.publishedAt}>{activeArticle.publishedLabel}</time>
                  </div>
                  <span className="font-mono text-xs text-[#8E8E98]">
                    /news/{activeArticle.slug}
                  </span>
                </div>

                <h3 className="mt-5 text-2xl font-semibold leading-tight tracking-tight text-[#F3F3F5]">
                  {activeArticle.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#A8A8B2]">
                  {activeArticle.subtitle}
                </p>

                <div className="mt-6 border-t border-white/[0.08] pt-5">
                  <h4 className="font-mono text-xs uppercase tracking-wider text-[#8E8E98]">
                    Release Highlights
                  </h4>
                  <ul className="mt-3 space-y-2.5">
                    {activeArticle.keyTakeaways.map((point) => (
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

                <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.08] pt-5">
                  <Link
                    href={`/news/${activeArticle.slug}`}
                    className="inline-flex items-center gap-2 rounded-lg bg-[#F3F3F5] px-4 py-2.5 text-xs font-semibold text-[#111113] transition-colors hover:bg-white"
                  >
                    <span>Open Release Brief</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>

                  <a
                    href={STUDIO_IDENTITY.telegramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#A8A8B2] transition-colors hover:text-[#F3F3F5]"
                  >
                    <Send className="h-3.5 w-3.5 text-[#4C8BF5]" aria-hidden="true" />
                    <span>Follow {STUDIO_IDENTITY.telegramHandle}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </motion.div>
            </aside>
          )}
        </div>
      </div>
    </section>
  );
}
