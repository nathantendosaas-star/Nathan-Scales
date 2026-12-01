import { motion, useReducedMotion } from 'motion/react';

interface HomePageProps {
  onOpenForm: () => void;
  setActiveTab: (tab: string) => void;
}

const heroReveal = {
  hidden: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] as const } },
};

export default function HomePage({ onOpenForm, setActiveTab }: HomePageProps) {
  const shouldReduceMotion = useReducedMotion();

  const navigateTo = (tab: string, e?: React.MouseEvent) => {
    if (e && (e.ctrlKey || e.metaKey)) return;
    if (e) e.preventDefault();
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="bg-[#F4F3EF] text-[#212529]">
      {/* Atmospheric hero: preserve the approved colour field and headline */}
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

      <section className="w-full bg-[#F4F3EF]">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-7 px-6 py-28 sm:px-10 sm:py-36 lg:grid-cols-12 lg:gap-10 lg:px-16 lg:py-44">
          <div className="lg:col-span-9 lg:col-start-4">
            <h2 className="max-w-[980px] font-display text-[clamp(2rem,4.2vw,3.75rem)] font-semibold leading-[1.08] tracking-[-0.03em]">A good website brings in customers, not just visitors. <span className="text-[#626A70]">We build ones that do.</span></h2>
            <p className="mt-7 max-w-[62ch] text-base leading-[1.65] text-[#4A5258]">We design and build websites, online marketing and business tools for companies in Uganda and beyond.</p>
          </div>
        </div>
      </section>

      <section className="w-full bg-[#F4F3EF]">
        <div className="mx-auto max-w-[1440px] px-6 py-16 sm:px-10 sm:py-24 lg:px-16">
          <div className="mb-10 grid grid-cols-1 gap-5 sm:mb-14 sm:grid-cols-12 sm:items-end">
            <h2 className="font-display text-[clamp(2rem,4.2vw,3.75rem)] font-semibold leading-[1.05] tracking-[-0.03em] sm:col-span-6">What we do</h2>
            <p className="max-w-[54ch] text-base leading-[1.65] text-[#4A5258] sm:col-span-5 sm:col-start-8">Practical digital work that helps people understand your offer, contact your business and get things done.</p>
          </div>
          <a href="/services" onClick={(e) => navigateTo('services', e)} className="group grid grid-cols-1 gap-3 border-t border-[#212529]/25 py-6 transition-colors sm:grid-cols-12 sm:items-center sm:gap-6 sm:py-8">
            <h3 className="font-display text-2xl font-semibold leading-tight tracking-[-0.02em] transition-colors group-hover:underline group-hover:decoration-[#FB5607] group-hover:decoration-2 group-hover:underline-offset-8 sm:col-span-4 sm:text-3xl">Websites and landing pages</h3>
            <p className="max-w-[60ch] text-base leading-[1.65] text-[#4A5258] sm:col-span-7 sm:col-start-6">Clear, responsive websites that explain what you offer and make it easier for the right people to enquire.</p>
          </a>
          <a href="/services" onClick={(e) => navigateTo('services', e)} className="group grid grid-cols-1 gap-3 border-t border-[#212529]/25 py-6 transition-colors sm:grid-cols-12 sm:items-center sm:gap-6 sm:py-8">
            <h3 className="font-display text-2xl font-semibold leading-tight tracking-[-0.02em] transition-colors group-hover:underline group-hover:decoration-[#FB5607] group-hover:decoration-2 group-hover:underline-offset-8 sm:col-span-4 sm:text-3xl">Online marketing</h3>
            <p className="max-w-[60ch] text-base leading-[1.65] text-[#4A5258] sm:col-span-7 sm:col-start-6">Useful digital campaigns and customer journeys that connect your audience with a clear next step.</p>
          </a>
          <a href="/services" onClick={(e) => navigateTo('services', e)} className="group grid grid-cols-1 gap-3 border-y border-[#212529]/25 py-6 transition-colors sm:grid-cols-12 sm:items-center sm:gap-6 sm:py-8">
            <h3 className="font-display text-2xl font-semibold leading-tight tracking-[-0.02em] transition-colors group-hover:underline group-hover:decoration-[#FB5607] group-hover:decoration-2 group-hover:underline-offset-8 sm:col-span-4 sm:text-3xl">Automation and business tools</h3>
            <p className="max-w-[60ch] text-base leading-[1.65] text-[#4A5258] sm:col-span-7 sm:col-start-6">Simple software and automations that make repeat tasks easier to manage.</p>
          </a>
        </div>
      </section>

      {/* TODO: replace with real mockups/case studies when available */}
      <section className="w-full bg-[#212529] text-[#F7F8FA]">
        <div className="mx-auto grid max-w-[1440px] gap-12 px-6 py-28 sm:px-10 sm:py-36 lg:grid-cols-12 lg:gap-16 lg:px-16">
          <div className="lg:col-span-6">
            <h2 className="max-w-[11ch] font-display text-[clamp(2.5rem,5vw,4.5rem)] font-semibold leading-[1.02] tracking-[-0.03em]">What we build</h2>
            <p className="mt-6 max-w-[48ch] text-base leading-[1.65] text-white/75">Digital experiences and practical tools shaped around the way your business works.</p>
            <a href="/work" onClick={(e) => navigateTo('work', e)} className="mt-8 inline-flex text-base font-semibold text-white underline decoration-[#FB5607] decoration-2 underline-offset-4 transition-colors hover:text-[#A0BDDB]">Explore the work page</a>
          </div>
          <div className="lg:col-span-5 lg:col-start-8">
            <div className="border-t border-white/30 py-5">
              <h3 className="font-display text-xl font-semibold tracking-[-0.01em] sm:text-2xl">Websites that explain your offer</h3>
              <p className="mt-2 text-base leading-[1.65] text-white/75">Focused pages that help visitors understand what you do and how to contact you.</p>
            </div>
            <div className="border-t border-white/30 py-5">
              <h3 className="font-display text-xl font-semibold tracking-[-0.01em] sm:text-2xl">Enquiry and booking journeys</h3>
              <p className="mt-2 text-base leading-[1.65] text-white/75">Forms and online flows that collect the information a business needs from a customer.</p>
            </div>
            <div className="border-y border-white/30 py-5">
              <h3 className="font-display text-xl font-semibold tracking-[-0.01em] sm:text-2xl">Tools for everyday operations</h3>
              <p className="mt-2 text-base leading-[1.65] text-white/75">Small business systems and automations for tasks that happen again and again.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="w-full bg-[#F4F3EF] text-[#212529]">
        <div className="mx-auto max-w-[1440px] px-6 py-16 sm:px-10 sm:py-20 lg:px-16">
          <h2 className="mb-10 font-display text-[clamp(2rem,4.2vw,3.75rem)] font-semibold leading-[1.05] tracking-[-0.03em] sm:mb-14">How a project runs</h2>
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-3 sm:gap-6">
            <div className="border-t border-[#212529]/35 pt-5">
              <h3 className="font-display text-xl font-semibold tracking-[-0.01em] sm:text-2xl">We learn your business</h3>
              <p className="mt-3 max-w-[38ch] text-base leading-[1.65] text-[#4A5258]">We discuss your goals, your customers and what the project needs to solve.</p>
            </div>
            <div className="border-t border-[#212529]/35 pt-5">
              <h3 className="font-display text-xl font-semibold tracking-[-0.01em] sm:text-2xl">We build it</h3>
              <p className="mt-3 max-w-[38ch] text-base leading-[1.65] text-[#4A5258]">We agree on the approach, then design and develop the solution.</p>
            </div>
            <div className="border-t border-[#212529]/35 pt-5">
              <h3 className="font-display text-xl font-semibold tracking-[-0.01em] sm:text-2xl">We launch and improve it</h3>
              <p className="mt-3 max-w-[38ch] text-base leading-[1.65] text-[#4A5258]">We test the work, prepare it for use and identify what should happen next.</p>
            </div>
          </div>
        </div>
      </section>

      <section id="home-final-cta" className="w-full bg-[#212529] px-6 py-28 text-[#F7F8FA] sm:px-10 sm:py-36 lg:px-16">
        <div className="mx-auto flex max-w-[1440px] flex-col items-start justify-between gap-10 lg:flex-row lg:items-end">
          <div className="max-w-[780px]">
            <h2 className="max-w-[16ch] font-display text-[clamp(2.5rem,5vw,4.5rem)] font-semibold leading-[1.02] tracking-[-0.03em]">Tell us what you need. We’ll tell you what it takes.</h2>
            <p className="mt-6 max-w-[58ch] text-base leading-[1.65] text-white/75">Share a few details about your business and your goal. We’ll reply with next steps.</p>
          </div>
          <button onClick={onOpenForm} className="inline-flex min-h-12 shrink-0 items-center justify-center rounded-md bg-[#FB5607] px-6 py-3 text-base font-bold text-[#212529] transition-colors hover:bg-[#ff7130] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">Start a project</button>
        </div>
      </section>
    </div>
  );
}
