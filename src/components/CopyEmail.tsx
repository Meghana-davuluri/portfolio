"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { META } from "@/lib/content";

/**
 * A button that copies Meghana's email to the clipboard and shows a brief
 * "copied!" confirmation — more reliable than mailto: (which depends on the
 * visitor having a desktop mail client configured). Falls back to mailto
 * if the clipboard API is unavailable.
 */
export function CopyEmail({
  className,
  label,
  onCopied,
}: {
  className?: string;
  label?: React.ReactNode;
  onCopied?: () => void;
}) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(META.email);
      setCopied(true);
      onCopied?.();
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // clipboard blocked (e.g. insecure context) — fall back to mailto
      window.location.href = `mailto:${META.email}`;
    }
  }

  return (
    <button onClick={copy} className={`relative ${className ?? ""}`}>
      <span className="inline-flex items-center gap-1.5">
        {label ?? "contact"}
      </span>
      <AnimatePresence>
        {copied && (
          <motion.span
            initial={{ opacity: 0, y: 6, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6 }}
            className="pointer-events-none absolute left-1/2 top-full mt-2 -translate-x-1/2 whitespace-nowrap rounded-md bg-ink px-2.5 py-1 font-mono text-[10px] text-bg shadow-lg"
          >
            ✓ email copied!
          </motion.span>
        )}
      </AnimatePresence>
    </button>
  );
}
