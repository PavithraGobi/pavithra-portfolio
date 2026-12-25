"use client";
import { useEffect, useState } from "react";
import { motion, MotionConfig } from "framer-motion";

const links = [["signal", "Home"], ["work", "Work"], ["experience", "Trace"], ["skills", "Stack"], ["contact", "Contact"]];

export default function Nav({ name, hasResume }: { name: string; hasResume: boolean }) {
  const [active, setActive] = useState("");
  useEffect(() => {
    const seen = new IntersectionObserver((all) => all.forEach((e) => e.isIntersecting && setActive(e.target.id)), { rootMargin: "-40% 0px -55% 0px" });
    document.querySelectorAll("main section[id]").forEach((s) => seen.observe(s));
    return () => seen.disconnect();
  }, []);
  return (
    <MotionConfig reducedMotion="user">
      <header className="nav">
        <nav className="wrap flex flex-wrap items-center gap-x-2 gap-y-2 py-3">
          <a href="#main" className="mr-auto font-bold">{name}</a>
          {links.map(([id, label]) => (
            <a key={id} href={`#${id}`} className="navlink" aria-current={active === id ? "true" : undefined}>
              {active === id && <motion.span layoutId="pill" className="pill" />}
              <span className="relative">{label}</span>
            </a>
          ))}
          {hasResume && <a href="/resume.pdf" download className="btn" data-magnetic>Resume</a>}
        </nav>
        {active && <span key={active} aria-hidden className="wipe" />}
      </header>
    </MotionConfig>
  );
}
