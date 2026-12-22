import { FormEvent, useCallback, useEffect, useState } from "react";
import { ArrowUpRight, Check, Copy, Mail, ShieldCheck } from "lucide-react";

type Claim = { code: string; campaign: string; status: string; verifiedAt: string };

export default function PromoPage() {
  const [email, setEmail] = useState("");
  const [busy, setBusy] = useState(false);
  const [sent, setSent] = useState(false);
  const [claim, setClaim] = useState<Claim | null>(null);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);
  const [website, setWebsite] = useState("");

  const completeClaim = useCallback(async (accessToken: string) => {
    setBusy(true);
    setError("");
    try {
      const response = await fetch("/api/promo/redeem", {
        method: "POST",
        credentials: "same-origin",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ accessToken }),
      });
      const payload = await response.json();
      if (!response.ok) throw new Error(payload.error || "Your email could not be verified.");
      setClaim(payload as Claim);
      setSent(false);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Your email could not be verified.");
    } finally {
      setBusy(false);
    }
  }, []);

  useEffect(() => {
    document.title = "Christmas Offer | Nathan Scales Marketing";
    let robots = document.querySelector('meta[name="robots"]');
    if (!robots) {
      robots = document.createElement("meta");
      robots.setAttribute("name", "robots");
      document.head.appendChild(robots);
    }
    robots.setAttribute("content", "noindex, nofollow, noarchive, nosnippet");

    const hash = new URLSearchParams(window.location.hash.replace(/^#/, ""));
    const accessToken = hash.get("access_token");
    if (accessToken) {
      window.history.replaceState({}, "", window.location.pathname + window.location.search);
      void completeClaim(accessToken);
      return;
    }

    fetch("/api/promo/redeem", { credentials: "same-origin" })
      .then(async (response) => {
        if (!response.ok) return null;
        return response.json();
      })
      .then((payload) => {
        if (payload?.ok && payload.code) setClaim(payload as Claim);
      })
      .catch(() => null);
  }, [completeClaim]);

  async function requestLink(event: FormEvent) {
    event.preventDefault();
    setBusy(true);
    setError("");
    try {
      const response = await fetch("/api/promo/send", {
        method: "POST",
        credentials: "same-origin",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, website }),
      });
      const payload = await response.json();
      if (!response.ok) throw new Error(payload.error || "We could not send your sign-in link.");
      setSent(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "We could not send your sign-in link.");
    } finally {
      setBusy(false);
    }
  }

  async function copyCode() {
    if (!claim?.code) return;
    try {
      await navigator.clipboard.writeText(claim.code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setError("Copy is unavailable on this browser. Select the code to copy it.");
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
              A Christmas offer for your next digital move. Claim your code and our team will reach out to help you take it from there.
            </p>
            <div className="mt-12 flex items-start gap-4 border-t border-white/10 pt-6 text-xs leading-6 text-white/45">
              <ShieldCheck size={18} className="mt-1 shrink-0 text-[#A0BDDB]" />
              <p>Your email is verified before the code is revealed. Registration details are stored securely and visible only to the NSM team.</p>
            </div>
          </div>

          <div className="w-full max-w-xl justify-self-end border border-white/12 bg-[#17212c] p-6 shadow-[0_24px_80px_rgba(0,0,0,.24)] sm:p-9">
            {claim ? (
              <div>
                <div className="mb-8 flex h-12 w-12 items-center justify-center border border-[#A0BDDB]/30 bg-[#A0BDDB]/10 text-[#A0BDDB]"><Check size={22} /></div>
                <p className="text-[10px] font-bold uppercase tracking-[.2em] text-[#A0BDDB]">Email verified</p>
                <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">Your code is ready.</h2>
                <p className="mt-3 text-sm leading-6 text-white/55">Keep this code handy. We'll reach out using the email you verified.</p>
                <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border border-white/15 bg-[#101820] p-4 sm:p-5">
                  <code className="break-all text-xl font-bold tracking-[.08em] text-white sm:text-2xl">{claim.code}</code>
                  <button type="button" onClick={() => void copyCode()} className="inline-flex h-10 items-center gap-2 border border-white/15 px-3 text-xs font-bold text-white transition hover:border-[#A0BDDB] hover:text-[#A0BDDB]">
                    {copied ? <Check size={14} /> : <Copy size={14} />}{copied ? "Copied" : "Copy code"}
                  </button>
                </div>
                <p className="mt-5 text-xs leading-6 text-white/40">Campaign: {claim.campaign}. The code is associated with your verified email.</p>
              </div>
            ) : sent ? (
              <div>
                <div className="mb-8 flex h-12 w-12 items-center justify-center border border-[#A0BDDB]/30 bg-[#A0BDDB]/10 text-[#A0BDDB]"><Mail size={21} /></div>
                <p className="text-[10px] font-bold uppercase tracking-[.2em] text-[#A0BDDB]">Check your inbox</p>
                <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">One secure link.</h2>
                <p className="mt-4 text-sm leading-7 text-white/60">We've sent a sign-in link to <strong className="break-all text-white">{email}</strong>. Open it on this device to verify your email and reveal your Christmas code.</p>
                <button type="button" onClick={() => { setSent(false); setError(""); }} className="mt-8 border-b border-white/30 pb-1 text-xs font-semibold text-white/70 transition hover:border-[#A0BDDB] hover:text-[#A0BDDB]">Use a different email</button>
              </div>
            ) : (
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[.2em] text-[#A0BDDB]">Claim your offer</p>
                <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">Get your Christmas code.</h2>
                <p className="mt-3 text-sm leading-6 text-white/55">Enter your email. We'll send you a secure sign-in link before showing the code.</p>
                <form onSubmit={requestLink} className="mt-8 space-y-5">
                  <label className="block text-xs font-semibold text-white/75">Email address
                    <input type="email" required maxLength={254} autoComplete="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="you@example.com" className="mt-2 h-14 w-full rounded-none border border-white/15 bg-[#101820] px-4 text-sm text-white outline-none transition placeholder:text-white/25 focus:border-[#A0BDDB]" />
                  </label>
                  <label className="nsm-promo-honeypot" aria-hidden="true">Website
                    <input tabIndex={-1} autoComplete="off" value={website} onChange={(event) => setWebsite(event.target.value)} />
                  </label>
                  {error && <p role="alert" className="border border-red-300/20 bg-red-300/10 p-3 text-xs leading-5 text-red-100">{error}</p>}
                  <button type="submit" disabled={busy} className="flex h-14 w-full items-center justify-between bg-[#FB5607] px-5 text-sm font-bold text-[#101820] transition hover:bg-[#ff7130] disabled:cursor-not-allowed disabled:opacity-60">
                    <span>{busy ? "Sending secure link..." : "Continue with email"}</span><ArrowUpRight size={18} />
                  </button>
                </form>
                <p className="mt-6 text-[11px] leading-6 text-white/35">By continuing, you agree that Nathan Scales Marketing may contact you about this offer. Your email is not shown publicly.</p>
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
