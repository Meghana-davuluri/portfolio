"use client";

import { motion } from "motion/react";
import { useEffect, useRef, useState } from "react";

/**
 * Live-simulation of ApexLot: cars in a scene get plate-recognition boxes
 * locked on; the plate string resolves character-by-character; then a
 * cross-event match alert fires for a known plate. Loops forever.
 */

type Car = {
  // body rect in % of canvas
  x: number;
  y: number;
  w: number;
  h: number;
  hue: number;
  // plate rect relative to the car body (0..1)
  px: number;
  py: number;
  pw: number;
  ph: number;
  plate: string;
  alert?: boolean; // cross-event match
};

const CARS: Car[] = [
  { x: 6, y: 20, w: 40, h: 34, hue: 220, px: 0.3, py: 0.78, pw: 0.4, ph: 0.16, plate: "FL · 8AX2K" },
  { x: 54, y: 14, w: 38, h: 30, hue: 4, px: 0.32, py: 0.8, pw: 0.38, ph: 0.15, plate: "FL · 7QH9P", alert: true },
  { x: 30, y: 58, w: 44, h: 36, hue: 150, px: 0.3, py: 0.8, pw: 0.4, ph: 0.15, plate: "GA · RTX44" },
];

const CYCLE = 6000;

export function ApexLotSim() {
  const [t, setT] = useState(0);
  const raf = useRef<number | null>(null);
  const start = useRef<number | null>(null);

  useEffect(() => {
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reduce) {
      setT(1);
      return;
    }
    const loop = (now: number) => {
      if (start.current === null) start.current = now;
      const elapsed = (now - start.current) % CYCLE;
      setT(elapsed / CYCLE);
      raf.current = requestAnimationFrame(loop);
    };
    raf.current = requestAnimationFrame(loop);
    return () => {
      if (raf.current) cancelAnimationFrame(raf.current);
    };
  }, []);

  // each car locks in sequence over the first 60% of the cycle
  const alertOn = t > 0.78;

  return (
    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-border bg-bg-elevated">
      {/* asphalt gradient */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(120% 80% at 50% 120%, var(--color-bg-overlay), var(--color-bg-elevated))",
        }}
      />

      <div className="absolute inset-x-0 top-0 z-20 flex items-center justify-between px-4 py-3 font-mono text-[10px] uppercase tracking-[0.18em] text-fg-subtle">
        <span className="flex items-center gap-2">
          <span
            className="size-1.5 rounded-full bg-[var(--color-accent)]"
            style={{ animation: "pulse-soft 1.4s ease-in-out infinite" }}
          />
          ApexLot · plate recognition
        </span>
        <span className="text-fg-muted">car event · live feed</span>
      </div>

      {CARS.map((car, i) => {
        // stagger: car i locks at i*0.18 .. i*0.18+0.3
        const localStart = i * 0.18;
        const lockP = clamp((t - localStart) / 0.3, 0, 1);
        const detected = lockP > 0.05;
        return (
          <div
            key={i}
            className="absolute"
            style={{
              left: `${car.x}%`,
              top: `${car.y}%`,
              width: `${car.w}%`,
              height: `${car.h}%`,
            }}
          >
            {/* car body (stylized) */}
            <div
              className="absolute inset-0 rounded-lg"
              style={{
                background: `linear-gradient(160deg, hsl(${car.hue} 45% 26%), hsl(${car.hue} 40% 14%))`,
                boxShadow: "inset 0 -6px 14px rgba(0,0,0,0.5)",
              }}
            />
            <div
              className="absolute rounded-md bg-black/30"
              style={{ left: "16%", top: "14%", width: "68%", height: "34%" }}
            />
            {/* wheels */}
            <span className="absolute bottom-[-6%] left-[14%] size-[18%] rounded-full bg-black/70" />
            <span className="absolute bottom-[-6%] right-[14%] size-[18%] rounded-full bg-black/70" />

            {/* plate detection box */}
            <PlateBox car={car} lockP={lockP} detected={detected} />
          </div>
        );
      })}

      {/* cross-event match alert */}
      <motion.div
        className="absolute inset-x-4 bottom-4 z-20 flex items-center gap-3 rounded-xl border bg-bg/85 p-3 backdrop-blur md:inset-x-5 md:bottom-5 md:p-4"
        animate={{
          borderColor: alertOn
            ? "color-mix(in oklab, var(--color-accent-3) 55%, var(--color-border))"
            : "var(--color-border)",
        }}
      >
        <span
          className="size-2 shrink-0 rounded-full"
          style={{
            background: alertOn ? "var(--color-accent-3)" : "var(--color-accent)",
            boxShadow: alertOn
              ? "0 0 10px 1px var(--color-accent-3)"
              : "0 0 10px 1px var(--color-accent)",
          }}
        />
        <span className="font-mono text-[11px] text-fg-muted">
          {alertOn ? (
            <>
              <span className="text-[var(--color-accent-3)]">alert</span> · plate
              FL·7QH9P also seen at 2 prior events
            </>
          ) : (
            "search any event by plate → cross-event alerts & galleries"
          )}
        </span>
      </motion.div>
    </div>
  );
}

function PlateBox({
  car,
  lockP,
  detected,
}: {
  car: Car;
  lockP: number;
  detected: boolean;
}) {
  const color = car.alert && lockP > 0.95 ? "var(--color-accent-3)" : "var(--color-accent)";
  // resolve plate text char by char as lockP goes 0.4 -> 1
  const reveal = clamp((lockP - 0.4) / 0.6, 0, 1);
  const chars = Math.round(reveal * car.plate.length);
  const shown = car.plate.slice(0, chars);
  const scrambled = car.plate
    .slice(chars)
    .replace(/[A-Z0-9]/g, () => SCRAMBLE[Math.floor(reveal * 7 + chars) % SCRAMBLE.length]);

  return (
    <motion.div
      className="absolute"
      style={{
        left: `${car.px * 100}%`,
        top: `${car.py * 100}%`,
        width: `${car.pw * 100}%`,
        height: `${car.ph * 100}%`,
      }}
      initial={false}
      animate={{ opacity: detected ? 1 : 0, scale: detected ? 1 : 1.3 }}
      transition={{ duration: 0.2, ease: "easeOut" }}
    >
      <div
        className="absolute inset-0 rounded-[2px]"
        style={{
          border: `1.5px solid ${color}`,
          boxShadow: lockP > 0.95 ? `0 0 12px -2px ${color}` : "none",
        }}
      />
      {["left-0 top-0", "right-0 top-0", "left-0 bottom-0", "right-0 bottom-0"].map(
        (c, i) => (
          <span
            key={i}
            className={`absolute size-1.5 ${c}`}
            style={{ background: color }}
          />
        ),
      )}
      <span
        className="absolute -top-[1.05rem] left-0 whitespace-nowrap font-mono text-[8px] tracking-[0.12em]"
        style={{ color }}
      >
        {shown}
        <span className="text-fg-subtle">{scrambled}</span>
      </span>
    </motion.div>
  );
}

const SCRAMBLE = "ABCDEFGHJKLMNPQRSTUVWXYZ0123456789".split("");

function clamp(v: number, lo: number, hi: number) {
  return Math.min(hi, Math.max(lo, v));
}
