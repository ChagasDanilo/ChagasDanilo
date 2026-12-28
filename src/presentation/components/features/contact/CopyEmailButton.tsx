'use client';

import { Check, Copy } from 'lucide-react';
import { useState } from 'react';

/** For visitors without a configured mail app, where mailto links do nothing. */
export function CopyEmailButton({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Clipboard can be blocked; the address stays visible and selectable.
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      className="inline-flex min-h-12 cursor-pointer items-center gap-2 rounded-lg border border-navy-300 px-6 text-[15px] font-bold text-white transition-colors duration-200 hover:border-white hover:bg-white/10"
    >
      {copied ? <Check size={18} aria-hidden="true" /> : <Copy size={18} aria-hidden="true" />}
      <span aria-live="polite">{copied ? 'Email copiado' : 'Copiar email'}</span>
    </button>
  );
}
