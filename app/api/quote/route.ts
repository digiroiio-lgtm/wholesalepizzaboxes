import { NextResponse } from "next/server";
import { parseRequest } from "@/lib/request";

/** Emails the request through Resend. Never reports success unless Resend accepted it. */
export async function POST(req: Request) {
  const raw = await req.text();
  if (raw.length > 20_000) return NextResponse.json({ error: "The request is too long." }, { status: 413 });
  let body: unknown;
  try { body = JSON.parse(raw); } catch { body = null; }
  const request = parseRequest(body);
  if ("spam" in request) return NextResponse.json({ ok: true });
  if ("error" in request) return NextResponse.json({ error: request.error }, { status: 400 });

  const { RESEND_API_KEY, QUOTE_TO_EMAIL, QUOTE_FROM_EMAIL } = process.env;
  if (!RESEND_API_KEY || !QUOTE_TO_EMAIL || !QUOTE_FROM_EMAIL) {
    console.error("Request form: RESEND_API_KEY, QUOTE_TO_EMAIL and QUOTE_FROM_EMAIL must be set");
    return NextResponse.json({ error: "The form is not available right now." }, { status: 503 });
  }
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${RESEND_API_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({ from: QUOTE_FROM_EMAIL, to: QUOTE_TO_EMAIL.split(",").map((s) => s.trim()), reply_to: request.email, subject: request.subject, text: request.text }),
      signal: AbortSignal.timeout(10_000),
    });
    if (res.ok) return NextResponse.json({ ok: true });
    console.error("Request form: Resend answered", res.status);
  } catch (e) {
    console.error("Request form: sending failed", e instanceof Error ? e.name : "unknown");
  }
  return NextResponse.json({ error: "Your request was not sent." }, { status: 502 });
}
