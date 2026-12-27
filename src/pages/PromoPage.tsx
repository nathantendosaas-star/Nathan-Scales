import { FormEvent, useEffect, useState } from "react";
import { ArrowUpRight, Check, Mail, ShieldCheck, TicketCheck } from "lucide-react";

type Claim = { ok: boolean; campaign: string; status: string; verifiedAt: string };

export default function PromoPage() {
  const [fullName, setFullName] = useState("");
  const [businessName, setBusinessName] = useState("");
  const [email, setEmail] = useState("");
  const [intent, setIntent] = useState("");
  const [otp, setOtp] = useState("");
  const [promoCode, setPromoCode] = useState("");
  const [busy, setBusy] = useState(false);
  const [sent, setSent] = useState(false);
  const [claim, setClaim] = useState<Claim | null>(null);
  const [error, setError] = useState("");
  const [website, setWebsite] = useState("");

  useEffect(() => {
    document.title = "Christmas Offer | Nathan Scales Marketing";
    let robots = document.querySelector('meta[name="robots"]');
    if (!robots) {
      robots = document.createElement("meta");
      robots.setAttribute("name", "robots");
      document.head.appendChild(robots);
    }
    robots.setAttribute("content", "noindex, nofollow, noarchive, nosnippet");
  }, []);

  async function requestOtp(event: FormEvent) {
    event.preventDefault();
    setBusy(true);
    setError("");
    try {
      const response = await fetch("/api/contact?promo=send", {
        method: "POST",
        credentials: "same-origin",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ fullName, businessName, email, promoCode, website }),
      });
      const payload = await response.json();
      if (!response.ok) throw new Error(payload.error || "We could not send your verification code.");
      setIntent(payload.intent || "");
      setSent(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "We could not send your verification code.");
    } finally {
      setBusy(false);
    }
  }

  async function verifyOtp(event: FormEvent) {
    event.preventDefault();
    setBusy(true);
    setError("");
    try {
      const response = await fetch("/api/contact?promo=verify", {
        method: "POST",
        credentials: "same-origin",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, token: otp, intent }),
      });
      const payload = await response.json();
      if (!response.ok) throw new Error(payload.error || "Your code could not be verified.");
      setClaim(payload as Claim);
      setSent(false);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Your code could not be verified.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="nsm-promo min-h-screen bg-[#101820] text-[#F4F3EF]">
      <div className="nsm-promo-shell mx-auto flex min-h-screen w-full max-w-[1440px] flex-col px-5 py-6 sm:px-8 lg:px-14">
        <header className="flex items-center justify-between border-b border-white/10 pb-5">
          <a href="/" className="flex items-center gap-3 text-sm font-semibold tracking-tight text-white no-underline" aria-label="Nathan Scales Marketing home">
            <span className="flex h-9 items-center border border-white/80 px-2 font-display text-xs font-bold tracking-[.08em]">[ NSM ]</span>
            <span className="text-[10px] font-bold uppercase tracking-[.18em] text-white/55">Nathan Scales Marketing</span>
          </a>
          <span className="text-[10px] font-semibold uppercase tracking-[.18em] text-[#A0BDDB]">Christmas 2026</span>
        </header>

        <section className="grid flex-1 items-center gap-12 py-14 lg:grid-cols-[1.1fr_.9fr] lg:gap-20 lg:py-20">
          <div className="max-w-2xl">
            <p className="mb-6 text-[10px] font-bold uppercase tracking-[.24em] text-[#A0BDDB]">A seasonal offer from NSM</p>
            <h1 className="max-w-[11ch] font-display text-[clamp(3.6rem,8vw,7.8rem)] font-semibold leading-[.91] tracking-[-.075em] text-white">
              A little more room to <span className="text-[#FB5607]">build.</span>
            </h1>
            <p className="mt-8 max-w-lg text-base leading-8 text-white/60 sm:text-lg">
              Have a private Christmas promo code? Enter it to register your offer. Codes are shared directly by Nathan Scales Marketing.
            </p>
            <div className="mt-12 flex items-start gap-4 border-t border-white/10 pt-6 text-xs leading-6 text-white/45">
              <ShieldCheck size={18} className="mt-1 shrink-0 text-[#A0BDDB]" />
              <p>Your code is checked securely before email verification. We never publish or reveal promo codes on this page. Verified registrations are visible only to the NSM team.</p>
            </div>
          </div>

          <div className="w-full max-w-xl justify-self-end border border-white/12 bg-[#17212c] p-6 shadow-[0_24px_80px_rgba(0,0,0,.24)] sm:p-9">
            {claim ? (
              <div>
                <div className="mb-8 flex h-12 w-12 items-center justify-center border border-[#A0BDDB]/30 bg-[#A0BDDB]/10 text-[#A0BDDB]"><Check size={22} /></div>
                <p className="text-[10px] font-bold uppercase tracking-[.2em] text-[#A0BDDB]">Email verified</p>
                <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">You're on the list.</h2>
                <p className="mt-4 text-sm leading-7 text-white/60">Your promo code has been validated and your email is confirmed. The NSM team will reach out to discuss your offer. Your code will not be displayed here.</p>
                <div className="mt-8 flex items-center gap-3 border border-white/10 bg-[#101820] p-4 text-sm text-white/65">
                  <TicketCheck size={19} className="shrink-0 text-[#A0BDDB]" />
                  <span>{claim.campaign} registration confirmed.</span>
                </div>
              </div>
            ) : sent ? (
              <div>
                <div className="mb-8 flex h-12 w-12 items-center justify-center border border-[#A0BDDB]/30 bg-[#A0BDDB]/10 text-[#A0BDDB]"><Mail size={21} /></div>
                <p className="text-[10px] font-bold uppercase tracking-[.2em] text-[#A0BDDB]">Check your inbox</p>
                <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">Enter your code.</h2>
                <p className="mt-4 text-sm leading-7 text-white/60">We've sent a six-digit verification code to <strong className="break-all text-white">{email}</strong>. Enter the code from the email to confirm your registration.</p>
                <form onSubmit={verifyOtp} className="mt-7 space-y-5">
                  <label className="block text-xs font-semibold text-white/75">Six-digit email code
                    <input type="text" required inputMode="numeric" pattern="[0-9]{6}" minLength={6} maxLength={6} autoComplete="one-time-code" value={otp} onChange={(event) => setOtp(event.target.value.replace(/\D/g, "").slice(0, 6))} placeholder="000000" className="mt-2 h-14 w-full border border-white/15 bg-[#101820] px-4 text-center font-mono text-xl tracking-[.35em] text-white outline-none placeholder:text-white/20 focus:border-[#A0BDDB]" />
                  </label>
                  {error && <p role="alert" className="border border-red-300/20 bg-red-300/10 p-3 text-xs leading-5 text-red-100">{error}</p>}
                  <button type="submit" disabled={busy || otp.length !== 6} className="flex h-14 w-full items-center justify-between bg-[#FB5607] px-5 text-sm font-bold text-[#101820] transition hover:bg-[#ff7130] disabled:cursor-not-allowed disabled:opacity-60">
                    <span>{busy ? "Verifying..." : "Confirm registration"}</span><ArrowUpRight size={18} />
                  </button>
                </form>
                <button type="button" onClick={() => { setSent(false); setOtp(""); setError(""); }} className="mt-6 border-b border-white/30 pb-1 text-xs font-semibold text-white/70 transition hover:border-[#A0BDDB] hover:text-[#A0BDDB]">Use a different email or details</button>
              </div>
            ) : (
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[.2em] text-[#A0BDDB]">Private invitation</p>
                <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">Have a promo code?</h2>
                <p className="mt-3 text-sm leading-6 text-white/55">Enter the code you received directly from us, then verify your email to register.</p>
                <form onSubmit={requestOtp} className="mt-8 space-y-5">
                  <label className="block text-xs font-semibold text-white/75">Full name
                    <input type="text" required minLength={2} maxLength={100} autoComplete="name" value={fullName} onChange={(event) => setFullName(event.target.value)} placeholder="Your full name" className="mt-2 h-14 w-full border border-white/15 bg-[#101820] px-4 text-sm text-white outline-none transition placeholder:text-white/25 focus:border-[#A0BDDB]" />
                  </label>
                  <label className="block text-xs font-semibold text-white/75">Business name <span className="font-normal text-white/35">(optional)</span>
                    <input type="text" maxLength={160} autoComplete="organization" value={businessName} onChange={(event) => setBusinessName(event.target.value)} placeholder="Your business or organisation" className="mt-2 h-14 w-full border border-white/15 bg-[#101820] px-4 text-sm text-white outline-none transition placeholder:text-white/25 focus:border-[#A0BDDB]" />
                  </label>
                  <label className="block text-xs font-semibold text-white/75">Your promo code
                    <input type="text" required minLength={3} maxLength={80} autoComplete="off" spellCheck={false} value={promoCode} onChange={(event) => setPromoCode(event.target.value.toUpperCase())} placeholder="Enter your private code" className="mt-2 h-14 w-full rounded-none border border-white/15 bg-[#101820] px-4 font-mono text-sm tracking-[.08em] text-white outline-none transition placeholder:font-sans placeholder:tracking-normal placeholder:text-white/25 focus:border-[#A0BDDB]" />
                  </label>
                  <label className="block text-xs font-semibold text-white/75">Email address
                    <input type="email" required maxLength={254} autoComplete="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="you@example.com" className="mt-2 h-14 w-full rounded-none border border-white/15 bg-[#101820] px-4 text-sm text-white outline-none transition placeholder:text-white/25 focus:border-[#A0BDDB]" />
                  </label>
                  <label className="nsm-promo-honeypot" aria-hidden="true">Website
                    <input tabIndex={-1} autoComplete="off" value={website} onChange={(event) => setWebsite(event.target.value)} />
                  </label>
                  {error && <p role="alert" className="border border-red-300/20 bg-red-300/10 p-3 text-xs leading-5 text-red-100">{error}</p>}
                  <button type="submit" disabled={busy} className="flex h-14 w-full items-center justify-between bg-[#FB5607] px-5 text-sm font-bold text-[#101820] transition hover:bg-[#ff7130] disabled:cursor-not-allowed disabled:opacity-60">
                    <span>{busy ? "Checking details..." : "Send verification code"}</span><ArrowUpRight size={18} />
                  </button>
                </form>
                <p className="mt-6 text-[11px] leading-6 text-white/35">Promo codes are privately distributed and subject to validation. By continuing, you agree that Nathan Scales Marketing may contact you about your registration.</p>
              </div>
            )}
          </div>
        </section>

        <footer className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-5 text-[10px] text-white/35">
          <span>© 2026 Nathan Scales Marketing</span>
          <a href="/privacy" className="text-white/45 underline underline-offset-4 hover:text-white">Privacy</a>
        </footer>
      </div>
    </main>
  );
}
