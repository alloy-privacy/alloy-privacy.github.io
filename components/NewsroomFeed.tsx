'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import {
  filterNewsByCategory,
  NEWS_CATEGORIES,
  NewsArticle,
  NewsCategory,
} from '@/lib/studio-data';

interface NewsroomFeedProps {
  articles: NewsArticle[];
}

export default function NewsroomFeed({ articles }: NewsroomFeedProps) {
  const [selectedCategory, setSelectedCategory] = useState<'All' | NewsCategory>('All');
  const filteredArticles = filterNewsByCategory(articles, selectedCategory);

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
                  onClick={() => setSelectedCategory(category)}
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

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredArticles.map((article) => (
            <article
              key={article.slug}
              className="flex h-full flex-col justify-between rounded-xl border border-white/[0.08] bg-[#1E1E21] p-6 transition-colors hover:border-white/[0.16]"
            >
              <div>
                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-xs text-[#A8A8B2]">
                  <span className="text-[#4C8BF5]">{article.category}</span>
                  <span aria-hidden="true">·</span>
                  <time dateTime={article.publishedAt}>{article.publishedLabel}</time>
                  <span aria-hidden="true">·</span>
                  <span>{article.readTime}</span>
                </div>

                <h3 className="mt-3 text-lg font-semibold leading-snug tracking-tight text-[#F3F3F5]">
                  <Link
                    href={`/news/${article.slug}`}
                    prefetch={false}
                    className="transition-colors hover:text-white"
                  >
                    {article.title}
                  </Link>
                </h3>

                <p className="mt-2.5 text-sm leading-relaxed text-[#A8A8B2]">{article.summary}</p>
              </div>

              <div className="mt-5 flex items-center justify-between gap-3 border-t border-white/[0.06] pt-4">
                <Link
                  href={`/news/${article.slug}`}
                  prefetch={false}
                  className="inline-flex shrink-0 items-center gap-1.5 text-xs font-semibold text-[#F3F3F5] transition-colors hover:text-[#4C8BF5]"
                >
                  <span>Read full article</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
                <span className="truncate font-mono text-[11px] text-[#8E8E98]">
                  /news/{article.slug}
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
