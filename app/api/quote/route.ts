import { NextResponse } from "next/server";

const required = ["product", "supply", "sizes", "quantity", "destination", "name", "company", "email", "role"] as const;
const optional = ["phone", "problem", "currentPrice", "message"] as const;

/** Emails the request through Resend. Never reports success unless Resend accepted it. */
export async function POST(req: Request) {
  const raw = await req.text();
  if (raw.length > 20_000) return NextResponse.json({ error: "The request is too long." }, { status: 413 });
  let body: unknown;
  try { body = JSON.parse(raw); } catch { body = null; }
  if (!body || typeof body !== "object") return NextResponse.json({ error: "The form could not be read." }, { status: 400 });

  const get = (k: string) => { const v = (body as Record<string, unknown>)[k]; return typeof v === "string" ? v.trim().slice(0, 3000) : ""; };
  if (get("website")) return NextResponse.json({ ok: true }); // honeypot
  const missing = required.filter((k) => !get(k));
  if (missing.length) return NextResponse.json({ error: `Please fill in: ${missing.join(", ")}.` }, { status: 400 });
  if (!/^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]+$/.test(get("email"))) return NextResponse.json({ error: "Please check the email address." }, { status: 400 });

  const { RESEND_API_KEY, QUOTE_TO_EMAIL, QUOTE_FROM_EMAIL } = process.env;
  if (!RESEND_API_KEY || !QUOTE_TO_EMAIL || !QUOTE_FROM_EMAIL) {
    console.error("Quote form: RESEND_API_KEY, QUOTE_TO_EMAIL and QUOTE_FROM_EMAIL must be set");
    return NextResponse.json({ error: "The form is not available right now." }, { status: 503 });
  }
  const text = [...required, ...optional].map((k) => `${k}: ${get(k) || "-"}`).join("\n");
  const subject = `Quote request: ${get("company")}, ${get("product")}, ${get("quantity")}`.replace(/[\r\n]+/g, " ").slice(0, 180);
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${RESEND_API_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({ from: QUOTE_FROM_EMAIL, to: QUOTE_TO_EMAIL.split(",").map((s) => s.trim()), reply_to: get("email"), subject, text }),
      signal: AbortSignal.timeout(10_000),
    });
    if (res.ok) return NextResponse.json({ ok: true });
    console.error("Quote form: Resend answered", res.status);
  } catch (e) {
    console.error("Quote form: sending failed", e instanceof Error ? e.name : "unknown");
  }
  return NextResponse.json({ error: "Your request was not sent." }, { status: 502 });
}
