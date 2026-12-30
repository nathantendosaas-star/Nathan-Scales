import { useReducedMotion } from 'motion/react';

interface HomePageProps {
  onOpenForm: () => void;
  setActiveTab: (tab: string) => void;
}

const capabilities = [
  { n: '01', title: 'Digital experiences', sub: 'Make the value unmistakable.', copy: 'Websites and digital products that turn complexity into clarity.', tags: 'Websites / Landing pages / Product design' },
  { n: '02', title: 'Growth systems', sub: 'Give attention somewhere to go.', copy: 'Connected journeys that help the right people discover, understand and choose.', tags: 'Strategy / Lead capture / Discoverability' },
  { n: '03', title: 'Business technology', sub: 'Make better work possible.', copy: 'Practical software and automation shaped around how your organisation works.', tags: 'Automation / Platforms / Custom systems' },
];

function Reveal({ children, className = '' }: { children: React.ReactNode; className?: string; delay?: number }) {
  return <div className={className}>{children}</div>;
}

function IntelligenceVisual() {
  return <div className="ns-artwork ns-artwork-intel" aria-hidden="true"><div className="ns-photo-credit">RESEARCH / SYSTEMS</div><div className="ns-photo-title">Signal<br/><em>over noise.</em></div></div>;
}
function PortalVisual() {
  return <div className="ns-artwork ns-artwork-portal" aria-hidden="true"><div className="ns-photo-credit">DIGITAL EXPERIENCE</div><div className="ns-photo-title">A clearer<br/>way forward.</div></div>;
}
function DiscoveryVisual() {
  return <div className="ns-artwork ns-artwork-discovery" aria-hidden="true"><div className="ns-photo-credit">STRATEGY / DISCOVERY</div><div className="ns-photo-title">Start with<br/><em>why.</em></div></div>;
}

export default function HomePage({ onOpenForm, setActiveTab }: HomePageProps) {
  const reduce = useReducedMotion();
  const navigateTo = (tab: string, e?: React.MouseEvent) => {
    if (e && (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey)) return;
    if (e) e.preventDefault();
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
  };

  const navigateToWorkItem = (id: string, e: React.MouseEvent<HTMLAnchorElement>) => {
    if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    setActiveTab('work');
    window.setTimeout(() => {
      window.history.replaceState({}, '', `/work#${id}`);
      document.getElementById(id)?.scrollIntoView({
        behavior: reduce ? 'auto' : 'smooth',
        block: 'start',
      });
    }, 0);
  };

  return <div className="ns-home ns-home-v2">
    <section className="ns-opening-v2 ns-opening-image-hero">
      <div className="ns-opening-v2-inner">
        <div className="ns-opening-meta-v2"><span>INDEPENDENT DIGITAL STUDIO</span><span>KAMPALA / EVERYWHERE</span></div>
        <div className="ns-opening-layout">
          <div className="ns-opening-copy-v2">
            <p className="ns-eyebrow">A studio for what comes next.</p>
            <h1>Question<br/>the <em>default.</em></h1>
            <p className="ns-opening-desc">Strategy, design and technology—connected to turn ambitious ideas into useful experiences and systems.</p>
          </div>

        </div>
        <div className="ns-opening-foot-v2"><span>01 / 05</span><span>SCROLL TO EXPLORE</span><span>QUESTION BY DEFAULT. BUILD WITH INTENT.</span></div>
      </div>
    </section>

    <section className="ns-manifesto-v2">
      <div className="ns-v2-kicker"><span>THE POINT OF VIEW</span><span>01 — THE THINKING</span></div>
      <Reveal className="ns-manifesto-v2-layout">
        <h2>Better questions<br/>make <em>better things.</em></h2>
        <div className="ns-manifesto-v2-aside"><div className="ns-manifesto-mark">“</div><p>We look beyond the obvious answer. Not to be different for its own sake, but to find a more meaningful way forward.</p><span>Context / interpretation / evidence / experience / trust</span></div>
      </Reveal>
      <div className="ns-principle-strip ns-principle-strip-clean"><span>Context</span><span>Clarity</span><span>Evidence</span><span>Experience</span></div>
    </section>

    <section className="ns-image-interlude" aria-label="Nathan Scales point of view"><div className="ns-image-interlude-copy"><span>THINK BEYOND THE OBVIOUS</span><h2>Make room<br/>for <em>better.</em></h2></div><span className="ns-image-interlude-caption">QUESTION THE DEFAULT. BUILD WITH INTENT.</span></section>

    <section className="ns-work-v2">
      <div className="ns-v2-kicker"><span>SELECTED EXPLORATIONS</span><span>02 — WORK & SYSTEMS</span></div>
      <Reveal className="ns-work-v2-heading"><h2>Ideas,<br/><em>made tangible.</em></h2><p>Selected internal systems and concept directions from the studio.</p></Reveal>
      <div className="ns-gallery-v2">
        <Reveal className="ns-gallery-item ns-gallery-item-wide">
          <a href="/work#lead-research-engine" onClick={(e) => navigateToWorkItem('lead-research-engine', e)} className="ns-gallery-card-link" aria-label="Explore Lead intelligence on the Work page">
            <div className="ns-gallery-media"><IntelligenceVisual/></div>
            <div className="ns-gallery-caption"><div><small>INTERNAL SYSTEM</small><h3>Lead intelligence</h3></div><span>Research / Automation / CRM</span></div>
          </a>
        </Reveal>
        <Reveal className="ns-gallery-item ns-gallery-item-tall" delay={.08}>
          <a href="/work#construction-portal" onClick={(e) => navigateToWorkItem('construction-portal', e)} className="ns-gallery-card-link" aria-label="Explore Commercial portal on the Work page">
            <div className="ns-gallery-media"><PortalVisual/></div>
            <div className="ns-gallery-caption"><div><small>CONCEPT DIRECTION</small><h3>Commercial portal</h3></div><span>Digital experience / Enquiry</span></div>
          </a>
        </Reveal>
        <Reveal className="ns-gallery-item ns-gallery-item-offset" delay={.04}>
          <a href="/work#intake-modal-engine" onClick={(e) => navigateToWorkItem('intake-modal-engine', e)} className="ns-gallery-card-link" aria-label="Explore Client discovery on the Work page">
            <div className="ns-gallery-media"><DiscoveryVisual/></div>
            <div className="ns-gallery-caption"><div><small>INTERNAL SYSTEM</small><h3>Client discovery</h3></div><span>Product design / Qualification</span></div>
          </a>
        </Reveal>
      </div>
      <div className="ns-gallery-note"><span>NO FICTIONAL CLIENT RESULTS. JUST THE WORK.</span><a href="/work" onClick={e => navigateTo('work',e)}>Explore the work</a></div>
    </section>

    <section className="ns-capabilities-v2">
      <div className="ns-v2-kicker"><span>THE STUDIO</span><span>03 — WHAT WE MAKE</span></div>
      <Reveal className="ns-capabilities-v2-heading"><h2>One connected<br/><em>way forward.</em></h2><p>Digital presence, growth and technology—designed to work as one.</p></Reveal>
      <div className="ns-capabilities-v2-list">{capabilities.map(item=><a key={item.n} href="/services" onClick={e=>navigateTo('services',e)} className="ns-capability-v2"><span className="ns-capability-v2-number">{item.n}</span><div><h3>{item.title}</h3><small>{item.sub}</small></div><p>{item.copy}</p><span className="ns-capability-v2-tags">{item.tags}</span></a>)}</div>
      <div className="ns-capabilities-v2-foot"><span>THINKING / DESIGN / TECHNOLOGY</span><a href="/services" onClick={e=>navigateTo('services',e)}>Explore the studio</a></div>
    </section>

    <section className="ns-ecosystem-v2">
      <div className="ns-v2-kicker"><span>BEYOND THE DELIVERABLE</span><span>04 — THE BIGGER PICTURE</span></div>
      <Reveal className="ns-ecosystem-v2-layout">
        <div className="ns-ecosystem-v2-art"><div className="ns-ecosystem-photo"/><span className="ns-ecosystem-photo-label">A WIDER POINT OF VIEW</span></div>
        <div className="ns-ecosystem-v2-copy"><h2>Build things<br/>that <em>keep building.</em></h2><p>A wider world of ideas, tools, people and partnerships—connected by a belief that thoughtful technology should be useful and human.</p><div className="ns-ecosystem-v2-list"><span>THE STUDIO <small>Experiences & systems</small></span><span>THE EDITORIAL <small>Ideas & perspective</small></span><span>THE COMMUNITY <small>People & participation</small></span><span>THE PRODUCTS <small>Tools with purpose</small></span><span>PARTNERSHIPS <small>Shared possibilities</small></span></div></div>
      </Reveal>
    </section>

    <section className="ns-closing-v2">
      <div className="ns-v2-kicker"><span>THE NEXT CHAPTER</span><span>05 — MAKE SOMETHING MATTER</span></div>
      <Reveal className="ns-closing-v2-layout"><h2>Have a good<br/><em>question?</em></h2><div><p>Bring us the challenge, ambition or idea you cannot quite leave alone. Let's work out what it could become.</p><button className="ns-clean-link ns-clean-link-dark" onClick={onOpenForm}>Start a conversation</button></div></Reveal>
      <div className="ns-closing-v2-foot"><span>NATHAN SCALES / INDEPENDENT BY DESIGN</span><button onClick={()=>window.scrollTo({top:0,behavior:reduce?'auto':'smooth'})}>BACK TO TOP</button></div>
    </section>

    <section className="ns-search-context" aria-labelledby="ns-search-context-title">
      <div className="ns-v2-kicker"><span>WHAT BUSINESSES COME TO US FOR</span><span>THE PRACTICAL WORK</span></div>
      <h2 id="ns-search-context-title">Digital services for businesses in Kampala and Uganda.</h2>
      <p className="ns-search-context-intro">Nathan Scales Marketing connects website design, digital growth and business technology. The right starting point depends on what your business needs to explain, improve or make work better.</p>
      <div className="ns-search-context-grid">
        <article><h3>Looking for a digital marketing agency in Kampala?</h3><p>Explore audience research, campaign and funnel planning, lead capture, qualification and follow-up systems designed around a clear business objective.</p><a href="/services">Explore digital growth ↗</a></article>
        <article><h3>Need website design and development in Uganda?</h3><p>Build a responsive business website or focused landing page with clear content structure, useful enquiry journeys and search-friendly foundations.</p><a href="/knowledge/digital-presence/">Read about digital presence ↗</a></article>
        <article><h3>Want to improve SEO and Google visibility?</h3><p>Understand service-page structure, search intent, technical accessibility and useful content for businesses serving customers in Uganda.</p><a href="/knowledge/seo-for-businesses-uganda/">Read the Uganda SEO guide ↗</a></article>
        <article><h3>Need custom software or business automation?</h3><p>Explore dashboards, portals, CRM integrations and workflow automation that support the way your organisation actually operates.</p><a href="/knowledge/business-technology/">Explore business technology ↗</a></article>
      </div>
    </section>
      <section className="ns-page-faq-links" aria-label="Frequently asked questions about Kampala digital services"><p className="ns-inner-kicker">COMMON QUESTIONS</p><h2>Frequently asked questions about Kampala digital services</h2><article className="ns-page-faq-item"><h3>What does a digital marketing agency in Kampala do?</h3><p>A digital agency can connect website design, marketing strategy, lead generation and technology around a business goal.</p><a href="/knowledge/faqs/#faq-1-2">Read the full answer in our FAQs ↗</a></article><article className="ns-page-faq-item"><h3>Where can Ugandan businesses get a professional website built?</h3><p>Explore website strategy, responsive design, landing pages and search-friendly foundations.</p><a href="/knowledge/faqs/#faq-2-1">Read the full answer in our FAQs ↗</a></article><article className="ns-page-faq-item"><h3>How can my business improve Google visibility in Uganda?</h3><p>Start with crawlable pages, relevant content, internal links and credible references.</p><a href="/knowledge/faqs/#faq-3-1">Read the full answer in our FAQs ↗</a></article><article className="ns-page-faq-item"><h3>How can I generate more qualified leads online?</h3><p>Align the offer with the audience, make enquiries easy and follow up consistently.</p><a href="/knowledge/faqs/#faq-4-2">Read the full answer in our FAQs ↗</a></article><article className="ns-page-faq-item"><h3>Can a business automate enquiries and internal workflows?</h3><p>Workflow automation can connect forms, notifications, tasks and CRM records when the process is understood.</p><a href="/knowledge/faqs/#faq-5-6">Read the full answer in our FAQs ↗</a></article><p className="ns-page-faq-all"><a href="/knowledge/faqs/">Explore all Nathan Scales Marketing FAQs ↗</a></p></section>

  </div>;
}
