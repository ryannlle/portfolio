"use client";

import { useState } from "react";

import { site } from "@/content/site";

const EMAIL = site.email;

export default function EmailCopy() {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      /* clipboard blocked; the mailto button still works */
    }
  };

  return (
    <button
      type="button"
      onClick={copy}
      className="group inline-flex items-center gap-2 rounded-full border border-foreground/10 bg-white/70 px-4 py-2 font-mono text-sm text-foreground backdrop-blur transition-colors hover:border-foreground/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground"
      aria-label={copied ? "Email address copied" : `Copy email address ${EMAIL}`}
    >
      <span>{EMAIL}</span>
      <span className="text-xs text-subtle transition-colors group-hover:text-foreground">
        {copied ? "copied" : "copy"}
      </span>
    </button>
  );
}
