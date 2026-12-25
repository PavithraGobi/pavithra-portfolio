"use client";
import { useEffect, useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";

export default function Fx() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  const orb = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = orb.current;
    if (!el) return;
    const seen = new IntersectionObserver(([e]) => el.classList.toggle("paused", !e.isIntersecting));
    seen.observe(el);
    if (!matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)").matches)
      return () => seen.disconnect();
    let last: HTMLElement | null = null;
    const reset = () => { if (last) { last.style.transform = ""; last.style.translate = ""; last = null; } };
    const move = (e: PointerEvent) => {
      el.style.translate = `${(e.clientX / innerWidth - 0.5) * 30}px ${(e.clientY / innerHeight - 0.5) * 30}px`;
      const t = (e.target as Element).closest<HTMLElement>("[data-tilt],[data-magnetic]");
      if (t !== last) reset();
      if (!t) return;
      last = t;
      const r = t.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      if (t.hasAttribute("data-magnetic")) t.style.translate = `${x * 10}px ${y * 8}px`;
      else {
        t.style.transform = `perspective(900px) rotateX(${-y * 4}deg) rotateY(${x * 4}deg)`;
        t.style.setProperty("--x", `${(x + 0.5) * 100}%`);
        t.style.setProperty("--y", `${(y + 0.5) * 100}%`);
      }
    };
    addEventListener("pointermove", move);
    return () => { removeEventListener("pointermove", move); seen.disconnect(); reset(); };
  }, []);

  return (
    <>
      <motion.div aria-hidden className="progress" style={{ scaleX }} />
      <div ref={orb} aria-hidden className="orb" />
    </>
  );
}
