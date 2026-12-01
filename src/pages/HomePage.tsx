import { motion } from 'motion/react';

interface HomePageProps {
  onOpenForm: () => void;
  setActiveTab: (tab: string) => void;
}

const reveal = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] as const } },
};

export default function HomePage({ onOpenForm, setActiveTab }: HomePageProps) {
  const navigateTo = (tab: string, e?: React.MouseEvent) => {
    if (e && (e.ctrlKey || e.metaKey)) return;
    if (e) e.preventDefault();
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="bg-[#F4F3EF] text-[#212529] pb-0">
      {/* HERO — an editorial opening, not a centered template */}
      <section className="relative isolate overflow-hidden bg-[#212529] text-[#F7F7F4]">
        <div className="pointer-events-none absolute -right-40 top-[-18rem] h-[42rem] w-[42rem] rounded-full border border-white/10" />
        <div className="pointer-events-none absolute -right-16 top-[-12rem] h-[30rem] w-[30rem] rounded-full border border-white/10" />
        <div className="mx-auto grid min-h-[690px] max-w-[1440px] grid-cols-1 items-center gap-12 px-6 pb-16 pt-12 sm:px-10 lg:grid-cols-12 lg:gap-6 lg:px-16 lg:pb-20 lg:pt-16">
          <div className="relative z-10 lg:col-span-7">
            <motion.p initial="hidden" animate="visible" variants={reveal} className="mb-8 flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.24em] text-[#A0BDDB]">
              <span className="h-px w-9 bg-[#FB5607]" />
              Nathan Scales Marketing · Kampala & beyond
            </motion.p>
            <motion.h1
              initial="hidden"
              animate="visible"
              variants={{ ...reveal, visible: { ...reveal.visible, transition: { ...reveal.visible.transition, delay: 0.08 } } }}
              className="max-w-[900px] font-display text-[clamp(3.25rem,7.2vw,7.2rem)] font-extrabold leading-[0.94] tracking-[-0.065em] text-[#F7F7F4]"
            >
              Make your next
              <span className="block text-[#A0BDDB]">move matter.</span>
            </motion.h1>
            <motion.div initial="hidden" animate="visible" variants={{ ...reveal, visible: { ...reveal.visible, transition: { ...reveal.visible.transition, delay: 0.2 } } }} className="mt-9 grid max-w-[660px] grid-cols-1 gap-8 sm:grid-cols-[1fr_auto] sm:items-end">
              <p className="max-w-[48ch] text-[15px] leading-[1.85] text-white/65 sm:text-base">
                We build the digital presence and practical systems behind businesses ready to grow — from the first impression to the work happening behind the scenes.
              </p>
              <div className="flex flex-col gap-3 sm:min-w-[190px]">
                <button onClick={onOpenForm} className="group inline-flex items-center justify-between gap-6 bg-[#FB5607] px-5 py-4 text-left text-sm font-bold text-[#171717] transition-colors hover:bg-[#ff7130] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A0BDDB]">
                  Start a project <span className="text-lg transition-transform group-hover:translate-x-1">↗</span>
                </button>
                <a href="/work" onClick={(e) => navigateTo('work', e)} className="inline-flex items-center justify-between border-b border-white/25 pb-2 text-sm text-white/75 transition-colors hover:border-[#A0BDDB] hover:text-white">
                  See what we build <span>↓</span>
                </a>
              </div>
            </motion.div>
            <motion.div initial="hidden" animate="visible" variants={{ ...reveal, visible: { ...reveal.visible, transition: { ...reveal.visible.transition, delay: 0.32 } } }} className="mt-16 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-white/15 pt-5 text-[10px] font-semibold uppercase tracking-[0.2em] text-white/45">
              <span>Strategy</span><span>Digital design</span><span>Development</span><span>Growth systems</span>
            </motion.div>
          </div>

          {/* Bespoke interface composition: a working-business scene, not a generic feature card */}
          <motion.div initial={{ opacity: 0, x: 32 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.85, delay: 0.18, ease: [0.22, 1, 0.36, 1] }} className="relative mx-auto w-full max-w-[620px] lg:col-span-5 lg:ml-auto lg:mt-10">
            <div className="relative min-h-[410px] sm:min-h-[480px]">
              <div className="absolute right-0 top-0 h-[88%] w-[88%] overflow-hidden border border-white/15 bg-[#30383E] shadow-[0_35px_100px_rgba(0,0,0,0.32)]">
                <div className="flex h-10 items-center justify-between border-b border-white/10 px-4">
                  <span className="text-[9px] font-bold tracking-[0.2em] text-white/55">FIELDNOTES / DIGITAL</span>
                  <span className="flex gap-1"><i className="h-1.5 w-1.5 rounded-full bg-white/30"/><i className="h-1.5 w-1.5 rounded-full bg-white/30"/><i className="h-1.5 w-1.5 rounded-full bg-white/30"/></span>
                </div>
                <div className="relative flex h-[calc(100%-40px)] flex-col justify-between overflow-hidden p-5 sm:p-7">
                  <div className="absolute right-[-3rem] top-10 h-64 w-64 rounded-full border border-[#A0BDDB]/30" />
                  <div className="absolute right-[-1rem] top-24 h-44 w-44 rounded-full border border-[#A0BDDB]/20" />
                  <div className="relative">
                    <p className="text-[9px] uppercase tracking-[0.22em] text-[#A0BDDB]">Digital storefront / 001</p>
                    <h2 className="mt-5 max-w-[330px] font-display text-3xl font-bold leading-[1.02] tracking-[-0.05em] text-white sm:text-4xl">A better way to meet your next customer.</h2>
                    <p className="mt-4 max-w-[250px] text-[11px] leading-relaxed text-white/55">A considered digital experience, designed around the decisions people need to make.</p>
                  </div>
                  <div className="relative mt-10 grid grid-cols-[1.15fr_0.85fr] gap-2">
                    <div className="flex min-h-[118px] flex-col justify-between bg-[#A0BDDB] p-3 text-[#212529]">
                      <span className="text-[8px] font-bold uppercase tracking-[0.18em]">01 / Discover</span>
                      <span className="font-display text-xl font-bold leading-none">Clear<br/>direction.</span>
                    </div>
                    <div className="flex min-h-[118px] flex-col justify-between border border-white/20 p-3">
                      <span className="text-[8px] font-bold uppercase tracking-[0.18em] text-white/50">02 / Connect</span>
                      <span className="text-2xl text-[#FB5607]">↗</span>
                      <span className="text-[10px] text-white/70">A simpler next step.</span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="absolute bottom-0 left-0 w-[52%] border border-[#212529]/15 bg-[#E5E1D9] p-4 text-[#212529] shadow-[0_24px_60px_rgba(0,0,0,0.25)] sm:p-5">
                <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-[#687078]">Behind the experience</p>
                <div className="mt-5 flex items-end justify-between">
                  <div><p className="font-display text-3xl font-bold tracking-[-0.06em]">01—03</p><p className="mt-1 text-[9px] uppercase tracking-[0.15em] text-[#687078]">Design · Build · Grow</p></div>
                  <span className="text-2xl text-[#FB5607]">↗</span>
                </div>
                <div className="mt-5 h-[3px] w-full bg-[#212529]/10"><div className="h-full w-[68%] bg-[#FB5607]"/></div>
              </div>
              <div className="absolute -bottom-3 right-1 text-[9px] font-semibold uppercase tracking-[0.2em] text-white/40">An independent digital partner</div>
            </div>
          </motion.div>
        </div>
        <div className="h-[5px] w-full bg-[#FB5607]" />
      </section>

      {/* Positioning — use typography and space instead of a boxed quote */}
      <section className="mx-auto max-w-[1440px] px-6 py-24 sm:px-10 md:py-32 lg:px-16">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.35 }} variants={reveal} className="grid grid-cols-1 gap-8 md:grid-cols-12">
          <p className="pt-3 text-[10px] font-bold uppercase tracking-[0.22em] text-[#737B80] md:col-span-3">A more useful kind of digital</p>
          <div className="md:col-span-9">
            <h2 className="max-w-[1000px] font-display text-[clamp(2rem,4.3vw,4.5rem)] font-bold leading-[1.08] tracking-[-0.055em]">
              Good design earns attention. <span className="text-[#737B80]">Good systems turn that attention into progress.</span>
            </h2>
            <div className="mt-9 flex flex-col gap-5 border-t border-[#212529]/15 pt-5 sm:flex-row sm:items-start sm:justify-between">
              <p className="max-w-[47ch] text-sm leading-[1.85] text-[#626A70]">Your website, marketing and operations should work together. We bring those pieces into one connected experience, shaped around the way your business actually works.</p>
              <a href="/about" onClick={(e) => navigateTo('about', e)} className="shrink-0 text-sm font-semibold text-[#212529] underline decoration-[#FB5607] decoration-2 underline-offset-4 hover:text-[#FB5607]">How we think about the work ↗</a>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Capabilities — three distinct editorial bands, deliberately not three cards */}
      <section className="border-y border-[#212529]/15 bg-[#E9E7E1]">
        <div className="mx-auto max-w-[1440px] px-6 py-20 sm:px-10 md:py-28 lg:px-16">
          <div className="mb-12 flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div><p className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#737B80]">What we bring together</p><h2 className="mt-4 max-w-[620px] font-display text-4xl font-bold leading-[1.02] tracking-[-0.055em] sm:text-5xl">Three disciplines.<br/>One connected outcome.</h2></div>
            <a href="/services" onClick={(e) => navigateTo('services', e)} className="mb-1 inline-flex items-center gap-3 border-b border-[#212529]/35 pb-2 text-sm font-semibold hover:border-[#FB5607]">Explore all services <span className="text-[#FB5607]">↗</span></a>
          </div>

          <div className="border-t border-[#212529]/20">
            <a href="/services" onClick={(e) => navigateTo('services', e)} className="group grid grid-cols-1 gap-5 border-b border-[#212529]/20 py-8 transition-colors hover:bg-white/35 md:grid-cols-12 md:gap-6 md:py-10">
              <span className="font-display text-2xl font-bold tracking-[-0.05em] text-[#FB5607] md:col-span-1">01</span>
              <div className="md:col-span-5"><h3 className="font-display text-3xl font-bold tracking-[-0.05em] sm:text-4xl">Web experiences</h3><p className="mt-3 max-w-[42ch] text-sm leading-[1.8] text-[#626A70]">Websites and landing pages that make your value clear, build trust and turn interest into enquiries.</p></div>
              <div className="flex flex-wrap content-start gap-x-5 gap-y-2 text-[11px] font-medium text-[#626A70] md:col-span-5 md:pt-3"><span>Strategy & structure</span><span>UX / UI design</span><span>Development</span><span>Conversion journeys</span></div>
              <span className="text-2xl transition-transform group-hover:translate-x-1 group-hover:text-[#FB5607] md:col-span-1 md:justify-self-end">↗</span>
            </a>
            <a href="/services" onClick={(e) => navigateTo('services', e)} className="group grid grid-cols-1 gap-5 border-b border-[#212529]/20 py-8 transition-colors hover:bg-white/35 md:grid-cols-12 md:gap-6 md:py-10">
              <span className="font-display text-2xl font-bold tracking-[-0.05em] text-[#FB5607] md:col-span-1">02</span>
              <div className="md:col-span-5"><h3 className="font-display text-3xl font-bold tracking-[-0.05em] sm:text-4xl">Digital growth</h3><p className="mt-3 max-w-[42ch] text-sm leading-[1.8] text-[#626A70]">Acquisition journeys that connect the right audience to the right offer, then make it easier to take action.</p></div>
              <div className="flex flex-wrap content-start gap-x-5 gap-y-2 text-[11px] font-medium text-[#626A70] md:col-span-5 md:pt-3"><span>Lead generation</span><span>Landing pages</span><span>Campaign funnels</span><span>Follow-up workflows</span></div>
              <span className="text-2xl transition-transform group-hover:translate-x-1 group-hover:text-[#FB5607] md:col-span-1 md:justify-self-end">↗</span>
            </a>
            <a href="/services" onClick={(e) => navigateTo('services', e)} className="group grid grid-cols-1 gap-5 border-b border-[#212529]/20 py-8 transition-colors hover:bg-white/35 md:grid-cols-12 md:gap-6 md:py-10">
              <span className="font-display text-2xl font-bold tracking-[-0.05em] text-[#FB5607] md:col-span-1">03</span>
              <div className="md:col-span-5"><h3 className="font-display text-3xl font-bold tracking-[-0.05em] sm:text-4xl">Business systems</h3><p className="mt-3 max-w-[42ch] text-sm leading-[1.8] text-[#626A70]">Practical software and automation that reduce repetitive work and give teams a clearer view of what is happening.</p></div>
              <div className="flex flex-wrap content-start gap-x-5 gap-y-2 text-[11px] font-medium text-[#626A70] md:col-span-5 md:pt-3"><span>Internal tools</span><span>Dashboards</span><span>Workflow automation</span><span>Integrations</span></div>
              <span className="text-2xl transition-transform group-hover:translate-x-1 group-hover:text-[#FB5607] md:col-span-1 md:justify-self-end">↗</span>
            </a>
          </div>
        </div>
      </section>

      {/* Work — asymmetric visual showcase, not a uniform card collection */}
      <section className="mx-auto max-w-[1440px] px-6 py-24 sm:px-10 md:py-32 lg:px-16">
        <div className="mb-12 grid grid-cols-1 gap-6 md:grid-cols-12 md:items-end">
          <div className="md:col-span-8"><p className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#737B80]">Selected work & experiments</p><h2 className="mt-4 font-display text-4xl font-bold tracking-[-0.055em] sm:text-6xl">Built to do more<br/>than look good.</h2></div>
          <div className="md:col-span-4 md:justify-self-end"><p className="max-w-[34ch] text-sm leading-[1.8] text-[#626A70]">A look at the digital experiences, workflows and systems behind the work.</p><a href="/work" onClick={(e) => navigateTo('work', e)} className="mt-5 inline-flex items-center gap-3 text-sm font-semibold underline decoration-[#FB5607] decoration-2 underline-offset-4">Explore the work <span>↗</span></a></div>
        </div>

        <a href="/work" onClick={(e) => navigateTo('work', e)} className="group block">
          <div className="grid grid-cols-1 overflow-hidden bg-[#212529] text-white lg:grid-cols-12">
            <div className="relative min-h-[330px] overflow-hidden bg-[#30383E] p-6 sm:min-h-[430px] sm:p-10 lg:col-span-7">
              <div className="absolute -right-16 top-[-6rem] h-[28rem] w-[28rem] rounded-full border border-[#A0BDDB]/25"/>
              <div className="absolute right-10 top-10 h-[19rem] w-[19rem] rounded-full border border-[#A0BDDB]/20"/>
              <div className="relative flex h-full min-h-[290px] flex-col justify-between">
                <div className="flex items-center justify-between text-[9px] font-semibold uppercase tracking-[0.2em] text-white/55"><span>Lead research / workflow design</span><span>01</span></div>
                <div className="relative ml-auto w-[88%] border border-white/15 bg-[#212529] p-4 shadow-2xl sm:w-[78%] sm:p-6">
                  <div className="flex items-center justify-between border-b border-white/10 pb-3 text-[9px] uppercase tracking-[0.15em] text-white/50"><span>Prospect intelligence</span><span className="text-[#A0BDDB]">Research view</span></div>
                  <div className="mt-5 grid grid-cols-[1fr_auto] gap-4">
                    <div><p className="text-[9px] uppercase tracking-[0.15em] text-white/40">Company profile</p><p className="mt-2 font-display text-xl font-bold">Qualified prospect</p><p className="mt-1 text-[10px] text-white/50">Signals · fit · contact path</p></div>
                    <div className="flex h-12 w-12 items-center justify-center bg-[#A0BDDB] text-xl text-[#212529]">↗</div>
                  </div>
                  <div className="mt-6 space-y-2">
                    <div className="h-1.5 w-full bg-white/10"><div className="h-full w-[82%] bg-[#FB5607]"/></div>
                    <div className="h-1.5 w-[78%] bg-white/10"/><div className="h-1.5 w-[58%] bg-white/10"/>
                  </div>
                  <div className="mt-5 flex justify-between border-t border-white/10 pt-3 text-[9px] text-white/45"><span>Review signals</span><span>Route to CRM →</span></div>
                </div>
                <p className="text-[9px] uppercase tracking-[0.18em] text-white/40">Interface illustration · workflow concept</p>
              </div>
            </div>
            <div className="flex flex-col justify-between p-7 sm:p-10 lg:col-span-5 lg:p-12">
              <div><p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#A0BDDB]">Systems & automation</p><h3 className="mt-6 font-display text-3xl font-bold leading-[1.05] tracking-[-0.05em] sm:text-4xl">Less manual chasing. More informed decisions.</h3><p className="mt-5 text-sm leading-[1.85] text-white/60">A connected research and review workflow that organises business signals, helps assess fit and moves qualified prospects into the next step.</p></div>
              <div className="mt-12 flex items-center justify-between border-t border-white/20 pt-5 text-sm"><span className="text-white/65">Explore selected work</span><span className="text-2xl text-[#FB5607] transition-transform group-hover:translate-x-2">↗</span></div>
            </div>
          </div>
        </a>

        <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-2">
          <a href="/work" onClick={(e) => navigateTo('work', e)} className="group flex min-h-[190px] flex-col justify-between border-t border-[#212529]/25 py-6 transition-colors hover:border-[#FB5607]">
            <div className="flex items-center justify-between"><span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#737B80]">Web platform / 02</span><span className="text-xl text-[#FB5607]">↗</span></div>
            <div><h3 className="font-display text-2xl font-bold tracking-[-0.04em]">Commercial web experiences</h3><p className="mt-2 max-w-[45ch] text-sm text-[#626A70]">A clearer online presence, structured to turn interest into meaningful enquiries.</p></div>
          </a>
          <a href="/work" onClick={(e) => navigateTo('work', e)} className="group flex min-h-[190px] flex-col justify-between border-t border-[#212529]/25 py-6 transition-colors hover:border-[#FB5607]">
            <div className="flex items-center justify-between"><span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#737B80]">Client intake / 03</span><span className="text-xl text-[#FB5607]">↗</span></div>
            <div><h3 className="font-display text-2xl font-bold tracking-[-0.04em]">A better first conversation</h3><p className="mt-2 max-w-[45ch] text-sm text-[#626A70]">Project discovery that gathers the right context before the first call.</p></div>
          </a>
        </div>
      </section>

      {/* Method — human, concrete, easy to understand */}
      <section className="bg-[#A0BDDB] text-[#212529]">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-12 px-6 py-20 sm:px-10 md:py-24 lg:grid-cols-12 lg:px-16">
          <div className="lg:col-span-5"><p className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#3D5264]">How we work</p><h2 className="mt-4 max-w-[470px] font-display text-4xl font-bold leading-[1.03] tracking-[-0.055em] sm:text-5xl">Clear thinking.<br/>Careful execution.</h2><p className="mt-6 max-w-[42ch] text-sm leading-[1.85] text-[#344B5D]">No unnecessary complexity. We start with the business problem, agree on what a useful result looks like, then build towards it.</p></div>
          <div className="lg:col-span-7">
            <div className="grid grid-cols-[58px_1fr] gap-x-5 border-t border-[#212529]/25 py-5"><span className="font-display text-xl font-bold">01</span><div><h3 className="font-display text-xl font-bold">Understand the opportunity</h3><p className="mt-2 max-w-[52ch] text-sm leading-[1.75] text-[#344B5D]">We get clear on your audience, offer, current friction and the outcome that matters.</p></div></div>
            <div className="grid grid-cols-[58px_1fr] gap-x-5 border-t border-[#212529]/25 py-5"><span className="font-display text-xl font-bold">02</span><div><h3 className="font-display text-xl font-bold">Shape the right solution</h3><p className="mt-2 max-w-[52ch] text-sm leading-[1.75] text-[#344B5D]">We map the experience and system before choosing the tools and details.</p></div></div>
            <div className="grid grid-cols-[58px_1fr] gap-x-5 border-y border-[#212529]/25 py-5"><span className="font-display text-xl font-bold">03</span><div><h3 className="font-display text-xl font-bold">Build, refine and launch</h3><p className="mt-2 max-w-[52ch] text-sm leading-[1.75] text-[#344B5D]">We test the important journeys, refine the details and get the work ready to use.</p></div></div>
          </div>
        </div>
      </section>

      {/* Final CTA — a clear conversion moment */}
      <section className="bg-[#212529] text-[#F7F7F4]">
        <div className="mx-auto max-w-[1440px] px-6 py-24 sm:px-10 md:py-32 lg:px-16">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:items-end">
            <div className="md:col-span-8"><p className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#A0BDDB]">Have a project in mind?</p><h2 className="mt-5 max-w-[900px] font-display text-[clamp(2.8rem,6vw,6rem)] font-bold leading-[0.98] tracking-[-0.06em]">Let's make the next move a good one.</h2></div>
            <div className="md:col-span-4 md:justify-self-end"><p className="max-w-[34ch] text-sm leading-[1.8] text-white/60">Tell us what you're working towards. We'll help you work out what needs to be built.</p><button onClick={onOpenForm} className="group mt-7 inline-flex w-full items-center justify-between gap-8 bg-[#FB5607] px-6 py-5 text-left text-sm font-bold text-[#171717] transition-colors hover:bg-[#ff7130] sm:w-[260px]">Start a project <span className="text-xl transition-transform group-hover:translate-x-1">↗</span></button><a href="/contact" onClick={(e) => navigateTo('contact', e)} className="mt-5 inline-flex text-xs font-semibold text-white/65 underline decoration-white/25 underline-offset-4 hover:text-white">Prefer to talk first? Contact us.</a></div>
          </div>
        </div>
      </section>
    </div>
  );
}
