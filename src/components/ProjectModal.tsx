import { useEffect, useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowLeft, ArrowRight, Building2, Check, CheckCircle2, CircleHelp,
  Globe2, LayoutDashboard, Loader2, Mail, MessageCircle, Monitor,
  Sparkles, Workflow, X,
} from 'lucide-react';
import { trackAnalyticsEvent } from '../lib/analytics';

interface ProjectModalProps {
  isOpen: boolean;
  onClose: () => void;
}

type ContactPreference = 'email' | 'phone' | 'both';

const services = [
  { id: 'Website & digital presence', title: 'Website & digital presence', detail: 'A stronger online experience.', icon: Monitor },
  { id: 'Growth & lead generation', title: 'Growth & lead generation', detail: 'More of the right enquiries.', icon: Globe2 },
  { id: 'Business systems & automation', title: 'Business systems & automation', detail: 'Better workflows behind the scenes.', icon: Workflow },
  { id: 'Something else', title: 'Something else', detail: 'A different challenge or idea.', icon: CircleHelp },
];

const contactOptions: { id: ContactPreference; title: string; detail: string; icon: typeof Mail }[] = [
  { id: 'email', title: 'Email', detail: 'I check my inbox regularly.', icon: Mail },
  { id: 'phone', title: 'Phone / WhatsApp', detail: 'Reach me on my number.', icon: MessageCircle },
  { id: 'both', title: 'Both', detail: 'I am happy with either.', icon: CheckCircle2 },
];

const initialState = {
  service: '',
  businessName: '',
  summary: '',
  name: '',
  preference: '' as ContactPreference | '',
  email: '',
  phone: '',
  website: '',
};

export default function ProjectModal({ isOpen, onClose }: ProjectModalProps) {
  const [step, setStep] = useState(0);
  const [form, setForm] = useState(initialState);
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    if (isOpen) {
      setStep(0);
      setForm(initialState);
      setSubmitting(false);
      setStatus('idle');
      setErrorMessage('');
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const update = (key: keyof typeof initialState, value: string) => {
    setForm((current) => ({ ...current, [key]: value }));
    if (status === 'error') setStatus('idle');
  };

  const canContinue = step === 0
    ? Boolean(form.service)
    : step === 1
      ? form.summary.trim().length >= 12
      : Boolean(form.name.trim()) && Boolean(form.preference)
        && (form.preference === 'email' ? /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)
          : form.preference === 'phone' ? form.phone.replace(/\D/g, '').length >= 7
            : form.preference === 'both' ? /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email) && form.phone.replace(/\D/g, '').length >= 7
              : false);

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!canContinue || submitting) return;
    setSubmitting(true);
    setStatus('idle');
    setErrorMessage('');
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          service: form.service,
          businessName: form.businessName.trim(),
          summary: form.summary.trim(),
          name: form.name.trim(),
          contactPreference: form.preference,
          email: form.email.trim(),
          phone: form.phone.trim(),
          website: form.website,
        }),
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(result.error || 'We could not save your enquiry. Please try again.');
      trackAnalyticsEvent('lead_form_submit', {
        service: form.service,
        contact_preference: form.preference,
      });
      setStatus('success');
    } catch (error) {
      setStatus('error');
      setErrorMessage(error instanceof Error ? error.message : 'Something went wrong. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const goBack = () => {
    if (step > 0) {
      setStep((current) => current - 1);
      setStatus('idle');
      setErrorMessage('');
    } else {
      onClose();
    }
  };

  const next = () => {
    if (canContinue && step < 2) {
      setStep((current) => current + 1);
      setStatus('idle');
      setErrorMessage('');
    }
  };

  return (
    <div
      className="fixed inset-0 z-[var(--nsm-z-modal)] flex items-center justify-center bg-[#171916]/75 p-0 backdrop-blur-md sm:p-5"
      onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}
    >
      <motion.div
        initial={{ opacity: 0, y: 18, scale: 0.985 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 18, scale: 0.985 }}
        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-intake-title"
        className="relative flex h-[100dvh] w-full max-w-[980px] flex-col overflow-hidden bg-[#F4F3EF] text-[#212529] shadow-2xl sm:h-auto sm:max-h-[min(850px,92vh)] sm:min-h-[620px] sm:flex-row"
      >
        <aside className="relative hidden w-[34%] shrink-0 flex-col justify-between overflow-hidden bg-[#212529] p-8 text-[#F4F3EF] sm:flex lg:p-10">
          <div className="absolute -right-24 -top-16 h-72 w-72 rounded-full border border-white/10" />
          <div className="absolute -right-8 top-12 h-48 w-48 rounded-full border border-white/10" />
          <div className="relative z-10 flex items-center gap-3">
            <img src="/NSM-logo.svg" alt="" className="h-9 w-auto" />
            <span className="text-[10px] font-extrabold uppercase tracking-[.18em]">Nathan Scales<br />Marketing</span>
          </div>
          <div className="relative z-10">
            <p className="mb-5 text-[10px] font-bold uppercase tracking-[.2em] text-[#A0BDDB]">A good place to start</p>
            <h2 className="font-display text-4xl font-semibold leading-[.98] tracking-[-.065em] lg:text-[3.2rem]">Tell us what<br />you’re building.</h2>
            <p className="mt-6 max-w-[230px] text-sm leading-7 text-white/65">A few thoughtful answers help us understand the challenge before we recommend a direction.</p>
          </div>
          <div className="relative z-10 flex items-center justify-between border-t border-white/15 pt-5 text-[9px] font-bold uppercase tracking-[.16em] text-white/45">
            <span>Project enquiry</span><span>01 — 03</span>
          </div>
          <Sparkles className="absolute bottom-24 right-9 h-7 w-7 text-[#8A626B]" strokeWidth={1.2} />
        </aside>

        <div className="flex min-h-0 flex-1 flex-col">
          <header className="flex items-center justify-between border-b border-[#212529]/10 px-5 py-4 sm:px-8 sm:py-5">
            <div className="flex items-center gap-3 sm:hidden">
              <img src="/NSM-logo.svg" alt="" className="h-7 w-auto" />
              <span className="text-[9px] font-extrabold uppercase tracking-[.14em]">Start a project</span>
            </div>
            <div className="hidden text-[10px] font-bold uppercase tracking-[.16em] text-[#737C80] sm:block">Project enquiry / 2026</div>
            <div className="flex items-center gap-4">
              <AnimatePresence mode="wait">
                <motion.span key={step} initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -4 }} transition={{ duration: 0.25 }} className="text-[10px] font-bold uppercase tracking-[.12em] text-[#737C80]">Step {step + 1} of 3</motion.span>
              </AnimatePresence>
              <button type="button" onClick={onClose} aria-label="Close enquiry" className="grid h-9 w-9 place-items-center border border-[#212529]/15 text-[#212529] transition hover:bg-[#212529] hover:text-white">
                <X size={17} />
              </button>
            </div>
          </header>

          <div className="px-5 pt-4 sm:px-8 sm:pt-6">
            <div className="flex gap-2" aria-label={'Step ' + (step + 1) + ' of 3'}>
              {[0, 1, 2].map((item) => (
                <div key={item} className="h-[3px] flex-1 overflow-hidden bg-[#212529]/10">
                  <motion.div className="h-full bg-[#F9CDCD]" initial={false} animate={{ width: item <= step ? '100%' : '0%' }} transition={{ duration: 0.3 }} />
                </div>
              ))}
            </div>
          </div>

          {status === 'success' ? (
            <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="flex flex-1 flex-col items-start justify-center px-6 py-10 sm:px-12">
              <div className="mb-7 grid h-14 w-14 place-items-center rounded-full bg-[#DCE7D8] text-[#314B36]"><Check size={26} /></div>
              <p className="mb-4 text-[10px] font-bold uppercase tracking-[.18em] text-[#69766A]">Enquiry received</p>
              <h2 className="max-w-[540px] font-display text-4xl font-semibold leading-[.98] tracking-[-.065em] sm:text-6xl">Thanks, {form.name.split(' ')[0]}.</h2>
              <p className="mt-6 max-w-[470px] text-sm leading-7 text-[#59636A]">Your details are with us. We’ll get back to you using your selected contact method.</p>
              <button type="button" onClick={onClose} className="mt-9 inline-flex min-h-12 items-center gap-8 bg-[#212529] px-5 text-xs font-bold text-white transition hover:bg-[#F9CDCD]">Close <ArrowRight size={16} /></button>
            </motion.div>
          ) : (
            <form onSubmit={submit} className="flex min-h-0 flex-1 flex-col">
              <div className="min-h-0 flex-1 overflow-y-auto px-5 py-7 sm:px-12 sm:py-9">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={step}
                    initial={{ opacity: 0, x: 14 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -10 }}
                    transition={{ duration: 0.25 }}
                  >
                    {step === 0 && (
                      <section>
                        <p className="mb-4 text-[10px] font-bold uppercase tracking-[.18em] text-[#7B858A]">First, the big picture</p>
                        <h2 id="project-intake-title" className="max-w-[560px] font-display text-[2.4rem] font-semibold leading-[.98] tracking-[-.065em] sm:text-[3.5rem]">What are you looking to work on?</h2>
                        <p className="mt-4 text-sm leading-6 text-[#697278]">Choose the area that best matches what you have in mind.</p>
                        <div className="mt-8 grid gap-3 sm:grid-cols-2">
                          {services.map((item) => {
                            const Icon = item.icon;
                            const selected = form.service === item.id;
                            return (
                              <button key={item.id} type="button" onClick={() => update('service', item.id)} aria-pressed={selected} className={'group flex min-h-[104px] items-start gap-4 border p-4 text-left transition sm:p-5 ' + (selected ? 'border-[#212529] bg-white shadow-[inset_0_0_0_1px_#212529]' : 'border-[#212529]/15 bg-white/45 hover:border-[#212529]/45 hover:bg-white')}>
                                <span className={'mt-0.5 grid h-10 w-10 shrink-0 place-items-center ' + (selected ? 'bg-[#212529] text-white' : 'bg-[#E8E7E0] text-[#212529]')}><Icon size={18} strokeWidth={1.7} /></span>
                                <span className="min-w-0 flex-1"><span className="block font-display text-base font-semibold tracking-[-.035em]">{item.title}</span><span className="mt-1 block text-xs leading-5 text-[#737C80]">{item.detail}</span></span>
                                <span className={'mt-1 grid h-5 w-5 shrink-0 place-items-center rounded-full border ' + (selected ? 'border-[#F9CDCD] bg-[#F9CDCD] text-[#212529]' : 'border-[#212529]/25 text-transparent')}><Check size={12} /></span>
                              </button>
                            );
                          })}
                        </div>
                      </section>
                    )}

                    {step === 1 && (
                      <section>
                        <p className="mb-4 text-[10px] font-bold uppercase tracking-[.18em] text-[#7B858A]">A little context</p>
                        <h2 id="project-intake-title" className="max-w-[560px] font-display text-[2.4rem] font-semibold leading-[.98] tracking-[-.065em] sm:text-[3.5rem]">Give us the short version.</h2>
                        <p className="mt-4 text-sm leading-6 text-[#697278]">What are you trying to improve, build or make easier? A few sentences are enough.</p>
                        <div className="mt-8">
                          <label htmlFor="project-summary" className="mb-2 block text-[10px] font-bold uppercase tracking-[.13em] text-[#59636A]">What should we know? <span className="text-[#8A626B]">*</span></label>
                          <textarea id="project-summary" value={form.summary} onChange={(event) => update('summary', event.target.value)} minLength={12} maxLength={1200} required rows={4} placeholder="We need a better way to capture enquiries and follow up with potential customers..." className="w-full resize-y border border-[#212529]/20 bg-white/70 px-4 py-4 text-sm leading-6 text-[#212529] outline-none transition placeholder:text-[#9AA1A2] focus:border-[#212529] focus:bg-white" />
                          <div className="mt-2 flex justify-between gap-4 text-[10px] text-[#858D90]"><span>Keep it simple. We’ll ask more if we need to.</span><span>{form.summary.length}/1200</span></div>
                        </div>
                        <div className="mt-6">
                          <label htmlFor="business-name" className="mb-2 block text-[10px] font-bold uppercase tracking-[.13em] text-[#59636A]">Business or organisation <span className="font-normal normal-case tracking-normal text-[#858D90]">— optional</span></label>
                          <div className="relative"><Building2 className="absolute left-4 top-1/2 -translate-y-1/2 text-[#858D90]" size={17} /><input id="business-name" value={form.businessName} onChange={(event) => update('businessName', event.target.value)} maxLength={120} placeholder="Your business name" className="h-12 w-full border border-[#212529]/20 bg-white/70 pl-11 pr-4 text-sm outline-none transition placeholder:text-[#9AA1A2] focus:border-[#212529] focus:bg-white" /></div>
                        </div>
                      </section>
                    )}

                    {step === 2 && (
                      <section>
                        <p className="mb-4 text-[10px] font-bold uppercase tracking-[.18em] text-[#7B858A]">The best way to reach you</p>
                        <h2 id="project-intake-title" className="max-w-[560px] font-display text-[2.4rem] font-semibold leading-[.98] tracking-[-.065em] sm:text-[3.5rem]">Where are you easiest to reach?</h2>
                        <p className="mt-4 text-sm leading-6 text-[#697278]">Choose the channel you actually check. We’ll use it for the follow-up.</p>
                        <div className="mt-7 grid gap-2 sm:grid-cols-3">
                          {contactOptions.map((item) => {
                            const Icon = item.icon;
                            const selected = form.preference === item.id;
                            return (
                              <button key={item.id} type="button" onClick={() => update('preference', item.id)} aria-pressed={selected} className={'flex min-h-[88px] items-start gap-3 border p-3 text-left transition ' + (selected ? 'border-[#212529] bg-white shadow-[inset_0_0_0_1px_#212529]' : 'border-[#212529]/15 bg-white/45 hover:bg-white')}>
                                <Icon className="mt-0.5 shrink-0" size={17} />
                                <span className="min-w-0"><span className="block text-xs font-bold">{item.title}</span><span className="mt-1 block text-[10px] leading-4 text-[#737C80]">{item.detail}</span></span>
                              </button>
                            );
                          })}
                        </div>
                        <div className="mt-7 grid gap-5 sm:grid-cols-2">
                          <div className={form.preference === 'phone' ? 'sm:col-span-2' : ''}>
                            <label htmlFor="contact-name" className="mb-2 block text-[10px] font-bold uppercase tracking-[.13em] text-[#59636A]">Your name <span className="text-[#8A626B]">*</span></label>
                            <input id="contact-name" autoComplete="name" required value={form.name} onChange={(event) => update('name', event.target.value)} maxLength={100} placeholder="What should we call you?" className="h-12 w-full border border-[#212529]/20 bg-white/70 px-4 text-sm outline-none transition placeholder:text-[#9AA1A2] focus:border-[#212529] focus:bg-white" />
                          </div>
                          {(form.preference === 'email' || form.preference === 'both') && (
                            <div>
                              <label htmlFor="contact-email" className="mb-2 block text-[10px] font-bold uppercase tracking-[.13em] text-[#59636A]">Email address <span className="text-[#8A626B]">*</span></label>
                              <input id="contact-email" type="email" autoComplete="email" required value={form.email} onChange={(event) => update('email', event.target.value)} maxLength={254} placeholder="you@example.com" className="h-12 w-full border border-[#212529]/20 bg-white/70 px-4 text-sm outline-none transition placeholder:text-[#9AA1A2] focus:border-[#212529] focus:bg-white" />
                            </div>
                          )}
                          {(form.preference === 'phone' || form.preference === 'both') && (
                            <div>
                              <label htmlFor="contact-phone" className="mb-2 block text-[10px] font-bold uppercase tracking-[.13em] text-[#59636A]">Phone / WhatsApp <span className="text-[#8A626B]">*</span></label>
                              <input id="contact-phone" type="tel" autoComplete="tel" required value={form.phone} onChange={(event) => update('phone', event.target.value)} maxLength={30} placeholder="+256 7XX XXX XXX" className="h-12 w-full border border-[#212529]/20 bg-white/70 px-4 text-sm outline-none transition placeholder:text-[#9AA1A2] focus:border-[#212529] focus:bg-white" />
                            </div>
                          )}
                        </div>
                        <p className="mt-5 text-[11px] leading-5 text-[#737C80]">Your details are only used to respond to this enquiry. Please don’t send passwords or payment information.</p>
                        <input aria-hidden="true" tabIndex={-1} autoComplete="off" value={form.website} onChange={(event) => update('website', event.target.value)} className="absolute -left-[10000px] h-px w-px opacity-0" name="website" />
                      </section>
                    )}
                  </motion.div>
                </AnimatePresence>
                {status === 'error' && <p role="alert" className="mt-5 border border-[#B64A32]/25 bg-[#F8E9E4] px-4 py-3 text-xs leading-5 text-[#8E3929]">{errorMessage || 'We could not save your enquiry. Please try again.'}</p>}
              </div>

              <div role="group" aria-label="Project enquiry navigation" className="flex items-center justify-between gap-3 border-t border-[#212529]/10 px-5 py-4 sm:px-8 sm:py-5">
                <button type="button" onClick={goBack} className="inline-flex min-h-11 items-center gap-2 px-2 text-xs font-bold text-[#59636A] transition hover:text-[#212529]"><ArrowLeft size={15} /> {step === 0 ? 'Cancel' : 'Back'}</button>
                {step < 2 ? (
                  <button type="button" onClick={next} disabled={!canContinue} className="inline-flex min-h-12 items-center gap-7 bg-[#212529] px-5 text-xs font-bold text-white transition hover:bg-[#FBE5E5] hover:text-[#212529] disabled:cursor-not-allowed disabled:opacity-35">Continue <ArrowRight size={16} /></button>
                ) : (
                  <button type="submit" disabled={!canContinue || submitting} className="inline-flex min-h-12 items-center gap-6 bg-[#F9CDCD] px-5 text-xs font-extrabold text-[#212529] transition hover:bg-[#F2BFC4] disabled:cursor-not-allowed disabled:opacity-40">{submitting ? <><Loader2 className="animate-spin" size={15} /> Submitting</> : <>Send enquiry <ArrowRight size={16} /></>}</button>
                )}
              </div>
            </form>
          )}
          <div className="border-t border-[#212529]/10 px-5 py-2.5 text-[9px] text-[#858D90] sm:px-8">By continuing, you acknowledge our <a href="/privacy" target="_blank" rel="noreferrer" className="font-bold text-[#59636A] underline underline-offset-2">Privacy Policy</a>.</div>
        </div>
      </motion.div>
    </div>
  );
}
