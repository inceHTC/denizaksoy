"use client";

import { useState } from "react";
import { scrollToTop } from "./smooth-scroll";

export function CopyEmail({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(email);
          setCopied(true);
          setTimeout(() => setCopied(false), 2000);
        } catch {
          window.location.href = `mailto:${email}`;
        }
      }}
      className="rounded-full border border-fog/25 px-4 py-2 text-sm transition-colors hover:border-fog"
      aria-live="polite"
    >
      {copied ? "Kopyalandı" : "Adresi kopyala"}
    </button>
  );
}

export function BackToTop() {
  return (
    <button type="button" onClick={scrollToTop} className="transition-colors hover:text-fog">
      Başa dön ↑
    </button>
  );
}
