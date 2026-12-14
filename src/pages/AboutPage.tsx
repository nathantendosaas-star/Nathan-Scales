import { motion, useReducedMotion } from 'motion/react';

interface AboutPageProps {
  onOpenForm: () => void;
}

const principles = [
  {
    title: 'Business-first focus',
    description: 'We prioritize commercial clarity and performance over superficial design gimmicks. Our focus is ensuring prospective clients quickly understand your offer and act.',
  },
  {
    title: 'Integrated capability',
    description: 'Instead of managing separate agencies, marketing freelancers, and software contractors, you get a cohesive capability where design, growth, and backend systems align.',
  },
  {
    title: 'Direct specialist execution',
    description: 'Work directly with the specialist engineering your system. No unnecessary account managers, layer delays, or bloated overhead.',
  },
];

const process = [
  { title: 'Understand', description: 'Audit business objectives, target audience, and current digital bottlenecks.' },
  { title: 'Structure', description: 'Define content hierarchy, layout architecture, and software parameters.' },
  { title: 'Build', description: 'Engineer custom responsive frontends, rapid load times, and data workflows.' },
  { title: 'Refine', description: 'Perform device quality testing, speed audits, and conversion funnel validation.' },
  { title: 'Launch', description: 'Deploy seamlessly, configure analytics, and ensure long-term performance.' },
];

export default function AboutPage({ onOpenForm }: AboutPageProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className="ns-page ns-page-about overflow-hidden bg-[#F4F3EF] text-[#212529]">
      <section className="ns-page-hero relative isolate overflow-hidden bg-[#171916] text-white"><div aria-hidden="true" className="pointer-events-none absolute inset-0" style={{backgroundImage:"linear-gradient(90deg,rgba(12,16,14,.82),rgba(12,16,14,.36)),linear-gradient(0deg,rgba(12,16,14,.35),transparent 65%),url(https://images.unsplash.com/photo-1511818966892-d7d671e672a2?auto=format&fit=crop&w=2200&q=85)",backgroundSize:"cover",backgroundPosition:"center"}} />
        <motion.div initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: shouldReduceMotion ? 0 : .55 }} className="ns-page-hero-content max-w-[1000px]">
          <p className="mb-6 text-xs font-bold uppercase tracking-[.18em] text-white/70">About Nathan Scales Marketing</p>
          <h1 className="font-display text-[clamp(3rem,7vw,6.5rem)] font-semibold leading-[.98] tracking-[-.06em] text-white">Business-first digital <span className="text-[#DCE9B4]">strategy & engineering.</span></h1>
          <p className="mt-8 max-w-[62ch] text-base leading-[1.75] text-white/75 sm:text-lg">Combining web design, digital acquisition, and operational software systems into one connected marketing and technology capability.</p>
        </motion.div>
      </section>

      <section className="bg-[#0B1220] text-[#F3F6FB]">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-10 px-6 py-16 sm:px-10 sm:py-20 lg:grid-cols-12 lg:gap-14 lg:px-16 lg:py-24">
          <div className="lg:col-span-5">
            <p className="mb-6 text-xs font-bold uppercase tracking-[.16em] text-[#D2D7DC]">The point of view</p>
            <blockquote className="font-display text-[clamp(2rem,3.7vw,3.6rem)] font-semibold leading-[1.08] tracking-[-.045em] text-white">Design is only useful when it makes the business clearer, faster to trust, and easier to scale.</blockquote>
            <p className="mt-7 max-w-[48ch] text-sm leading-[1.8] text-white/55">Most digital agencies treat websites as isolated visual brochures. We view your web presence as a core commercial asset connected directly to lead acquisition and operational workflows.</p>
          </div>
          <div className="grid grid-cols-1 gap-4 lg:col-span-7">
            {principles.map((item, index) => (
              <motion.article key={item.title} initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }} whileInView="visible" viewport={{ once: true, amount: .2 }} variants={{ visible: { opacity: 1, y: 0, transition: { duration: shouldReduceMotion ? 0 : .45, delay: shouldReduceMotion ? 0 : index * .04 } } }} className="rounded-[1.25rem] border border-white/20 bg-[linear-gradient(145deg,#454B52_0%,#343A40_46%,#252B31_100%)] p-6 shadow-[0_18px_50px_rgba(0,0,0,.24),inset_0_1px_0_rgba(255,255,255,.16)] sm:p-7">
                <h2 className="font-display text-xl font-semibold tracking-[-.025em] text-white sm:text-2xl">{item.title}</h2>
                <p className="mt-4 text-sm leading-[1.8] text-white/60">{item.description}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#E8ECEE] px-6 py-16 sm:px-10 sm:py-20 lg:px-16 lg:py-24">
        <div className="mx-auto max-w-[1312px]">
          <div className="mb-10 max-w-[720px]">
            <p className="mb-5 text-xs font-bold uppercase tracking-[.18em] text-[#52616C]">How the work moves</p>
            <h2 className="font-display text-[clamp(2.5rem,5vw,4.8rem)] font-semibold leading-[1.02] tracking-[-.05em] text-[#212529]">A considered process. <span className="text-[#788B9A]">From first brief to launch.</span></h2>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {process.map((item, index) => (
              <motion.article key={item.title} initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }} whileInView="visible" viewport={{ once: true, amount: .15 }} variants={{ visible: { opacity: 1, y: 0, transition: { duration: shouldReduceMotion ? 0 : .45, delay: shouldReduceMotion ? 0 : index * .035 } } }} className="rounded-[1.25rem] border border-white/80 bg-[linear-gradient(145deg,#FFFFFF_0%,#E8EAEC_52%,#D9DDE0_100%)] p-5 shadow-[0_16px_36px_rgba(33,37,41,.08),inset_0_1px_0_rgba(255,255,255,.95)] sm:p-6">
                <h3 className="font-display text-xl font-semibold tracking-[-.03em] text-[#212529]">{item.title}</h3>
                <p className="mt-4 text-sm leading-[1.75] text-[#596268]">{item.description}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#212529] px-6 py-20 text-[#F3F6FB] sm:px-10 sm:py-24 lg:px-16">
        <div className="mx-auto flex max-w-[1312px] flex-col items-start justify-between gap-8 rounded-[1.5rem] border border-white/20 bg-[linear-gradient(145deg,#454B52_0%,#343A40_46%,#252B31_100%)] p-7 shadow-[0_18px_50px_rgba(0,0,0,.24),inset_0_1px_0_rgba(255,255,255,.16)] sm:p-10 lg:flex-row lg:items-center lg:p-14">
          <div className="max-w-[650px]">
            <p className="mb-5 text-xs font-bold uppercase tracking-[.18em] text-[#D2D7DC]">Start a conversation</p>
            <h2 className="font-display text-[clamp(2rem,4vw,3.5rem)] font-semibold leading-[1.04] tracking-[-.045em] text-white">Have something that needs building?</h2>
            <p className="mt-5 text-sm leading-[1.75] text-white/60 sm:text-base">Share your goals and we will discuss scope and execution.</p>
          </div>
          <button onClick={onOpenForm} className="inline-flex min-h-12 shrink-0 items-center justify-center rounded-md bg-[#FB5607] px-7 py-3.5 text-sm font-bold text-[#212529] transition-colors hover:bg-[#ff7130] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">Start a project</button>
        </div>
      </section>

      <div className="bg-[#212529] px-6 pb-10 text-center sm:px-10 lg:px-16">
        <a
          href="https://nathanscales.vercel.app/who-is-nathan-tendo"
          className="text-sm font-medium text-white/65 underline decoration-white/30 underline-offset-4 transition-colors hover:text-white hover:decoration-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
        >
          Who Is Nathan Tendo?
        </a>
      </div>
    </div>
  );
}
