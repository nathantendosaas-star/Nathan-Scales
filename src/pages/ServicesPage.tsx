import { motion, useReducedMotion } from 'motion/react';

interface ServicesPageProps {
  onOpenForm: () => void;
}

const services = [
  {
    title: 'Websites & Digital Presences',
    tagline: 'High-converting bespoke web design built for commercial credibility and speed.',
    description: 'We design and build bespoke web presences tailored specifically for business outcomes. Every site is engineered from scratch for rapid load times, mobile excellence, precise brand authority, and visitor conversion.',
    deliverables: [
      'Custom Brand & Responsive Layout Architecture',
      'High-Conversion Landing Page Systems',
      'Mobile-First Performance Optimization',
      'SEO-Structured Content & Messaging',
      'Analytics & Form Conversion Tracking',
    ],
  },
  {
    title: 'Digital Growth & Lead Funnels',
    tagline: 'Targeted acquisition funnels and verified client lead generation.',
    description: 'Connecting your offer directly with high-intent decision makers. We design client research pipelines, structure targeted campaign funnels, and optimize visitor qualification so your sales team talks to qualified prospects.',
    deliverables: [
      'Cost-Per-Lead (CPL) Acquisition Strategy',
      'Target B2B Industry & Company Research',
      'Landing Page Conversion Rate Optimization (CRO)',
      'Intent-Driven Campaign Architecture',
      'Multi-Signal Lead Verification Workflows',
    ],
  },
  {
    title: 'Custom Software & Business Systems',
    tagline: 'Internal operational software, client intake portals, and workflow automation.',
    description: 'Eliminate operational friction with custom software built specifically around your internal procedures. We develop client discovery portals, automated CRM synchronization, internal dashboards, and custom API integrations.',
    deliverables: [
      'Custom Internal Operations Dashboards',
      'Automated Client Intake & Discovery Overlays',
      'CRM & Google Workspace Data Integrations',
      'Custom API Development & Workflow Automation',
      'Transactional Email & Notification Pipelines',
    ],
  },
];

export default function ServicesPage({ onOpenForm }: ServicesPageProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className="ns-page ns-page-services overflow-hidden bg-[#F4F3EF] text-[#212529]">
      <section className="ns-page-hero relative isolate overflow-hidden bg-[#171916] text-white"><div aria-hidden="true" className="pointer-events-none absolute inset-0" style={{backgroundImage:"linear-gradient(90deg,rgba(12,16,14,.82),rgba(12,16,14,.36)),linear-gradient(0deg,rgba(12,16,14,.35),transparent 65%),url(https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=2200&q=85)",backgroundSize:"cover",backgroundPosition:"center"}} />
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: shouldReduceMotion ? 0 : 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="ns-page-hero-content max-w-[850px]"
        >
          <p className="mb-6 text-xs font-bold uppercase tracking-[0.18em] text-white/70">
            Capabilities
          </p>
          <h1 className="font-display text-[clamp(3rem,7vw,6.5rem)] font-semibold leading-[0.98] tracking-[-0.06em] text-white">
            The right tools for <span className="text-[#DCE9B4]">what comes next.</span>
          </h1>
          <p className="mt-8 max-w-[58ch] text-base leading-[1.75] text-white/75 sm:text-lg">
            Marketing and technology services designed to make your business easier to understand, trust, and scale.
          </p>
        </motion.div>
      </section>

      <section className="bg-[#0B1220] text-[#F3F6FB]">
        <div className="mx-auto max-w-[1440px] space-y-6 px-6 py-16 sm:space-y-8 sm:px-10 sm:py-20 lg:px-16 lg:py-24">
          {services.map((service, index) => (
            <motion.article
              key={service.title}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
              whileInView="visible"
              viewport={{ once: true, amount: 0.15 }}
              variants={{
                visible: { opacity: 1, y: 0, transition: { duration: shouldReduceMotion ? 0 : 0.55, delay: shouldReduceMotion ? 0 : index * 0.04 } },
              }}
              className="relative isolate overflow-hidden rounded-[1.5rem] border border-white/10 bg-[linear-gradient(145deg,#454B52_0%,#343A40_46%,#252B31_100%)] p-6 shadow-[0_25px_75px_rgba(0,0,0,.30),inset_0_1px_0_rgba(255,255,255,.18),inset_0_-1px_0_rgba(0,0,0,.24)] sm:p-9 lg:p-12"
            >
              <div className="pointer-events-none absolute -right-28 -top-36 -z-10 h-96 w-96 rounded-full bg-white/10 blur-3xl" />
              <div className="grid grid-cols-1 gap-9 lg:grid-cols-12 lg:gap-12">
                <div className="lg:col-span-5">
                  <p className="mb-5 text-xs font-bold uppercase tracking-[0.16em] text-[#D2D7DC]">
                    {index === 0 ? 'Web presence' : index === 1 ? 'Audience & acquisition' : 'Operations & technology'}
                  </p>
                  <h2 className="max-w-[17ch] font-display text-[clamp(2rem,3.4vw,3.5rem)] font-semibold leading-[1.04] tracking-[-0.045em] text-white">
                    {service.title}
                  </h2>
                  <p className="mt-5 max-w-[42ch] text-sm font-medium leading-[1.75] text-white/65 sm:text-base">
                    {service.tagline}
                  </p>
                  <p className="mt-7 max-w-[52ch] text-sm leading-[1.8] text-white/55">
                    {service.description}
                  </p>
                </div>

                <div className="lg:col-span-7">
                  <div className="mb-5 flex items-center justify-between gap-4 border-b border-white/15 pb-4">
                    <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-[#D2D7DC]">
                      Capabilities & deliverables
                    </h3>
                    <span className="text-[10px] font-medium text-white/35">What we can put to work</span>
                  </div>
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {service.deliverables.map((item) => (
                      <div
                        key={item}
                        className="flex min-h-[76px] items-center rounded-xl border border-white/10 bg-[#252B31]/80 px-4 py-4 text-sm font-medium leading-[1.55] text-white/80 transition-colors duration-200 hover:border-white/35 hover:bg-[#20262C]"
                      >
                        {item}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      <section className="bg-[#E8ECEE] px-6 py-16 sm:px-10 sm:py-20 lg:px-16 lg:py-24">
        <div className="mx-auto flex max-w-[1312px] flex-col items-start justify-between gap-8 rounded-[1.5rem] border border-white/20 bg-[linear-gradient(145deg,#454B52_0%,#343A40_46%,#252B31_100%)] p-7 shadow-[0_24px_65px_rgba(0,0,0,.28),inset_0_1px_0_rgba(255,255,255,.18)] text-[#F3F6FB] sm:p-10 lg:flex-row lg:items-center lg:p-14">
          <div className="max-w-[650px]">
            <p className="mb-5 text-xs font-bold uppercase tracking-[0.18em] text-[#D2D7DC]">Start a conversation</p>
            <h2 className="font-display text-[clamp(2rem,4vw,3.5rem)] font-semibold leading-[1.04] tracking-[-0.045em] text-white">
              Have a project that needs executing?
            </h2>
            <p className="mt-5 text-sm leading-[1.75] text-white/60 sm:text-base">
              Share your goals and we will discuss the right scope, timeline, and requirements.
            </p>
          </div>
          <button
            onClick={onOpenForm}
            className="inline-flex min-h-12 shrink-0 items-center justify-center rounded-md bg-[#FB5607] px-7 py-3.5 text-sm font-bold text-[#212529] transition-colors hover:bg-[#ff7130] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          >
            Start a project
          </button>
        </div>
      </section>
    </div>
  );
}
