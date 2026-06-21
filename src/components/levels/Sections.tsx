"use client";

import {
  META,
  SKILLS,
  PROJECTS,
  STATS,
  ABOUT,
  EXPERIENCE,
  EDUCATION,
  PUBLICATIONS,
  LEARNING,
  TECH_STACK,
  CURRENTLY_LEARNING,
} from "@/lib/content";
import { FaceFindSim } from "@/components/sims/FaceFindSim";
import { PipelineDiagram } from "@/components/sims/PipelineDiagram";
import { Reveal, CountUp } from "@/components/Motion";
import { TiltCard } from "@/components/Interactive";
import { CopyEmail } from "@/components/CopyEmail";

// A logo/image shown on a clean light tile (e.g. the Ask ABHI lotus mark).
function LogoTile({ src, name }: { src: string; name: string }) {
  return (
    <div className="flex aspect-[4/3] w-full items-center justify-center overflow-hidden rounded-2xl border border-border bg-white p-10">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt={`${name} logo`} className="max-h-full max-w-[70%] object-contain" />
    </div>
  );
}

// A real app screenshot, shown full-bleed in a framed browser-ish card.
function ScreenshotTile({ src, name }: { src: string; name: string }) {
  return (
    <div className="overflow-hidden rounded-2xl border border-border bg-bg-elevated shadow-[0_18px_50px_-24px_rgba(0,0,0,0.35)]">
      <div className="flex items-center gap-1.5 border-b border-border bg-bg-overlay px-3 py-2">
        <span className="size-2 rounded-full bg-[#ff5f57]" />
        <span className="size-2 rounded-full bg-[#febc2e]" />
        <span className="size-2 rounded-full bg-[#28c840]" />
        <span className="ml-2 font-mono text-[9px] text-fg-subtle">{name} · live</span>
      </div>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt={`${name} app screenshot`} className="block w-full" />
    </div>
  );
}

/* ---------- shared bits ---------- */

function StatusPill({ status }: { status: string }) {
  const live = status === "Live";
  return (
    <span className="inline-flex items-center gap-1.5">
      <span
        className="size-1.5 rounded-full"
        style={{
          background: live ? "var(--color-accent-4)" : "var(--color-accent)",
        }}
      />
      {status}
    </span>
  );
}

/* ---------- SKILLS ---------- */

export function SkillsLevel() {
  return (
    <div>
      <Reveal>
        <p className="mt-2 max-w-2xl text-lg text-fg-muted">
          The stack I build production AI with — front to back to cloud.
        </p>
      </Reveal>
      <div className="mt-10 grid gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
        {SKILLS.map((group, i) => (
          <Reveal key={group.group} delay={i * 0.06} className="bg-bg p-6">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.16em] text-gradient">
              {group.group}
            </h3>
            <ul className="mt-4 flex flex-col gap-2.5">
              {group.items.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2 text-sm text-fg-muted"
                >
                  <span className="mt-1.5 size-1 shrink-0 rounded-full bg-[var(--color-accent)]" />
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </div>
  );
}

/* ---------- PROJECTS ---------- */

export function ProjectsLevel() {
  return (
    <div>
      <Reveal>
        <p className="mt-2 max-w-2xl text-lg text-fg-muted">
          Mostly visual + LLM-driven AI, built end-to-end and shipped to
          production. The FaceFind demo below is interactive — hover or tap to
          run a face search.
        </p>
      </Reveal>

      <div className="mt-10 flex flex-col gap-14 md:gap-20">
        {PROJECTS.map((p, i) => {
          // build the visual node from whichever the project defines
          let visual: React.ReactNode = null;
          if (p.sim === "facefind") visual = <FaceFindSim />;
          else if (p.diagram) visual = <PipelineDiagram pipeline={p.diagram} />;
          else if (p.screenshot)
            visual = <ScreenshotTile src={p.screenshot} name={p.name} />;
          else if (p.image) visual = <LogoTile src={p.image} name={p.name} />;
          const hasVisual = !!visual;
          const visualRight = i % 2 === 0;
          return (
            <Reveal key={p.name} delay={0.04}>
              <article
                className={`grid items-center gap-8 md:gap-12 ${hasVisual ? "md:grid-cols-2" : ""}`}
              >
                {hasVisual && !visualRight && (
                  <TiltCard intensity={5} className="order-1">
                    {visual}
                  </TiltCard>
                )}
                <div className={hasVisual && !visualRight ? "order-2" : ""}>
                  <div className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.18em] text-fg-subtle">
                    <span className="font-semibold text-gradient">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <StatusPill status={p.status} />
                    {p.confidential && (
                      <span className="text-fg-subtle">· client (anonymized)</span>
                    )}
                  </div>
                  <h3 className="mt-3 font-display text-3xl font-medium italic tracking-tight md:text-4xl">
                    {p.name}
                  </h3>
                  <p className="mt-1 text-sm text-accent">{p.role}</p>
                  <p className="mt-4 max-w-xl text-base leading-relaxed text-fg-muted md:text-lg">
                    {p.blurb}
                  </p>
                  {p.metrics && (
                    <div className="mt-6 flex flex-wrap gap-x-8 gap-y-4">
                      {p.metrics.map((m) => (
                        <div key={m.label} className="flex flex-col">
                          <span className="font-display text-3xl font-medium italic tracking-tight text-gradient">
                            {m.value}
                          </span>
                          <span className="text-xs text-fg-muted">{m.label}</span>
                        </div>
                      ))}
                    </div>
                  )}
                  <div className="mt-6 flex flex-wrap gap-2">
                    {p.stack.map((s) => (
                      <span
                        key={s}
                        className="rounded-md border border-border bg-bg-elevated px-2.5 py-1 font-mono text-[11px] text-fg-muted"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                  {p.href && (
                    <a
                      href={p.href}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-accent hover:text-fg"
                    >
                      {p.href.replace(/^https?:\/\//, "")} ↗
                    </a>
                  )}
                </div>
                {hasVisual && visualRight && (
                  <TiltCard intensity={5}>{visual}</TiltCard>
                )}
              </article>
            </Reveal>
          );
        })}
      </div>
    </div>
  );
}

/* ---------- EXPERIENCE ---------- */

export function ExperienceLevel() {
  return (
    <div>
      <Reveal>
        <p className="mt-2 max-w-2xl text-lg text-fg-muted">
          6 years shipping production software — cryptography backends at AWS,
          enterprise healthcare at Deloitte, now AI products of my own.
        </p>
      </Reveal>

      <div className="mt-10 grid grid-cols-3 gap-4 sm:max-w-md">
        {STATS.map((s, i) => {
          const numeric = /^\d+$/.test(s.value);
          return (
            <Reveal key={i} delay={i * 0.06} className="flex flex-col">
              <span className="font-display text-3xl font-medium italic tracking-tight text-gradient">
                {numeric ? <CountUp value={parseInt(s.value, 10)} /> : s.value}
              </span>
              <span className="text-[11px] leading-tight text-fg-muted">
                {s.label}
              </span>
            </Reveal>
          );
        })}
      </div>

      <div className="mt-10 border-t border-border">
        {EXPERIENCE.map((role, i) => (
          <Reveal key={role.company} delay={i * 0.05}>
            <article className="grid gap-3 border-b border-border py-7 md:grid-cols-[0.9fr_1.6fr] md:gap-12">
              <div>
                <h3 className="font-sans text-xl font-semibold tracking-tight">
                  {role.company}
                </h3>
                <p className="mt-0.5 text-sm text-accent">{role.title}</p>
                <p className="mt-0.5 font-mono text-[11px] uppercase tracking-[0.14em] text-fg-subtle">
                  {role.period}
                </p>
              </div>
              <div>
                <p className="text-base leading-relaxed text-fg-muted">
                  {role.detail}
                </p>
                <p className="mt-3 font-mono text-[11px] text-fg-subtle">
                  {role.stack}
                </p>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </div>
  );
}

/* ---------- CREDENTIALS (publications · education · learning · stack) ---------- */

export function CredentialsLevel() {
  return (
    <div>
      <Reveal>
        <p className="mt-2 max-w-2xl text-lg text-fg-muted">
          Published research, education, and the tools I keep sharpening.
        </p>
      </Reveal>

      {/* Publications */}
      <Reveal delay={0.05}>
        <div className="mt-10">
          <div className="flex items-center justify-between">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.2em] text-gradient">
              Publications
            </h3>
            <a
              href={META.scholar}
              target="_blank"
              rel="noreferrer"
              className="font-mono text-[11px] text-fg-muted hover:text-fg"
            >
              Google Scholar ↗
            </a>
          </div>
          <div className="mt-4 flex flex-col divide-y divide-border border-y border-border">
            {PUBLICATIONS.map((pub) => (
              <a
                key={pub.title}
                href={META.scholar}
                target="_blank"
                rel="noreferrer"
                className="group flex flex-col gap-1 py-5 transition-colors md:flex-row md:items-baseline md:justify-between md:gap-8"
              >
                <div className="max-w-2xl">
                  <p className="font-display text-lg font-medium italic leading-snug text-fg group-hover:text-accent">
                    {pub.title}
                  </p>
                  {pub.note && (
                    <p className="mt-1 text-sm text-fg-muted">{pub.note}</p>
                  )}
                </div>
                <span className="shrink-0 font-mono text-[11px] uppercase tracking-[0.14em] text-fg-subtle">
                  {pub.venue} · {pub.year}
                </span>
              </a>
            ))}
          </div>
        </div>
      </Reveal>

      {/* Education + Learning */}
      <div className="mt-12 grid gap-10 md:grid-cols-2">
        <Reveal delay={0.1}>
          <h3 className="font-mono text-[11px] uppercase tracking-[0.2em] text-gradient">
            Education
          </h3>
          <div className="mt-4 flex flex-col gap-5">
            {EDUCATION.map((e) => (
              <div key={e.degree} className="flex flex-col">
                <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-fg-subtle">
                  {e.period}
                </span>
                <span className="mt-1 font-sans font-semibold text-fg">
                  {e.degree}
                </span>
                <span className="text-sm text-fg-muted">{e.school}</span>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.15}>
          <h3 className="font-mono text-[11px] uppercase tracking-[0.2em] text-gradient">
            Speaking & Learning
          </h3>
          <div className="mt-4 flex flex-col gap-3">
            {LEARNING.map((l) => (
              <div key={l.label} className="flex items-center gap-3">
                <span className="size-1.5 shrink-0 rounded-full bg-[var(--color-accent)]" />
                <span className="text-sm text-fg">{l.label}</span>
                <span className="font-mono text-[10px] uppercase tracking-wide text-fg-subtle">
                  {l.year}
                </span>
              </div>
            ))}
          </div>
        </Reveal>
      </div>

      {/* Tech-stack wall */}
      <Reveal delay={0.2}>
        <div className="mt-12">
          <h3 className="font-mono text-[11px] uppercase tracking-[0.2em] text-gradient">
            Tech I work with
          </h3>
          <div className="mt-4 flex flex-wrap gap-2">
            {TECH_STACK.map((t) => (
              <span
                key={t}
                className="rounded-full border border-border bg-bg-elevated px-3 py-1.5 font-mono text-[11px] text-fg-muted transition-colors hover:border-[var(--color-accent)] hover:text-fg"
              >
                {t}
              </span>
            ))}
          </div>
          <p className="mt-6 max-w-2xl text-sm text-fg-muted">
            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-accent">
              Currently exploring →{" "}
            </span>
            {CURRENTLY_LEARNING}
          </p>
        </div>
      </Reveal>
    </div>
  );
}

/* ---------- ABOUT / CONTACT ---------- */

export function AboutLevel() {
  const facts = [
    { k: "Based in", v: META.location },
    { k: "Focus", v: "Full-stack + production AI" },
    { k: "Experience", v: "6 years · AWS, Deloitte, Microsoft" },
    { k: "Status", v: "Open to new roles & projects" },
  ];
  const links = [
    { label: "LinkedIn", href: META.linkedin, ext: true },
    { label: "GitHub", href: META.github, ext: true },
    { label: "Kaggle", href: META.kaggle, ext: true },
    { label: "Google Scholar", href: META.scholar, ext: true },
  ];

  return (
    <div className="grid gap-10 md:grid-cols-[1.4fr_1fr] md:gap-14">
      {/* bio */}
      <div className="max-w-2xl">
        <Reveal>
          <div className="mb-8 flex flex-col items-start gap-5 sm:flex-row sm:items-end">
            <span className="inline-block w-40 shrink-0 overflow-hidden rounded-3xl border border-border bg-bg-elevated shadow-[0_18px_50px_-24px_rgba(0,0,0,0.4)]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/me/headshot.jpg"
                alt={META.name}
                className="block aspect-square w-full object-cover"
              />
            </span>
            <div className="pb-1">
              <p className="font-display text-3xl font-medium italic tracking-tight md:text-4xl">
                {META.name}
              </p>
              <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.18em] text-fg-muted">
                {META.title}
              </p>
            </div>
          </div>
        </Reveal>
        <div className="grid gap-5 text-lg leading-relaxed text-fg-muted md:text-xl">
          {ABOUT.map((p, i) => (
            <Reveal key={i} delay={0.06 + i * 0.08}>
              <p>{p}</p>
            </Reveal>
          ))}
        </div>
      </div>

      {/* quick-facts card */}
      <Reveal delay={0.1}>
        <div className="rounded-2xl border border-border bg-bg-elevated/70 p-6 backdrop-blur">
          <h3 className="font-mono text-[11px] uppercase tracking-[0.2em] text-gradient">
            At a glance
          </h3>
          <dl className="mt-4 flex flex-col divide-y divide-border">
            {facts.map((f) => (
              <div key={f.k} className="flex items-baseline justify-between gap-4 py-2.5">
                <dt className="font-mono text-[11px] uppercase tracking-[0.12em] text-fg-subtle">
                  {f.k}
                </dt>
                <dd className="text-right text-sm font-medium text-fg">{f.v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Reveal>

      {/* contact block — spans full width */}
      <Reveal delay={0.15} className="md:col-span-2">
        <div className="mt-2 overflow-hidden rounded-2xl border border-[color:var(--color-accent)]/40 bg-gradient-to-br from-[color-mix(in_oklab,var(--color-accent)_10%,transparent)] to-transparent p-7 md:p-9">
          <h3 className="font-display text-2xl font-medium italic tracking-tight md:text-3xl">
            Let&apos;s team up on something interesting.
          </h3>
          <p className="mt-2 max-w-xl text-fg-muted">
            Open to new roles and interesting projects. The fastest way to reach
            me is email — or grab my résumé below.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <CopyEmail
              label={META.email}
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[var(--color-accent)] to-[var(--color-accent-2)] px-6 py-3 text-sm font-semibold text-ink shadow-[0_8px_30px_-8px_var(--color-accent)] transition-transform hover:scale-[1.03]"
            />
            <a
              href={META.resumeUrl}
              className="inline-flex items-center gap-2 rounded-full border border-border-strong bg-bg px-6 py-3 text-sm font-medium text-fg hover:border-[var(--color-accent)]"
            >
              Download résumé ↓
            </a>
          </div>
          <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-border pt-5">
            {links.map((l) => (
              <a
                key={l.label}
                href={l.href}
                target={l.ext ? "_blank" : undefined}
                rel={l.ext ? "noreferrer" : undefined}
                className="font-mono text-[12px] text-fg-muted transition-colors hover:text-[var(--color-accent)]"
              >
                {l.label} ↗
              </a>
            ))}
          </div>
        </div>
      </Reveal>
    </div>
  );
}
