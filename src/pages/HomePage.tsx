import { motion, useReducedMotion } from 'motion/react';

interface HomePageProps {
  onOpenForm: () => void;
  setActiveTab: (tab: string) => void;
}

const ease = [0.22, 1, 0.36, 1] as const;

const capabilities = [
  {
    number: '01',
    title: 'Digital experiences',
    short: 'Make the value clear.',
    body: 'Websites and digital products that give people a reason to trust, understand and choose your business.',
    items: ['Brand-led websites', 'Landing pages', 'Digital product design'],
    tab: 'services',
  },
  {
    number: '02',
    title: 'Growth systems',
    short: 'Turn attention into action.',
    body: 'Connected acquisition journeys that bring the right people to a clear offer and make the next step easier.',
    items: ['Campaign strategy', 'Lead capture', 'Search and discoverability'],
    tab: 'services',
  },
  {
    number: '03',
    title: 'Business technology',
    short: 'Make the work work better.',
    body: 'Practical software, automation and connected tools shaped around the way your organisation operates.',
    items: ['Workflow automation', 'Internal platforms', 'Custom business systems'],
    tab: 'services',
  },
];

const principles = [
  { word: 'Context', copy: 'Understand the world around the problem.' },
  { word: 'Interpretation', copy: 'Find the opportunity inside the noise.' },
  { word: 'Evidence', copy: 'Make decisions with something behind them.' },
  { word: 'Experience', copy: 'Turn the thinking into something useful.' },
  { word: 'Trust', copy: 'Build relationships that hold up over time.' },
];

const projects = [
  {
    index: '01',
    name: 'Lead intelligence',
    category: 'Research · Automation · CRM',
    description: 'A multi-signal research workflow for finding, evaluating and organising potential business opportunities.',
    visual: 'intelligence',
    note: 'Internal system',
  },
  {
    index: '02',
    name: 'Commercial portal',
    category: 'Digital experience · Enquiry',
    description: 'A considered digital front door for complex services, with information architecture built around confident enquiries.',
    visual: 'portal',
    note: 'Concept direction',
  },
  {
    index: '03',
    name: 'Client discovery',
    category: 'Product design · Qualification',
    description: 'A guided intake experience that turns an open-ended project conversation into useful context.',
    visual: 'discovery',
    note: 'Internal system',
  },
];

function Reveal({ children, className = '', delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.16 }}
      transition={{ duration: reduce ? 0 : 0.75, delay: reduce ? 0 : delay, ease }}
    >
      {children}
    </motion.div>
  );
}

function ProjectVisual({ type }: { type: string }) {
  if (type === 'intelligence') {
    return (
      <div className="ns-project-visual ns-visual-intelligence" aria-hidden="true">
        <div className="ns-visual-top"><span>RESEARCH / 001</span><span>LIVE WORKFLOW</span></div>
        <div className="ns-visual-grid">
          <div className="ns-visual-sidebar"><i /><i /><i /><i /></div>
          <div className="ns-visual-main">
            <div className="ns-visual-line long" /><div className="ns-visual-line medium" />
            <div className="ns-visual-metrics"><b /><b /><b /></div>
            <div className="ns-visual-table"><i /><i /><i /><i /></div>
          </div>
        </div>
      </div>
    );
  }
  if (type === 'portal') {
    return (
      <div className="ns-project-visual ns-visual-portal" aria-hidden="true">
        <div className="ns-portal-caption">BUILT FOR COMPLEX WORK</div>
        <div className="ns-portal-title">Clarity<br />in every<br /><em>detail.</em></div>
        <div className="ns-portal-orbit"><span /><span /><span /></div>
        <div className="ns-portal-foot"><span>ENGINEERING / INFRASTRUCTURE</span><span>↗</span></div>
      </div>
    );
  }
  return (
    <div className="ns-project-visual ns-visual-discovery" aria-hidden="true">
      <div className="ns-discovery-head"><span>PROJECT DISCOVERY</span><span>01 — 04</span></div>
      <div className="ns-discovery-question">What are you<br />looking to make?</div>
      <div className="ns-discovery-options"><span>Website</span><span>Digital product</span><span>Business system</span></div>
      <div className="ns-discovery-progress"><i /></div>
    </div>
  );
}

export default function HomePage({ onOpenForm, setActiveTab }: HomePageProps) {
  const reduce = useReducedMotion();
  const navigateTo = (tab: string, e?: React.MouseEvent) => {
    if (e && (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey)) return;
    if (e) e.preventDefault();
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
  };

  return (
    <div className="ns-home">
      <section className="ns-opening" aria-labelledby="ns-opening-title">
        <div className="ns-opening-grain" aria-hidden="true" />
        <div className="ns-opening-inner">
          <div className="ns-opening-meta">
            <span>INDEPENDENT DIGITAL STUDIO</span>
            <span>KAMPALA · WORKING EVERYWHERE</span>
          </div>
          <div className="ns-opening-copy">
            <motion.p
              className="ns-eyebrow ns-opening-eyebrow"
              initial={reduce ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: reduce ? 0 : 0.6, delay: 0.1 }}
            >A studio for what comes next.</motion.p>
            <motion.h1
              id="ns-opening-title"
              initial={reduce ? false : { opacity: 0, y: 34 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: reduce ? 0 : 0.9, delay: 0.18, ease }}
            >
              Question<br />the <span>default.</span>
            </motion.h1>
            <div className="ns-opening-bottom">
              <p>We bring strategy, design and technology together to make ambitious ideas useful in the real world.</p>
              <button className="ns-link-button ns-link-light" onClick={onOpenForm}>Start a project <span>↗</span></button>
            </div>
          </div>
          <div className="ns-opening-index"><span>01 / 05</span><span>SCROLL TO EXPLORE ↓</span></div>
        </div>
        <div className="ns-opening-sideword" aria-hidden="true">NATHAN SCALES</div>
      </section>

      <section className="ns-manifesto">
        <div className="ns-section-head">
          <span className="ns-eyebrow">A point of view</span>
          <span className="ns-section-count">01 — THE THINKING</span>
        </div>
        <Reveal className="ns-manifesto-content">
          <h2>Good work begins<br />with a better <span>question.</span></h2>
          <div className="ns-manifesto-aside">
            <p>We believe the most interesting work starts when you look beyond the obvious answer. Not to be different for the sake of it, but to find a more meaningful way forward.</p>
            <p className="ns-manifesto-signature">Question by default.<br />Challenge with reason.<br />Build with intent.</p>
          </div>
        </Reveal>
        <div className="ns-principles">
          {principles.map((item, index) => (
            <Reveal key={item.word} delay={index * 0.045} className="ns-principle">
              <span>{String(index + 1).padStart(2, '0')}</span>
              <strong>{item.word}</strong>
              <p>{item.copy}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="ns-capabilities">
        <div className="ns-section-head">
          <span className="ns-eyebrow">The studio</span>
          <span className="ns-section-count">02 — WHAT WE MAKE</span>
        </div>
        <Reveal className="ns-capabilities-intro">
          <h2>Different disciplines.<br /><span>One connected intent.</span></h2>
          <p>We work across the moments that shape how a business is discovered, experienced and run. Each discipline has its own craft. The real value is in how they work together.</p>
        </Reveal>
        <div className="ns-capability-list">
          {capabilities.map((item) => (
            <a key={item.number} href="/services" onClick={(e) => navigateTo(item.tab, e)} className="ns-capability-row">
              <span className="ns-capability-number">{item.number}</span>
              <div className="ns-capability-main">
                <h3>{item.title}</h3>
                <span>{item.short}</span>
              </div>
              <p className="ns-capability-description">{item.body}</p>
              <div className="ns-capability-items">{item.items.map((point) => <span key={point}>{point}</span>)}</div>
              <span className="ns-capability-arrow" aria-hidden="true">↗</span>
            </a>
          ))}
        </div>
        <div className="ns-capabilities-foot"><span>THINKING / DESIGN / TECHNOLOGY</span><a href="/services" onClick={(e) => navigateTo('services', e)}>Explore the studio <span>↗</span></a></div>
      </section>

      <section className="ns-work">
        <div className="ns-section-head">
          <span className="ns-eyebrow">Selected explorations</span>
          <span className="ns-section-count">03 — WORK & SYSTEMS</span>
        </div>
        <Reveal className="ns-work-intro">
          <h2>Ideas made<br /><span>tangible.</span></h2>
          <p>A look at the systems, interfaces and experiences taking shape inside the studio. Some are internal tools; others are concept directions. We label them honestly.</p>
        </Reveal>
        <div className="ns-project-grid">
          {projects.map((project) => (
            <Reveal key={project.index} className="ns-project">
              <div className="ns-project-media"><ProjectVisual type={project.visual} /></div>
              <div className="ns-project-meta"><span>{project.index} / {project.category}</span><span>{project.note}</span></div>
              <h3>{project.name}</h3>
              <p>{project.description}</p>
            </Reveal>
          ))}
        </div>
        <div className="ns-work-foot"><span>NO FICTIONAL CLIENT RESULTS. JUST THE WORK.</span><a href="/work" onClick={(e) => navigateTo('work', e)}>View the work <span>↗</span></a></div>
      </section>

      <section className="ns-ecosystem">
        <div className="ns-section-head">
          <span className="ns-eyebrow">Beyond the deliverable</span>
          <span className="ns-section-count">04 — THE BIGGER PICTURE</span>
        </div>
        <Reveal className="ns-ecosystem-content">
          <div><h2>Build things<br />that <span>keep building.</span></h2></div>
          <div className="ns-ecosystem-copy">
            <p>Nathan Scales is growing into an ecosystem of ideas, tools, people and partnerships. The studio is one expression of a wider ambition: making thoughtful technology more useful, more accessible and more human.</p>
            <div className="ns-ecosystem-lines">
              <div><span>01</span><strong>The Studio</strong><small>Experiences & systems</small></div>
              <div><span>02</span><strong>The Editorial</strong><small>Ideas & perspective</small></div>
              <div><span>03</span><strong>The Community</strong><small>People & participation</small></div>
              <div><span>04</span><strong>The Products</strong><small>Tools with purpose</small></div>
              <div><span>05</span><strong>Partnerships</strong><small>Shared possibilities</small></div>
            </div>
          </div>
        </Reveal>
      </section>

      <section className="ns-closing">
        <div className="ns-closing-top"><span className="ns-eyebrow">The next chapter</span><span>05 — MAKE SOMETHING MATTER</span></div>
        <Reveal className="ns-closing-content">
          <h2>Have a good<br />question?</h2>
          <div className="ns-closing-bottom">
            <p>Bring us the challenge, the ambition or the idea you cannot quite leave alone. Let's work out what it could become.</p>
            <button className="ns-link-button ns-link-dark" onClick={onOpenForm}>Start a conversation <span>↗</span></button>
          </div>
        </Reveal>
        <div className="ns-closing-footer"><span>NATHAN SCALES / INDEPENDENT BY DESIGN</span><button onClick={() => window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' })}>BACK TO TOP ↑</button></div>
      </section>
    </div>
  );
}
