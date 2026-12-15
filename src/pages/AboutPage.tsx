interface AboutPageProps { onOpenForm: () => void; }

const principles = [
  { title: "Question the default", description: "We do not change things just to look different. We look at the assumptions behind a problem, understand why they exist and challenge them when there is a better way." },
  { title: "Make the thinking visible", description: "Good work should have a reason behind it. Structure, language, design and technology should all make the intended outcome clearer." },
  { title: "Build with intent", description: "The finished experience matters, but so does how it works in practice. We care about the details, the handoff and what happens after launch." }
];
const process = [
  { title: "Understand", description: "Get clear on the business, the audience, the objective and the friction that needs to be removed." },
  { title: "Shape", description: "Turn the brief into a considered direction, a useful structure and a realistic scope." },
  { title: "Make", description: "Design and build the experience or system with care across content, interface and functionality." },
  { title: "Refine", description: "Test the details, improve what needs improving and prepare the work for real use." },
  { title: "Support", description: "Launch with a clear handover and a shared understanding of what comes next." }
];

export default function AboutPage({ onOpenForm }: AboutPageProps) {
  return (
    <div className="ns-page ns-page-about ns-inner-redesign">
      <section className="ns-page-hero ns-inner-hero ns-about-hero">
        <div className="ns-inner-hero-image" aria-hidden="true"/>
        <div className="ns-page-hero-content"><p className="ns-inner-eyebrow">About Nathan Scales</p><h1>Think clearly.<br/><span>Build differently.</span></h1><p className="ns-inner-hero-summary">An independent creative and technology-minded studio for ambitious people and organisations building what comes next.</p></div>
        <div className="ns-inner-hero-foot"><span>Independent by design</span><span>Question by default / Build with intent</span></div>
      </section>
      <section className="ns-about-belief">
        <p className="ns-inner-kicker">The point of view</p>
        <div className="ns-about-belief-grid"><h2>A brand for people who believe there is <span>another way.</span></h2><div><p>Nathan Scales is being built around a simple belief: worthwhile ideas deserve more than the default answer. We question, explore and make with the intention of turning ambition into considered experiences, systems and ventures.</p><p>The studio is the first expression of that belief—bringing digital presence, growth and technology together in work that is useful, human and thoughtfully made.</p></div></div>
      </section>
      <section className="ns-about-image"><div><p>OUR APPROACH</p><h2>Question by default.<br/><span>Build with intent.</span></h2></div></section>
      <section className="ns-about-founder" id="founder">
        <div className="ns-about-founder-mark" aria-hidden="true"><span>NATHAN<br/>SCALES</span><small>AN INDEPENDENT BRAND</small></div>
        <div className="ns-about-founder-copy">
          <p className="ns-inner-kicker">Founder / Nathan Tendo</p>
          <h2>The studio is one expression of a bigger idea.</h2>
          <p>Nathan Scales is led by Nathan Tendo and built around a point of view that can grow beyond the agency. The work today is where that thinking is tested, made useful and put into practice.</p>
          <a href="https://nathanscales.vercel.app/who-is-nathan-tendo">Who is Nathan Tendo</a>
        </div>
      </section>
      <section className="ns-about-principles"><div className="ns-about-section-head"><p className="ns-inner-kicker">What guides the work</p><h2>Principles, not a formula.</h2></div><div className="ns-about-principle-list">{principles.map((item)=><article key={item.title}><h3>{item.title}</h3><p>{item.description}</p></article>)}</div></section>
      <section className="ns-about-process"><div className="ns-about-section-head"><p className="ns-inner-kicker">From thought to execution</p><h2>A process with purpose.</h2></div><div className="ns-about-process-list">{process.map((item)=><article key={item.title}><h3>{item.title}</h3><p>{item.description}</p></article>)}</div></section>
      <section className="ns-inner-cta"><div><p className="ns-inner-kicker">The next chapter</p><h2>Have something<br/>worth building?</h2></div><div className="ns-inner-cta-aside"><p>Whether you have a clear brief or a question you are still working through, start a conversation and we can take it from there.</p><button onClick={onOpenForm}>Start a project</button><a href="https://nathanscales.vercel.app/who-is-nathan-tendo">Who is Nathan Tendo?</a></div></section>
    </div>
  );
}
