"use client";

import { motion, useInView } from "motion/react";
import { useEffect, useRef, useState } from "react";

/** Fades + lifts children into view on scroll. */
export function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  // Safety net: if the IntersectionObserver never fires (headless, odd layout,
  // JS hiccup), force-reveal shortly after mount so content is never stuck hidden.
  const [forced, setForced] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setForced(true), 350 + delay * 1000);
    return () => clearTimeout(t);
  }, [delay]);
  const show = inView || forced;
  return (
    <motion.div
      ref={ref}
      className={className}
      initial={{ opacity: 0, y: 22 }}
      animate={show ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

/** Hero headline that cycles through phrases with a typewriter caret. */
export function RotatingText({ phrases }: { phrases: string[] }) {
  const [i, setI] = useState(0);
  const [shown, setShown] = useState("");
  const [phase, setPhase] = useState<"typing" | "holding" | "deleting">(
    "typing",
  );

  useEffect(() => {
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reduce) {
      setShown(phrases[0]);
      return;
    }
    const full = phrases[i];
    let timeout: ReturnType<typeof setTimeout>;
    if (phase === "typing") {
      if (shown.length < full.length) {
        timeout = setTimeout(() => setShown(full.slice(0, shown.length + 1)), 55);
      } else {
        timeout = setTimeout(() => setPhase("holding"), 1600);
      }
    } else if (phase === "holding") {
      timeout = setTimeout(() => setPhase("deleting"), 200);
    } else {
      if (shown.length > 0) {
        timeout = setTimeout(() => setShown(full.slice(0, shown.length - 1)), 28);
      } else {
        setPhase("typing");
        setI((p) => (p + 1) % phrases.length);
      }
    }
    return () => clearTimeout(timeout);
  }, [shown, phase, i, phrases]);

  return (
    <span className="caret text-accent">{shown}</span>
  );
}

/** Counts up to a numeric value when scrolled into view. */
export function CountUp({
  value,
  className,
}: {
  value: number;
  className?: string;
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const [n, setN] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reduce) {
      setN(value);
      return;
    }
    let raf: number;
    const startVal = 0;
    const dur = 900;
    let t0: number | null = null;
    const tick = (ts: number) => {
      if (t0 === null) t0 = ts;
      const p = Math.min((ts - t0) / dur, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setN(Math.round(startVal + (value - startVal) * eased));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, value]);

  return (
    <span ref={ref} className={className}>
      {n}
    </span>
  );
}
