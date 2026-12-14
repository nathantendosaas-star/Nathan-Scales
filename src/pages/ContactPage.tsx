import { motion, useReducedMotion } from 'motion/react';

interface ContactPageProps {
  onOpenForm: () => void;
}

export default function ContactPage({ onOpenForm }: ContactPageProps) {
  const email = 'nathanscales.marketing@gmail.com';
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className="ns-page ns-page-contact overflow-hidden bg-[#F4F3EF] text-[#212529]">
      <section className="ns-page-hero relative isolate overflow-hidden bg-[#171916] text-white"><div aria-hidden="true" className="pointer-events-none absolute inset-0" style={{backgroundImage:"linear-gradient(90deg,rgba(12,16,14,.82),rgba(12,16,14,.36)),linear-gradient(0deg,rgba(12,16,14,.35),transparent 65%),url(https://images.unsplash.com/photo-1487958449943-2429e8be8625?auto=format&fit=crop&w=2200&q=85)",backgroundSize:"cover",backgroundPosition:"center"}} />
        <motion.div initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: shouldReduceMotion ? 0 : .55 }} className="ns-page-hero-content max-w-[900px]">
          <p className="mb-6 text-xs font-bold uppercase tracking-[.18em] text-white/70">Contact</p>
          <h1 className="font-display text-[clamp(3rem,7vw,6.5rem)] font-semibold leading-[.98] tracking-[-.06em] text-white">Let’s make something <span className="text-[#DCE9B4]">work harder.</span></h1>
          <p className="mt-8 max-w-[58ch] text-base leading-[1.75] text-white/75 sm:text-lg">Have a project in mind, an existing site to upgrade, or custom operational software to build? We’d love to discuss the requirements.</p>
        </motion.div>
      </section>

      <section className="bg-[#0B1220] px-6 py-14 text-[#F3F6FB] sm:px-10 sm:py-20 lg:px-16 lg:py-24">
        <div className="mx-auto grid max-w-[1312px] grid-cols-1 gap-5 lg:grid-cols-12 lg:gap-6">
          <motion.article initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }} whileInView="visible" viewport={{ once: true, amount: .15 }} variants={{ visible: { opacity: 1, y: 0, transition: { duration: shouldReduceMotion ? 0 : .5 } } }} className="relative isolate flex flex-col justify-between overflow-hidden rounded-[1.5rem] border border-white/10 bg-[linear-gradient(145deg,#454B52_0%,#343A40_46%,#252B31_100%)] p-7 shadow-[0_25px_75px_rgba(0,0,0,.30),inset_0_1px_0_rgba(255,255,255,.18),inset_0_-1px_0_rgba(0,0,0,.24)] sm:p-10 lg:col-span-7 lg:p-12">
            <div className="pointer-events-none absolute -right-28 -top-36 -z-10 h-96 w-96 rounded-full bg-white/10 blur-3xl" />
            <div>
              <p className="mb-5 text-xs font-bold uppercase tracking-[.16em] text-[#D2D7DC]">Project enquiries</p>
              <h2 className="max-w-[15ch] font-display text-[clamp(2rem,3.5vw,3.4rem)] font-semibold leading-[1.05] tracking-[-.045em] text-white">Tell us what you’re looking to build.</h2>
              <p className="mt-6 max-w-[54ch] text-sm leading-[1.8] text-white/60">Fill out our structured client discovery form to share your goals, timeline, and scope. We’ll review your details and respond within 24 hours.</p>
            </div>
            <div className="mt-10">
              <button onClick={onOpenForm} className="inline-flex min-h-12 items-center justify-center rounded-md bg-[#FB5607] px-7 py-3.5 text-sm font-bold text-[#212529] transition-colors hover:bg-[#ff7130] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">Start a project</button>
            </div>
          </motion.article>

          <motion.article initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }} whileInView="visible" viewport={{ once: true, amount: .15 }} variants={{ visible: { opacity: 1, y: 0, transition: { duration: shouldReduceMotion ? 0 : .5, delay: shouldReduceMotion ? 0 : .06 } } }} className="flex flex-col justify-between rounded-[1.5rem] border border-white/20 bg-[linear-gradient(145deg,#454B52_0%,#343A40_46%,#252B31_100%)] p-7 shadow-[0_18px_50px_rgba(0,0,0,.24),inset_0_1px_0_rgba(255,255,255,.16)] sm:p-10 lg:col-span-5 lg:p-10">
            <div>
              <p className="mb-5 text-xs font-bold uppercase tracking-[.16em] text-[#D2D7DC]">Direct communication</p>
              <h2 className="font-display text-2xl font-semibold tracking-[-.035em] text-white">Prefer to reach out directly?</h2>
              <p className="mt-4 text-sm leading-[1.8] text-white/60">Contact us by email or connect with Nathan Scales Marketing on Instagram.</p>
              <a href={`mailto:${email}`} aria-label={`Send an email to ${email}`} className="mt-7 flex min-h-14 items-center justify-between gap-3 rounded-xl border border-white/10 bg-[#252B31]/80 px-4 py-3 text-sm font-medium text-white/85 transition-colors hover:border-white/40 hover:bg-[#20262C]">
                <span className="truncate">{email}</span><span className="shrink-0 text-xs font-semibold text-[#D2D7DC]">Email</span>
              </a>
              <a href="https://www.instagram.com/nathanscalesmarketing/" target="_blank" rel="noreferrer" aria-label="Visit Nathan Scales Marketing on Instagram" className="mt-3 flex min-h-14 items-center justify-between gap-3 rounded-xl border border-white/10 bg-[#252B31]/80 px-4 py-3 transition-colors hover:border-white/40 hover:bg-[#20262C]">
                <span><span className="block text-sm font-semibold text-white">Instagram</span><span className="mt-1 block text-xs text-white/45">@nathanscalesmarketing</span></span><span className="text-xs font-semibold text-[#D2D7DC]">Visit profile</span>
              </a>
            </div>
            <div className="mt-9 border-t border-white/10 pt-6">
              <p className="text-xs font-bold uppercase tracking-[.14em] text-[#D2D7DC]">Availability</p>
              <p className="mt-3 text-sm text-white/75">Monday – Friday, 9:00 AM – 6:00 PM</p>
              <p className="mt-2 text-xs text-white/45">Direct email response within 24 hours.</p>
            </div>
          </motion.article>
        </div>
      </section>
    </div>
  );
}
