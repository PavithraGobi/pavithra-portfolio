"use client";
import { useEffect } from "react";
import Lenis from "lenis";

export default function Extras() {
  useEffect(() => {
    const seen = new IntersectionObserver((all) => all.forEach((e) => e.target.classList.toggle("paused", !e.isIntersecting)));
    document.querySelectorAll(".marquee, .wave, figure.panel").forEach((el) => seen.observe(el));
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return () => seen.disconnect();

    const lenis = matchMedia("(pointer: fine)").matches ? new Lenis({ autoRaf: true, anchors: { offset: -96 } }) : null;
    const ripple = (e: PointerEvent) => {
      const btn = (e.target as Element).closest<HTMLElement>(".btn");
      if (!btn) return;
      const r = btn.getBoundingClientRect();
      const dot = document.createElement("span");
      dot.className = "ripple";
      dot.style.left = `${e.clientX - r.left}px`;
      dot.style.top = `${e.clientY - r.top}px`;
      btn.appendChild(dot);
      setTimeout(() => dot.remove(), 500);
    };
    addEventListener("pointerdown", ripple);
    return () => { seen.disconnect(); lenis?.destroy(); removeEventListener("pointerdown", ripple); };
  }, []);
  return <div aria-hidden className="grain" />;
}
