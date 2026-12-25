import { FormEvent, useCallback, useEffect, useMemo, useState } from 'react';
import { Activity, ArrowUpRight, BarChart3, Globe2, LogOut, LockKeyhole, RefreshCw, ShieldCheck, Users, Inbox, Mail, Phone, MessageCircle, Save, Eye, EyeOff } from 'lucide-react';

type Row = { label: string; visitors: number };
type Enquiry = { id: string; created_at: string; updated_at: string; service: string; description: string; business_name: string | null; contact_name: string; contact_preference: 'email' | 'phone' | 'both'; email: string | null; phone: string | null; status: 'new' | 'contacted' | 'qualified' | 'closed' | 'archived'; notes: string | null };
type AnalyticsData = {
  range: number;
  since: string;
  until: string;
  dailyVisitors: { date: string; visitors: number }[];
  pages: Row[];
  referrers: Row[];
  utmSources: Row[];
  utmMediums: Row[];
  utmCampaigns: Row[];
  utmAvailable: boolean;
  visitorMetric: string;
};

function Panel({ title, icon, children }: { title: string; icon: React.ReactNode; children: React.ReactNode }) {
  return (
    <section className="rounded-2xl border border-white/10 bg-[#17212c] p-5 shadow-[0_18px_45px_rgba(0,0,0,.18)] sm:p-6">
      <div className="mb-5 flex items-center gap-2 text-xs font-bold uppercase tracking-[.14em] text-[#A0BDDB]">{icon}<span>{title}</span></div>
      {children}
    </section>
  );
}

function Ranking({ rows, empty }: { rows: Row[]; empty: string }) {
  if (!rows.length) return <p className="py-4 text-sm text-white/45">{empty}</p>;
  const max = Math.max(...rows.map((row) => row.visitors), 1);
  return (
    <div className="space-y-4">
      {rows.map((row) => (
        <div key={row.label}>
          <div className="mb-2 flex items-center justify-between gap-4 text-sm">
            <span className="min-w-0 truncate text-white/80">{row.label}</span>
            <span className="shrink-0 font-semibold tabular-nums text-white">{row.visitors.toLocaleString()}</span>
          </div>
          <div className="h-1.5 overflow-hidden rounded-full bg-white/10">
            <div className="h-full rounded-full bg-[#FB5607]" style={{ width: ((row.visitors / max) * 100) + '%' }} />
          </div>
        </div>
      ))}
    </div>
  );
}

export default function AdminPage() {
  const [authenticated, setAuthenticated] = useState<boolean | null>(null);
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [code, setCode] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const [range, setRange] = useState(30);
  const [data, setData] = useState<AnalyticsData | null>(null);
  const [loading, setLoading] = useState(false);
  const [updatedAt, setUpdatedAt] = useState('');
  const [activeTab, setActiveTab] = useState<'traffic' | 'enquiries'>('traffic');
  const [enquiries, setEnquiries] = useState<Enquiry[]>([]);
  const [enquiriesLoading, setEnquiriesLoading] = useState(false);
  const [enquiriesError, setEnquiriesError] = useState('');
  const [savingEnquiry, setSavingEnquiry] = useState<string | null>(null);
  const [securityEvents, setSecurityEvents] = useState<{id:number;event_type:string;detail:string;created_at:string}[]>([]);

  const loadAnalytics = useCallback(async (days: number) => {
    setLoading(true);
    setError('');
    try {
      const response = await fetch('/api/admin/analytics?range=' + days, { credentials: 'same-origin' });
      const payload = await response.json();
      if (response.status === 401) {
        setAuthenticated(false);
        setData(null);
        setEnquiries([]);
        return;
      }
      if (!response.ok) throw new Error(payload.error || 'Analytics could not be loaded.');
      setData(payload as AnalyticsData);
      setUpdatedAt(new Date().toLocaleTimeString());
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Analytics could not be loaded.');
    } finally {
      setLoading(false);
    }
  }, []);

  const loadEnquiries = useCallback(async () => {
    setEnquiriesLoading(true);
    setEnquiriesError('');
    try {
      const response = await fetch('/api/admin/enquiries', { credentials: 'same-origin' });
      const payload = await response.json();
      if (response.status === 401) { setAuthenticated(false); return; }
      if (!response.ok) throw new Error(payload.error || 'Enquiries could not be loaded.');
      setEnquiries(Array.isArray(payload.enquiries) ? payload.enquiries : []);
    } catch (err) {
      setEnquiriesError(err instanceof Error ? err.message : 'Enquiries could not be loaded.');
    } finally { setEnquiriesLoading(false); }
  }, []);

  const updateEnquiryDraft = (id: string, changes: Partial<Pick<Enquiry, 'status' | 'notes'>>) => {
    setEnquiries((current) => current.map((item) => item.id === id ? { ...item, ...changes } : item));
  };

  async function saveEnquiry(item: Enquiry) {
    setSavingEnquiry(item.id);
    setEnquiriesError('');
    try {
      const response = await fetch('/api/admin/enquiries', {
        method: 'PATCH', credentials: 'same-origin', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: item.id, status: item.status, notes: item.notes || '' }),
      });
      const payload = await response.json();
      if (response.status === 401) { setAuthenticated(false); return; }
      if (!response.ok) throw new Error(payload.error || 'Enquiry could not be saved.');
      setEnquiries((current) => current.map((entry) => entry.id === item.id ? payload.enquiry : entry));
    } catch (err) {
      setEnquiriesError(err instanceof Error ? err.message : 'Enquiry could not be saved.');
    } finally { setSavingEnquiry(null); }
  }

  useEffect(() => {
    document.title = 'Private dashboard | Nathan Scales Marketing';
    let robots = document.querySelector('meta[name="robots"]');
    if (!robots) { robots = document.createElement('meta'); robots.setAttribute('name', 'robots'); document.head.appendChild(robots); }
    robots.setAttribute('content', 'noindex, nofollow, noarchive, nosnippet');
    fetch('/api/admin/session', { credentials: 'same-origin' })
      .then((response) => response.json())
      .then((payload) => {
        setAuthenticated(Boolean(payload.authenticated));
        if (payload.authenticated) { void loadAnalytics(30); void loadEnquiries(); fetch('/api/admin/recovery?view=security-events',{credentials:'same-origin'}).then(r=>r.json()).then(d=>setSecurityEvents(Array.isArray(d.events)?d.events:[])).catch(()=>{}); }
      })
      .catch(() => setAuthenticated(false));
  }, [loadAnalytics, loadEnquiries]);

  const totalDailyVisitors = useMemo(
    () => data?.dailyVisitors.reduce((sum, item) => sum + item.visitors, 0) || 0,
    [data],
  );
  const peak = useMemo(
    () => Math.max(1, ...(data?.dailyVisitors.map((item) => item.visitors) || [1])),
    [data],
  );

  async function handleLogin(event: FormEvent) {
    event.preventDefault();
    setBusy(true);
    setError('');
    try {
      const response = await fetch('/api/admin/login', {
        method: 'POST',
        credentials: 'same-origin',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password, code }),
      });
      const payload = await response.json();
      if (!response.ok) throw new Error(payload.error || 'Sign-in failed.');
      setAuthenticated(true);
      setPassword('');
      setCode('');
      await Promise.all([loadAnalytics(range), loadEnquiries(), fetch('/api/admin/security-events',{credentials:'same-origin'}).then(r=>r.json()).then(d=>setSecurityEvents(Array.isArray(d.events)?d.events:[])).catch(()=>{})]);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Sign-in failed.');
    } finally {
      setBusy(false);
    }
  }

  async function handleLogout() {
    await fetch('/api/admin/logout', { method: 'POST', credentials: 'same-origin' });
    setAuthenticated(false);
    setData(null);
    setEnquiries([]);
  }

  if (authenticated === null) {
    return <div className="grid min-h-screen place-items-center bg-[#101820] text-white"><RefreshCw className="animate-spin text-[#A0BDDB]" /></div>;
  }

  if (!authenticated) {
    return (
      <main className="grid min-h-screen place-items-center bg-[#101820] px-5 py-12 text-white">
        <div className="w-full max-w-md">
          <a href="/" className="text-xs font-bold uppercase tracking-[.18em] text-white/50">Nathan Scales Marketing</a>
          <div className="mt-10 rounded-3xl border border-white/10 bg-[#17212c] p-7 shadow-2xl sm:p-9">
            <div className="mb-7 flex h-12 w-12 items-center justify-center rounded-xl bg-[#A0BDDB]/10 text-[#A0BDDB]"><LockKeyhole size={22} /></div>
            <p className="text-xs font-bold uppercase tracking-[.16em] text-[#A0BDDB]">Restricted access</p>
            <h1 className="mt-3 font-display text-3xl font-semibold tracking-tight">Private dashboard</h1>
            <p className="mt-3 text-sm leading-6 text-white/55">Sign in with your admin password and current Google Authenticator code.</p>
            <a href="/admin-password-setup.html" className="mt-3 inline-block text-xs font-semibold text-[#A0BDDB] underline underline-offset-4">First-time setup · Generate credentials on this device</a>
            <form onSubmit={handleLogin} className="mt-5 space-y-5">
              <label className="block text-xs font-semibold text-white/70">Admin password
                <div className="relative mt-2"><input type={showPassword ? "text" : "password"} autoComplete="current-password" required value={password} onChange={(event) => setPassword(event.target.value)} className="h-12 w-full rounded-xl border border-white/10 bg-[#0f1821] px-4 pr-16 text-sm text-white outline-none focus:border-[#A0BDDB]" /><button type="button" onClick={() => setShowPassword((value) => !value)} aria-label={showPassword ? "Hide password" : "Show password"} aria-pressed={showPassword} className="absolute inset-y-0 right-3 flex items-center gap-1 text-xs font-semibold text-[#A0BDDB]">{showPassword ? <EyeOff size={16} /> : <Eye size={16} />}{showPassword ? "Hide" : "Show"}</button></div>
              </label>
              <label className="block text-xs font-semibold text-white/70">6-digit authenticator code
                <input type="text" inputMode="numeric" autoComplete="one-time-code" pattern="[0-9]{6}" maxLength={6} required value={code} onChange={(event) => setCode(event.target.value.replace(/\D/g, '').slice(0, 6))} className="mt-2 h-12 w-full rounded-xl border border-white/10 bg-[#0f1821] px-4 text-sm tracking-[.35em] text-white outline-none focus:border-[#A0BDDB]" />
              </label>
              {error && <p role="alert" className="rounded-lg border border-red-400/20 bg-red-400/10 p-3 text-xs leading-5 text-red-200">{error}</p>}
              <button disabled={busy} className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#FB5607] text-sm font-bold text-[#101820] transition hover:bg-[#ff7130] disabled:opacity-60">
                {busy ? 'Verifying…' : 'Unlock dashboard'} <ArrowUpRight size={16} />
              </button>
            </form>
            <p className="mt-4 text-center text-xs"><a href="/admin-password-recovery.html" className="text-[#A0BDDB] underline underline-offset-4">Forgot password? Change password</a></p><p className="mt-4 text-center text-[11px] leading-5 text-white/35">Password + two-factor verification · Session expires automatically after four hours</p>
          </div>
          <a href="/" className="mt-6 block text-center text-xs text-white/40 hover:text-white">Return to website</a>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#101820] px-4 py-7 text-white sm:px-7 lg:px-10">
      <div className="mx-auto max-w-[1440px]">
        <header className="flex flex-wrap items-center justify-between gap-5 border-b border-white/10 pb-7">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[.2em] text-[#A0BDDB]">Nathan Scales Marketing</p>
            <h1 className="mt-2 font-display text-3xl font-semibold tracking-tight sm:text-4xl">Traffic overview</h1>
            <p className="mt-2 text-sm text-white/45">Private analytics · Vercel Web Analytics</p>
          </div>
          <div className="flex items-center gap-2">
            <select value={range} onChange={(event) => { const next = Number(event.target.value); setRange(next); void loadAnalytics(next); }} className="h-10 rounded-lg border border-white/10 bg-[#17212c] px-3 text-xs text-white">
              <option value={7}>Last 7 days</option><option value={30}>Last 30 days</option><option value={90}>Last 90 days</option>
            </select>
            <button onClick={() => void loadAnalytics(range)} disabled={loading} aria-label="Refresh analytics" className="grid h-10 w-10 place-items-center rounded-lg border border-white/10 bg-[#17212c] text-white/70 hover:text-white disabled:opacity-50"><RefreshCw size={15} className={loading ? 'animate-spin' : ''} /></button>
            <a href="/studio-console-admin-jinja/promos" className="flex h-10 items-center gap-2 rounded-lg border border-white/10 px-3 text-xs font-semibold text-white/65 hover:text-white">Christmas promo</a>
            <a href="/admin-password-recovery.html" className="flex h-10 items-center gap-2 rounded-lg border border-white/10 px-3 text-xs font-semibold text-white/65 hover:text-white"><LockKeyhole size={15} /> Change password</a>
            <button onClick={handleLogout} className="flex h-10 items-center gap-2 rounded-lg border border-white/10 px-3 text-xs font-semibold text-white/65 hover:text-white"><LogOut size={15} /> Sign out</button>
          </div>
        </header>

        {securityEvents.length > 0 && <section className="mt-6 rounded-xl border border-amber-400/20 bg-amber-400/5 p-4"><div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-200"><ShieldCheck size={15}/> Recent security activity</div><p className="mt-1 text-xs text-white/45">Failed sign-in and recovery attempts. IP addresses are stored as keyed hashes, not raw addresses.</p><div className="mt-3 space-y-2">{securityEvents.slice(0,8).map((event)=><div key={event.id} className="flex flex-wrap justify-between gap-2 text-xs"><span className="text-white/75">{event.event_type.replace(/_/g,' ')} · {event.detail}</span><time className="text-white/35">{new Date(event.created_at).toLocaleString()}</time></div>)}</div></section>}
        <nav className="mt-6 flex gap-2 border-b border-white/10 pb-3" aria-label="Dashboard sections">
          <button onClick={() => setActiveTab('traffic')} className={'flex items-center gap-2 rounded-lg px-4 py-2.5 text-xs font-bold transition ' + (activeTab === 'traffic' ? 'bg-[#A0BDDB]/15 text-[#A0BDDB]' : 'text-white/50 hover:bg-white/5 hover:text-white')}><BarChart3 size={15} /> Traffic</button>
          <button onClick={() => { setActiveTab('enquiries'); void loadEnquiries(); }} className={'flex items-center gap-2 rounded-lg px-4 py-2.5 text-xs font-bold transition ' + (activeTab === 'enquiries' ? 'bg-[#A0BDDB]/15 text-[#A0BDDB]' : 'text-white/50 hover:bg-white/5 hover:text-white')}><Inbox size={15} /> Enquiries <span className="rounded-full bg-white/10 px-2 py-0.5 text-[10px] tabular-nums">{enquiries.filter((item) => item.status === 'new').length}</span></button>
        </nav>
        {activeTab === 'enquiries' ? (
          <section className="mt-7">
            <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
              <div><p className="text-[10px] font-bold uppercase tracking-[.18em] text-[#A0BDDB]">Project pipeline</p><h2 className="mt-2 font-display text-2xl font-semibold">Incoming enquiries</h2><p className="mt-1 text-sm text-white/45">Private submissions · newest first · up to 100 records</p></div>
              <button onClick={() => void loadEnquiries()} disabled={enquiriesLoading} className="flex h-10 items-center gap-2 rounded-lg border border-white/10 px-3 text-xs font-semibold text-white/70 hover:text-white disabled:opacity-50"><RefreshCw size={14} className={enquiriesLoading ? 'animate-spin' : ''} /> Refresh</button>
            </div>
            {enquiriesError && <div role="alert" className="mb-5 rounded-xl border border-amber-400/20 bg-amber-400/10 p-4 text-sm text-amber-100">{enquiriesError}</div>}
            {enquiriesLoading && !enquiries.length ? <div className="rounded-2xl border border-white/10 bg-[#17212c] p-8 text-sm text-white/50">Loading enquiries…</div> : enquiries.length ? (
              <div className="space-y-4">{enquiries.map((item) => (
                <article key={item.id} className="rounded-2xl border border-white/10 bg-[#17212c] p-5 sm:p-6">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div className="min-w-0"><div className="flex flex-wrap items-center gap-2"><span className="text-[10px] font-bold uppercase tracking-[.14em] text-[#A0BDDB]">{item.service}</span><span className="text-[10px] text-white/30">·</span><time className="text-[10px] text-white/40">{new Date(item.created_at).toLocaleString()}</time></div><h3 className="mt-2 text-lg font-semibold text-white">{item.contact_name}</h3><p className="mt-0.5 text-xs text-white/45">{item.business_name || 'Business not provided'}</p></div>
                    <select aria-label={'Status for ' + item.contact_name} value={item.status} onChange={(event) => updateEnquiryDraft(item.id, { status: event.target.value as Enquiry['status'] })} className="h-10 rounded-lg border border-white/10 bg-[#101820] px-3 text-xs font-semibold text-white"><option value="new">New</option><option value="contacted">Contacted</option><option value="qualified">Qualified</option><option value="closed">Closed</option><option value="archived">Archived</option></select>
                  </div>
                  <p className="mt-5 whitespace-pre-wrap text-sm leading-6 text-white/75">{item.description}</p>
                  <div className="mt-5 flex flex-wrap gap-2">{item.email && <a href={'mailto:' + item.email} className="inline-flex items-center gap-2 rounded-lg border border-white/10 px-3 py-2 text-xs text-[#A0BDDB] hover:bg-white/5"><Mail size={13} /> {item.email}</a>}{item.phone && <><a href={'tel:' + item.phone} className="inline-flex items-center gap-2 rounded-lg border border-white/10 px-3 py-2 text-xs text-[#A0BDDB] hover:bg-white/5"><Phone size={13} /> {item.phone}</a><a href={'https://wa.me/' + item.phone.replace(/\D/g, '')} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-lg border border-white/10 px-3 py-2 text-xs text-[#A0BDDB] hover:bg-white/5"><MessageCircle size={13} /> WhatsApp</a></>}</div>
                  <label className="mt-5 block text-[10px] font-bold uppercase tracking-[.14em] text-white/40">Private follow-up notes<textarea value={item.notes || ''} onChange={(event) => updateEnquiryDraft(item.id, { notes: event.target.value })} rows={2} maxLength={10000} placeholder="Add context from your call or next follow-up…" className="mt-2 w-full resize-y rounded-xl border border-white/10 bg-[#101820] p-3 text-sm font-normal normal-case tracking-normal text-white outline-none placeholder:text-white/25 focus:border-[#A0BDDB]" /></label>
                  <div className="mt-4 flex justify-end"><button onClick={() => void saveEnquiry(item)} disabled={savingEnquiry === item.id} className="flex h-10 items-center gap-2 rounded-lg bg-[#FB5607] px-4 text-xs font-bold text-[#101820] transition hover:bg-[#ff7130] disabled:opacity-50"><Save size={14} /> {savingEnquiry === item.id ? 'Saving…' : 'Save changes'}</button></div>
                </article>
              ))}</div>
            ) : <div className="rounded-2xl border border-white/10 bg-[#17212c] p-10 text-center"><Inbox size={24} className="mx-auto text-[#A0BDDB]" /><h3 className="mt-4 text-lg font-semibold">No enquiries yet</h3><p className="mt-2 text-sm text-white/45">New project submissions will appear here automatically.</p></div>}
          </section>
        ) : error && <div role="alert" className="mt-6 rounded-xl border border-amber-400/20 bg-amber-400/10 p-4 text-sm text-amber-100">{error}</div>}

        {activeTab === 'traffic' && (data ? (
          <>
            <div className="mt-7 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              <section className="rounded-2xl border border-white/10 bg-[#17212c] p-6">
                <div className="flex items-center justify-between text-xs font-semibold text-white/45"><span>Daily unique visitors</span><Users size={17} className="text-[#A0BDDB]" /></div>
                <p className="mt-5 text-4xl font-semibold tabular-nums">{totalDailyVisitors.toLocaleString()}</p>
                <p className="mt-2 text-xs text-white/35">Sum of daily unique visitors across {data.range} days</p>
              </section>
              <section className="rounded-2xl border border-white/10 bg-[#17212c] p-6">
                <div className="flex items-center justify-between text-xs font-semibold text-white/45"><span>Top landing page</span><BarChart3 size={17} className="text-[#A0BDDB]" /></div>
                <p className="mt-5 truncate text-2xl font-semibold">{data.pages[0]?.label || 'No data yet'}</p>
                <p className="mt-2 text-xs text-white/35">{data.pages[0]?.visitors.toLocaleString() || '0'} unique visitors</p>
              </section>
              <section className="rounded-2xl border border-white/10 bg-[#17212c] p-6">
                <div className="flex items-center justify-between text-xs font-semibold text-white/45"><span>Top acquisition source</span><Globe2 size={17} className="text-[#A0BDDB]" /></div>
                <p className="mt-5 truncate text-2xl font-semibold">{data.utmSources[0]?.label || 'Not available'}</p>
                <p className="mt-2 text-xs text-white/35">{data.utmSources[0]?.visitors.toLocaleString() || '0'} unique visitors</p>
              </section>
            </div>

            <div className="mt-5 grid gap-5 xl:grid-cols-[1.4fr_1fr]">
              <Panel title="Unique visitors per day" icon={<Activity size={15} />}>
                {data.dailyVisitors.length ? (
                  <div className="flex h-52 items-end gap-1.5 border-b border-white/10 pb-2 sm:gap-2">
                    {data.dailyVisitors.map((item, index) => (
                      <div key={item.date} className="group relative flex h-full min-w-0 flex-1 flex-col justify-end">
                        <div className="mb-1 hidden text-center text-[9px] text-white/55 group-hover:block">{item.visitors}</div>
                        <div title={new Date(item.date).toLocaleDateString() + ': ' + item.visitors + ' visitors'} className="w-full rounded-t-sm bg-[#A0BDDB]/80 transition-colors hover:bg-[#FB5607]" style={{ height: Math.max(3, (item.visitors / peak) * 85) + '%' }} />
                        {(index === 0 || index === data.dailyVisitors.length - 1 || index % Math.max(1, Math.floor(data.dailyVisitors.length / 6)) === 0) && <span className="mt-2 truncate text-center text-[9px] text-white/35">{new Date(item.date).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}</span>}
                      </div>
                    ))}
                  </div>
                ) : <p className="py-8 text-sm text-white/40">No visitor data for this period.</p>}
                <p className="mt-4 text-[11px] text-white/35">Each bar counts distinct daily visitors, not page loads.</p>
              </Panel>
              <Panel title="UTM source attribution" icon={<ArrowUpRight size={15} />}>
                <Ranking rows={data.utmSources} empty={data.utmAvailable ? 'No UTM-tagged traffic recorded for this period.' : 'UTM breakdown is unavailable on the current Vercel Analytics entitlement or API response.'} />
                {!data.utmAvailable && <p className="mt-4 text-[11px] leading-5 text-amber-200/70">Your Vercel team is currently on Hobby. UTM breakdowns require Web Analytics Plus on an eligible paid plan, so these panels will remain unavailable until that entitlement is enabled.</p>}
              </Panel>
            </div>

            <div className="mt-5 grid gap-5 lg:grid-cols-2">
              <Panel title="UTM medium" icon={<ArrowUpRight size={15} />}>
                <Ranking rows={data.utmMediums} empty={data.utmAvailable ? 'No UTM medium data recorded.' : 'UTM dimensions are unavailable on the current analytics entitlement.'} />
              </Panel>
              <Panel title="UTM campaign" icon={<ArrowUpRight size={15} />}>
                <Ranking rows={data.utmCampaigns} empty={data.utmAvailable ? 'No UTM campaign data recorded.' : 'UTM dimensions are unavailable on the current analytics entitlement.'} />
              </Panel>
            </div>

            <div className="mt-5 grid gap-5 lg:grid-cols-2">
              <Panel title="Pages attracting visitors" icon={<BarChart3 size={15} />}>
                <Ranking rows={data.pages} empty="No page data recorded yet." />
              </Panel>
              <Panel title="Where visitors came from" icon={<Globe2 size={15} />}>
                <Ranking rows={data.referrers} empty="No referrer data recorded yet. Direct visits may not include a referrer." />
              </Panel>
            </div>
            <div className="mt-5 flex flex-wrap items-start justify-between gap-3 rounded-xl border border-white/10 bg-white/[.03] p-4 text-[11px] leading-5 text-white/40">
              <span><ShieldCheck size={14} className="mr-2 inline text-[#A0BDDB]" />{data.visitorMetric}. This dashboard does not expose or store visitors' raw IP addresses.</span>
              <span>{updatedAt ? 'Updated ' + updatedAt : ''} · {data.since} to {data.until}</span>
            </div>
          </>
        ) : (
          <div className="mt-8 rounded-2xl border border-white/10 bg-[#17212c] p-8 text-sm text-white/55">
            {loading ? 'Loading analytics…' : 'No analytics data loaded. Check the Vercel API token and project permissions.'}
          </div>
        )
        )}
      </div>
    </main>
  );
}
