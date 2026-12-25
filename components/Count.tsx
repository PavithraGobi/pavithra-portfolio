"use client";
import { useEffect, useRef } from "react";
import { animate, useInView, useReducedMotion } from "framer-motion";

export default function Count({ to, decimals = 0 }: { to: number; decimals?: number }) {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true });
  const reduced = useReducedMotion();
  useEffect(() => {
    if (!inView || reduced) return;
    const run = animate(0, to, { duration: 1.4, onUpdate: (v) => { if (ref.current) ref.current.textContent = v.toFixed(decimals); } });
    return () => run.stop();
  }, [inView, reduced, to, decimals]);
  return <strong ref={ref}>{to.toFixed(decimals)}</strong>;
}
