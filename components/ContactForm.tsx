"use client";
import { useState } from "react";

export default function ContactForm() {
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [error, setError] = useState("");

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setState("sending");
    try {
      const res = await fetch("/api/contact", { method: "POST", body: JSON.stringify(Object.fromEntries(new FormData(form))) });
      if (!res.ok) throw new Error((await res.json()).error);
      form.reset();
      setState("sent");
    } catch (err) {
      setError(err instanceof Error && err.message ? err.message : "Message not sent. Please use LinkedIn.");
      setState("error");
    }
  }

  return (
    <form onSubmit={submit} className="panel grid gap-4">
      <label className="grid gap-1">Name<input name="name" autoComplete="name" required maxLength={120} className="field" /></label>
      <label className="grid gap-1">Email<input name="email" type="email" autoComplete="email" required maxLength={120} className="field" /></label>
      <label className="grid gap-1">Message<textarea name="message" required minLength={10} maxLength={3000} rows={4} className="field" /></label>
      <input name="company" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
      <button className="btn primary" disabled={state === "sending"}>{state === "sending" ? "Sending…" : "Send message"}</button>
      <p key={state} role="status" className={state === "sent" ? "ok" : state === "error" ? "bad" : undefined}>{state === "sent" ? "Message sent. Thank you." : state === "error" ? error : ""}</p>
    </form>
  );
}
