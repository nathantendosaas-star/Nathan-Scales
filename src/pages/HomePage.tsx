import { motion, useReducedMotion } from 'motion/react';

interface HomePageProps {
  onOpenForm: () => void;
  setActiveTab: (tab: string) => void;
}

const ease = [0.22, 1, 0.36, 1] as const;

const capabilities = [
  { n: '01', title: 'Digital experiences', sub: 'Make the value unmistakable.', copy: 'Websites and digital products that turn complexity into clarity.', tags: 'Websites / Landing pages / Product design' },
  { n: '02', title: 'Growth systems', sub: 'Give attention somewhere to go.', copy: 'Connected journeys that help the right people discover, understand and choose.', tags: 'Strategy / Lead capture / Discoverability' },
  { n: '03', title: 'Business technology', sub: 'Make better work possible.', copy: 'Practical software and automation shaped around how your organisation works.', tags: 'Automation / Platforms / Custom systems' },
];

function Reveal({ children, className = '', delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const reduce = useReducedMotion();
  return <motion.div className={className} initial={reduce ? false : { opacity: 0, y: 32 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.15 }} transition={{ duration: reduce ? 0 : 0.8, delay: reduce ? 0 : delay, ease }}>{children}</motion.div>;
}

function HeroObject() {
  return (
    <div className="ns-hero-art" aria-hidden="true">
      <div className="ns-hero-art-grid" />
      <div className="ns-orbit ns-orbit-one" /><div className="ns-orbit ns-orbit-two" />
      <div className="ns-sculpture">
        <div className="ns-sculpture-core" />
        <div className="ns-sculpture-ring ns-ring-a" /><div className="ns-sculpture-ring ns-ring-b" />
        <div className="ns-sculpture-plane" /><div className="ns-sculpture-shard" />
      </div>
      <div className="ns-hero-art-label ns-label-top">THOUGHT / FORM / FUNCTION</div>
      <div className="ns-hero-art-label ns-label-bottom">NS—001 <span>INDEPENDENT BY DESIGN</span></div>
      <div className="ns-hero-glass"><span>01</span><b>Make the<br/>next move<br/><i>matter.</i></b><small>STRATEGY × DESIGN × TECHNOLOGY</small></div>
    </div>
  );
}

function IntelligenceVisual() {
  return <div className="ns-artwork ns-artwork-intel" aria-hidden="true">
    <div className="ns-art-top"><span>FIELD NOTES / 001</span><span>NSM SYSTEMS</span></div>
    <div className="ns-intel-orbit"><i/><i/><i/><b/></div>
    <div className="ns-intel-title">Signal<br/><em>over noise.</em></div>
    <div className="ns-intel-bottom"><span>RESEARCH ENGINE</span><span>01 — 03</span></div>
  </div>;
}
function PortalVisual() {
  return <div className="ns-artwork ns-artwork-portal" aria-hidden="true">
    <div className="ns-portal-window">
      <div className="ns-window-bar"><span/><span/><span/><small>FIELD / PLATFORM</small></div>
      <div className="ns-window-body"><div className="ns-window-side"><b/><i/><i/><i/><i/></div><div className="ns-window-content"><small>YOUR BUSINESS, IN VIEW</small><strong>Everything<br/>in its place.</strong><div className="ns-window-cards"><i/><i/><i/></div><div className="ns-window-lines"><i/><i/><i/></div></div></div>
    </div>
    <div className="ns-portal-disc"/>
    <span className="ns-portal-stamp">DIGITAL<br/>EXPERIENCE</span>
  </div>;
}
function DiscoveryVisual() {
  return <div className="ns-artwork ns-artwork-discovery" aria-hidden="true">
    <div className="ns-discovery-rings"><i/><i/><i/><b/></div>
    <div className="ns-discovery-copy"><small>THE FIRST QUESTION</small><strong>What are<br/>we really<br/><em>solving?</em></strong></div>
    <div className="ns-discovery-tags"><span>CONTEXT</span><span>CLARITY</span><span>INTENT</span></div>
  </div>;
}

export default function HomePage({ onOpenForm, setActiveTab }: HomePageProps) {
  const reduce = useReducedMotion();
  const navigateTo = (tab: string, e?: React.MouseEvent) => {
    if (e && (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey)) return;
    if (e) e.preventDefault();
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
  };

  return <div className="ns-home ns-home-v2">
    <section className="ns-opening-v2">
      <div className="ns-opening-v2-inner">
        <div className="ns-opening-meta-v2"><span>INDEPENDENT DIGITAL STUDIO</span><span>KAMPALA / EVERYWHERE</span></div>
        <div className="ns-opening-layout">
          <div className="ns-opening-copy-v2">
            <motion.p className="ns-eyebrow" initial={reduce ? false : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .6 }}>A studio for what comes next.</motion.p>
            <motion.h1 initial={reduce ? false : { opacity: 0, y: 35 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .9, delay: .12, ease }}>Question<br/>the <em>default.</em></motion.h1>
            <motion.p className="ns-opening-desc" initial={reduce ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: .8, delay: .45 }}>We bring strategy, design and technology together to make ambitious ideas useful in the real world.</motion.p>
            <button className="ns-clean-link ns-clean-link-light" onClick={onOpenForm}>Start a project</button>
          </div>
          <HeroObject/>
        </div>
        <div className="ns-opening-foot-v2"><span>01 / 05</span><span>SCROLL TO EXPLORE</span><span>QUESTION BY DEFAULT. BUILD WITH INTENT.</span></div>
      </div>
    </section>

    <section className="ns-manifesto-v2">
      <div className="ns-v2-kicker"><span>THE POINT OF VIEW</span><span>01 — THE THINKING</span></div>
      <Reveal className="ns-manifesto-v2-layout">
        <h2>Better questions<br/>make <em>better things.</em></h2>
        <div className="ns-manifesto-v2-aside"><div className="ns-manifesto-mark">“</div><p>We look beyond the obvious answer. Not to be different for its own sake, but to find a more meaningful way forward.</p><span>CONTEXT / INTERPRETATION / EVIDENCE / EXPERIENCE / TRUST</span></div>
      </Reveal>
      <div className="ns-principle-strip"><span>01&nbsp; CONTEXT</span><span>02&nbsp; INTERPRETATION</span><span>03&nbsp; EVIDENCE</span><span>04&nbsp; EXPERIENCE</span><span>05&nbsp; TRUST</span></div>
    </section>

    <section className="ns-work-v2">
      <div className="ns-v2-kicker"><span>SELECTED EXPLORATIONS</span><span>02 — WORK & SYSTEMS</span></div>
      <Reveal className="ns-work-v2-heading"><h2>Thinking,<br/><em>made tangible.</em></h2><p>A closer look at the systems and experiences taking shape inside the studio. Internal work and concept directions, clearly labelled.</p></Reveal>
      <div className="ns-gallery-v2">
        <Reveal className="ns-gallery-item ns-gallery-item-wide">
          <div className="ns-gallery-media"><IntelligenceVisual/></div>
          <div className="ns-gallery-caption"><div><small>01 / INTERNAL SYSTEM</small><h3>Lead intelligence</h3></div><span>Research · Automation · CRM</span></div>
        </Reveal>
        <Reveal className="ns-gallery-item ns-gallery-item-tall" delay={.08}>
          <div className="ns-gallery-media"><PortalVisual/></div>
          <div className="ns-gallery-caption"><div><small>02 / CONCEPT DIRECTION</small><h3>Commercial portal</h3></div><span>Digital experience · Enquiry</span></div>
        </Reveal>
        <Reveal className="ns-gallery-item ns-gallery-item-offset" delay={.04}>
          <div className="ns-gallery-media"><DiscoveryVisual/></div>
          <div className="ns-gallery-caption"><div><small>03 / INTERNAL SYSTEM</small><h3>Client discovery</h3></div><span>Product design · Qualification</span></div>
        </Reveal>
      </div>
      <div className="ns-gallery-note"><span>NO FICTIONAL CLIENT RESULTS. JUST THE WORK.</span><a href="/work" onClick={e => navigateTo('work',e)}>Explore the work</a></div>
    </section>

    <section className="ns-capabilities-v2">
      <div className="ns-v2-kicker"><span>THE STUDIO</span><span>03 — WHAT WE MAKE</span></div>
      <Reveal className="ns-capabilities-v2-heading"><h2>One connected<br/><em>way forward.</em></h2><p>Different disciplines, brought together around the moments that shape how a business is discovered, experienced and run.</p></Reveal>
      <div className="ns-capabilities-v2-list">{capabilities.map(item=><a key={item.n} href="/services" onClick={e=>navigateTo('services',e)} className="ns-capability-v2"><span className="ns-capability-v2-number">{item.n}</span><div><h3>{item.title}</h3><small>{item.sub}</small></div><p>{item.copy}</p><span className="ns-capability-v2-tags">{item.tags}</span></a>)}</div>
      <div className="ns-capabilities-v2-foot"><span>THINKING / DESIGN / TECHNOLOGY</span><a href="/services" onClick={e=>navigateTo('services',e)}>Explore the studio</a></div>
    </section>

    <section className="ns-ecosystem-v2">
      <div className="ns-v2-kicker"><span>BEYOND THE DELIVERABLE</span><span>04 — THE BIGGER PICTURE</span></div>
      <Reveal className="ns-ecosystem-v2-layout">
        <div className="ns-ecosystem-v2-art"><div className="ns-eco-orbit eco-one"/><div className="ns-eco-orbit eco-two"/><div className="ns-eco-core">NS</div><span className="eco-label eco-a">IDEAS</span><span className="eco-label eco-b">PEOPLE</span><span className="eco-label eco-c">TOOLS</span><span className="eco-label eco-d">PARTNERS</span></div>
        <div className="ns-ecosystem-v2-copy"><h2>Build things<br/>that <em>keep building.</em></h2><p>Nathan Scales is growing into an ecosystem of ideas, tools, people and partnerships. The studio is one expression of a wider ambition: making thoughtful technology more useful, accessible and human.</p><div className="ns-ecosystem-v2-list"><span>THE STUDIO <small>Experiences & systems</small></span><span>THE EDITORIAL <small>Ideas & perspective</small></span><span>THE COMMUNITY <small>People & participation</small></span><span>THE PRODUCTS <small>Tools with purpose</small></span><span>PARTNERSHIPS <small>Shared possibilities</small></span></div></div>
      </Reveal>
    </section>

    <section className="ns-closing-v2">
      <div className="ns-v2-kicker"><span>THE NEXT CHAPTER</span><span>05 — MAKE SOMETHING MATTER</span></div>
      <Reveal className="ns-closing-v2-layout"><h2>Have a good<br/><em>question?</em></h2><div><p>Bring us the challenge, ambition or idea you cannot quite leave alone. Let's work out what it could become.</p><button className="ns-clean-link ns-clean-link-dark" onClick={onOpenForm}>Start a conversation</button></div></Reveal>
      <div className="ns-closing-v2-foot"><span>NATHAN SCALES / INDEPENDENT BY DESIGN</span><button onClick={()=>window.scrollTo({top:0,behavior:reduce?'auto':'smooth'})}>BACK TO TOP</button></div>
    </section>
  </div>;
}
