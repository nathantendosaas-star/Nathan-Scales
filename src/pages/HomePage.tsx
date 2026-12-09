import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';

interface HomePageProps {
  onOpenForm: () => void;
  setActiveTab: (tab: string) => void;
}

const heroReveal = {
  hidden: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] as const } },
};

const serviceDetails = [
  {
    id: 'web',
    label: 'Websites',
    title: 'Make your offer impossible to misunderstand.',
    description: 'A focused website gives people the context and confidence to take the next step. We shape the message, experience and enquiry path around your business.',
    points: ['Brand-led web design', 'Landing pages and websites', 'Clear enquiry journeys'],
    visualTitle: 'A website built around the next step',
    visualSubtitle: 'A considered first impression',
  },
  {
    id: 'growth',
    label: 'Growth',
    title: 'Turn attention into real conversations.',
    description: 'Bring the right people to a clear offer, then make it easy for them to respond. We connect landing pages, campaigns and follow-up into one useful journey.',
    points: ['Campaign landing pages', 'Lead capture and qualification', 'Conversion-focused journeys'],
    visualTitle: 'From discovery to enquiry',
    visualSubtitle: 'A clearer path for the right customer',
  },
  {
    id: 'systems',
    label: 'Business systems',
    title: 'Make the work behind the scenes work better.',
    description: 'Replace repetitive steps and scattered information with practical digital tools that fit the way your team already operates.',
    points: ['Workflow automation', 'Internal dashboards and portals', 'Connected business tools'],
    visualTitle: 'A more connected way to work',
    visualSubtitle: 'Less repetition. More room to focus.',
  },
];

const reveal = {
  hidden: { opacity: 0, y: 34 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const } },
};

function ServicePreview({ active }: { active: typeof serviceDetails[number] }) {
  return (
    <div className="relative isolate min-h-[390px] overflow-hidden rounded-[1.5rem] border border-white/10 bg-[#151D29] p-4 shadow-[0_35px_100px_rgba(3,10,20,0.35)] sm:min-h-[470px] sm:p-7">
      <div className="pointer-events-none absolute -right-24 -top-28 h-80 w-80 rounded-full bg-[#4E82B9]/20 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 -left-16 h-72 w-72 rounded-full bg-[#FB5607]/10 blur-3xl" />
      <div className="relative flex items-center justify-between border-b border-white/10 pb-4">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-[#FB5607]" />
          <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-white/55">Concept preview</span>
        </div>
        <span className="text-xs text-white/35">Nathan Scales</span>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={active.id}
          initial={{ opacity: 0, y: 16, filter: 'blur(5px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          exit={{ opacity: 0, y: -10, filter: 'blur(4px)' }}
          transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
          className="relative pt-7"
        >
          <div className="mb-5 flex items-center justify-between">
            <div>
              <p className="text-xs text-[#A0BDDB]">{active.label}</p>
              <h3 className="mt-2 max-w-[22ch] font-display text-2xl font-semibold leading-tight tracking-[-0.035em] text-white sm:text-3xl">{active.visualTitle}</h3>
            </div>
            
          </div>

          {active.id === 'web' && (
            <div className="overflow-hidden rounded-xl border border-white/15 bg-[#F4F3EF] text-[#212529] shadow-[0_20px_55px_rgba(0,0,0,.24)]">
              <div className="flex h-9 items-center gap-1.5 border-b border-black/10 px-4">
                <span className="h-2 w-2 rounded-full bg-[#D3D4D0]" /><span className="h-2 w-2 rounded-full bg-[#D3D4D0]" /><span className="h-2 w-2 rounded-full bg-[#D3D4D0]" />
                <span className="ml-3 h-1.5 w-24 rounded-full bg-black/10" />
              </div>
              <div className="grid min-h-[210px] grid-cols-[1.1fr_.9fr]">
                <div className="flex flex-col justify-center p-4 sm:p-6">
                  <span className="text-[9px] font-bold uppercase tracking-[.15em] text-[#7C858A]">A better first impression</span>
                  <div className="mt-3 space-y-2"><div className="h-3 w-full rounded-sm bg-[#212529]" /><div className="h-3 w-4/5 rounded-sm bg-[#212529]" /><div className="h-3 w-2/3 rounded-sm bg-[#212529]" /></div>
                  <div className="mt-4 h-1.5 w-full rounded-full bg-[#D7D9D5]" /><div className="mt-2 h-1.5 w-4/5 rounded-full bg-[#D7D9D5]" />
                  <div className="mt-5 h-8 w-24 rounded-md bg-[#FB5607]" />
                </div>
                <div className="relative m-3 overflow-hidden rounded-lg bg-[#B9CBD7] sm:m-4">
                  <div className="absolute -right-7 top-4 h-32 w-32 rounded-full bg-[#8FAEC2]" />
                  <div className="absolute -bottom-12 -left-7 h-36 w-36 rounded-full border-[16px] border-[#212529]" />
                  <div className="absolute bottom-6 right-5 h-12 w-12 rounded-full bg-[#FB5607]" />
                </div>
              </div>
            </div>
          )}

          {active.id === 'growth' && (
            <div className="rounded-xl border border-white/15 bg-[#202A38] p-4 sm:p-5">
              <div className="flex items-center justify-between border-b border-white/10 pb-4"><span className="text-xs font-medium text-white/75">Customer journey</span><span className="text-[10px] text-[#A0BDDB]">Illustrative flow</span></div>
              <div className="grid grid-cols-3 gap-2 pt-6">
                {['Discover', 'Explore', 'Enquire'].map((step, i) => <div key={step} className="relative">
                  <div className={`flex aspect-square items-center justify-center rounded-xl border ${i === 2 ? 'border-[#FB5607]/70 bg-[#FB5607]/10' : 'border-white/10 bg-white/[0.04]'}`}>
                    <span className={`text-2xl font-semibold ${i === 2 ? 'text-[#FB5607]' : 'text-[#A0BDDB]'}`}>{['◎', '◫', '●'][i]}</span>
                  </div>
                  <p className="mt-3 text-center text-[11px] font-medium text-white/75">{step}</p>
                </div>)}
              </div>
              <div className="mt-6 rounded-lg border border-white/10 bg-[#111A26] p-4">
                <div className="flex items-center justify-between"><span className="text-xs text-white/55">Enquiry received</span><span className="rounded-full bg-[#A0BDDB]/10 px-2 py-1 text-[9px] text-[#A0BDDB]">Example</span></div>
                <div className="mt-3 h-2 w-3/4 rounded-full bg-white/65" /><div className="mt-2 h-2 w-1/2 rounded-full bg-white/20" />
              </div>
            </div>
          )}

          {active.id === 'systems' && (
            <div className="rounded-xl border border-white/15 bg-[#202A38] p-4 sm:p-5">
              <div className="flex items-center justify-between border-b border-white/10 pb-4"><span className="text-xs font-medium text-white/75">Connected workflow</span><span className="text-[10px] text-[#A0BDDB]">Concept</span></div>
              <div className="grid grid-cols-[1fr_28px_1fr] items-center gap-2 py-6">
                <div className="space-y-3">
                  {['New request', 'Customer details', 'Task update'].map((item) => <div key={item} className="rounded-lg border border-white/10 bg-[#111A26] px-3 py-3 text-[10px] text-white/75 sm:text-xs">{item}</div>)}
                </div>
                <div className="flex items-center justify-center text-2xl text-[#A0BDDB]">•••</div>
                <div className="rounded-xl border border-[#A0BDDB]/30 bg-[#A0BDDB]/10 p-3 text-center">
                  <div className="mx-auto flex h-9 w-9 items-center justify-center rounded-full bg-[#A0BDDB]/15 text-lg text-[#A0BDDB]">✳</div>
                  <p className="mt-3 text-[10px] font-semibold text-white sm:text-xs">One clear workspace</p>
                  <p className="mt-2 text-[9px] leading-relaxed text-white/45">Information in one place</p>
                </div>
              </div>
            </div>
          )}
          <p className="mt-4 text-xs text-white/45">{active.visualSubtitle}. Illustrative interface, not a live client system.</p>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

export default function HomePage({ onOpenForm, setActiveTab }: HomePageProps) {
  const shouldReduceMotion = useReducedMotion();
  const [activeService, setActiveService] = useState('web');
  const selectedService = serviceDetails.find((item) => item.id === activeService) ?? serviceDetails[0];

  const navigateTo = (tab: string, e?: React.MouseEvent) => {
    if (e && (e.ctrlKey || e.metaKey)) return;
    if (e) e.preventDefault();
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="overflow-hidden bg-[#F4F3EF] text-[#212529]">
      {/* The approved hero is intentionally preserved. */}
      <section id="home-hero" className="ns-hero relative isolate flex min-h-[calc(100svh-6rem)] items-center overflow-hidden text-[#F7F8FA]">
        <div className="ns-hero-glow pointer-events-none absolute inset-0" aria-hidden="true" />
        <div className="relative z-10 mx-auto flex min-h-[calc(100svh-6rem)] w-full max-w-[1440px] flex-col justify-center px-6 pb-16 pt-12 sm:px-10 lg:px-16">
          <p className="mb-8 text-xs font-semibold uppercase tracking-[0.12em] text-[#C0D8EC]/80">Nathan Scales Marketing</p>
          <motion.h1 initial={shouldReduceMotion ? false : 'hidden'} animate="visible" variants={heroReveal} className="max-w-[850px] font-display text-[clamp(3.15rem,8.2vw,7rem)] font-semibold leading-[0.98] tracking-[-0.065em]">
            Make digital<br/><span className="text-[#D2DCE8]">work harder.</span>
          </motion.h1>
          <div className="mt-9 flex items-center gap-4">
            <span className="h-px w-12 shrink-0 bg-[#FB5607]" />
            <p className="max-w-[42ch] text-base leading-[1.6] text-white/75">Strategy, design and systems that move business forward.</p>
          </div>
          <div className="mt-12 flex flex-wrap items-center gap-x-7 gap-y-4 sm:mt-16">
            <button onClick={onOpenForm} className="inline-flex min-h-12 items-center justify-center rounded-md bg-[#FB5607] px-6 py-3 text-base font-bold text-[#212529] transition-colors hover:bg-[#ff7130] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">Start a project</button>
            <a href="/services" onClick={(e) => navigateTo('services', e)} className="text-base font-semibold text-white underline decoration-white/55 decoration-1 underline-offset-4 transition-colors hover:text-[#A0BDDB]">What we do</a>
          </div>
        </div>
        <div className="pointer-events-none absolute bottom-0 left-0 h-px w-full bg-white/15" />
      </section>

      {/* A quieter brand statement follows the dramatic hero. */}
      <section className="relative bg-[#0B1220] text-[#F3F6FB]">
        <motion.div initial={shouldReduceMotion ? false : 'hidden'} whileInView="visible" viewport={{ once: true, amount: 0.25 }} variants={reveal} className="mx-auto grid max-w-[1440px] grid-cols-1 gap-8 px-6 py-24 sm:px-10 sm:py-32 lg:grid-cols-12 lg:gap-10 lg:px-16 lg:py-40">
          <div className="lg:col-span-9 lg:col-start-3">
            <p className="mb-7 text-xs font-bold uppercase tracking-[0.18em] text-[#A0BDDB]">Built around your business</p>
            <h2 className="max-w-[1000px] font-display text-[clamp(2.3rem,5vw,5rem)] font-semibold leading-[1.02] tracking-[-0.045em]">A good website brings in customers, not just visitors. <span className="text-white/45">We build ones that do.</span></h2>
            <p className="mt-8 max-w-[56ch] text-lg leading-[1.7] text-white/65">We design and build websites, online marketing and business tools for companies in Uganda and beyond.</p>
          </div>
        </motion.div>
      </section>

      {/* Free audit entry point: a new acquisition route that complements the existing project CTA. */}
      <section className="relative overflow-hidden bg-[#E8ECEE] px-6 py-20 sm:px-10 sm:py-24 lg:px-16">
        <div className="pointer-events-none absolute -right-24 -top-28 h-96 w-96 rounded-full bg-[#A0BDDB]/30 blur-[90px]" />
        <div className="relative mx-auto grid max-w-[1440px] grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <p className="mb-5 flex items-center gap-3 text-[10px] font-bold uppercase tracking-[.18em] text-[#68737A]"><span className="h-px w-8 bg-[#FB5607]"/>A clearer starting point</p>
            <h2 className="max-w-[760px] font-display text-[clamp(2.5rem,5vw,4.5rem)] font-semibold leading-[1.02] tracking-[-.05em]">Find out what's holding your digital presence back.</h2>
            <p className="mt-6 max-w-[54ch] text-sm leading-[1.8] text-[#626B70]">Get a structured look at your website, search foundations and client acquisition journey — then decide what to improve next.</p>
          </div>
          <div className="flex flex-col items-start gap-5 lg:col-span-4 lg:col-start-9 lg:items-start">
            <div className="flex flex-wrap gap-2 text-[10px] font-semibold uppercase tracking-[.12em] text-[#52616C]"><span className="rounded-full border border-[#212529]/15 px-3 py-2">Website</span><span className="rounded-full border border-[#212529]/15 px-3 py-2">SEO</span><span className="rounded-full border border-[#212529]/15 px-3 py-2">Enquiries</span></div>
            <a href="/audit" onClick={(e) => navigateTo('audit', e)} className="inline-flex min-h-14 items-center gap-3 rounded-md bg-[#212529] px-6 py-4 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-[#343B42] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FB5607]">Get your free audit <span aria-hidden="true">↗</span></a>
            <p className="text-[10px] text-[#68737A]">A practical assessment from Nathan Scales Marketing.</p>
          </div>
        </div>
      </section>

      {/* Primero-inspired platform story, translated into the agency's three capabilities. */}
      <section className="relative bg-[#16191F] text-[#F3F6FB]">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_80%_0%,rgba(160,189,219,.13),transparent_45%)]" />
        <div className="relative mx-auto max-w-[1440px] px-6 py-20 sm:px-10 sm:py-28 lg:px-16 lg:py-32">
          <motion.div initial={shouldReduceMotion ? false : 'hidden'} whileInView="visible" viewport={{ once: true, amount: 0.2 }} variants={reveal} className="mb-12 grid grid-cols-1 gap-6 lg:mb-16 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <p className="mb-5 text-xs font-bold uppercase tracking-[0.18em] text-[#A0BDDB]">What we do</p>
              <h2 className="max-w-[850px] font-display text-[clamp(2.6rem,5.5vw,5.25rem)] font-semibold leading-[1.02] tracking-[-0.045em]">One connected digital experience. Built to move business forward.</h2>
            </div>
            <p className="max-w-[38ch] text-base leading-[1.7] text-white/60 lg:col-span-4 lg:justify-self-end">Strategy, design and technology working together—so the experience feels joined up from first impression to follow-through.</p>
          </motion.div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5">
              <div className="border-y border-white/15">
                {serviceDetails.map((item) => (
                  <button key={item.id} onClick={() => setActiveService(item.id)} aria-pressed={activeService === item.id} className={`group flex w-full items-start gap-5 border-b border-white/10 py-6 text-left transition-colors last:border-b-0 sm:py-7 ${activeService === item.id ? 'text-white' : 'text-white/50 hover:text-white/85'}`}>
                    <span className="min-w-0 flex-1">
                      <span className="flex items-center justify-between gap-4">
                        <span className="font-display text-2xl font-semibold tracking-[-0.03em] sm:text-3xl">{item.label}</span>
                      </span>
                      <AnimatePresence initial={false}>
                        {activeService === item.id && (
                          <motion.span initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} transition={{ duration: 0.3 }} className="block overflow-hidden">
                            <span className="mt-4 block max-w-[44ch] text-sm leading-[1.7] text-white/65">{item.description}</span>
                            <span className="mt-4 flex flex-wrap gap-x-4 gap-y-2">
                              {item.points.map((point) => <span key={point} className="text-[11px] text-[#A0BDDB]">— {point}</span>)}
                            </span>
                          </motion.span>
                        )}
                      </AnimatePresence>
                    </span>
                  </button>
                ))}
              </div>
              <button onClick={() => navigateTo('services')} className="mt-8 inline-flex min-h-12 items-center rounded-full border border-white/25 px-5 text-sm font-semibold text-white transition-colors hover:border-[#A0BDDB] hover:bg-white/[0.06]">Explore our services</button>
            </div>
            <div className="lg:col-span-7">
              <ServicePreview active={selectedService} />
            </div>
          </div>
        </div>
      </section>

      {/* A connected journey, expressed as one continuous experience rather than a stack of cards. */}
      <section className="relative overflow-hidden bg-[#E8ECEE]">
        <div className="pointer-events-none absolute -right-40 top-0 h-[560px] w-[560px] rounded-full bg-[#A0BDDB]/25 blur-[100px]" />
        <div className="relative mx-auto max-w-[1440px] px-6 py-20 sm:px-10 sm:py-28 lg:px-16 lg:py-32">
          <motion.div initial={shouldReduceMotion ? false : 'hidden'} whileInView="visible" viewport={{ once: true, amount: 0.25 }} variants={reveal} className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="mb-5 text-xs font-bold uppercase tracking-[0.18em] text-[#52616C]">The bigger picture</p>
              <h2 className="max-w-[13ch] font-display text-[clamp(2.5rem,5vw,4.8rem)] font-semibold leading-[1.02] tracking-[-0.045em] text-[#111923]">A better experience at every step.</h2>
            </div>
            <p className="max-w-[42ch] text-base leading-[1.75] text-[#4A5258] lg:col-span-4 lg:col-start-9">Your website, marketing and business systems should work as one. We connect the moments that turn attention into a real customer relationship.</p>
          </motion.div>
          <motion.div initial={shouldReduceMotion ? false : 'hidden'} whileInView="visible" viewport={{ once: true, amount: 0.2 }} variants={reveal} className="relative mt-16 overflow-hidden rounded-[1.5rem] bg-[#0B1220] text-[#F3F6FB] shadow-[0_35px_90px_rgba(11,18,32,.18)] sm:mt-20">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_85%_0%,rgba(160,189,219,.16),transparent_48%)]" />
            <div className="relative px-6 py-8 sm:px-10 sm:py-12 lg:px-14 lg:py-14">
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/15 pb-6">
                <span className="text-sm font-semibold">The customer experience</span>
                <span className="text-[10px] font-medium uppercase tracking-[.16em] text-[#A0BDDB]">From first impression to lasting connection</span>
              </div>
              <div className="grid grid-cols-1 divide-y divide-white/15 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
                {[
                  { title: 'Attract', kicker: 'Be discovered', body: 'A clear message and a strong first impression bring the right people closer.' },
                  { title: 'Connect', kicker: 'Make it easy', body: 'A focused digital experience turns interest into a meaningful enquiry.' },
                  { title: 'Follow through', kicker: 'Keep momentum', body: 'Useful tools and thoughtful follow-up help the relationship move forward.' },
                ].map((stage, index) => (
                  <div key={stage.title} className="relative py-8 sm:px-7 sm:py-7 lg:px-9">
                    <p className="text-[10px] font-semibold uppercase tracking-[.16em] text-[#A0BDDB]">{stage.kicker}</p>
                    <h3 className="mt-5 font-display text-[clamp(2rem,3vw,3rem)] font-semibold leading-none tracking-[-.045em] text-white">{stage.title}</h3>
                    <p className="mt-5 max-w-[30ch] text-sm leading-[1.8] text-white/60">{stage.body}</p>
                    <div className="mt-8 h-[2px] w-full bg-white/10"><div className={'h-full ' + (index === 2 ? 'w-full bg-[#FB5607]' : 'w-2/3 bg-[#A0BDDB]')} /></div>
                  </div>
                ))}
              </div>
              <div className="mt-5 flex flex-col gap-4 border-t border-white/15 pt-6 sm:flex-row sm:items-center sm:justify-between">
                <div><p className="text-sm font-semibold text-white">One connected experience.</p><p className="mt-1 text-xs leading-relaxed text-white/50">Designed around how your business actually works.</p></div>
                <span className="inline-flex w-fit items-center rounded-full border border-[#A0BDDB]/35 px-4 py-2 text-[10px] font-semibold uppercase tracking-[.14em] text-[#A0BDDB]">Illustrative model</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Three-stage delivery narrative, with restrained motion. */}
      <section className="bg-[#0B1220] text-[#F3F6FB]">
        <div className="mx-auto max-w-[1440px] px-6 py-24 sm:px-10 sm:py-32 lg:px-16">
          <motion.div initial={shouldReduceMotion ? false : 'hidden'} whileInView="visible" viewport={{ once: true, amount: 0.25 }} variants={reveal} className="mb-14 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7"><p className="mb-5 text-xs font-bold uppercase tracking-[.18em] text-[#A0BDDB]">How we work</p><h2 className="max-w-[700px] font-display text-[clamp(2.6rem,5vw,4.8rem)] font-semibold leading-[1.02] tracking-[-.045em]">From the first conversation to work in the real world.</h2></div>
            <p className="max-w-[38ch] text-base leading-[1.7] text-white/60 lg:col-span-4 lg:col-start-9">A small, focused process. Clear decisions, purposeful design and a launch that is ready to be used.</p>
          </motion.div>
          <div className="grid grid-cols-1 gap-8 border-t border-white/20 pt-7 sm:grid-cols-3 sm:gap-7">
            {[
              { title: 'Understand', body: 'We learn how your business works, who you need to reach and what the project should make easier.' },
              { title: 'Build', body: 'We shape the experience, develop the right tools and keep you involved in the decisions that matter.' },
              { title: 'Launch', body: 'We test the details, prepare the work for real use and help you decide what to improve next.' },
            ].map((step) => (
              <motion.article key={step.title} initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.25 }} transition={{ duration: 0.6 }} className="group">
                <h3 className="mt-7 font-display text-3xl font-semibold tracking-[-.04em] transition-colors duration-300 group-hover:text-[#A0BDDB]">{step.title}</h3>
                <p className="mt-4 max-w-[38ch] text-sm leading-[1.8] text-[#596268]">{step.body}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Editorial close: clear invitation, no invented proof or metrics. */}
      <section id="home-final-cta" className="relative isolate overflow-hidden bg-[#212529] px-6 py-24 text-[#F7F8FA] sm:px-10 sm:py-32 lg:px-16">
        <div className="pointer-events-none absolute -right-32 -top-40 h-[520px] w-[520px] rounded-full border border-[#A0BDDB]/15" />
        <div className="pointer-events-none absolute -right-12 -top-20 h-[360px] w-[360px] rounded-full border border-[#A0BDDB]/10" />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_78%_20%,rgba(160,189,219,.13),transparent_45%)]" />
        <motion.div initial={shouldReduceMotion ? false : 'hidden'} whileInView="visible" viewport={{ once: true, amount: 0.25 }} variants={reveal} className="relative mx-auto flex max-w-[1440px] flex-col items-start justify-between gap-10 lg:flex-row lg:items-end">
          <div className="max-w-[780px]">
            <p className="mb-6 text-xs font-bold uppercase tracking-[.18em] text-[#A0BDDB]">Start a conversation</p>
            <h2 className="max-w-[16ch] font-display text-[clamp(2.8rem,5.5vw,5.4rem)] font-semibold leading-[1.01] tracking-[-.05em]">Tell us what you need. We’ll tell you what it takes.</h2>
            <p className="mt-7 max-w-[58ch] text-base leading-[1.7] text-white/65">Share a few details about your business and your goal. We’ll reply with next steps.</p>
          </div>
          <button onClick={onOpenForm} className="inline-flex min-h-14 shrink-0 items-center justify-center rounded-full bg-[#F4F3EF] px-8 py-4 text-sm font-bold text-[#212529] shadow-[0_8px_30px_rgba(255,255,255,.10)] transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-[0_14px_40px_rgba(255,255,255,.16)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A0BDDB]">Start a project</button>
        </motion.div>
      </section>
    </div>
  );
}
