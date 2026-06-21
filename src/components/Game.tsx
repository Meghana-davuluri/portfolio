"use client";

import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
  useTransform,
} from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";
import { META } from "@/lib/content";
import { Terminal } from "@/components/Terminal";
import { ParticleField } from "@/components/ParticleField";
import { LEVEL_ICON } from "@/components/LevelIcons";
import { GameProvider, useGame, MAX_XP } from "@/components/GameState";
import {
  SkillsLevel,
  ProjectsLevel,
  ExperienceLevel,
  CredentialsLevel,
  AboutLevel,
} from "@/components/levels/Sections";

type Screen = "title" | "hub" | "level";
type LevelId = "skills" | "projects" | "experience" | "credentials" | "about";

const LEVELS: {
  id: LevelId;
  index: string;
  title: string;
  tagline: string;
  accent: string;
}[] = [
  { id: "projects", index: "01", title: "Projects", tagline: "AI products I've built & shipped", accent: "var(--color-accent)" },
  { id: "skills", index: "02", title: "Skills", tagline: "The stack I build with", accent: "var(--color-accent-2)" },
  { id: "experience", index: "03", title: "Experience", tagline: "6 yrs · AWS, Deloitte & more", accent: "var(--color-accent-3)" },
  { id: "credentials", index: "04", title: "Credentials", tagline: "Publications · education · learning", accent: "var(--color-accent-4)" },
  { id: "about", index: "05", title: "About & Contact", tagline: "Who I am · how to reach me", accent: "var(--color-accent-2)" },
];

export function Game() {
  return (
    <GameProvider>
      <GameInner />
    </GameProvider>
  );
}

function GameInner() {
  const [screen, setScreen] = useState<Screen>("title");
  const [active, setActive] = useState<LevelId | null>(null);
  const [explored, setExplored] = useState<Set<LevelId>>(new Set());
  const exploredRef = useRef<Set<LevelId>>(new Set());
  const { award, unlock } = useGame();

  const enter = useCallback(
    (id: LevelId) => {
      setActive(id);
      setScreen("level");
      // dedup + side-effects OUTSIDE any state updater (updaters must be pure)
      const isNew = !exploredRef.current.has(id);
      if (isNew) {
        exploredRef.current.add(id);
        setExplored(new Set(exploredRef.current));
        award(15); // XP for discovering a new level
        unlock("first-level");
        if (exploredRef.current.size === LEVELS.length) unlock("all-levels");
      }
    },
    [award, unlock],
  );

  const toHub = useCallback(() => {
    setScreen("hub");
    setActive(null);
  }, []);

  // Esc returns to hub from a level; from hub, back to title.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (screen === "level") toHub();
        else if (screen === "hub") setScreen("title");
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [screen, toHub]);

  return (
    <div className="relative min-h-screen">
      <TopBar
        screen={screen}
        onLogo={() => {
          // logo → front landing (title) page
          setScreen("title");
          setActive(null);
        }}
        onSkip={() => {
          // skip intro → hub
          setScreen("hub");
          setActive(null);
        }}
        onContact={() => enter("about")}
      />

      <AnimatePresence mode="wait">
        {screen === "title" && (
          <Title key="title" onStart={() => setScreen("hub")} />
        )}
        {screen === "hub" && (
          <Hub
            key="hub"
            explored={explored}
            onEnter={enter}
          />
        )}
        {screen === "level" && active && (
          <Level key={`level-${active}`} id={active} onBack={toHub} onEnter={enter} explored={explored} />
        )}
      </AnimatePresence>
    </div>
  );
}

/* ---------------- persistent top bar ---------------- */

function TopBar({
  screen,
  onLogo,
  onSkip,
  onContact,
}: {
  screen: Screen;
  onLogo: () => void;
  onSkip: () => void;
  onContact: () => void;
}) {
  const { unlock } = useGame();
  return (
    <div className="fixed inset-x-0 top-0 z-50">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-2 px-4 py-3 md:px-8">
        <button
          onClick={onLogo}
          aria-label="Back to landing page"
          className="flex min-w-0 items-center gap-2 rounded-full border border-border bg-bg/70 px-3 py-1.5 backdrop-blur transition-colors hover:border-[var(--color-accent)]"
        >
          <span className="inline-flex size-5 shrink-0 items-center justify-center rounded bg-gradient-to-br from-[var(--color-accent)] to-[var(--color-accent-2)] text-[10px] font-bold text-ink">
            M
          </span>
          <span className="hidden truncate font-mono text-[11px] tracking-tight text-fg sm:inline">
            {META.shortName}
          </span>
        </button>

        <div className="flex shrink-0 items-center gap-2">
          {screen !== "title" && <XpMeter />}
          {screen === "title" && (
            <button
              onClick={onSkip}
              className="rounded-full border border-border bg-bg/70 px-3 py-1.5 font-mono text-[11px] text-fg-muted backdrop-blur transition-colors hover:text-fg"
            >
              skip intro →
            </button>
          )}
          <a
            href={META.resumeUrl}
            onClick={() => unlock("downloaded-resume")}
            className="rounded-full border border-border bg-bg/70 px-3 py-1.5 font-mono text-[11px] text-fg-muted backdrop-blur transition-colors hover:border-[var(--color-accent)] hover:text-fg"
          >
            résumé ↓
          </a>
          <button
            onClick={onContact}
            className="rounded-full bg-gradient-to-r from-[var(--color-accent)] to-[var(--color-accent-2)] px-3 py-1.5 font-mono text-[11px] font-semibold text-ink transition-transform hover:scale-[1.04]"
          >
            contact
          </button>
        </div>
      </div>
    </div>
  );
}

/* ---------------- XP meter ---------------- */

function XpMeter() {
  const { xp } = useGame();
  const pct = Math.min(Math.round((xp / MAX_XP) * 100), 100);
  return (
    <div className="hidden items-center gap-2 rounded-full border border-border bg-bg/70 px-3 py-1.5 backdrop-blur sm:flex">
      <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-fg-subtle">
        XP
      </span>
      <span className="relative h-1.5 w-16 overflow-hidden rounded-full bg-border">
        <motion.span
          className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-[var(--color-accent)] to-[var(--color-accent-2)]"
          animate={{ width: `${pct}%` }}
          transition={{ type: "spring", stiffness: 120, damping: 20 }}
        />
      </span>
      <span className="font-mono text-[10px] tabular-nums text-fg">{xp}</span>
    </div>
  );
}

/* ---------------- title screen ---------------- */

function Title({ onStart }: { onStart: () => void }) {
  // cursor parallax — content shifts opposite the mouse for depth
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const px = useSpring(useTransform(mx, [-0.5, 0.5], [18, -18]), {
    stiffness: 80,
    damping: 18,
  });
  const py = useSpring(useTransform(my, [-0.5, 0.5], [12, -12]), {
    stiffness: 80,
    damping: 18,
  });

  function onMove(e: React.PointerEvent<HTMLDivElement>) {
    mx.set(e.clientX / window.innerWidth - 0.5);
    my.set(e.clientY / window.innerHeight - 0.5);
  }

  // split the name into two lines (first names / surname) for big kinetic type
  const parts = META.name.split(" ");
  const line1 = parts.slice(0, parts.length - 1).join(" ");
  const line2 = parts[parts.length - 1];

  return (
    <motion.section
      onPointerMove={onMove}
      onClick={onStart}
      role="button"
      tabIndex={0}
      aria-label="Enter portfolio"
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") onStart();
      }}
      className="relative flex min-h-screen cursor-pointer flex-col items-center justify-center overflow-hidden px-6 text-center"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.04 }}
      transition={{ duration: 0.5 }}
    >
      {/* interactive particle field behind everything */}
      <ParticleField className="absolute inset-0 z-0" />

      <motion.div
        style={{ x: px, y: py }}
        className="relative z-10 flex flex-col items-center"
      >
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.5 }}
          className="mb-5 font-mono text-[11px] uppercase tracking-[0.34em] text-fg-muted"
        >
          {META.title}
        </motion.p>

        {/* the NAME is the focal point — clicking anywhere on the screen enters */}
        <motion.div whileHover="hover" className="group block text-center">
          <h1 className="font-display text-[clamp(3rem,12vw,8.5rem)] font-normal italic leading-[1.08] tracking-[-0.01em]">
            <KineticLine text={line1} delay={0.2} />
            <motion.span
              className="block text-gradient"
              variants={{ hover: { scale: 1.045 } }}
              transition={{ type: "spring", stiffness: 200, damping: 14 }}
            >
              <KineticLine text={line2} delay={0.2 + line1.length * 0.045} />
            </motion.span>
          </h1>
        </motion.div>

        {/* player-card stat line */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.05, duration: 0.6 }}
          className="mt-8 flex flex-wrap items-center justify-center gap-x-8 gap-y-3"
        >
          {[
            { k: "Class", v: "AI Engineer" },
            { k: "Level", v: "6 yrs" },
            { k: "Specialty", v: "Shipping AI" },
          ].map((s) => (
            <div key={s.k} className="flex flex-col items-center">
              <span className="font-mono text-[9px] uppercase tracking-[0.22em] text-fg-subtle">
                {s.k}
              </span>
              <span className="mt-0.5 font-display text-lg font-medium italic text-fg">
                {s.v}
              </span>
            </div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.3, duration: 0.6 }}
          className="group mt-9 inline-flex items-center gap-2 rounded-full border border-border bg-bg-elevated/70 px-4 py-2 font-mono text-[12px] text-fg-muted backdrop-blur"
        >
          <span
            className="size-1.5 rounded-full bg-[var(--color-accent-2)]"
            style={{ animation: "pulse-soft 2s ease-in-out infinite" }}
          />
          click anywhere to start
          <span aria-hidden>→</span>
        </motion.div>
      </motion.div>
    </motion.section>
  );
}

/** A line of soft type where each letter floats up into place. */
function KineticLine({ text, delay = 0 }: { text: string; delay?: number }) {
  return (
    <span className="block overflow-hidden pb-[0.18em]">
      {text.split("").map((ch, i) => (
        <motion.span
          key={i}
          className="inline-block"
          initial={{ y: "110%", opacity: 0 }}
          animate={{ y: "0%", opacity: 1 }}
          transition={{
            delay: delay + i * 0.045,
            duration: 0.7,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          {ch === " " ? " " : ch}
        </motion.span>
      ))}
    </span>
  );
}

/* ---------------- hub / level select ---------------- */

function Hub({
  explored,
  onEnter,
}: {
  explored: Set<LevelId>;
  onEnter: (id: LevelId) => void;
}) {
  return (
    <motion.section
      className="mx-auto flex min-h-screen w-full max-w-5xl flex-col justify-center px-6 pt-24 pb-16 md:px-10"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -16 }}
      transition={{ duration: 0.4 }}
    >
      <div className="mb-8 flex items-end justify-between">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-fg-subtle">
            select a level
          </p>
          <h2 className="mt-1 font-display text-3xl font-medium italic tracking-tight md:text-4xl">
            Where do you want to start?
          </h2>
        </div>
        <span className="font-mono text-[11px] text-fg-muted">
          {explored.size}/{LEVELS.length} explored
        </span>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {LEVELS.map((lvl, i) => {
          const done = explored.has(lvl.id);
          // if there's an odd number of cards, the last one spans full width
          const isLastOdd = LEVELS.length % 2 === 1 && i === LEVELS.length - 1;
          return (
            <motion.button
              key={lvl.id}
              onClick={() => onEnter(lvl.id)}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 + i * 0.08, duration: 0.45 }}
              whileHover={{ y: -4 }}
              className={`group relative overflow-hidden rounded-2xl border border-border bg-bg-elevated/70 p-6 text-left backdrop-blur transition-colors hover:border-[color:var(--lvl-accent)] ${isLastOdd ? "sm:col-span-2" : ""}`}
              style={{ "--lvl-accent": lvl.accent } as React.CSSProperties}
            >
              {/* glow that fills with the card's color on hover */}
              <span
                className="pointer-events-none absolute -right-10 -top-10 size-40 rounded-full opacity-0 blur-3xl transition-opacity duration-300 group-hover:opacity-30"
                style={{ background: lvl.accent }}
              />
              <div className="flex items-start justify-between">
                {/* tinted icon tile */}
                <span
                  className="inline-flex size-12 items-center justify-center rounded-xl border transition-colors duration-300"
                  style={{
                    color: lvl.accent,
                    borderColor: "var(--color-border)",
                    background: "color-mix(in oklab, var(--lvl-accent) 10%, transparent)",
                  }}
                >
                  {(() => {
                    const Icon = LEVEL_ICON[lvl.id];
                    return <Icon className="size-6" />;
                  })()}
                </span>
                <span className="flex items-center gap-2">
                  <span className="font-mono text-[10px] tracking-[0.2em] text-fg-subtle">
                    {lvl.index}
                  </span>
                  {done && (
                    <span
                      className="rounded-full px-2 py-0.5 font-mono text-[9px] uppercase tracking-wide"
                      style={{
                        color: lvl.accent,
                        background: "color-mix(in oklab, var(--lvl-accent) 14%, transparent)",
                      }}
                    >
                      visited
                    </span>
                  )}
                </span>
              </div>
              <h3 className="mt-5 font-display text-3xl font-medium italic tracking-tight">
                {lvl.title}
              </h3>
              <p className="mt-1 text-sm text-fg-muted">{lvl.tagline}</p>
              <span
                className="mt-4 inline-flex items-center gap-1 font-mono text-[11px] transition-colors"
                style={{ color: lvl.accent }}
              >
                enter <span className="transition-transform group-hover:translate-x-1">→</span>
              </span>
            </motion.button>
          );
        })}
      </div>

      {/* mini terminal as a fun extra on the hub */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5, duration: 0.5 }}
        className="mt-8"
      >
        <Terminal />
        <p className="mt-2 font-mono text-[10px] text-fg-subtle">
          ↑ bonus: a real shell — type <span className="text-fg-muted">help</span>
        </p>
      </motion.div>
    </motion.section>
  );
}

/* ---------------- a single level ---------------- */

function Level({
  id,
  onBack,
  onEnter,
  explored,
}: {
  id: LevelId;
  onBack: () => void;
  onEnter: (id: LevelId) => void;
  explored: Set<LevelId>;
}) {
  const meta = LEVELS.find((l) => l.id === id)!;
  const order: LevelId[] = ["projects", "skills", "experience", "credentials", "about"];
  const next = order[(order.indexOf(id) + 1) % order.length];
  const nextMeta = LEVELS.find((l) => l.id === next)!;

  return (
    <motion.section
      className="mx-auto w-full max-w-6xl px-6 pt-24 pb-20 md:px-10"
      initial={{ opacity: 0, y: 24, scale: 0.99 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -16 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
    >
      <button
        onClick={onBack}
        className="mb-6 inline-flex items-center gap-2 font-mono text-[12px] text-fg-muted transition-colors hover:text-fg"
      >
        <span className="transition-transform group-hover:-translate-x-1">←</span>
        back to hub <span className="text-fg-subtle">(esc)</span>
      </button>

      <div>
        <span className="font-mono text-[11px] uppercase tracking-[0.24em] text-fg-subtle">
          Level {meta.index}
        </span>
        <h2 className="mt-1 font-display text-5xl font-medium italic leading-[1.12] tracking-tight text-gradient md:text-7xl">
          {meta.title}
        </h2>
      </div>

      <div className="mt-8">
        {id === "skills" && <SkillsLevel />}
        {id === "projects" && <ProjectsLevel />}
        {id === "experience" && <ExperienceLevel />}
        {id === "credentials" && <CredentialsLevel />}
        {id === "about" && <AboutLevel />}
      </div>

      {/* level footer nav */}
      <div className="mt-16 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-8">
        <button
          onClick={onBack}
          className="inline-flex items-center gap-2 rounded-full border border-border-strong px-5 py-2.5 font-mono text-[12px] text-fg hover:border-[var(--color-accent)]"
        >
          ← all levels
        </button>
        <button
          onClick={() => onEnter(next)}
          className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[var(--color-accent)] to-[var(--color-accent-2)] px-5 py-2.5 font-mono text-[12px] font-semibold text-ink"
        >
          next: {nextMeta.title} →
        </button>
      </div>
    </motion.section>
  );
}
