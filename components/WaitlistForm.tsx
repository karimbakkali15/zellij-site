"use client";

import { useState } from "react";

type State = "idle" | "loading" | "done" | "error";

export default function WaitlistForm({ dark = false, source = "website" }: { dark?: boolean; source?: string }) {
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [state, setState] = useState<State>("idle");
  const [message, setMessage] = useState("");

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setState("loading");
    setMessage("");
    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, company, source }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Something went wrong.");
      setState("done");
      setMessage(data.alreadyJoined ? "You're already on the list. We'll email you at launch." : "You're on the list. We'll email you the day Zellij launches.");
    } catch (err) {
      setState("error");
      setMessage(err instanceof Error ? err.message : "Something went wrong.");
    }
  }

  const field = dark
    ? "bg-white text-[#0D1A33] placeholder:text-[#7A8399] ring-1 ring-[#0D1A33]/15 focus:ring-2 focus:ring-[#0D1A33]"
    : "bg-white/10 text-white placeholder:text-[#8E9AB5] ring-1 ring-white/20 focus:ring-2 focus:ring-[#E0A93B]";
  const button = dark ? "bg-[#0D1A33] text-[#F5F7FB] hover:bg-[#16294F]" : "bg-[#E0A93B] text-[#0D1A33] hover:bg-[#EDBB55]";
  const note = dark ? "text-[#0D1A33]/75" : "text-[#B9C4DA]";

  if (state === "done") {
    return (
      <p role="status" className={`max-w-md rounded-2xl px-5 py-4 text-[15px] font-semibold ${dark ? "bg-[#0D1A33] text-[#F5F7FB]" : "bg-white/10 text-white ring-1 ring-white/20"}`}>
        ✓ {message}
      </p>
    );
  }

  return (
    <form onSubmit={submit} className="w-full max-w-md" noValidate>
      <div className="flex flex-col gap-3 sm:flex-row">
        <label htmlFor={`wl-${source}`} className="sr-only">Email address</label>
        <input
          id={`wl-${source}`}
          type="email"
          required
          autoComplete="email"
          inputMode="email"
          placeholder="you@example.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className={`min-w-0 flex-1 rounded-2xl px-5 py-4 text-[15px] outline-none transition ${field}`}
        />
        <input
          type="text"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          value={company}
          onChange={(e) => setCompany(e.target.value)}
          className="hidden"
          name="company"
        />
        <button
          type="submit"
          disabled={state === "loading"}
          className={`rounded-2xl px-6 py-4 text-[15px] font-semibold transition disabled:opacity-60 ${button}`}
        >
          {state === "loading" ? "Joining…" : "Join the waitlist"}
        </button>
      </div>
      <p className={`mt-3 text-sm ${state === "error" ? (dark ? "font-semibold text-[#7A1C1C]" : "font-semibold text-[#FF9C8A]") : note}`} aria-live="polite">
        {state === "error" ? message : "Be first to know when Zellij lands on the App Store. No spam, one email at launch."}
      </p>
    </form>
  );
}
