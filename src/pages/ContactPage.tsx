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
    </div>
  );
}
