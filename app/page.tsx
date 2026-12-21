import Image from "next/image";
import WaitlistForm from "@/components/WaitlistForm";

/** Flip to true once Apple approves version 1.0. */
const LIVE = false;
const APP_STORE_URL = "https://apps.apple.com/gb/app/id6838013166";

const NAVY = "#0D1A33";
const GOLD = "#E0A93B";

function Star({ className = "", fill = GOLD, z = true }: { className?: string; fill?: string; z?: boolean }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 100 100" className={className}>
      <polygon
        points="50,2 64.1,16.1 83.9,16.1 83.9,35.9 98,50 83.9,64.1 83.9,83.9 64.1,83.9 50,98 35.9,83.9 16.1,83.9 16.1,64.1 2,50 16.1,35.9 16.1,16.1 35.9,16.1"
        fill={fill}
      />
      {z && <path d="M31 32 H70 L42 61 H70 V68 H30 L58 39 H31 Z" fill={NAVY} />}
    </svg>
  );
}

function AppleLogo() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor">
      <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
    </svg>
  );
}

function StoreButton({ dark = false }: { dark?: boolean }) {
  const cls = `inline-flex items-center gap-3 rounded-2xl px-6 py-4 text-[15px] font-semibold transition ${
    dark ? "bg-[#0D1A33] text-[#F5F7FB] hover:bg-[#16294F]" : "bg-[#F5F7FB] text-[#0D1A33] hover:bg-white"
  }`;
  return LIVE ? (
    <a href={APP_STORE_URL} className={cls}>
      <AppleLogo /> Download on the App Store
    </a>
  ) : (
    <span className={cls} aria-label="Coming soon on the App Store">
      <AppleLogo /> Coming soon on the App Store
    </span>
  );
}

const screens = [
  { src: "/appstore/1-ask.png", alt: "Ask your money anything: Zellij's AI assistant answering from your own spending" },
  { src: "/appstore/2-every-piece.png", alt: "Every piece, one place: net worth across your UK banks" },
  { src: "/appstore/3-forgot.png", alt: "Catch what you forgot: double charges and price rises flagged" },
  { src: "/appstore/4-net-worth.png", alt: "Cash, ISAs and pensions in one net worth" },
];

const features = [
  { title: "An assistant that knows your numbers", body: "Ask how your week went, what's due, or where your money went. Answers come from your own transactions, not generic tips." },
  { title: "Every UK bank in one place", body: "Connect your accounts through Plaid, an FCA-authorised open banking provider. Read-only, and Zellij never sees your bank login." },
  { title: "Subscriptions, caught", body: "Zellij finds your recurring payments, spots double charges and price rises, and reminds you before bills leave your account." },
  { title: "Budgets that nudge", body: "Set monthly budgets by category. Get a heads-up at 80% and when you go over, plus a daily view of where you stand." },
  { title: "Goals and net worth", body: "Save towards goals and follow your net worth over time, including ISAs, pensions and investments you add." },
  { title: "On your Home Screen", body: "Widgets for what's left to spend and goal progress, on the Home Screen and Lock Screen, with amounts hidden if you prefer." },
];

const plans = [
  { name: "Free", price: "£0", period: "forever", note: "Everything you need to start.", items: ["1 bank connection", "Up to 3 budgets", "10 assistant messages a day", "Bills, goals and subscription checks"], highlight: false },
  { name: "Pro Yearly", price: "£44.99", period: "per year", note: "7-day free trial. Best value.", items: ["Unlimited assistant", "Every bank, one view", "Unlimited budgets", "Everything in Free"], highlight: true },
  { name: "Pro Monthly", price: "£5.99", period: "per month", note: "Cancel any time.", items: ["Unlimited assistant", "Every bank, one view", "Unlimited budgets", "Everything in Free"], highlight: false },
];

const faqs = [
  { q: "Is my financial data secure?", a: "Bank connections use Plaid, an FCA-authorised open banking provider. Access is read-only, everything travels over HTTPS, and Zellij never sees or stores your bank login." },
  { q: "Which banks are supported?", a: "Most UK banks and building societies through open banking, including Barclays, HSBC, Lloyds, NatWest, Santander, Nationwide, Monzo and Starling." },
  { q: "What can the assistant do?", a: "Summarise your spending, explain where money went, list upcoming bills, and help with budgets and goals. It gives information, not regulated financial advice." },
  { q: "How do I cancel Pro?", a: "On your iPhone: Settings, your name, Subscriptions, Zellij. Pro stays active until the end of the period you've paid for." },
  { q: "How do I delete my account?", a: "In the app: Settings, Delete account. Your account and data are deleted, and bank connections are removed." },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-[#0D1A33] text-[#F5F7FB] [font-family:var(--font-sora),system-ui,sans-serif]">
      {/* Header */}
      <header className="sticky top-0 z-30 border-b border-white/10 bg-[#0D1A33]/85 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
          <a href="/" className="flex items-center gap-2.5">
            <Image src="/app-icon.png" alt="" width={32} height={32} className="rounded-lg" />
            <span className="text-lg font-bold tracking-tight">Zellij</span>
          </a>
          <nav className="hidden gap-8 text-sm text-[#B9C4DA] sm:flex">
            <a href="#features" className="hover:text-white">Features</a>
            <a href="#pricing" className="hover:text-white">Pricing</a>
            <a href="#faq" className="hover:text-white">FAQ</a>
          </nav>
          {!LIVE && (
            <a href="#waitlist" className="rounded-full bg-[#E0A93B] px-4 py-2 text-sm font-semibold text-[#0D1A33] hover:bg-[#EDBB55]">Join waitlist</a>
          )}
        </div>
      </header>

      <main>
        {/* Hero */}
        <section className="relative overflow-hidden">
          <div className="absolute inset-0 bg-[url(/mosaic-navy.svg)] bg-[length:78px_78px] bg-center" />
          <div className="absolute inset-0 bg-[radial-gradient(90%_70%_at_30%_40%,rgba(13,26,51,0.92)_30%,rgba(13,26,51,0.55)_70%,rgba(13,26,51,0.2))]" />
          <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 py-20 lg:grid-cols-[1.1fr_0.9fr] lg:py-28">
            <div>
              <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm font-semibold text-[#B9C4DA]">
                <Star className="h-5 w-5" /> AI money assistant for the UK
              </p>
              <h1 className="text-[clamp(2.6rem,6vw,4.6rem)] font-extrabold leading-[1.02] tracking-[-0.045em]">
                Ask your money{" "}
                <span className="mt-2 inline-block rounded-2xl bg-[#E0A93B] px-4 pb-1 text-[#0D1A33]">anything.</span>
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-[#B9C4DA]">
                Zellij connects your UK bank accounts and answers questions from your own spending, bills and budgets.
                Every piece of your money, finally in one place.
              </p>
              {LIVE ? (
                <div className="mt-9 flex flex-wrap items-center gap-4">
                  <StoreButton />
                  <a href="#pricing" className="text-sm font-semibold text-[#E0A93B] hover:underline">Free to start. See pricing</a>
                </div>
              ) : (
                <div id="waitlist" className="mt-9 scroll-mt-24">
                  <WaitlistForm source="hero" />
                </div>
              )}
            </div>
            <div className="relative mx-auto w-full max-w-[360px]">
              <div className="rounded-[52px] bg-[#05070D] p-2.5 shadow-[0_40px_90px_rgba(0,0,0,0.5)] ring-1 ring-white/10">
                <Image src="/appstore/1-home.png" alt="Zellij home screen with net worth and weekly summary" width={1320} height={2868} priority className="rounded-[44px]" />
              </div>
              <div className="absolute -left-6 top-24 hidden max-w-[260px] -rotate-3 rounded-2xl bg-white p-4 text-[#0D1A33] shadow-[0_24px_50px_rgba(0,0,0,0.35)] sm:block">
                <div className="flex gap-3">
                  <Star className="h-7 w-7 flex-none" />
                  <p className="text-sm leading-snug">Your last 7 days had a lot of Pret A Manger: 3 trips for £25.00. £373.97 spent in total.</p>
                </div>
              </div>
              <div className="absolute -right-4 bottom-28 hidden rotate-3 rounded-full bg-[#0D1A33] px-5 py-3 text-sm font-semibold shadow-[0_20px_40px_rgba(0,0,0,0.4)] ring-1 ring-white/15 sm:block">
                How was my week?
              </div>
            </div>
          </div>
        </section>

        {/* Screens */}
        <section className="bg-[#F1EADB] py-20 text-[#0D1A33]">
          <div className="mx-auto max-w-6xl px-5">
            <h2 className="text-[clamp(2rem,4vw,3rem)] font-extrabold tracking-[-0.04em]">The last piece of your money puzzle.</h2>
            <p className="mt-3 max-w-2xl text-lg text-[#4A5468]">One app for your accounts, bills, budgets, goals and investments, with an assistant that ties them together.</p>
          </div>
          <div className="mt-10 flex snap-x gap-5 overflow-x-auto px-5 pb-4 lg:mx-auto lg:max-w-6xl lg:justify-between lg:overflow-visible">
            {screens.map((s) => (
              <Image key={s.src} src={s.src} alt={s.alt} width={1320} height={2868} className="w-[230px] flex-none snap-start rounded-[26px] shadow-[0_20px_40px_rgba(13,26,51,0.18)] lg:w-[23.5%]" />
            ))}
          </div>
        </section>

        {/* Features */}
        <section id="features" className="mx-auto max-w-6xl px-5 py-24">
          <h2 className="text-[clamp(2rem,4vw,3rem)] font-extrabold tracking-[-0.04em]">Built for how money actually works.</h2>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((f) => (
              <div key={f.title} className="rounded-3xl border border-white/10 bg-[#16294F] p-7">
                <Star className="h-8 w-8" fill={GOLD} z={false} />
                <h3 className="mt-5 text-lg font-bold">{f.title}</h3>
                <p className="mt-2 leading-relaxed text-[#B9C4DA]">{f.body}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Pricing */}
        <section id="pricing" className="relative overflow-hidden py-24">
          <div className="absolute inset-0 bg-[url(/mosaic-navy.svg)] bg-[length:78px_78px] opacity-60" />
          <div className="relative mx-auto max-w-6xl px-5">
            <h2 className="text-[clamp(2rem,4vw,3rem)] font-extrabold tracking-[-0.04em]">Free to start. Pro when it earns it.</h2>
            <div className="mt-12 grid gap-5 lg:grid-cols-3">
              {plans.map((p) => (
                <div key={p.name} className={`rounded-3xl p-8 ${p.highlight ? "bg-[#E0A93B] text-[#0D1A33]" : "border border-white/10 bg-[#0D1A33]"}`}>
                  <p className="text-sm font-bold uppercase tracking-[0.14em]">{p.name}</p>
                  <p className="mt-4 text-5xl font-extrabold tracking-[-0.04em]">{p.price}<span className="ml-2 text-base font-semibold opacity-70">{p.period}</span></p>
                  <p className={`mt-2 ${p.highlight ? "text-[#3A2A08]" : "text-[#B9C4DA]"}`}>{p.note}</p>
                  <ul className="mt-6 space-y-3">
                    {p.items.map((i) => (
                      <li key={i} className="flex items-center gap-3">
                        <Star className="h-4 w-4 flex-none" fill={p.highlight ? NAVY : GOLD} z={false} /> {i}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <p className="mt-6 text-sm text-[#B9C4DA]">Pro renews automatically unless cancelled at least 24 hours before the end of the period. Payment is taken by Apple.</p>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="mx-auto max-w-3xl px-5 py-24">
          <h2 className="text-[clamp(2rem,4vw,3rem)] font-extrabold tracking-[-0.04em]">Questions, answered.</h2>
          <div className="mt-10 divide-y divide-white/10 border-y border-white/10">
            {faqs.map((f) => (
              <details key={f.q} className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-semibold">
                  {f.q}
                  <span aria-hidden="true" className="text-2xl text-[#E0A93B] transition group-open:rotate-45">+</span>
                </summary>
                <p className="mt-3 leading-relaxed text-[#B9C4DA]">{f.a}</p>
              </details>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="bg-[#E0A93B] text-[#0D1A33]">
          <div className="mx-auto flex max-w-6xl flex-col items-start gap-8 px-5 py-20 md:flex-row md:items-center md:justify-between">
            <div className="flex items-center gap-5">
              <Star className="h-16 w-16 flex-none" fill={NAVY} z={false} />
              <h2 className="text-[clamp(1.8rem,3.5vw,2.6rem)] font-extrabold leading-tight tracking-[-0.04em]">Put the last piece in place.</h2>
            </div>
            {LIVE ? <StoreButton dark /> : <WaitlistForm dark source="footer-cta" />}
          </div>
        </section>
      </main>

      <footer className="border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 text-sm text-[#B9C4DA] md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-2.5">
            <Image src="/app-icon.png" alt="" width={24} height={24} className="rounded-md" />
            <span>© 2026 Zellij. Information, not regulated financial advice.</span>
          </div>
          <nav className="flex flex-wrap gap-6">
            <a href="/privacy-policy.html" className="hover:text-white">Privacy</a>
            <a href="/terms.html" className="hover:text-white">Terms</a>
            <a href="/support.html" className="hover:text-white">Support</a>
            <a href="mailto:karimbakkali15@gmail.com" className="hover:text-white">Contact</a>
          </nav>
        </div>
      </footer>
    </div>
  );
}
