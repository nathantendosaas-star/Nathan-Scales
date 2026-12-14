interface ServicesPageProps { onOpenForm: () => void; }

const services = [
  {
    label: "Digital presence",
    title: "Websites & digital experiences",
    tagline: "A clearer first impression. A better path to action.",
    description: "Bespoke websites and landing pages shaped around your offer, your audience and the decisions visitors need to make. Built to communicate clearly, work beautifully on mobile and turn interest into meaningful enquiries.",
    image: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1500&q=85",
    alt: "Contemporary studio workspace with considered architecture and natural light",
    deliverables: ["Website strategy and information architecture","Custom responsive website design","Landing pages and enquiry journeys","SEO foundations and structured content","Analytics and conversion tracking"]
  },
  {
    label: "Growth infrastructure",
    title: "Digital growth & lead systems",
    tagline: "Connect attention to a more useful next step.",
    description: "Practical acquisition and qualification systems that help the right people discover your business, understand your offer and move towards a conversation. Research, landing experiences and lead workflows are designed to work together.",
    image: "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1500&q=85",
    alt: "Collaborative workspace with a long shared table",
    deliverables: ["Audience and market research","Campaign and funnel planning","Lead capture and qualification flows","Conversion experience optimisation","Lead verification and CRM handoff"]
  },
  {
    label: "Business technology",
    title: "Custom software & operations",
    tagline: "Make the work behind the business work better.",
    description: "Purpose-built digital tools and automations for the processes that generic software does not quite fit. From client intake to internal dashboards, we connect interfaces, data and workflows around how the business actually operates.",
    image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1500&q=85",
    alt: "Developer workstation with a laptop and code on screen",
    deliverables: ["Internal dashboards and portals","Client intake and discovery systems","CRM and workspace integrations","API development and workflow automation","Transactional email and notifications"]
  }
];

export default function ServicesPage({ onOpenForm }: ServicesPageProps) {
  return (
    <div className="ns-page ns-page-services ns-inner-redesign">
      <section className="ns-page-hero ns-inner-hero ns-services-hero">
        <div className="ns-inner-hero-image" aria-hidden="true" />
        <div className="ns-page-hero-content">
          <p className="ns-inner-eyebrow">What we do</p>
          <h1>Digital work,<br/><span>thought through.</span></h1>
          <p className="ns-inner-hero-summary">Strategy, design and technology for businesses ready to make their next move with more clarity and intent.</p>
        </div>
        <div className="ns-inner-hero-foot"><span>Digital presence / Growth / Technology</span><span>Built around the business</span></div>
      </section>

      <section className="ns-inner-intro">
        <p className="ns-inner-kicker">A connected capability</p>
        <div className="ns-inner-intro-grid">
          <h2>Not disconnected services.<br/><span>One joined-up system.</span></h2>
          <p>Customers experience your business as one thing. Your website, marketing, enquiries and internal operations should support that same experience. We bring the pieces together instead of treating each one as a separate project.</p>
        </div>
      </section>

      <section className="ns-services-index">
        {services.map((service) => (
          <article className="ns-service-row" key={service.title}>
            <div className="ns-service-image"><img src={service.image} alt={service.alt} loading="lazy"/></div>
            <div className="ns-service-content">
              <p className="ns-inner-kicker">{service.label}</p>
              <h2>{service.title}</h2>
              <h3>{service.tagline}</h3>
              <p className="ns-service-description">{service.description}</p>
              <div className="ns-service-deliverables">
                <p>What this can include</p>
                <ul>{service.deliverables.map((item) => <li key={item}>{item}</li>)}</ul>
              </div>
            </div>
          </article>
        ))}
      </section>

      <section className="ns-inner-cta">
        <div><p className="ns-inner-kicker">Have a challenge in mind?</p><h2>Let’s work out<br/>what it needs.</h2></div>
        <div className="ns-inner-cta-aside"><p>Tell us what you are trying to improve, build or make possible. We’ll start with the problem, then shape the right scope of work.</p><button onClick={onOpenForm}>Start a project</button></div>
      </section>
    </div>
  );
}
