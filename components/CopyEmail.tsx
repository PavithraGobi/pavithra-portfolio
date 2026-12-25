"use client";
import { useEffect, useState } from "react";

export default function CopyEmail({ email }: { email: string }) {
  const [done, setDone] = useState(false);
  useEffect(() => {
    if (!done) return;
    const t = setTimeout(() => setDone(false), 2500);
    return () => clearTimeout(t);
  }, [done]);
  return (
    <>
    <button type="button" className="btn" onClick={() => navigator.clipboard.writeText(email).then(() => setDone(true))}>
      Copy
    </button>
    <span role="status" className={done ? "toast" : "sr-only"}>{done ? "Email copied" : ""}</span>
    </>
  );
}
