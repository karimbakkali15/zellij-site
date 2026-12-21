"use client";

import { useState } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";

const screens = [
  { id: "home", label: "Home", src: "/screenshots/home.png" },
  { id: "savings", label: "Savings", src: "/screenshots/savings.png" },
  { id: "ai", label: "Assistant", src: "/screenshots/ai-chat.png" },
  { id: "analytics", label: "Analytics", src: "/screenshots/analytics.png" },
  { id: "insights", label: "Score", src: "/screenshots/insights.png" },
  { id: "future", label: "What-if", src: "/screenshots/financial-future.png" },
  { id: "accounts", label: "Accounts", src: "/screenshots/accounts.png" },
];

function PhoneFrame({ src, alt }: { src: string; alt: string }) {
  return (
    <div className="relative mx-auto shrink-0" style={{ width: 270, height: 555 }}>
      <div className="absolute inset-0 rounded-[40px] border-[3px] border-white/10 bg-black shadow-2xl shadow-black/60 ring-1 ring-white/[0.05] overflow-hidden">
        <Image src={src} alt={`Zellij — ${alt}`} fill className="object-cover object-top" sizes="270px" priority />
      </div>
    </div>
  );
}

export function Screenshots() {
  const [active, setActive] = useState(0);

  return (
    <section id="screenshots" className="py-24 px-4 sm:px-6 lg:px-8 bg-card/40 border-y border-white/[0.04] overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold tracking-tight text-foreground mb-4 text-balance">
            See it in action
          </h2>
          <p className="font-sans text-lg text-muted-foreground max-w-2xl mx-auto text-pretty leading-relaxed">
            A refined dark interface — the same <span className="text-[#e0c78c] font-medium">premium</span> language as
            the app.
          </p>
        </div>

        <div className="flex justify-center gap-2 mb-12 flex-wrap">
          {screens.map((s, i) => (
            <button
              key={s.id}
              onClick={() => setActive(i)}
              className={cn(
                "font-sans px-4 py-2 rounded-full text-sm font-medium transition-all",
                active === i
                  ? "bg-[#3373fa] text-white shadow-lg shadow-[#3373fa]/25 ring-1 ring-[#e0c78c]/35"
                  : "bg-secondary text-muted-foreground hover:text-foreground border border-white/[0.06]"
              )}
            >
              {s.label}
            </button>
          ))}
        </div>

        <div className="flex items-center justify-center gap-6 md:gap-10">
          <div className="hidden md:block opacity-40 scale-90 transition-all duration-500">
            <PhoneFrame
              src={screens[(active - 1 + screens.length) % screens.length].src}
              alt={screens[(active - 1 + screens.length) % screens.length].label}
            />
          </div>

          <div className="transition-all duration-500 scale-100">
            <PhoneFrame src={screens[active].src} alt={screens[active].label} />
            <p className="font-sans text-center text-sm text-muted-foreground mt-6 font-medium">
              <span className="text-[#e0c78c]/90">{screens[active].label}</span>
            </p>
          </div>

          <div className="hidden md:block opacity-40 scale-90 transition-all duration-500">
            <PhoneFrame src={screens[(active + 1) % screens.length].src} alt={screens[(active + 1) % screens.length].label} />
          </div>
        </div>
      </div>
    </section>
  );
}
