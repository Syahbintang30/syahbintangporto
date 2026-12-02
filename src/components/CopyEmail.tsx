"use client";

import { siGmail } from "simple-icons";
import { useState } from "react";

export function CopyEmail({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);

  return (
    <button
      type="button"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(email);
          setCopied(true);
          setTimeout(() => setCopied(false), 1600);
        } catch {
          window.location.href = `mailto:${email}`;
        }
      }}
      className="group flex h-11 items-center gap-3 rounded-full border border-line bg-black/60 pl-4 pr-2 font-mono text-sm text-muted backdrop-blur transition-colors hover:border-neutral-600 hover:text-foreground"
      aria-label={`Copy email ${email}`}
    >
      <svg viewBox="0 0 24 24" className="size-4 shrink-0" aria-hidden>
        <path d={siGmail.path} fill={`#${siGmail.hex}`} />
      </svg>
      <span>{email}</span>
      <span className="grid size-7 place-items-center rounded-full text-neutral-500 transition-colors group-hover:bg-white/10 group-hover:text-foreground">
        {copied ? (
          <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden>
            <path d="M3 8.5l3 3 7-7" stroke="currentColor" strokeWidth="1.6" />
          </svg>
        ) : (
          <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden>
            <rect x="5" y="5" width="8" height="8" rx="1.5" stroke="currentColor" strokeWidth="1.3" />
            <path d="M3 10.5V4a1 1 0 011-1h6.5" stroke="currentColor" strokeWidth="1.3" />
          </svg>
        )}
      </span>
    </button>
  );
}

/** Compact "Copy" button for places where the value is already shown big. */
export function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(text);
          setCopied(true);
          setTimeout(() => setCopied(false), 1600);
        } catch {
          window.location.href = `mailto:${text}`;
        }
      }}
      className="inline-flex h-10 w-fit items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 text-sm text-neutral-300 transition-colors hover:bg-white/10 hover:text-foreground"
    >
      {copied ? (
        <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden>
          <path d="M3 8.5l3 3 7-7" stroke="currentColor" strokeWidth="1.6" />
        </svg>
      ) : (
        <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden>
          <rect x="5" y="5" width="8" height="8" rx="1.5" stroke="currentColor" strokeWidth="1.3" />
          <path d="M3 10.5V4a1 1 0 011-1h6.5" stroke="currentColor" strokeWidth="1.3" />
        </svg>
      )}
      {copied ? "Copied" : "Copy"}
    </button>
  );
}
