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
      {/* Keep the approved hero treatment intact. */}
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

      {/* A quiet, oversized positioning statement creates a deliberate pause after the hero. */}
      <section className="w-full bg-[#F4F3EF]">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-8 px-6 py-28 sm:px-10 sm:py-36 lg:grid-cols-12 lg:gap-10 lg:px-16 lg:py-44">
          <div className="lg:col-span-9 lg:col-start-3">
            <h2 className="max-w-[1000px] font-display text-[clamp(2.25rem,4.5vw,4.25rem)] font-semibold leading-[1.06] tracking-[-0.035em]">A good website brings in customers, not just visitors. <span className="text-[#737B80]">We build ones that do.</span></h2>
            <p className="mt-8 max-w-[62ch] text-base leading-[1.7] text-[#4A5258]">We design and build websites, online marketing and business tools for companies in Uganda and beyond.</p>
          </div>
        </div>
      </section>

      {/* One clear service story per panel. Each visual is illustrative, not client work. */}
      <section className="w-full bg-[#F4F3EF]">
        <div className="mx-auto max-w-[1440px] px-6 pb-16 sm:px-10 sm:pb-24 lg:px-16">
          <div className="mb-12 flex flex-col justify-between gap-5 border-b border-[#212529]/20 pb-8 sm:mb-16 sm:flex-row sm:items-end">
            <h2 className="font-display text-[clamp(2.5rem,5vw,4.75rem)] font-semibold leading-[1] tracking-[-0.04em]">What we do</h2>
            <p className="max-w-[44ch] text-base leading-[1.65] text-[#4A5258]">Practical digital work that helps people understand your offer, contact your business and get things done.</p>
          </div>

          <article className="grid grid-cols-1 items-center gap-10 py-10 sm:py-16 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <p className="mb-5 text-sm font-medium text-[#626A70]">Websites and landing pages</p>
              <h3 className="max-w-[13ch] font-display text-[clamp(2.25rem,4vw,3.75rem)] font-semibold leading-[1.04] tracking-[-0.035em]">Make your offer easy to understand.</h3>
              <p className="mt-6 max-w-[48ch] text-base leading-[1.7] text-[#4A5258]">Clear, responsive websites that explain what you offer and make it easier for the right people to enquire.</p>
              <a href="/services" onClick={(e) => navigateTo('services', e)} className="mt-7 inline-flex text-base font-semibold underline decoration-[#FB5607] decoration-2 underline-offset-4 transition-colors hover:text-[#626A70]">Explore website services</a>
            </div>
            <div className="relative lg:col-span-6 lg:col-start-7">
              <div className="relative overflow-hidden rounded-[1.4rem] bg-[#E6E9E8] p-5 sm:p-8 lg:p-10">
                <div className="absolute -right-16 -top-20 h-64 w-64 rounded-full border border-[#A0BDDB]/70" />
                <div className="absolute -right-4 -top-8 h-44 w-44 rounded-full border border-[#A0BDDB]/70" />
                <div className="relative overflow-hidden rounded-xl border border-[#212529]/10 bg-[#F9F8F5] shadow-[0_24px_70px_rgba(33,37,41,0.12)]">
                  <div className="flex h-9 items-center gap-1.5 border-b border-[#212529]/10 px-4">
                    <span className="h-2 w-2 rounded-full bg-[#C6C9C7]" />
                    <span className="h-2 w-2 rounded-full bg-[#C6C9C7]" />
                    <span className="h-2 w-2 rounded-full bg-[#C6C9C7]" />
                    <div className="ml-3 h-2 w-1/3 rounded-full bg-[#E5E6E2]" />
                  </div>
                  <div className="grid min-h-[250px] grid-cols-2">
                    <div className="flex flex-col justify-center p-5 sm:p-8">
                      <span className="mb-3 h-1.5 w-9 rounded-full bg-[#FB5607]" />
                      <div className="space-y-2">
                        <div className="h-3 w-full rounded-sm bg-[#212529]" />
                        <div className="h-3 w-4/5 rounded-sm bg-[#212529]" />
                        <div className="h-3 w-2/3 rounded-sm bg-[#212529]" />
                      </div>
                      <div className="mt-5 h-2 w-full rounded-full bg-[#D8DAD6]" />
                      <div className="mt-2 h-2 w-4/5 rounded-full bg-[#D8DAD6]" />
                      <div className="mt-7 h-8 w-24 rounded-md bg-[#FB5607]" />
                    </div>
                    <div className="relative m-3 overflow-hidden rounded-lg bg-[#C8D8E4] sm:m-5">
                      <div className="absolute -right-8 top-5 h-36 w-36 rounded-full bg-[#A0BDDB]" />
                      <div className="absolute -bottom-10 -left-8 h-40 w-40 rounded-full border-[18px] border-[#212529]/80" />
                      <div className="absolute bottom-7 right-6 h-16 w-16 rounded-full bg-[#FB5607]" />
                    </div>
                  </div>
                </div>
                <p className="relative mt-5 text-xs font-medium text-[#626A70]">A considered experience, from first impression to enquiry.</p>
              </div>
            </div>
          </article>
        </div>
      </section>

      <section className="w-full bg-[#212529] text-[#F7F8FA]">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-center gap-10 px-6 py-20 sm:px-10 sm:py-28 lg:grid-cols-12 lg:gap-16 lg:px-16">
          <div className="order-2 lg:order-1 lg:col-span-6">
            <div className="relative flex min-h-[300px] items-center justify-center overflow-hidden rounded-[1.4rem] border border-white/10 bg-[#292F36] p-8 sm:min-h-[390px]">
              <div className="absolute h-[270px] w-[270px] rounded-full border border-[#A0BDDB]/35" />
              <div className="absolute h-[190px] w-[190px] rounded-full border border-[#A0BDDB]/40" />
              <div className="absolute h-[110px] w-[110px] rounded-full border border-[#FB5607]/70" />
              <div className="relative grid w-full max-w-[360px] grid-cols-2 gap-3">
                <div className="rounded-lg border border-white/15 bg-[#212529] p-4">
                  <div className="mb-5 h-1.5 w-8 rounded-full bg-[#A0BDDB]" />
                  <div className="h-2 w-4/5 rounded-full bg-white/80" />
                  <div className="mt-2 h-2 w-3/5 rounded-full bg-white/25" />
                </div>
                <div className="mt-9 rounded-lg border border-white/15 bg-[#212529] p-4">
                  <div className="mb-5 h-1.5 w-8 rounded-full bg-[#FB5607]" />
                  <div className="h-2 w-4/5 rounded-full bg-white/80" />
                  <div className="mt-2 h-2 w-2/3 rounded-full bg-white/25" />
                </div>
                <div className="col-span-2 mx-auto flex w-2/3 items-center justify-center gap-2 rounded-full border border-[#A0BDDB]/45 bg-[#212529] px-4 py-3">
                  <span className="h-2 w-2 rounded-full bg-[#FB5607]" />
                  <span className="h-1.5 w-24 rounded-full bg-white/70" />
                </div>
              </div>
            </div>
          </div>
          <div className="order-1 lg:order-2 lg:col-span-5 lg:col-start-8">
            <p className="mb-5 text-sm font-medium text-[#A0BDDB]">Online marketing</p>
            <h3 className="max-w-[12ch] font-display text-[clamp(2.25rem,4vw,3.75rem)] font-semibold leading-[1.04] tracking-[-0.035em]">Put your business in front of the right people.</h3>
            <p className="mt-6 max-w-[48ch] text-base leading-[1.7] text-white/75">Useful digital campaigns and customer journeys that connect your audience with a clear next step.</p>
            <a href="/services" onClick={(e) => navigateTo('services', e)} className="mt-7 inline-flex text-base font-semibold text-white underline decoration-[#FB5607] decoration-2 underline-offset-4 transition-colors hover:text-[#A0BDDB]">Explore growth services</a>
          </div>
        </div>
      </section>

      <section className="w-full bg-[#F4F3EF]">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-center gap-10 px-6 py-20 sm:px-10 sm:py-28 lg:grid-cols-12 lg:gap-16 lg:px-16">
          <div className="lg:col-span-5">
            <p className="mb-5 text-sm font-medium text-[#626A70]">Automation and business tools</p>
            <h3 className="max-w-[12ch] font-display text-[clamp(2.25rem,4vw,3.75rem)] font-semibold leading-[1.04] tracking-[-0.035em]">Give good work more room to happen.</h3>
            <p className="mt-6 max-w-[48ch] text-base leading-[1.7] text-[#4A5258]">Simple software and automations that make repeat tasks easier to manage and give your team more time for the work that matters.</p>
            <a href="/services" onClick={(e) => navigateTo('services', e)} className="mt-7 inline-flex text-base font-semibold underline decoration-[#FB5607] decoration-2 underline-offset-4 transition-colors hover:text-[#626A70]">Explore business systems</a>
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <div className="relative overflow-hidden rounded-[1.4rem] bg-[#E8E9E5] px-6 py-12 sm:px-10 sm:py-16">
              <div className="absolute -left-20 -top-20 h-64 w-64 rounded-full bg-[#A0BDDB]/35 blur-3xl" />
              <svg viewBox="0 0 560 330" className="relative w-full" fill="none" aria-hidden="true">
                <path d="M112 165H220M340 165H448M280 105V165M280 165V225" stroke="#77838A" strokeWidth="1.5" />
                <path d="M220 165L208 153M220 165L208 177M340 165L352 153M340 165L352 177" stroke="#77838A" strokeWidth="1.5" />
                <rect x="34" y="116" width="130" height="98" rx="12" fill="#F4F3EF" stroke="#B9C0C0" />
                <rect x="396" y="116" width="130" height="98" rx="12" fill="#F4F3EF" stroke="#B9C0C0" />
                <rect x="215" y="44" width="130" height="92" rx="12" fill="#212529" />
                <rect x="215" y="194" width="130" height="92" rx="12" fill="#A0BDDB" />
                <path d="M58 146H139M58 160H124M58 177H108" stroke="#8A969A" strokeWidth="5" strokeLinecap="round" />
                <path d="M420 146H501M420 160H486M420 177H470" stroke="#8A969A" strokeWidth="5" strokeLinecap="round" />
                <path d="M239 76H320M239 91H302M239 106H287" stroke="#F4F3EF" strokeWidth="5" strokeLinecap="round" />
                <path d="M239 226H320M239 241H302M239 256H287" stroke="#212529" strokeWidth="5" strokeLinecap="round" />
                <circle cx="280" cy="165" r="12" fill="#FB5607" />
              </svg>
              <p className="relative mt-7 text-center text-sm font-medium text-[#4A5258]">Less repetition. A clearer way to work.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Deliverables are described as capabilities, never presented as client results. */}
      <section className="w-full bg-[#E8ECEE]">
        <div className="mx-auto max-w-[1440px] px-6 py-24 sm:px-10 sm:py-32 lg:px-16">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5">
              <h2 className="max-w-[10ch] font-display text-[clamp(2.5rem,5vw,4.5rem)] font-semibold leading-[1.02] tracking-[-0.04em]">What we build</h2>
              <p className="mt-6 max-w-[44ch] text-base leading-[1.7] text-[#4A5258]">Digital experiences and practical tools shaped around the way your business works.</p>
            </div>
            <div className="lg:col-span-6 lg:col-start-7">
              <div className="border-t border-[#212529]/25 py-6 sm:py-8">
                <h3 className="font-display text-2xl font-semibold tracking-[-0.025em] sm:text-3xl">A landing page that gets to the point.</h3>
                <p className="mt-3 max-w-[56ch] text-base leading-[1.7] text-[#4A5258]">A clear explanation of your offer, with a direct route for a visitor to enquire by email or WhatsApp.</p>
              </div>
              <div className="border-t border-[#212529]/25 py-6 sm:py-8">
                <h3 className="font-display text-2xl font-semibold tracking-[-0.025em] sm:text-3xl">A form that collects the right details.</h3>
                <p className="mt-3 max-w-[56ch] text-base leading-[1.7] text-[#4A5258]">A booking or quote request that helps replace scattered messages with a more useful first conversation.</p>
              </div>
              <div className="border-y border-[#212529]/25 py-6 sm:py-8">
                <h3 className="font-display text-2xl font-semibold tracking-[-0.025em] sm:text-3xl">A system that takes care of repeat work.</h3>
                <p className="mt-3 max-w-[56ch] text-base leading-[1.7] text-[#4A5258]">A simple dashboard or automation for the tasks your business handles every week.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="w-full bg-[#F4F3EF]">
        <div className="mx-auto max-w-[1440px] px-6 py-20 sm:px-10 sm:py-28 lg:px-16">
          <div className="mb-12 flex flex-col justify-between gap-5 sm:mb-16 sm:flex-row sm:items-end">
            <h2 className="max-w-[10ch] font-display text-[clamp(2.5rem,5vw,4.5rem)] font-semibold leading-[1.02] tracking-[-0.04em]">How a project runs</h2>
            <p className="max-w-[42ch] text-base leading-[1.7] text-[#4A5258]">A straightforward process, with clear decisions at every stage.</p>
          </div>
          <div className="grid grid-cols-1 gap-9 sm:grid-cols-3 sm:gap-7">
            <div className="border-t border-[#212529]/35 pt-6">
              <span className="mb-8 block h-2 w-2 rounded-full bg-[#FB5607]" />
              <h3 className="font-display text-2xl font-semibold tracking-[-0.025em]">We learn your business</h3>
              <p className="mt-4 max-w-[36ch] text-base leading-[1.7] text-[#4A5258]">We discuss your goals, your customers and what the project needs to solve.</p>
            </div>
            <div className="border-t border-[#212529]/35 pt-6">
              <span className="mb-8 block h-2 w-2 rounded-full bg-[#A0BDDB]" />
              <h3 className="font-display text-2xl font-semibold tracking-[-0.025em]">We build it</h3>
              <p className="mt-4 max-w-[36ch] text-base leading-[1.7] text-[#4A5258]">We agree on the approach, then design and develop the solution.</p>
            </div>
            <div className="border-t border-[#212529]/35 pt-6">
              <span className="mb-8 block h-2 w-2 rounded-full bg-[#212529]" />
              <h3 className="font-display text-2xl font-semibold tracking-[-0.025em]">We launch and improve it</h3>
              <p className="mt-4 max-w-[36ch] text-base leading-[1.7] text-[#4A5258]">We test the work, prepare it for use and identify what should happen next.</p>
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
