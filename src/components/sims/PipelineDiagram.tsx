"use client";

import { motion } from "motion/react";

/**
 * High-level "how it works" architecture diagram for a project. Shows the
 * METHOD as an animated pipeline — no proprietary data. Stages are passed in
 * so the same component serves multiple projects.
 */

export type PipelineStage = { label: string; detail: string; accent: string };

const ACCENTS = [
  "var(--color-accent)",
  "var(--color-accent-2)",
  "var(--color-accent-3)",
  "var(--color-accent-4)",
];

export const PIPELINES: Record<
  string,
  { caption: string; tag: string; stages: Omit<PipelineStage, "accent">[] }
> = {
  hootenyoung: {
    caption: "AI pipeline · how it works",
    tag: "Hooten Young",
    stages: [
      { label: "Ingest", detail: "competitor posts · multi-source" },
      { label: "Classify & score", detail: "GPT-4o + Gemini · themes, engagement" },
      { label: "Extract trends", detail: "top content patterns per cycle" },
      { label: "Weekly brief", detail: "recommendations the marketing team acts on" },
    ],
  },
  askabhi: {
    caption: "how Ask ABHI works",
    tag: "SAP error → fix",
    stages: [
      { label: "Capture from SAP GUI", detail: "error + variables, or a screenshot · trace masking strips sensitive data" },
      { label: "Resolve with AI", detail: "GPT-4o / Gemini for SAP fixes · Vertex AI Discovery over internal docs" },
      { label: "Answer with specifics", detail: "solution + exact T-codes & IMG paths · cached for repeat errors" },
      { label: "Deliver where they work", detail: "Next.js chat (SSO, sessions) · Odoo tickets · SendGrid email reports" },
    ],
  },
  sheero: {
    caption: "how Sheero works",
    tag: "Telegram → Claude Code",
    stages: [
      { label: "Message from anywhere", detail: "Telegram bot · phone or laptop" },
      { label: "Route to Claude Code", detail: "local daemon · your markdown brain as context" },
      { label: "Read / write the brain", detail: "git repo · identity, logs, 9 life pillars" },
      { label: "Reply + auto-capture", detail: "daily rituals · scheduled nudges · local-only" },
    ],
  },
};

export function PipelineDiagram({ pipeline }: { pipeline: keyof typeof PIPELINES }) {
  const cfg = PIPELINES[pipeline];
  const stages: PipelineStage[] = cfg.stages.map((s, i) => ({
    ...s,
    accent: ACCENTS[i % ACCENTS.length],
  }));

  return (
    <div className="relative w-full overflow-hidden rounded-2xl border border-border bg-bg-elevated p-5 md:p-6">
      <div className="mb-4 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.16em] text-fg-subtle">
        <span className="flex items-center gap-2">
          <span
            className="size-1.5 rounded-full bg-[var(--color-accent)]"
            style={{ animation: "pulse-soft 1.6s ease-in-out infinite" }}
          />
          {cfg.caption}
        </span>
        <span className="text-fg-muted">{cfg.tag}</span>
      </div>

      <div className="flex flex-col gap-2.5">
        {stages.map((s, i) => (
          <div key={s.label} className="flex flex-col">
            <motion.div
              initial={{ opacity: 0, x: -12 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.12, duration: 0.45 }}
              className="flex items-center gap-3 rounded-xl border border-border bg-bg px-4 py-3"
            >
              <span
                className="flex size-7 shrink-0 items-center justify-center rounded-lg font-mono text-[11px] font-bold"
                style={{
                  color: s.accent,
                  background: "color-mix(in oklab, currentColor 14%, transparent)",
                }}
              >
                {i + 1}
              </span>
              <div className="min-w-0">
                <p className="font-display text-base font-medium italic text-fg">
                  {s.label}
                </p>
                <p className="font-mono text-[10px] leading-relaxed text-fg-muted">
                  {s.detail}
                </p>
              </div>
            </motion.div>

            {i < stages.length - 1 && (
              <div className="relative ml-[1.6rem] h-4 w-px bg-border">
                <motion.span
                  className="absolute left-1/2 size-1.5 -translate-x-1/2 rounded-full"
                  style={{ background: s.accent }}
                  animate={{ top: ["-4px", "16px"], opacity: [0, 1, 0] }}
                  transition={{
                    duration: 1.4,
                    repeat: Infinity,
                    delay: i * 0.35,
                    ease: "easeInOut",
                  }}
                />
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
