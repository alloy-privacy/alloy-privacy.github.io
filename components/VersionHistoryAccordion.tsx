'use client';

import { useState } from 'react';
import { ChevronDown, ChevronUp, History } from 'lucide-react';
import { AppVersionEntry } from '@/lib/studio-data';

interface VersionHistoryAccordionProps {
  versions: AppVersionEntry[];
}

export default function VersionHistoryAccordion({ versions }: VersionHistoryAccordionProps) {
  const [expandedVersion, setExpandedVersion] = useState<string | null>(
    versions[0]?.version ?? null
  );

  const toggleVersion = (version: string) => {
    setExpandedVersion((prev) => (prev === version ? null : version));
  };

  return (
    <div className="space-y-3">
      {versions.map((entry) => {
        const isOpen = expandedVersion === entry.version;
        return (
          <div
            key={entry.version}
            className="overflow-hidden rounded-xl border border-white/[0.08] bg-[#1E1E21]"
          >
            <button
              type="button"
              onClick={() => toggleVersion(entry.version)}
              aria-expanded={isOpen}
              className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-[#252529] cursor-pointer"
            >
              <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <span className="inline-flex items-center gap-2 font-mono text-sm font-semibold text-[#F3F3F5]">
                  <History className="h-4 w-4 text-[#4C8BF5]" aria-hidden="true" />
                  v{entry.version}
                </span>
                <span
                  className={`font-mono text-xs ${
                    entry.status === 'Ready for Launch'
                      ? 'text-[#34A853]'
                      : entry.status === 'In Active Development'
                        ? 'text-[#F59E0B]'
                        : 'text-[#8E8E98]'
                  }`}
                >
                  {entry.status}
                </span>
                <span className="text-sm font-medium text-[#E4E4E7]">{entry.headline}</span>
              </div>

              <div className="flex shrink-0 items-center gap-3">
                <span className="hidden font-mono text-xs text-[#8E8E98] sm:inline">
                  {entry.releaseDate}
                </span>
                {isOpen ? (
                  <ChevronUp className="h-4 w-4 text-[#A8A8B2]" aria-hidden="true" />
                ) : (
                  <ChevronDown className="h-4 w-4 text-[#A8A8B2]" aria-hidden="true" />
                )}
              </div>
            </button>

            {isOpen && (
              <div className="border-t border-white/[0.06] bg-[#161618] px-5 py-5">
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-xs text-[#8E8E98]">
                  <span>Released: {entry.releaseDate}</span>
                  <span aria-hidden="true">·</span>
                  <span>Compatibility: {entry.compatibility}</span>
                </div>

                <h4 className="mt-4 font-mono text-xs uppercase tracking-wider text-[#A8A8B2]">
                  Release Changelog
                </h4>
                <ul className="mt-2.5 space-y-2">
                  {entry.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-[#D4D4DC]"
                    >
                      <span
                        className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#4C8BF5]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-4 rounded-lg border border-white/[0.06] bg-[#111113] p-3.5">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-[#34A853]">
                    Privacy &amp; Permissions Delta
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[#A8A8B2]">
                    {entry.privacyChanges}
                  </p>
                </div>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
