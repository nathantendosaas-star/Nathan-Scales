import { useEffect, useMemo, useState } from "react";
import { ArrowLeft, RefreshCw, Users, CheckCircle2, Mail, ShieldCheck } from "lucide-react";

type Registration = {
  id: string;
  email: string;
  full_name?: string | null;
  business_name?: string | null;
  whatsapp_number?: string | null;
  status: string;
  verified_at: string | null;
  created_at: string;
  updated_at: string;
  promo_campaigns?: { title?: string; code?: string; slug?: string } | null;
};

export default function PromoAdminPage() {
  const [rows, setRows] = useState<Registration[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [query, setQuery] = useState("");

  const load = async () => {
    setLoading(true);
    setError("");
    try {
      const response = await fetch("/api/admin/enquiries?view=promos", { credentials: "same-origin" });
      const payload = await response.json();
      if (response.status === 401) {
        window.location.assign("/studio-console-admin-jinja");
        return;
      }
      if (!response.ok) throw new Error(payload.error || "Promo registrations could not be loaded.");
      setRows(Array.isArray(payload.registrations) ? payload.registrations : []);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Promo registrations could not be loaded.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    document.title = "Christmas promo registrations | Nathan Scales Marketing";
    let robots = document.querySelector('meta[name="robots"]');
    if (!robots) {
      robots = document.createElement("meta");
      robots.setAttribute("name", "robots");
      document.head.appendChild(robots);
    }
    robots.setAttribute("content", "noindex, nofollow, noarchive, nosnippet");
    fetch("/api/admin/session", { credentials: "same-origin" })
      .then((response) => response.json())
      .then((payload) => {
        if (!payload.authenticated) {
          window.location.assign("/studio-console-admin-jinja");
          return;
        }
        void load();
      })
      .catch(() => window.location.assign("/studio-console-admin-jinja"));
  }, []);

  const filtered = useMemo(() => {
    const term = query.trim().toLowerCase();
    return term ? rows.filter((row) => [row.email, row.full_name || "", row.business_name || "", row.whatsapp_number || ""].some((value) => value.toLowerCase().includes(term))) : rows;
  }, [rows, query]);

  const newCount = rows.filter((row) => row.status === "new").length;

  return (
    <main className="min-h-screen bg-[#101820] px-4 py-7 text-white sm:px-7 lg:px-10">
      <div className="mx-auto max-w-[1440px]">
        <header className="flex flex-wrap items-center justify-between gap-5 border-b border-white/10 pb-7">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[.2em] text-[#A0BDDB]">Nathan Scales Marketing</p>
            <h1 className="mt-2 font-display text-3xl font-semibold tracking-tight sm:text-4xl">Christmas registrations</h1>
            <p className="mt-2 text-sm text-white/45">Registrations collected through the Christmas campaign. Email addresses are not independently verified.</p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <a href="/studio-console-admin-jinja" className="flex h-10 items-center gap-2 border border-white/10 px-3 text-xs font-semibold text-white/70 hover:text-white"><ArrowLeft size={14} /> Admin dashboard</a>
            <button onClick={() => void load()} disabled={loading} className="flex h-10 items-center gap-2 border border-white/10 px-3 text-xs font-semibold text-white/70 hover:text-white disabled:opacity-50"><RefreshCw size={14} className={loading ? "animate-spin" : ""} /> Refresh</button>
          </div>
        </header>

        <div className="mt-7 grid gap-4 sm:grid-cols-3">
          <div className="border border-white/10 bg-[#17212c] p-5"><div className="flex items-center gap-2 text-xs text-white/45"><Users size={15} /> Registrations</div><p className="mt-3 text-3xl font-semibold tabular-nums">{rows.length}</p></div>
          <div className="border border-white/10 bg-[#17212c] p-5"><div className="flex items-center gap-2 text-xs text-white/45"><Mail size={15} /> New follow-ups</div><p className="mt-3 text-3xl font-semibold tabular-nums">{newCount}</p></div>
          <div className="border border-white/10 bg-[#17212c] p-5"><div className="flex items-center gap-2 text-xs text-white/45"><ShieldCheck size={15} /> Campaign</div><p className="mt-3 text-xl font-semibold">Christmas 2026</p></div>
        </div>

        <section className="mt-8">
          <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
            <div><p className="text-[10px] font-bold uppercase tracking-[.18em] text-[#A0BDDB]">Lead list</p><h2 className="mt-2 font-display text-2xl font-semibold">People to contact</h2></div>
            <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search name, business, email or WhatsApp" className="h-10 w-full max-w-sm border border-white/10 bg-[#17212c] px-3 text-sm text-white outline-none placeholder:text-white/30 focus:border-[#A0BDDB]" />
          </div>
          {error && <p role="alert" className="mb-4 border border-red-300/20 bg-red-300/10 p-4 text-sm text-red-100">{error}</p>}
          {loading ? <div className="border border-white/10 bg-[#17212c] p-8 text-sm text-white/50">Loading registrations...</div> : filtered.length ? (
            <div className="overflow-x-auto border border-white/10 bg-[#17212c]">
              <table className="w-full min-w-[940px] text-left text-sm">
                <thead className="border-b border-white/10 text-[10px] uppercase tracking-[.14em] text-white/40"><tr><th className="px-5 py-4">Name</th><th className="px-5 py-4">Business</th><th className="px-5 py-4">Email</th><th className="px-5 py-4">WhatsApp</th><th className="px-5 py-4">Campaign</th><th className="px-5 py-4">Status</th><th className="px-5 py-4">Registered</th></tr></thead>
                <tbody>{filtered.map((row) => <tr key={row.id} className="border-b border-white/5 last:border-0"><td className="px-5 py-4 font-medium text-white">{row.full_name || "—"}</td><td className="px-5 py-4 text-white/65">{row.business_name || "—"}</td><td className="px-5 py-4 font-medium text-white">{row.email}<a href={"mailto:" + row.email} className="ml-3 text-xs text-[#A0BDDB] hover:underline">Email</a></td><td className="px-5 py-4 text-white/65">{row.whatsapp_number ? <a href={"https://wa.me/" + row.whatsapp_number.replace(/\D/g, "")} target="_blank" rel="noreferrer" className="text-[#A0BDDB] hover:underline">{row.whatsapp_number}</a> : "—"}</td><td className="px-5 py-4 text-white/65">{row.promo_campaigns?.title || "Christmas 2026"}</td><td className="px-5 py-4"><span className="inline-flex items-center gap-2 text-xs text-white/65"><CheckCircle2 size={13} className="text-[#A0BDDB]" /> {row.status}</span></td><td className="px-5 py-4 text-xs text-white/55">{new Date(row.created_at).toLocaleString()}</td></tr>)}</tbody>
              </table>
            </div>
          ) : <div className="border border-white/10 bg-[#17212c] p-10 text-center text-sm text-white/45">No registrations yet.</div>}
        </section>
      </div>
    </main>
  );
}
