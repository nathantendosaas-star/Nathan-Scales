import { useState } from 'react';

interface WorkPageProps { onOpenForm: () => void; }

const projects = [
  {
    id: "lead-research-engine", category: "systems", categoryLabel: "Internal system",
    title: "Lead research & verification",
    description: "An internal pipeline concept for researching target businesses, checking useful operating signals and organising qualified records before they reach a CRM.",
    detail: "Research / Verification / CRM",
    deliverables: ["Multi-signal business research","Structured lead qualification","CRM-ready data handoff"],
    stack: ["Research workflows","Data enrichment","CRM integration"],
    visual: "lead"
  },
  {
    id: "construction-portal", category: "web", categoryLabel: "Concept direction",
    title: "Commercial project portal",
    description: "A digital experience direction for a construction and engineering business: a clearer way to present project credentials, communicate capability and invite commercial enquiries.",
    detail: "Digital experience / Portfolio / Enquiry",
    deliverables: ["Project showcase architecture","Commercial enquiry journey","Responsive page system"],
    stack: ["React","Responsive design","SEO foundations"],
    visual: "portal"
  },
  {
    id: "intake-modal-engine", category: "growth", categoryLabel: "Internal system",
    title: "Client discovery & intake",
    description: "A structured discovery experience designed to collect useful project context, keep the visitor on the page and route submissions into a review workflow.",
    detail: "Qualification / UX / Workflow",
    deliverables: ["In-page discovery experience","Structured intake fields","Accessible review workflow"],
    stack: ["TypeScript","React","Forms integration"],
    visual: "intake"
  }
];

const filters = [
  { id: "all", label: "Everything" },
  { id: "web", label: "Digital experiences" },
  { id: "growth", label: "Growth systems" },
  { id: "systems", label: "Business technology" }
] as const;

function ProjectVisual({ kind }: { kind: string }) {
  if (kind === "lead") return <div className="ns-project-art ns-project-art-lead"><div className="ns-art-top"><span>RESEARCH WORKSPACE</span><span>LEAD INTELLIGENCE</span></div><div className="ns-art-lead-layout"><div className="ns-art-rail"><i/><i/><i/><i/></div><div className="ns-art-main"><div className="ns-art-heading">Business signals</div><div className="ns-art-lines"><i/><i/><i/></div><div className="ns-art-columns"><span/><span/><span/></div><div className="ns-art-table"><i/><i/><i/><i/></div></div></div></div>;
  if (kind === "portal") return <div className="ns-project-art ns-project-art-portal"><div className="ns-art-top"><span>PROJECT PORTAL</span><span>BUILT FOR CLARITY</span></div><div className="ns-art-portal-copy">A better way<br/>to <em>build.</em></div><div className="ns-art-portal-image"/></div>;
  return <div className="ns-project-art ns-project-art-intake"><div className="ns-art-top"><span>CLIENT DISCOVERY</span><span>PROJECT INTAKE</span></div><div className="ns-art-intake-panel"><span>LET’S START WITH THE BRIEF</span><strong>What are you<br/>looking to build?</strong><div className="ns-art-inputs"><i/><i/><i/></div><div className="ns-art-submit">CONTINUE</div></div></div>;
}

export default function WorkPage({ onOpenForm }: WorkPageProps) {
  const [filter, setFilter] = useState<(typeof filters)[number]["id"]>("all");
  const visible = filter === "all" ? projects : projects.filter((project) => project.category === filter);
  return (
    <div className="ns-page ns-page-work ns-inner-redesign">
      <section className="ns-page-hero ns-inner-hero ns-work-hero">
        <div className="ns-inner-hero-image" aria-hidden="true"/>
        <div className="ns-page-hero-content"><p className="ns-inner-eyebrow">Selected work & explorations</p><h1>Ideas made<br/><span>useful.</span></h1><p className="ns-inner-hero-summary">A look at the digital experiences and systems taking shape inside the studio.</p></div>
        <div className="ns-inner-hero-foot"><span>Selected projects</span><span>Concepts / Internal systems</span></div>
      </section>
      <section className="ns-work-intro"><p className="ns-inner-kicker">A note on the work</p><div className="ns-inner-intro-grid"><h2>Show the thinking.<br/><span>Be clear about the work.</span></h2><p>This page currently features internal systems and concept directions—not a list of claimed client outcomes. As commissioned work is completed and approved for display, it can be added here with its real context and results.</p></div></section>
      <section className="ns-work-index" aria-label="Selected project explorations">
        <div className="ns-work-index-head"><p className="ns-inner-kicker">Explore the projects</p><div className="ns-work-filters" role="group" aria-label="Filter projects">{filters.map((item)=><button key={item.id} onClick={()=>setFilter(item.id)} aria-pressed={filter===item.id}>{item.label}</button>)}</div></div>
        <div className="ns-work-list">
          {visible.map((project)=><article id={project.id} data-project={project.id} tabIndex={-1} className="ns-work-project" key={project.id}>
            <div className="ns-work-project-visual" aria-hidden="true"><ProjectVisual kind={project.visual}/></div>
            <div className="ns-work-project-copy"><p className="ns-inner-kicker">{project.categoryLabel}</p><h2>{project.title}</h2><p className="ns-work-description">{project.description}</p><p className="ns-work-detail">{project.detail}</p><div className="ns-work-deliverables"><h3>What it explores</h3><ul>{project.deliverables.map(item=><li key={item}>{item}</li>)}</ul></div><div className="ns-work-stack">{project.stack.map(item=><span key={item}>{item}</span>)}</div></div>
          </article>)}
        </div>
      </section>
      <section className="ns-inner-cta"><div><p className="ns-inner-kicker">Your project could be next</p><h2>Let’s make<br/>something matter.</h2></div><div className="ns-inner-cta-aside"><p>Bring us a business problem, a digital ambition or a process that needs to work better. We’ll explore what a useful solution could look like.</p><button onClick={onOpenForm}>Start a project</button></div></section>
      <section className="ns-page-faq-links" aria-label="Frequently asked questions about NSM work and projects"><p className="ns-inner-kicker">COMMON QUESTIONS</p><h2>Frequently asked questions about NSM work and projects</h2><article className="ns-page-faq-item"><h3>What kind of digital projects does Nathan Scales Marketing work on?</h3><p>The studio explores digital experiences, growth systems and business technology.</p><a href="/knowledge/faqs/#faq-1-3">Read the full answer in our FAQs ↗</a></article><article className="ns-page-faq-item"><h3>Are the projects shown commissioned client case studies?</h3><p>The Work page distinguishes internal systems and concept explorations from commissioned client outcomes.</p><a href="/knowledge/faqs/#faq-1-8">Read the full answer in our FAQs ↗</a></article><article className="ns-page-faq-item"><h3>Can I request a project similar to an exploration?</h3><p>Discuss the underlying business need and determine whether a suitable scope can be defined.</p><a href="/knowledge/faqs/#faq-1-9">Read the full answer in our FAQs ↗</a></article><article className="ns-page-faq-item"><h3>Does NSM build internal dashboards and business tools?</h3><p>Its published capabilities include dashboards, portals, client intake systems and connected workflows.</p><a href="/knowledge/faqs/#faq-5-1">Read the full answer in our FAQs ↗</a></article><article className="ns-page-faq-item"><h3>How do I start a project with NSM?</h3><p>Share the problem, intended users and desired outcome through the contact page.</p><a href="/knowledge/faqs/#faq-1-7">Read the full answer in our FAQs ↗</a></article><p className="ns-page-faq-all"><a href="/knowledge/faqs/">Explore all Nathan Scales Marketing FAQs ↗</a></p></section>

    </div>
  );
}
