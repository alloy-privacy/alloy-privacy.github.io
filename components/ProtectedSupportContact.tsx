'use client';

import { useState } from 'react';
import { Check, Copy, Mail, ShieldCheck } from 'lucide-react';
import {
  assembleSupportEmail,
  buildSupportMailto,
  getRedactedSupportHint,
} from '@/lib/contact-protection';

interface ProtectedSupportContactProps {
  subject?: string;
  compact?: boolean;
}

export default function ProtectedSupportContact({
  subject = 'alloy store Support & Privacy Inquiry',
  compact = false,
}: ProtectedSupportContactProps) {
  const [revealedEmail, setRevealedEmail] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const handleRevealAndCopy = async () => {
    const email = assembleSupportEmail();
    setRevealedEmail(email);

    try {
      if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(email);
        setCopied(true);
        window.setTimeout(() => setCopied(false), 2600);
      }
    } catch {
      // Clipboard may be restricted in some preview contexts; address remains visibly revealed for manual copy.
      setCopied(false);
    }
  };

  const handleComposeMail = () => {
    const email = assembleSupportEmail();
    setRevealedEmail(email);
    window.location.href = buildSupportMailto(subject);
  };

  if (compact) {
    return (
      <div className="flex flex-col gap-2.5">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleRevealAndCopy}
            className="inline-flex items-center gap-2 rounded-lg border border-white/[0.12] bg-[#1E1E21] px-3.5 py-2 text-xs font-medium text-[#F3F3F5] transition-colors hover:border-white/25 hover:bg-[#252529] cursor-pointer"
            aria-label="Reveal and copy official alloy store developer support email"
          >
            {copied ? (
              <Check className="h-3.5 w-3.5 text-[#34A853]" aria-hidden="true" />
            ) : (
              <Copy className="h-3.5 w-3.5 text-[#A8A8B2]" aria-hidden="true" />
            )}
            <span>{copied ? 'Support Email Copied' : 'Reveal & Copy Support Email'}</span>
          </button>

          <button
            type="button"
            onClick={handleComposeMail}
            className="inline-flex items-center gap-2 rounded-lg border border-white/[0.08] px-3 py-2 text-xs font-medium text-[#A8A8B2] transition-colors hover:border-white/20 hover:text-[#F3F3F5] cursor-pointer"
          >
            <Mail className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Open Mail Client</span>
          </button>
        </div>

        <p className="font-mono text-xs text-[#A8A8B2]" aria-live="polite">
          {revealedEmail ?? getRedactedSupportHint()}
        </p>
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-white/[0.08] bg-[#1E1E21] p-5 sm:p-6">
      <div className="flex items-start gap-3">
        <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#34A853]" aria-hidden="true" />
        <div className="min-w-0 flex-1">
          <h3 className="text-sm font-semibold tracking-tight text-[#F3F3F5]">
            Official Developer &amp; Reviewer Support
          </h3>
          <p className="mt-1 text-sm leading-relaxed text-[#A8A8B2]">
            Use the quick controls below to reveal and copy our official support address to your
            clipboard or open your email client with a pre-filled subject line.
          </p>

          <div className="mt-4 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handleRevealAndCopy}
              className="inline-flex items-center gap-2 rounded-lg bg-[#F3F3F5] px-4 py-2.5 text-xs font-semibold text-[#111113] transition-colors hover:bg-white cursor-pointer"
              aria-label="Reveal and copy developer support email"
            >
              {copied ? (
                <Check className="h-4 w-4 text-[#166534]" aria-hidden="true" />
              ) : (
                <Copy className="h-4 w-4" aria-hidden="true" />
              )}
              <span>{copied ? 'Copied to Clipboard' : 'Reveal & Copy Support Email'}</span>
            </button>

            <button
              type="button"
              onClick={handleComposeMail}
              className="inline-flex items-center gap-2 rounded-lg border border-white/[0.12] bg-[#161618] px-4 py-2.5 text-xs font-medium text-[#F3F3F5] transition-colors hover:border-white/25 hover:bg-[#252529] cursor-pointer"
            >
              <Mail className="h-4 w-4 text-[#A8A8B2]" aria-hidden="true" />
              <span>Compose Email</span>
            </button>
          </div>

          <div
            className="mt-4 rounded-lg border border-white/[0.06] bg-[#111113] px-3.5 py-2.5 font-mono text-xs text-[#F3F3F5]"
            aria-live="polite"
          >
            {revealedEmail ? (
              <span className="select-all text-[#F3F3F5]">{revealedEmail}</span>
            ) : (
              <span className="text-[#8E8E98]">{getRedactedSupportHint()}</span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
