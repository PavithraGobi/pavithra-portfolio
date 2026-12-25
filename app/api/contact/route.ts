// Best-effort limit: memory resets between serverless instances.
const hits = new Map<string, number[]>();
const fail = (error: string, status: number) => Response.json({ error }, { status });

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0] ?? "local";
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 600_000);
  if (recent.length >= 3) return fail("Too many messages. Try again in 10 minutes.", 429);
  hits.set(ip, [...recent, now]);

  const body = await req.json().catch(() => null);
  if (!body) return fail("Invalid request.", 400);
  if (body.company) return Response.json({ ok: true }); // honeypot
  const get = (k: string) => (typeof body[k] === "string" ? body[k].trim() : "");
  const [name, email, message] = ["name", "email", "message"].map(get);
  if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || message.length < 10 ||
      message.length > 3000 || name.length > 120)
    return fail("Check all fields. The message needs at least 10 characters.", 400);

  const { RESEND_API_KEY, CONTACT_TO_EMAIL, CONTACT_FROM_EMAIL } = process.env;
  if (!RESEND_API_KEY || !CONTACT_TO_EMAIL || !CONTACT_FROM_EMAIL)
    return fail("The form is not set up yet. Please use LinkedIn.", 503);

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${RESEND_API_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({ from: CONTACT_FROM_EMAIL, to: CONTACT_TO_EMAIL, reply_to: email,
        subject: `Portfolio message from ${name}`, text: `${name} <${email}>\n\n${message}` }),
    });
    if (res.ok) return Response.json({ ok: true });
  } catch {}
  return fail("Message not sent. Please use LinkedIn.", 502);
}
