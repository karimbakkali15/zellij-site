import { NextResponse } from "next/server";
import { sendWelcome } from "./welcome";

// Public anon key (the same one shipped in the iOS app). It can only call join_waitlist.
const SUPABASE_URL = "https://vcskhfefpznwsvmolcze.supabase.co";
const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InZjc2toZmVmcHpud3N2bW9sY3plIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Njc2MTU1ODMsImV4cCI6MjA4MzE5MTU4M30.QmHk5cPO4MLSC5e9sH9lBtmiDbYlD7EhECAISGAXRS4";

const EMAIL = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
const hits = new Map<string, number[]>();

export async function POST(req: Request) {
  let body: { email?: unknown; company?: unknown; source?: unknown };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Bad request" }, { status: 400 });
  }

  // Honeypot: real people never fill this field.
  if (typeof body.company === "string" && body.company.length > 0) {
    return NextResponse.json({ ok: true });
  }

  const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
  if (!EMAIL.test(email) || email.length > 254) {
    return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
  }

  // Light per-IP limit: 5 sign-ups a minute per server instance.
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 60_000);
  if (recent.length >= 5) {
    return NextResponse.json({ error: "Too many tries. Please wait a minute." }, { status: 429 });
  }
  hits.set(ip, [...recent, now]);

  const source = typeof body.source === "string" ? body.source.slice(0, 40) : "website";
  const res = await fetch(`${SUPABASE_URL}/rest/v1/rpc/join_waitlist`, {
    method: "POST",
    headers: {
      apikey: SUPABASE_ANON_KEY,
      Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ p_email: email, p_source: source }),
  });

  if (!res.ok) {
    return NextResponse.json({ error: "Something went wrong. Please try again." }, { status: 500 });
  }
  const added = (await res.json()) === true;
  if (added) await sendWelcome(email);
  return NextResponse.json({ ok: true, alreadyJoined: !added });
}
