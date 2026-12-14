import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';

interface WorkPageProps {
  onOpenForm: () => void;
}

const projects = [
  {
    id: 'lead-research-engine',
    category: 'systems',
    categoryLabel: 'Software / B2B Pipeline',
    title: 'Lead Research & CRM Verification Pipeline',
    description: 'Custom lead intelligence and verification engine built to filter target business accounts using verifiable signals (operating status, digital ad activity, and business scale) before routing qualified leads to CRM sales teams.',
    stack: ['Node.js', 'Resend API', 'Google Sheets Integration', 'CRM Webhooks'],
    deliverables: ['Automated multi-signal capacity verification', 'Structured lead scoring and filtering', 'Direct CRM data synchronization'],
  },
  {
    id: 'construction-portal',
    category: 'web',
    categoryLabel: 'Web / Enterprise',
    title: 'Commercial Construction & Engineering Portal',
    description: 'High-converting digital presence and portfolio portal engineered for commercial contractors to capture tender inquiries, display enterprise project credentials, and establish market authority.',
    stack: ['React', 'Tailwind CSS', 'Framer Motion', 'SEO Optimization'],
    deliverables: ['Enterprise project showcase architecture', 'Structured commercial tender inquiry form', 'Mobile-optimized responsive design'],
  },
  {
    id: 'intake-modal-engine',
    category: 'growth',
    categoryLabel: 'Growth / Conversion UX',
    title: 'Client Discovery Overlay & Qualification Module',
    description: 'In-page non-disruptive discovery intake system designed to retain visitors on-site while gathering detailed project parameters and automatically routing prospective clients into review queues.',
    stack: ['TypeScript', 'React Overlay Architecture', 'Google Forms Integration'],
    deliverables: ['Non-redirecting in-page intake modal', 'Structured lead intake parameters', 'Accessible, keyboard-navigable UI'],
  },
];

const filters = [
  { id: 'all', label: 'All Projects' },
  { id: 'web', label: 'Websites' },
  { id: 'growth', label: 'Digital Growth' },
  { id: 'systems', label: 'Custom Software' },
] as const;

function ProjectCard({ project, featured = false }: { project: typeof projects[number]; featured?: boolean }) {
  return (
    <article className={`group relative isolate flex h-full flex-col overflow-hidden rounded-[1.5rem] border border-white/10 bg-[linear-gradient(145deg,#454B52_0%,#343A40_46%,#252B31_100%)] text-[#F3F6FB] shadow-[0_25px_75px_rgba(0,0,0,.30),inset_0_1px_0_rgba(255,255,255,.18),inset_0_-1px_0_rgba(0,0,0,.24)] transition-colors duration-300 hover:border-white/35 ${featured ? 'p-6 sm:p-9 lg:p-12' : 'p-6 sm:p-8'}`}>
      <div className="pointer-events-none absolute -right-28 -top-36 -z-10 h-96 w-96 rounded-full bg-white/10 blur-3xl transition-opacity duration-500 group-hover:bg-white/15" />
      <div className="relative flex h-full flex-col">
        <div className="mb-5 flex flex-wrap items-center gap-2">
          <span className="rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[10px] font-bold uppercase tracking-[.14em] text-[#D2D7DC]">{project.categoryLabel}</span>
          {featured && <span className="text-[10px] font-semibold uppercase tracking-[.14em] text-white/40">Featured case study</span>}
        </div>
        <h2 className={`max-w-[22ch] font-display font-semibold leading-[1.06] tracking-[-.045em] text-white ${featured ? 'text-[clamp(2rem,3.6vw,3.5rem)]' : 'text-2xl'}`}>{project.title}</h2>
        <p className="mt-5 max-w-[62ch] text-sm leading-[1.8] text-white/60">{project.description}</p>

        {featured && (
          <div className="mt-8 overflow-hidden rounded-2xl border border-white/10 bg-[#252B31]/90 p-5 sm:p-7">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
              <span className="text-sm font-semibold text-white">Lead Research Engine</span>
              <span className="rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[10px] font-semibold text-[#D2D7DC]">Illustrative interface</span>
            </div>
            <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
              {[
                { label: 'Operating status signal', value: 'Business verification' },
                { label: 'Digital ad signal', value: 'Campaign research' },
                { label: 'Routing target', value: 'CRM workflow' },
              ].map((signal) => (
                <div key={signal.label} className="rounded-xl border border-white/10 bg-white/[.08] p-4">
                  <p className="text-[10px] uppercase tracking-[.12em] text-white/40">{signal.label}</p>
                  <p className="mt-3 text-sm font-semibold text-white/85">{signal.value}</p>
                </div>
              ))}
            </div>
            <p className="mt-5 text-xs leading-relaxed text-white/40">Conceptual product view showing the intended workflow, not a live client system or real-time status feed.</p>
          </div>
        )}

        <div className="mt-8">
          <h3 className="mb-4 text-[10px] font-bold uppercase tracking-[.16em] text-[#D2D7DC]">Deliverables</h3>
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            {project.deliverables.map((item) => (
              <div key={item} className="flex min-h-[62px] items-center rounded-xl border border-white/10 bg-[#252B31]/75 px-4 py-3 text-xs font-medium leading-[1.6] text-white/75">{item}</div>
            ))}
          </div>
        </div>

        <div className="mt-auto flex flex-wrap gap-2 border-t border-white/10 pt-6 mt-7">
          {project.stack.map((tech) => (
            <span key={tech} className="rounded-full border border-white/10 bg-white/[.04] px-3 py-1.5 text-[10px] font-medium text-white/50">{tech}</span>
          ))}
        </div>
      </div>
    </article>
  );
}

export default function WorkPage({ onOpenForm }: WorkPageProps) {
  const [filter, setFilter] = useState<(typeof filters)[number]['id']>('all');
  const shouldReduceMotion = useReducedMotion();
  const visibleProjects = filter === 'all' ? projects : projects.filter((project) => project.category === filter);

  return (
    <div className="ns-page ns-page-work overflow-hidden bg-[#F4F3EF] text-[#212529]">
      <section className="ns-page-hero relative isolate overflow-hidden bg-[#171916] text-white"><div aria-hidden="true" className="pointer-events-none absolute inset-0" style={{backgroundImage:"linear-gradient(90deg,rgba(12,16,14,.82),rgba(12,16,14,.36)),linear-gradient(0deg,rgba(12,16,14,.35),transparent 65%),url(https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=2200&q=85)",backgroundSize:"cover",backgroundPosition:"center"}} />
        <motion.div initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: shouldReduceMotion ? 0 : .55 }} className="ns-page-hero-content max-w-[900px]">
          <p className="mb-6 text-xs font-bold uppercase tracking-[.18em] text-white/70">Selected work</p>
          <h1 className="font-display text-[clamp(3rem,7vw,6.5rem)] font-semibold leading-[.98] tracking-[-.06em] text-white">Work that moves <span className="text-[#DCE9B4]">things forward.</span></h1>
          <p className="mt-8 max-w-[58ch] text-base leading-[1.75] text-white/75 sm:text-lg">Digital experiences, growth systems and custom tools shaped around real business needs.</p>
        </motion.div>
      </section>

      <section className="bg-[#0B1220] text-[#F3F6FB]">
        <div className="mx-auto max-w-[1440px] px-6 py-14 sm:px-10 sm:py-20 lg:px-16 lg:py-24">
          <div className="mb-9 flex flex-wrap items-center justify-between gap-5">
            <p className="text-xs font-bold uppercase tracking-[.16em] text-[#D2D7DC]">Explore the work</p>
            <div className="flex flex-wrap gap-2" role="group" aria-label="Filter projects">
              {filters.map((tab) => (
                <button key={tab.id} onClick={() => setFilter(tab.id)} aria-pressed={filter === tab.id} className={`min-h-10 rounded-full border px-4 py-2 text-xs font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D2D7DC] ${filter === tab.id ? 'border-[#D2D7DC] bg-[#D2D7DC] text-[#252B31]' : 'border-white/15 bg-white/[.04] text-white/65 hover:border-white/35 hover:text-white'}`}>
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className={filter === 'all' ? 'grid grid-cols-1 gap-6' : 'grid grid-cols-1 gap-6 lg:grid-cols-2'}>
            {visibleProjects.map((project, index) => (
              <motion.div key={project.id} initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: shouldReduceMotion ? 0 : .4, delay: shouldReduceMotion ? 0 : index * .05 }} className={filter === 'all' && index === 0 ? '' : ''}>
                <ProjectCard project={project} featured={filter === 'all' && index === 0} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#E8ECEE] px-6 py-16 sm:px-10 sm:py-20 lg:px-16 lg:py-24">
        <div className="mx-auto flex max-w-[1312px] flex-col items-start justify-between gap-8 rounded-[1.5rem] border border-white/20 bg-[linear-gradient(145deg,#454B52_0%,#343A40_46%,#252B31_100%)] p-7 shadow-[0_24px_65px_rgba(0,0,0,.28),inset_0_1px_0_rgba(255,255,255,.18)] text-[#F3F6FB] sm:p-10 lg:flex-row lg:items-center lg:p-14">
          <div className="max-w-[650px]">
            <p className="mb-5 text-xs font-bold uppercase tracking-[.18em] text-[#D2D7DC]">Have something in mind?</p>
            <h2 className="font-display text-[clamp(2rem,4vw,3.5rem)] font-semibold leading-[1.04] tracking-[-.045em] text-white">Have a similar project in mind?</h2>
            <p className="mt-5 text-sm leading-[1.75] text-white/60 sm:text-base">We turn technical and commercial requirements into high-performing digital assets.</p>
          </div>
          <button onClick={onOpenForm} className="inline-flex min-h-12 shrink-0 items-center justify-center rounded-md bg-[#FB5607] px-7 py-3.5 text-sm font-bold text-[#212529] transition-colors hover:bg-[#ff7130] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">Start a project</button>
        </div>
      </section>
    </div>
  );
}
