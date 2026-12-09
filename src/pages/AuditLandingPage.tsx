import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowDown, ArrowRight, Check, ChevronDown, CircleGauge, Globe2, MousePointerClick, Search, ShieldCheck, Smartphone, Sparkles, Target } from 'lucide-react';

const pillars = [
  { number: '01', title: 'Website & performance', description: 'Understand how your website performs, how it behaves on mobile and whether the foundations are helping or slowing visitors down.', icon: CircleGauge, checks: ['Page speed and Core Web Vitals', 'Mobile usability signals', 'Page structure and metadata'] },
  { number: '02', title: 'Search visibility', description: 'See whether search engines can understand your pages and whether important on-page SEO foundations are in place.', icon: Search, checks: ['Page titles and descriptions', 'Heading structure', 'Indexability signals'] },
  { number: '03', title: 'Client acquisition', description: 'Review the journey from first visit to first enquiry, including how clearly you explain your offer and invite the next step.', icon: Target, checks: ['Calls to action and contact paths', 'Lead capture opportunities', 'Social-to-website connections'] },
];

const businessNiches = ["Accounting & bookkeeping","Advertising & marketing","Agriculture & agribusiness","Architecture & interior design","Automotive sales","Automotive repair & servicing","Beauty salon","Barber shop","Beauty & cosmetics","Building materials","Business consulting","Cleaning services","Coaching & personal development","Construction & engineering","Creative studio & design","Dental clinic","E-commerce","Education & tutoring","Event planning","Fashion & apparel","Financial services","Fitness & personal training","Food & beverage","Furniture & home decor","General retail","Healthcare clinic","Home improvement","Hotel & accommodation","Insurance","IT & software services","Legal services","Logistics & transport","Manufacturing","Media & entertainment","Medical specialist","Non-profit & NGO","Pharmacy","Photography & videography","Real estate agency","Property development","Restaurant & café","Salon & spa","Security services","Travel & tourism","Veterinary services","Wellness services","Wholesale & distribution","Other"];

const steps = [
  { number: '01', title: 'Tell us where to look', body: 'Share your website and the social profiles your customers use to find you.' },
  { number: '02', title: 'We check the essentials', body: 'A structured assessment checks performance, search foundations and the path to enquiry.' },
  { number: '03', title: 'Get your report', body: 'See the findings, understand what matters and download a clear report to keep.' },
];

function AuditPreview() {
  const [expanded, setExpanded] = useState('website');
  const groups = [
    { id: 'website', title: 'Website & performance', score: '—', status: 'Live data will appear here', items: ['Page performance', 'Mobile experience', 'Accessibility signals'] },
    { id: 'search', title: 'Search visibility', score: '—', status: 'Live data will appear here', items: ['Page titles and descriptions', 'Heading structure', 'Search engine directives'] },
    { id: 'acquisition', title: 'Client acquisition', score: '—', status: 'Rule-based review', items: ['Primary call to action', 'Contact options', 'Enquiry journey'] },
  ];
  return (
    <div className="overflow-hidden rounded-[1.25rem] border border-white/10 bg-[#111820] text-white shadow-[0_28px_80px_rgba(0,0,0,.28)]">
      <div className="flex items-center justify-between border-b border-white/10 px-5 py-4 sm:px-6">
        <div className="flex items-center gap-3"><span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#A0BDDB]/12 text-[#A0BDDB]"><CircleGauge size={18}/></span><div><p className="text-sm font-semibold">Digital presence report</p><p className="mt-0.5 text-[10px] uppercase tracking-[.15em] text-white/40">Example report layout</p></div></div>
        <span className="rounded-full border border-[#A0BDDB]/25 px-3 py-1 text-[10px] font-semibold text-[#A0BDDB]">Preview</span>
      </div>
      <div className="grid grid-cols-3 border-b border-white/10">
        {[['Website','Performance'],['Search','Visibility'],['Enquiries','Journey']].map(([a,b]) => <div key={a} className="border-r border-white/10 px-3 py-4 last:border-0 sm:px-5"><p className="text-[10px] text-white/45">{a}</p><p className="mt-1 text-xs font-semibold sm:text-sm">{b}</p></div>)}
      </div>
      <div className="p-4 sm:p-6">
        <div className="mb-5 flex items-end justify-between gap-4"><div><p className="text-[10px] font-semibold uppercase tracking-[.16em] text-[#A0BDDB]">Assessment overview</p><p className="mt-2 font-display text-2xl font-semibold tracking-[-.04em] sm:text-3xl">A clearer picture.</p></div><p className="max-w-[15ch] text-right text-[10px] leading-relaxed text-white/40">Scores populate after the audit is connected.</p></div>
        <div className="space-y-2">
          {groups.map((group) => <div key={group.id} className="overflow-hidden rounded-lg border border-white/10 bg-white/[.025]">
            <button type="button" onClick={() => setExpanded(expanded === group.id ? '' : group.id)} aria-expanded={expanded === group.id} className="flex w-full items-center gap-3 px-4 py-4 text-left">
              <span className="flex h-8 w-8 items-center justify-center rounded-md bg-white/[.06] text-[#A0BDDB]">{group.id === 'website' ? <Globe2 size={16}/> : group.id === 'search' ? <Search size={16}/> : <MousePointerClick size={16}/>}</span>
              <span className="min-w-0 flex-1"><span className="block text-xs font-semibold sm:text-sm">{group.title}</span><span className="mt-1 block text-[10px] text-white/40">{group.status}</span></span>
              <span className="font-display text-xl font-semibold text-white/55">{group.score}</span><ChevronDown size={15} className={`text-white/45 transition-transform ${expanded === group.id ? 'rotate-180' : ''}`}/>
            </button>
            {expanded === group.id && <div className="border-t border-white/10 px-4 py-3"><div className="grid gap-2 sm:grid-cols-3">{group.items.map((item) => <div key={item} className="flex items-center gap-2 text-[10px] leading-relaxed text-white/55"><span className="h-1.5 w-1.5 rounded-full bg-[#FB5607]"/>{item}</div>)}</div></div>}
          </div>)}
        </div>
        <div className="mt-5 flex items-center gap-2 rounded-lg border border-[#A0BDDB]/15 bg-[#A0BDDB]/[.06] px-4 py-3 text-[10px] leading-relaxed text-white/55"><ShieldCheck size={15} className="shrink-0 text-[#A0BDDB]"/> Clear findings, transparent checks and practical next steps — no AI-written guesses.</div>
      </div>
    </div>
  );
}

export default function AuditLandingPage() {
  const reduceMotion = useReducedMotion();
  const [email, setEmail] = useState('');
  const [website, setWebsite] = useState('');
  const [business, setBusiness] = useState('');
  const [socials, setSocials] = useState([{ platform: '', url: '' }]);
  const [industry, setIndustry] = useState('');
  const [industrySearch, setIndustrySearch] = useState('');
  const [industryOpen, setIndustryOpen] = useState(false);
  const [notice, setNotice] = useState(false);
  const reveal = reduceMotion ? {} : { initial: { opacity: 0, y: 22 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, amount: 0.18 }, transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] as const } };
  const openIntake = () => window.setTimeout(() => document.getElementById('audit-intake')?.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'center' }), 30);

  return (
    <div className="overflow-hidden bg-[#F4F3EF] text-[#212529]">
      <section className="relative isolate overflow-hidden bg-[#212529] text-[#F7F8FA]">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_78%_20%,rgba(160,189,219,.20),transparent_42%),radial-gradient(ellipse_at_8%_100%,rgba(251,86,7,.13),transparent_38%)]"/>
        <div className="relative mx-auto grid min-h-[660px] max-w-[1440px] grid-cols-1 items-center gap-12 px-6 pb-20 pt-20 sm:px-10 sm:pb-24 lg:grid-cols-12 lg:gap-10 lg:px-16">
          <motion.div {...reveal} className="lg:col-span-6">
            <p className="mb-7 flex items-center gap-3 text-[10px] font-bold uppercase tracking-[.2em] text-[#A0BDDB]"><span className="h-px w-8 bg-[#FB5607]"/>Free business assessment</p>
            <h1 className="max-w-[780px] font-display text-[clamp(3rem,6.7vw,6.25rem)] font-semibold leading-[.98] tracking-[-.065em]">Is your digital presence <span className="text-[#A0BDDB]">working hard enough?</span></h1>
            <p className="mt-8 max-w-[48ch] text-base leading-[1.8] text-white/65 sm:text-lg">Get a clearer view of your website, search foundations and client acquisition journey — with practical opportunities to improve.</p>
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <button onClick={openIntake} className="inline-flex min-h-14 items-center gap-3 rounded-md bg-[#FB5607] px-6 py-4 text-sm font-bold text-[#212529] transition hover:-translate-y-0.5 hover:bg-[#ff7130] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">Get my free audit <ArrowRight size={17}/></button>
              <a href="#how-it-works" className="inline-flex min-h-12 items-center gap-2 text-sm font-semibold text-white/70 transition hover:text-white">How it works <ArrowDown size={15}/></a>
            </div>
            <div className="mt-9 flex flex-wrap gap-x-6 gap-y-2 text-[10px] font-medium text-white/40"><span className="flex items-center gap-2"><Check size={13} className="text-[#A0BDDB]"/>No payment required</span><span className="flex items-center gap-2"><Check size={13} className="text-[#A0BDDB]"/>Clear, practical findings</span><span className="flex items-center gap-2"><Check size={13} className="text-[#A0BDDB]"/>Downloadable report</span></div>
          </motion.div>
          <motion.div {...reveal} transition={reduceMotion ? undefined : { duration: .75, delay: .12, ease: [0.22, 1, 0.36, 1] }} className="lg:col-span-6 lg:pl-5"><AuditPreview/></motion.div>
        </div>
        <div className="h-px bg-white/10"/>
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-3 px-6 py-5 text-[10px] font-semibold uppercase tracking-[.15em] text-white/40 sm:grid-cols-3 sm:px-10 lg:px-16"><span>01 / Website & performance</span><span>02 / Search visibility</span><span>03 / Client acquisition</span></div>
      </section>

      <section className="mx-auto max-w-[1440px] px-6 py-20 sm:px-10 sm:py-28 lg:px-16 lg:py-32">
        <motion.div {...reveal} className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7"><p className="mb-5 text-[10px] font-bold uppercase tracking-[.18em] text-[#68737A]">A useful starting point</p><h2 className="max-w-[780px] font-display text-[clamp(2.5rem,5vw,4.7rem)] font-semibold leading-[1.02] tracking-[-.05em]">Your online presence is a business asset. <span className="text-[#8B969C]">Know how it performs.</span></h2></div>
          <p className="max-w-[42ch] text-sm leading-[1.85] text-[#626B70] lg:col-span-4 lg:col-start-9">The audit looks beyond a single speed score. It checks the important moments between being found, being understood and being contacted.</p>
        </motion.div>
        <div className="mt-14 divide-y divide-[#212529]/15 border-y border-[#212529]/15">
          {pillars.map((pillar) => { const Icon = pillar.icon; return <motion.article key={pillar.number} {...reveal} className="grid grid-cols-1 gap-5 py-8 sm:grid-cols-[72px_1fr_1fr] sm:gap-8 sm:py-10">
            <span className="font-display text-sm font-semibold text-[#A0A9AE]">{pillar.number}</span>
            <div><div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-[#A0BDDB]/25 text-[#334B5D]"><Icon size={19}/></div><h3 className="font-display text-2xl font-semibold tracking-[-.035em] sm:text-3xl">{pillar.title}</h3></div>
            <div><p className="max-w-[48ch] text-sm leading-[1.8] text-[#626B70]">{pillar.description}</p><ul className="mt-5 space-y-2">{pillar.checks.map((check) => <li key={check} className="flex items-center gap-2 text-xs text-[#39434A]"><span className="h-1.5 w-1.5 rounded-full bg-[#FB5607]"/>{check}</li>)}</ul></div>
          </motion.article>})}
        </div>
      </section>

      <section id="how-it-works" className="bg-[#E8ECEE]">
        <div className="mx-auto max-w-[1440px] px-6 py-20 sm:px-10 sm:py-28 lg:px-16 lg:py-32">
          <motion.div {...reveal} className="max-w-[760px]"><p className="mb-5 text-[10px] font-bold uppercase tracking-[.18em] text-[#68737A]">Simple by design</p><h2 className="font-display text-[clamp(2.5rem,5vw,4.6rem)] font-semibold leading-[1.02] tracking-[-.05em]">A useful report, without the runaround.</h2></motion.div>
          <div className="mt-14 grid grid-cols-1 gap-8 border-t border-[#212529]/15 pt-7 sm:grid-cols-3 sm:gap-10">{steps.map((step) => <motion.article key={step.number} {...reveal}><p className="text-xs font-semibold text-[#FB5607]">{step.number}</p><h3 className="mt-6 font-display text-2xl font-semibold tracking-[-.035em]">{step.title}</h3><p className="mt-4 max-w-[34ch] text-sm leading-[1.8] text-[#626B70]">{step.body}</p></motion.article>)}</div>
        </div>
      </section>

      <section className="bg-[#0B1220] text-white">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-12 px-6 py-20 sm:px-10 sm:py-28 lg:grid-cols-12 lg:items-center lg:px-16 lg:py-32">
          <motion.div {...reveal} className="lg:col-span-6"><p className="mb-5 text-[10px] font-bold uppercase tracking-[.18em] text-[#A0BDDB]">What happens next</p><h2 className="font-display text-[clamp(2.6rem,5vw,4.8rem)] font-semibold leading-[1.02] tracking-[-.05em]">Find the gaps. <span className="text-white/45">Choose what to do about them.</span></h2><p className="mt-7 max-w-[48ch] text-sm leading-[1.8] text-white/60">Your report is a starting point, not a sales trap. If you want help, share a little more about your business and we can recommend a practical next step.</p><button onClick={openIntake} className="mt-9 inline-flex min-h-12 items-center gap-3 rounded-md bg-[#FB5607] px-6 py-3 text-sm font-bold text-[#212529] transition hover:bg-[#ff7130]">Start my free audit <ArrowRight size={16}/></button></motion.div>
          <motion.div {...reveal} className="lg:col-span-5 lg:col-start-8"><div className="border-l border-white/15 pl-6 sm:pl-8"><div className="flex items-center gap-3 text-[#A0BDDB]"><Sparkles size={18}/><span className="text-[10px] font-bold uppercase tracking-[.17em]">A clearer next move</span></div><p className="mt-6 font-display text-2xl font-semibold leading-snug tracking-[-.035em]">A website that explains your offer. A journey that makes it easy to enquire. Systems that help you follow through.</p><p className="mt-5 text-sm leading-[1.8] text-white/50">That is the connected digital experience we build at Nathan Scales Marketing.</p></div></motion.div>
        </div>
      </section>

      <section id="audit-intake" className="scroll-mt-28 bg-[#F4F3EF] px-6 py-20 sm:px-10 sm:py-28 lg:px-16 lg:py-32">
        <div className="mx-auto grid max-w-[1180px] grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5"><p className="mb-5 text-[10px] font-bold uppercase tracking-[.18em] text-[#68737A]">Your next step</p><h2 className="font-display text-[clamp(2.6rem,5vw,4.5rem)] font-semibold leading-[1.02] tracking-[-.05em]">Let's take a closer look.</h2><p className="mt-6 max-w-[42ch] text-sm leading-[1.8] text-[#626B70]">The audit starts with a few details about your business and where customers can find you online.</p><div className="mt-8 space-y-4 text-xs text-[#48535A]"><p className="flex items-center gap-3"><ShieldCheck size={16} className="text-[#536F84]"/> Your details are used to prepare your assessment.</p><p className="flex items-center gap-3"><Smartphone size={16} className="text-[#536F84]"/> Designed to work on mobile and desktop.</p><p className="flex items-center gap-3"><Check size={16} className="text-[#536F84]"/> No payment details required.</p></div></div>
          <div className="lg:col-span-6 lg:col-start-7">
            <div className="border border-[#212529]/12 bg-white p-5 sm:p-8">
              <div className="mb-7 flex items-center justify-between"><div><p className="text-[10px] font-bold uppercase tracking-[.16em] text-[#68737A]">Free assessment</p><h3 className="mt-2 font-display text-2xl font-semibold tracking-[-.035em]">Business details</h3></div><span className="text-[10px] text-[#8B969C]">01 / 01</span></div>
              <div className="space-y-5">
                <label className="block"><span className="mb-2 block text-xs font-semibold">Business name</span><input value={business} onChange={(e) => setBusiness(e.target.value)} placeholder="Your business name" className="h-12 w-full rounded-md border border-[#212529]/15 bg-[#FBFBF9] px-4 text-sm outline-none transition focus:border-[#536F84] focus:ring-2 focus:ring-[#A0BDDB]/35"/></label>
                <label className="block"><span className="mb-2 block text-xs font-semibold">Work email</span><input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@company.com" className="h-12 w-full rounded-md border border-[#212529]/15 bg-[#FBFBF9] px-4 text-sm outline-none transition focus:border-[#536F84] focus:ring-2 focus:ring-[#A0BDDB]/35"/></label>
                <label className="block"><span className="mb-2 block text-xs font-semibold">Website URL</span><input type="url" value={website} onChange={(e) => setWebsite(e.target.value)} placeholder="https://yourwebsite.com" className="h-12 w-full rounded-md border border-[#212529]/15 bg-[#FBFBF9] px-4 text-sm outline-none transition focus:border-[#536F84] focus:ring-2 focus:ring-[#A0BDDB]/35"/></label>
                <div>
                  <div className="mb-2 flex items-center justify-between gap-3"><span className="text-xs font-semibold">Social profiles <span className="font-normal text-[#8B969C]">(optional)</span></span><span className="text-[10px] text-[#8B969C]">{socials.length} / 2 added</span></div>
                  <div className="space-y-3">
                    {socials.map((item, index) => <div key={index} className="grid grid-cols-1 gap-2 sm:grid-cols-[minmax(0,.72fr)_minmax(0,1.28fr)]">
                      <select aria-label={"Social platform " + (index+1)} value={item.platform} onChange={(e) => setSocials(current => current.map((x,i) => i===index ? {...x,platform:e.target.value} : x))} className="h-12 w-full rounded-md border border-[#212529]/15 bg-[#FBFBF9] px-3 text-sm text-[#39434A] outline-none focus:border-[#536F84] focus:ring-2 focus:ring-[#A0BDDB]/35"><option value="">Choose platform</option><option value="Instagram">Instagram</option><option value="Facebook">Facebook</option><option value="TikTok">TikTok</option></select>
                      <div className="flex gap-2"><input type="url" aria-label={"Social profile URL " + (index+1)} value={item.url} onChange={(e) => setSocials(current => current.map((x,i) => i===index ? {...x,url:e.target.value} : x))} placeholder="Paste profile URL" className="h-12 min-w-0 flex-1 rounded-md border border-[#212529]/15 bg-[#FBFBF9] px-4 text-sm outline-none transition focus:border-[#536F84] focus:ring-2 focus:ring-[#A0BDDB]/35"/>{socials.length>1 && <button type="button" onClick={() => setSocials(current=>current.filter((_,i)=>i!==index))} aria-label="Remove social profile" className="h-12 w-12 shrink-0 rounded-md border border-[#212529]/15 text-lg text-[#68737A] hover:border-[#FB5607] hover:text-[#B9440B]">×</button>}</div>
                    </div>)}
                  </div>
                  {socials.length<2 && <button type="button" onClick={() => setSocials(current=>[...current,{platform:"",url:""}])} className="mt-3 text-xs font-semibold text-[#536F84] transition hover:text-[#B9440B]">+ Add another social profile</button>}
                  <p className="mt-2 text-[10px] leading-relaxed text-[#8B969C]">Choose up to two platforms: Instagram, Facebook or TikTok.</p>
                </div>
                <div className="relative">
                  <label htmlFor="industry-search" className="mb-2 block text-xs font-semibold">Business type / niche</label>
                  <button type="button" onClick={() => setIndustryOpen(open=>!open)} aria-haspopup="listbox" aria-expanded={industryOpen} className="flex h-12 w-full items-center justify-between rounded-md border border-[#212529]/15 bg-[#FBFBF9] px-4 text-left text-sm text-[#39434A] outline-none transition hover:border-[#536F84] focus:ring-2 focus:ring-[#A0BDDB]/35"><span className={industry ? "text-[#212529]" : "text-[#8B969C]"}>{industry || "Search or select your business type"}</span><ChevronDown size={16} className={industryOpen?"rotate-180":""}/></button>
                  {industryOpen && <div className="absolute z-30 mt-2 w-full overflow-hidden rounded-lg border border-[#212529]/15 bg-white shadow-[0_18px_50px_rgba(33,37,41,.18)]"><div className="border-b border-[#212529]/10 p-3"><div className="relative"><Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#8B969C]"/><input id="industry-search" autoFocus value={industrySearch} onChange={(e)=>setIndustrySearch(e.target.value)} placeholder="Search business types..." className="h-10 w-full rounded-md border border-[#212529]/12 bg-[#F4F3EF] pl-9 pr-3 text-sm outline-none focus:border-[#536F84]"/></div></div><div role="listbox" aria-label="Business types" className="max-h-56 overflow-y-auto p-2">{businessNiches.filter(x=>x.toLowerCase().includes(industrySearch.toLowerCase())).map(x=><button type="button" role="option" aria-selected={industry===x} key={x} onClick={()=>{setIndustry(x);setIndustryOpen(false);setIndustrySearch("");}} className={"block w-full rounded-md px-3 py-2.5 text-left text-sm transition hover:bg-[#E8ECEE] "+(industry===x?"bg-[#E8ECEE] font-semibold text-[#212529]":"text-[#52616C]")}>{x}</button>)}{businessNiches.filter(x=>x.toLowerCase().includes(industrySearch.toLowerCase())).length===0 && <p className="px-3 py-5 text-center text-xs text-[#8B969C]">No matching business type. Try another search.</p>}</div></div>}
                </div>
                <button type="button" onClick={() => setNotice(true)} className="flex min-h-13 w-full items-center justify-center gap-3 rounded-md bg-[#212529] px-5 py-4 text-sm font-bold text-white transition hover:bg-[#343B42] disabled:cursor-not-allowed disabled:opacity-45">Continue to free audit <ArrowRight size={16}/></button>
                <p className="text-center text-[10px] leading-relaxed text-[#8B969C]">The form is a visual preview. Audit submission and data handling will be connected in the next build phase.</p>
                {notice && <p role="status" className="rounded-md bg-[#A0BDDB]/20 px-4 py-3 text-xs leading-relaxed text-[#334B5D]">The audit service is not connected yet. Your details have not been submitted or stored.</p>}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#212529] px-6 py-16 text-white sm:px-10 lg:px-16"><div className="mx-auto flex max-w-[1440px] flex-col gap-6 sm:flex-row sm:items-center sm:justify-between"><div><p className="text-[10px] font-bold uppercase tracking-[.18em] text-[#A0BDDB]">Nathan Scales Marketing</p><h2 className="mt-3 font-display text-3xl font-semibold tracking-[-.04em] sm:text-4xl">Make digital work harder.</h2></div><a href="/contact" className="inline-flex min-h-12 w-fit items-center gap-3 rounded-md border border-white/25 px-5 py-3 text-sm font-semibold transition hover:border-[#A0BDDB] hover:bg-white/[.06]">Talk about a project <ArrowRight size={16}/></a></div></section>
    </div>
  );
}
