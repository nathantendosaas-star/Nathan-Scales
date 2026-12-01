import { motion } from 'motion/react';

interface HomePageProps {
  onOpenForm: () => void;
  setActiveTab: (tab: string) => void;
}

const reveal = {
  hidden: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] as const } },
};

export default function HomePage({ onOpenForm, setActiveTab }: HomePageProps) {
  const navigateTo = (tab: string, e?: React.MouseEvent) => {
    if (e && (e.ctrlKey || e.metaKey)) return;
    if (e) e.preventDefault();
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="bg-[#E9EEF1] pb-24 text-[#212529] sm:pb-28">
      {/* Atmospheric hero: restrained type over a softly blended colour field */}
      <section className="ns-hero relative isolate flex min-h-[calc(100svh-6rem)] items-center overflow-hidden text-[#F7F8FA]">
        <div className="ns-hero-glow pointer-events-none absolute inset-0" aria-hidden="true" />
        <div className="relative z-10 mx-auto flex min-h-[calc(100svh-6rem)] w-full max-w-[1440px] flex-col justify-center px-6 pb-16 pt-12 sm:px-10 lg:px-16">
          <p className="mb-8 text-[10px] font-semibold uppercase tracking-[0.24em] text-[#C0D8EC]/80">Nathan Scales Marketing</p>
          <motion.h1 initial="hidden" animate="visible" variants={reveal} className="max-w-[850px] font-display text-[clamp(3.15rem,8.2vw,7rem)] font-semibold leading-[0.98] tracking-[-0.065em]">
            Make digital<br/><span className="text-[#D2DCE8]">work harder.</span>
          </motion.h1>
          <div className="mt-9 flex items-center gap-4">
            <span className="h-px w-12 bg-[#FB5607]" />
            <p className="text-sm text-white/70 sm:text-base">Strategy, design and systems that move business forward.</p>
          </div>
          <div className="mt-20 flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-white/55 sm:mt-24">
            <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/25 text-[#D2DCE8]">↓</span>
            Explore what we do
          </div>
        </div>
        <div className="pointer-events-none absolute bottom-0 left-0 h-px w-full bg-white/15" />
      </section>

      {/* Positioning: one clear thought, no extra decorative metadata */}
      <section className="mx-auto max-w-[1440px] bg-[#DCE7ED] px-6 py-20 sm:px-10 sm:py-28 lg:px-16 lg:py-36">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.35 }} variants={reveal} className="grid grid-cols-1 gap-7 lg:grid-cols-12 lg:gap-10">
          <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#737B80] lg:col-span-3">The bigger picture</p>
          <div className="lg:col-span-9">
            <h2 className="max-w-[940px] font-display text-[clamp(2.15rem,5.4vw,5rem)] font-bold leading-[1.02] tracking-[-0.065em]">Your digital presence should do more than exist. <span className="text-[#737B80]">It should move your business forward.</span></h2>
            <p className="mt-7 max-w-[48ch] text-sm leading-[1.85] text-[#626A70] sm:text-base">We bring design, development and practical growth systems together—so every part has a purpose.</p>
          </div>
        </motion.div>
      </section>

      {/* Capabilities: three spacious editorial chapters, not cards */}
      <section className="bg-[#E8E3DE]">
        <div className="mx-auto max-w-[1440px] bg-[#F0E9E3] px-6 py-20 sm:px-10 sm:py-28 lg:px-16">
          <div className="mb-10 flex items-end justify-between gap-5 sm:mb-14">
            <div><p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#737B80]">What we do</p><h2 className="mt-3 font-display text-3xl font-bold tracking-[-0.06em] sm:text-5xl">Built to work together.</h2></div>
            <a href="/services" onClick={(e) => navigateTo('services', e)} className="mb-1 hidden shrink-0 text-sm font-semibold underline decoration-[#FB5607] decoration-2 underline-offset-4 sm:inline">All services ↗</a>
          </div>

          <a href="/services" onClick={(e) => navigateTo('services', e)} className="group grid grid-cols-[42px_1fr_auto] items-start gap-4 border-t border-[#212529]/20 py-7 sm:grid-cols-[64px_1fr_1fr_auto] sm:gap-6 sm:py-10">
            <span className="pt-1 text-xs font-bold text-[#FB5607]">01</span>
            <h3 className="font-display text-2xl font-bold leading-[1.05] tracking-[-0.05em] sm:text-4xl">Web experiences</h3>
            <p className="col-start-2 max-w-[40ch] text-sm leading-[1.75] text-[#626A70] sm:col-start-auto sm:pt-1">Websites and landing pages that make your value clear and turn interest into enquiries.</p>
            <span className="pt-1 text-xl transition-transform group-hover:translate-x-1 group-hover:text-[#FB5607]">↗</span>
          </a>
          <a href="/services" onClick={(e) => navigateTo('services', e)} className="group grid grid-cols-[42px_1fr_auto] items-start gap-4 border-t border-[#212529]/20 py-7 sm:grid-cols-[64px_1fr_1fr_auto] sm:gap-6 sm:py-10">
            <span className="pt-1 text-xs font-bold text-[#FB5607]">02</span>
            <h3 className="font-display text-2xl font-bold leading-[1.05] tracking-[-0.05em] sm:text-4xl">Digital growth</h3>
            <p className="col-start-2 max-w-[40ch] text-sm leading-[1.75] text-[#626A70] sm:col-start-auto sm:pt-1">Acquisition journeys that connect the right audience to a clear next step.</p>
            <span className="pt-1 text-xl transition-transform group-hover:translate-x-1 group-hover:text-[#FB5607]">↗</span>
          </a>
          <a href="/services" onClick={(e) => navigateTo('services', e)} className="group grid grid-cols-[42px_1fr_auto] items-start gap-4 border-y border-[#212529]/20 py-7 sm:grid-cols-[64px_1fr_1fr_auto] sm:gap-6 sm:py-10">
            <span className="pt-1 text-xs font-bold text-[#FB5607]">03</span>
            <h3 className="font-display text-2xl font-bold leading-[1.05] tracking-[-0.05em] sm:text-4xl">Business systems</h3>
            <p className="col-start-2 max-w-[40ch] text-sm leading-[1.75] text-[#626A70] sm:col-start-auto sm:pt-1">Useful software and automation that make everyday work simpler.</p>
            <span className="pt-1 text-xl transition-transform group-hover:translate-x-1 group-hover:text-[#FB5607]">↗</span>
          </a>
          <a href="/services" onClick={(e) => navigateTo('services', e)} className="mt-7 inline-flex text-sm font-semibold underline decoration-[#FB5607] decoration-2 underline-offset-4 sm:hidden">Explore all services ↗</a>
        </div>
      </section>

      {/* Work: one feature-led showcase with a calm supporting caption */}
      <section className="mx-auto max-w-[1440px] px-6 py-20 sm:px-10 sm:py-28 lg:px-16">
        <div className="mb-9 grid grid-cols-1 gap-4 sm:mb-12 sm:grid-cols-2 sm:items-end">
          <div><p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#737B80]">Selected work</p><h2 className="mt-3 font-display text-3xl font-bold tracking-[-0.06em] sm:text-5xl">Ideas, made real.</h2></div>
          <p className="max-w-[38ch] text-sm leading-[1.8] text-[#626A70] sm:justify-self-end">A closer look at the digital experiences and systems behind the work.</p>
        </div>
        <a href="/work" onClick={(e) => navigateTo('work', e)} className="group block">
          <div className="grid overflow-hidden bg-[#212529] text-white lg:grid-cols-2">
            <div className="relative flex min-h-[270px] items-center justify-center overflow-hidden bg-[#30383E] p-7 sm:min-h-[420px] sm:p-12">
              <div className="absolute h-[75%] aspect-square rounded-full border border-[#A0BDDB]/30" />
              <div className="absolute h-[55%] aspect-square rounded-full border border-[#A0BDDB]/25" />
              <div className="relative w-full max-w-[390px] bg-[#F4F3EF] p-5 text-[#212529] shadow-2xl sm:p-7">
                <p className="text-[9px] font-bold uppercase tracking-[0.18em] text-[#737B80]">Workflow concept</p>
                <h3 className="mt-5 max-w-[13ch] font-display text-2xl font-bold leading-[1.03] tracking-[-0.05em] sm:text-3xl">From scattered information to a clearer next step.</h3>
                <div className="mt-8 flex items-center justify-between border-t border-[#212529]/15 pt-4 text-[10px] font-semibold"><span>Research · Review · Action</span><span className="text-[#FB5607]">↗</span></div>
              </div>
            </div>
            <div className="flex flex-col justify-between p-7 sm:p-10 lg:p-14">
              <div><p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#A0BDDB]">Systems & automation</p><h3 className="mt-5 max-w-[15ch] font-display text-3xl font-bold leading-[1.04] tracking-[-0.055em] sm:text-4xl">Make the work behind the scenes work better.</h3><p className="mt-5 max-w-[42ch] text-sm leading-[1.8] text-white/60">Thoughtful workflows, useful interfaces and connected tools—designed around real business needs.</p></div>
              <div className="mt-10 flex items-center justify-between border-t border-white/20 pt-5 text-sm"><span className="text-white/65">Explore selected work</span><span className="text-xl text-[#FB5607] transition-transform group-hover:translate-x-1">↗</span></div>
            </div>
          </div>
        </a>
      </section>

      {/* Process: concise and low-noise */}
      <section className="bg-[#C8D8E4] text-[#212529]">
        <div className="mx-auto grid max-w-[1440px] gap-10 px-6 py-20 sm:px-10 sm:py-24 lg:grid-cols-12 lg:gap-16 lg:px-16">
          <div className="lg:col-span-4"><p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#3D5264]">How we work</p><h2 className="mt-3 max-w-[12ch] font-display text-3xl font-bold leading-[1.02] tracking-[-0.06em] sm:text-5xl">Thoughtful from start to finish.</h2></div>
          <div className="lg:col-span-8">
            <div className="grid grid-cols-[42px_1fr] gap-4 border-t border-[#212529]/25 py-5 sm:grid-cols-[56px_1fr] sm:py-6"><span className="font-display text-lg font-bold">01</span><div><h3 className="font-display text-xl font-bold">Understand</h3><p className="mt-1 max-w-[48ch] text-sm leading-[1.7] text-[#344B5D]">We start with your business, your audience and the problem to solve.</p></div></div>
            <div className="grid grid-cols-[42px_1fr] gap-4 border-t border-[#212529]/25 py-5 sm:grid-cols-[56px_1fr] sm:py-6"><span className="font-display text-lg font-bold">02</span><div><h3 className="font-display text-xl font-bold">Create</h3><p className="mt-1 max-w-[48ch] text-sm leading-[1.7] text-[#344B5D]">We shape a clear experience and build the right solution.</p></div></div>
            <div className="grid grid-cols-[42px_1fr] gap-4 border-y border-[#212529]/25 py-5 sm:grid-cols-[56px_1fr] sm:py-6"><span className="font-display text-lg font-bold">03</span><div><h3 className="font-display text-xl font-bold">Move forward</h3><p className="mt-1 max-w-[48ch] text-sm leading-[1.7] text-[#344B5D]">We refine, test and prepare the work for real use.</p></div></div>
          </div>
        </div>
      </section>

      <section className="bg-[#30343B] px-6 py-20 text-[#F7F7F4] sm:px-10 sm:py-28 lg:px-16">
        <div className="mx-auto max-w-[1440px]">
          <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#A0BDDB]">A good place to begin</p>
          <h2 className="mt-4 max-w-[15ch] font-display text-4xl font-bold leading-[0.98] tracking-[-0.065em] sm:text-6xl">Have something worth moving forward?</h2>
          <p className="mt-5 max-w-[40ch] text-sm leading-[1.8] text-white/60">Tell us where you want to go. We’ll help shape the next step.</p>
          <button onClick={onOpenForm} className="mt-8 inline-flex items-center gap-3 border-b border-[#FB5607] pb-2 text-sm font-semibold text-white">Start a conversation <span className="text-[#FB5607]">↗</span></button>
        </div>
      </section>
    </div>
  );
}
