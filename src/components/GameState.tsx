"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useRef,
  useState,
} from "react";
import { AnimatePresence, motion } from "motion/react";

/**
 * Central game state: XP, level progress, and achievements.
 * Any component can award XP or unlock an achievement via useGame().
 * Achievement unlocks pop a toast. Kept in-memory (resets on reload) —
 * intentional, so every visitor gets the full "play" each time.
 */

export type AchievementId =
  | "first-level"
  | "ran-facefind"
  | "used-terminal"
  | "all-levels"
  | "downloaded-resume";

const ACHIEVEMENTS: Record<AchievementId, { title: string; xp: number }> = {
  "first-level": { title: "First step — entered a level", xp: 20 },
  "ran-facefind": { title: "Ran the FaceFind demo", xp: 40 },
  "used-terminal": { title: "Hacker — used the terminal", xp: 30 },
  "all-levels": { title: "Completionist — explored every level", xp: 100 },
  "downloaded-resume": { title: "Recruiter mode — grabbed the résumé", xp: 25 },
};

type Toast = { id: number; achId: AchievementId };

type GameCtx = {
  xp: number;
  unlocked: Set<AchievementId>;
  award: (xp: number) => void;
  unlock: (id: AchievementId) => void;
};

const Ctx = createContext<GameCtx | null>(null);

export function useGame() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useGame must be used inside <GameProvider>");
  return ctx;
}

export function GameProvider({ children }: { children: React.ReactNode }) {
  const [xp, setXp] = useState(0);
  const [unlocked, setUnlocked] = useState<Set<AchievementId>>(new Set());
  const [toasts, setToasts] = useState<Toast[]>([]);
  const toastId = useRef(0);

  const award = useCallback((amount: number) => {
    setXp((x) => x + amount);
  }, []);

  // ref mirror of unlocked, so unlock() can dedupe synchronously without
  // putting side-effects inside a state updater (which StrictMode runs twice).
  const unlockedRef = useRef<Set<AchievementId>>(new Set());

  const unlock = useCallback((id: AchievementId) => {
    if (unlockedRef.current.has(id)) return;
    unlockedRef.current.add(id);
    setUnlocked(new Set(unlockedRef.current));
    setXp((x) => x + ACHIEVEMENTS[id].xp);
    toastId.current += 1;
    const tid = toastId.current;
    setToasts((t) => [...t, { id: tid, achId: id }]);
    setTimeout(() => {
      setToasts((t) => t.filter((x) => x.id !== tid));
    }, 4200);
  }, []);

  const value = useMemo(
    () => ({ xp, unlocked, award, unlock }),
    [xp, unlocked, award, unlock],
  );

  return (
    <Ctx.Provider value={value}>
      {children}
      {/* achievement toasts */}
      <div className="pointer-events-none fixed bottom-5 right-5 z-[60] flex flex-col gap-2">
        <AnimatePresence>
          {toasts.map((t) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, x: 40, scale: 0.9 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: 40 }}
              transition={{ type: "spring", stiffness: 260, damping: 22 }}
              className="flex items-center gap-3 rounded-xl border border-[color:var(--color-accent)] bg-bg-elevated/95 px-4 py-3 shadow-[0_12px_40px_-12px_var(--color-accent)] backdrop-blur"
            >
              <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-lg bg-[color-mix(in_oklab,var(--color-accent)_18%,transparent)] text-[color:var(--color-accent)]">
                <TrophyIcon />
              </span>
              <div>
                <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-fg-subtle">
                  Achievement unlocked · +{ACHIEVEMENTS[t.achId].xp} XP
                </p>
                <p className="font-display text-sm font-medium italic text-fg">
                  {ACHIEVEMENTS[t.achId].title}
                </p>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </Ctx.Provider>
  );
}

// total XP achievable, for the progress bar
export const MAX_XP =
  Object.values(ACHIEVEMENTS).reduce((s, a) => s + a.xp, 0);

function TrophyIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M7 4h10v4a5 5 0 0 1-10 0V4z" />
      <path d="M7 6H4v1a3 3 0 0 0 3 3" />
      <path d="M17 6h3v1a3 3 0 0 1-3 3" />
      <path d="M9 16h6M10 20h4M12 13v3" />
    </svg>
  );
}
