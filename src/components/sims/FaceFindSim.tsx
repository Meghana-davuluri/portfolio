"use client";

import { motion, AnimatePresence } from "motion/react";
import { useEffect, useRef, useState, useCallback } from "react";
import { useGame } from "@/components/GameState";

/**
 * INTERACTIVE FaceFind demo over REAL event photos.
 * A "guest selfie" runs a search across a grid of real photos; a scan sweeps,
 * face-detection boxes lock onto actual faces, and photos containing the
 * guest light up as MATCHES. Replayable via the Run search button.
 *
 * Photos live in /public/facefind/*.webp (curated from FaceFind's own hero set).
 * Face boxes are hand-placed in normalized (0..1) coords per photo.
 */

// `me: true` marks the SEARCHED guest's face specifically. In group photos
// only her face is the match — everyone else is just "detected", not matched.
type FaceBox = { x: number; y: number; w: number; h: number; conf: number; me?: boolean };
type Photo = {
  src: string;
  // faces detected in this photo, in normalized coords of the tile
  faces: FaceBox[];
  // does the searched guest appear in this photo? (true if any face has me:true)
  match: boolean;
};

// Curated 4x3 grid. A photo is a "match" only if it contains HER face (me:true).
const PHOTOS: Photo[] = [
  { src: "/facefind/matched-5.webp", match: true, faces: [{ x: 0.34, y: 0.18, w: 0.4, h: 0.5, conf: 0.98, me: true }] },
  // group of 6 — only ONE of them is her
  { src: "/facefind/matched-2.webp", match: true, faces: [
      { x: 0.16, y: 0.34, w: 0.18, h: 0.28, conf: 0.93 },
      { x: 0.33, y: 0.36, w: 0.18, h: 0.28, conf: 0.97, me: true },
      { x: 0.44, y: 0.2, w: 0.17, h: 0.27, conf: 0.91 },
      { x: 0.58, y: 0.38, w: 0.16, h: 0.25, conf: 0.9 },
      { x: 0.72, y: 0.21, w: 0.17, h: 0.27, conf: 0.92 },
      { x: 0.78, y: 0.42, w: 0.17, h: 0.27, conf: 0.89 },
    ] },
  { src: "/facefind/ambient-2.webp", match: false, faces: [] },
  { src: "/facefind/matched-4.webp", match: true, faces: [{ x: 0.3, y: 0.16, w: 0.42, h: 0.52, conf: 0.96, me: true }] },
  // two people — only the left one is her
  { src: "/facefind/matched-9.webp", match: true, faces: [
      { x: 0.18, y: 0.3, w: 0.28, h: 0.4, conf: 0.95, me: true },
      { x: 0.5, y: 0.26, w: 0.3, h: 0.42, conf: 0.94 },
    ] },
  { src: "/facefind/fill-1.webp", match: false, faces: [] },
  { src: "/facefind/matched-6.webp", match: true, faces: [{ x: 0.32, y: 0.2, w: 0.4, h: 0.5, conf: 0.92, me: true }] },
  { src: "/facefind/ambient-3.webp", match: false, faces: [] },
  { src: "/facefind/matched-10.webp", match: true, faces: [{ x: 0.3, y: 0.18, w: 0.42, h: 0.52, conf: 0.97, me: true }] },
  { src: "/facefind/fill-2.webp", match: false, faces: [] },
  { src: "/facefind/matched-1.webp", match: true, faces: [{ x: 0.34, y: 0.16, w: 0.4, h: 0.5, conf: 0.98, me: true }] },
  { src: "/facefind/matched-11.webp", match: true, faces: [{ x: 0.3, y: 0.2, w: 0.42, h: 0.5, conf: 0.93, me: true }] },
];

const COLS = 4;
const ROWS = 3;

type Stage = "idle" | "scanning" | "done";

export function FaceFindSim() {
  const [stage, setStage] = useState<Stage>("idle");
  const [scanY, setScanY] = useState(0); // 0..1 scan head position
  const raf = useRef<number | null>(null);
  const startRef = useRef<number | null>(null);
  const { unlock } = useGame();

  const matchCount = PHOTOS.filter((p) => p.match).length;

  const run = useCallback(() => {
    if (stage === "scanning") return;
    setStage("scanning");
    setScanY(0);
    startRef.current = null;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setScanY(1);
      setStage("done");
      return;
    }
    const DUR = 2600;
    const tick = (now: number) => {
      if (startRef.current === null) startRef.current = now;
      const p = Math.min((now - startRef.current) / DUR, 1);
      setScanY(p);
      if (p < 1) {
        raf.current = requestAnimationFrame(tick);
      } else {
        setStage("done");
      }
    };
    raf.current = requestAnimationFrame(tick);
  }, [stage]);

  // auto-run once on mount, then auto-replay every few seconds while idle
  useEffect(() => {
    const t = setTimeout(run, 600);
    return () => {
      clearTimeout(t);
      if (raf.current) cancelAnimationFrame(raf.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (stage !== "done") return;
    const t = setTimeout(() => run(), 3200);
    return () => clearTimeout(t);
  }, [stage, run]);

  return (
    <div className="relative w-full overflow-hidden rounded-2xl border border-border bg-bg-elevated">
      {/* HUD */}
      <div className="flex items-center justify-between border-b border-border px-4 py-3 font-mono text-[10px] uppercase tracking-[0.16em] text-fg-subtle">
        <span className="flex items-center gap-2">
          <span
            className="size-1.5 rounded-full bg-[var(--color-accent-2)]"
            style={{ animation: "pulse-soft 1.4s ease-in-out infinite" }}
          />
          FaceFind · live demo
        </span>
        <span className="text-fg-muted">
          {stage === "done"
            ? `${matchCount} matches found`
            : stage === "scanning"
              ? "scanning…"
              : "ready"}
        </span>
      </div>

      <div className="flex gap-3 p-3 md:gap-4 md:p-4">
        {/* selfie / control column */}
        <div className="flex w-[26%] shrink-0 flex-col gap-2">
          <div className="relative aspect-[3/4] overflow-hidden rounded-lg border border-[var(--color-accent)]/40">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/facefind/selfie.webp"
              alt="guest selfie"
              className="h-full w-full object-cover"
            />
            <span className="absolute left-1 top-1 rounded bg-bg/80 px-1.5 py-0.5 font-mono text-[8px] uppercase tracking-wide text-[var(--color-accent)] backdrop-blur">
              your selfie
            </span>
          </div>
          <button
            onClick={() => {
              unlock("ran-facefind");
              run();
            }}
            disabled={stage === "scanning"}
            className="rounded-lg bg-[var(--color-accent)] px-2 py-2 font-mono text-[10px] font-semibold uppercase tracking-wide text-ink transition-opacity hover:opacity-90 disabled:opacity-50"
          >
            {stage === "scanning" ? "searching…" : "↻ find me"}
          </button>
          <p className="font-mono text-[8px] leading-relaxed text-fg-subtle">
            selfie → embedding → vector search across the album
          </p>
        </div>

        {/* photo grid */}
        <div
          className="relative grid flex-1 gap-1.5"
          style={{
            gridTemplateColumns: `repeat(${COLS}, 1fr)`,
            gridTemplateRows: `repeat(${ROWS}, 1fr)`,
          }}
        >
          {PHOTOS.map((photo, i) => {
            const row = Math.floor(i / COLS);
            // this tile's vertical band in 0..1
            const tileTop = row / ROWS;
            const tileBottom = (row + 1) / ROWS;
            const scanned = scanY >= tileTop + (tileBottom - tileTop) * 0.4;
            const settled = stage === "done";
            return (
              <PhotoTile
                key={i}
                photo={photo}
                scanned={scanned}
                settled={settled}
              />
            );
          })}

          {/* scan sweep line */}
          {stage === "scanning" && (
            <div
              className="pointer-events-none absolute inset-x-0 z-20 h-16 -translate-y-1/2"
              style={{
                top: `${scanY * 100}%`,
                background:
                  "linear-gradient(to bottom, transparent, color-mix(in oklab, var(--color-accent) 28%, transparent), transparent)",
              }}
            >
              <div className="absolute inset-x-0 top-1/2 h-px bg-[var(--color-accent)] shadow-[0_0_12px_2px_var(--color-accent)]" />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function PhotoTile({
  photo,
  scanned,
  settled,
}: {
  photo: Photo;
  scanned: boolean;
  settled: boolean;
}) {
  const isMatch = photo.match;
  const showMatch = settled && isMatch;
  return (
    <motion.div
      className="relative aspect-square overflow-hidden rounded-md border"
      animate={{
        borderColor: showMatch
          ? "var(--color-accent-2)"
          : scanned && !isMatch && settled
            ? "var(--color-border)"
            : "var(--color-border)",
        opacity: settled && !isMatch ? 0.45 : 1,
      }}
      transition={{ duration: 0.4 }}
      style={{
        boxShadow: showMatch ? "0 0 14px -3px var(--color-accent-2)" : "none",
      }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={photo.src}
        alt=""
        loading="lazy"
        className="h-full w-full object-cover"
        style={{
          filter: settled && !isMatch ? "grayscale(0.6)" : "none",
          transition: "filter 0.4s",
        }}
      />

      {/* detection boxes appear as scan passes. Only HER face (me) becomes a
          MATCH; other people in the photo stay neutral "detected" boxes. */}
      <AnimatePresence>
        {scanned &&
          photo.faces.map((f, i) => {
            // her face only turns "matched" once the search has settled
            const isMe = !!f.me && settled;
            const boxColor = isMe
              ? "var(--color-accent-2)"
              : "var(--color-accent)";
            return (
              <motion.div
                key={i}
                className="absolute"
                style={{
                  left: `${f.x * 100}%`,
                  top: `${f.y * 100}%`,
                  width: `${f.w * 100}%`,
                  height: `${f.h * 100}%`,
                }}
                initial={{ opacity: 0, scale: 1.25 }}
                animate={{
                  opacity: isMe ? 1 : settled ? 0.5 : 1,
                  scale: 1,
                }}
                transition={{ duration: 0.22, ease: "easeOut", delay: i * 0.04 }}
              >
                <div
                  className="absolute inset-0 rounded-[2px]"
                  style={{
                    border: `1.5px solid ${boxColor}`,
                    boxShadow: isMe ? "0 0 10px -2px var(--color-accent-2)" : "none",
                  }}
                />
                <span
                  className="absolute -top-3 left-0 whitespace-nowrap font-mono text-[7px] tracking-wide"
                  style={{ color: boxColor }}
                >
                  {isMe ? "MATCH" : `${(f.conf * 100).toFixed(0)}%`}
                </span>
              </motion.div>
            );
          })}
      </AnimatePresence>

      {/* match badge */}
      <AnimatePresence>
        {showMatch && (
          <motion.div
            className="absolute right-1 top-1 z-10 rounded bg-[var(--color-accent-2)] px-1.5 py-0.5 font-mono text-[8px] font-bold uppercase tracking-wide text-bg"
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
          >
            ✓ you
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
