"use client";
import { useRef } from "react";

export default function CaseStudy({ name, children }: { name: string; children: React.ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null);
  const start = useRef(0);

  function open(e: React.MouseEvent<HTMLButtonElement>) {
    const box = ref.current;
    const card = e.currentTarget.closest("article");
    if (!box) return;
    box.showModal();
    if (!card || matchMedia("(prefers-reduced-motion: reduce), (max-width: 40rem)").matches) return;
    const a = card.getBoundingClientRect();
    const b = box.getBoundingClientRect();
    box.animate(
      [{ transformOrigin: "top left", transform: `translate(${a.left - b.left}px, ${a.top - b.top}px) scale(${a.width / b.width}, ${a.height / b.height})`, opacity: 0.3 },
       { transformOrigin: "top left", transform: "none", opacity: 1 }],
      { duration: 500, easing: "cubic-bezier(0.22, 1, 0.36, 1)" },
    );
  }

  return (
    <>
      <button type="button" className="btn" onClick={open}>Read case study<span className="sr-only"> for {name}</span></button>
      <dialog ref={ref} data-lenis-prevent aria-label={`${name} case study`} className="sheet" onClick={(e) => e.target === ref.current && ref.current.close()}>
        <div
          aria-hidden
          className="handle"
          onPointerDown={(e) => { start.current = e.clientY; e.currentTarget.setPointerCapture(e.pointerId); }}
          onPointerMove={(e) => { if (e.currentTarget.hasPointerCapture(e.pointerId) && ref.current) ref.current.style.translate = `0 ${Math.max(0, e.clientY - start.current)}px`; }}
          onPointerUp={(e) => { if (e.clientY - start.current > 100) ref.current?.close(); if (ref.current) ref.current.style.translate = ""; }}
          onPointerCancel={() => { if (ref.current) ref.current.style.translate = ""; }}
        />
        <div className="p-6">
          <button type="button" className="btn float-right z-10" style={{ animation: "none" }} onClick={() => ref.current?.close()}>Close</button>
          <h3>{name}</h3>
          {children}
        </div>
      </dialog>
    </>
  );
}
