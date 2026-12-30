interface ContactPageProps { onOpenForm: () => void; }

export default function ContactPage({ onOpenForm }: ContactPageProps) {
  const email = "nathanscales.marketing@gmail.com";
  return (
    <div className="ns-page ns-page-contact ns-inner-redesign">
      <section className="ns-page-hero ns-inner-hero ns-contact-hero">
        <div className="ns-inner-hero-image" aria-hidden="true"/>
        <div className="ns-page-hero-content"><p className="ns-inner-eyebrow">Start a conversation</p><h1>Good work<br/><span>starts here.</span></h1><p className="ns-inner-hero-summary">Tell us what you are building, what needs to change or where your business is ready to go next.</p></div>
        <div className="ns-inner-hero-foot"><span>Project enquiries</span><span>Nathan Scales Marketing</span></div>
      </section>
      <section className="ns-contact-content" id="contact-details" aria-label="Project enquiry and direct contact details">
        <div className="ns-contact-main"><p className="ns-inner-kicker">Tell us about it</p><h2>Bring the challenge.<br/><span>We’ll find the shape.</span></h2><p>Share a little about the business, the idea or the problem you want to solve. A useful first conversation starts with understanding what matters—not jumping straight to a solution.</p><button onClick={onOpenForm}>Start a project</button></div>
        <aside className="ns-contact-direct" aria-label="Direct contact details"><p className="ns-inner-kicker">Prefer a direct line?</p><div className="ns-contact-method"><span>Email</span><a href={`mailto:${email}`}>{email}</a></div><div className="ns-contact-method"><span>Instagram</span><a href="https://www.instagram.com/nathanscalesmarketing/" target="_blank" rel="noreferrer">@nathanscalesmarketing</a></div><div className="ns-contact-method"><span>Based in</span><p>Kampala, Uganda · Working across borders</p></div><p className="ns-contact-note">For project enquiries, include a short description of what you need and any useful links or context.</p></aside>
      </section>
      <section className="ns-contact-end"><p>Thoughtful work begins with a good conversation.</p><span>NATHAN SCALES MARKETING</span></section>
      <section className="ns-page-faq-links" aria-label="Frequently asked questions about Contact and project enquiries"><p className="ns-inner-kicker">COMMON QUESTIONS</p><h2>Frequently asked questions about Contact and project enquiries</h2><article className="ns-page-faq-item"><h3>How do I contact a digital agency in Kampala?</h3><p>Contact Nathan Scales Marketing through the project enquiry page or published email address.</p><a href="/knowledge/faqs/#faq-6-5">Read the full answer in our FAQs ↗</a></article><article className="ns-page-faq-item"><h3>What should I include in a website design enquiry?</h3><p>Include your business, existing website, pages or features needed and desired outcome.</p><a href="/knowledge/faqs/#faq-2-2">Read the full answer in our FAQs ↗</a></article><article className="ns-page-faq-item"><h3>Can I enquire about SEO services in Uganda?</h3><p>Explain your website, target audience and search goals so the required scope can be understood.</p><a href="/knowledge/faqs/#faq-3-1">Read the full answer in our FAQs ↗</a></article><article className="ns-page-faq-item"><h3>Can I request a quote for custom software or automation?</h3><p>Describe the process, users, systems involved and what currently takes too much time.</p><a href="/knowledge/faqs/#faq-6-1">Read the full answer in our FAQs ↗</a></article><article className="ns-page-faq-item"><h3>Does NSM work with clients outside Kampala?</h3><p>The studio is based in Kampala and describes its work as extending across borders.</p><a href="/knowledge/faqs/#faq-1-4">Read the full answer in our FAQs ↗</a></article><p className="ns-page-faq-all"><a href="/knowledge/faqs/">Explore all Nathan Scales Marketing FAQs ↗</a></p></section>

    </div>
  );
}
