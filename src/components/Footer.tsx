interface FooterProps {
  setActiveTab: (tab: string) => void;
  onOpenForm: () => void;
}

export default function Footer({ setActiveTab, onOpenForm }: FooterProps) {
  const handleNavClick = (id: string, e?: React.MouseEvent) => {
    if (e && (e.ctrlKey || e.metaKey)) return;
    if (e) e.preventDefault();
    setActiveTab(id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-[#0B1220] text-[#F3F6FB]">
      <div className="pointer-events-none absolute -right-36 -top-48 h-[520px] w-[520px] rounded-full bg-[#A0BDDB]/10 blur-[110px]" />
      <div className="relative mx-auto max-w-[1440px] px-6 py-14 sm:px-10 sm:py-16 lg:px-16 lg:py-20">
        <div className="grid grid-cols-1 gap-12 border-b border-white/15 pb-12 lg:grid-cols-12 lg:gap-10 lg:pb-16">
          <div className="lg:col-span-6">
            <div className="flex items-center gap-3">
              <img src="/NSM-logo.svg" alt="Nathan Scales Logo" className="h-8 w-auto object-contain" />
              <span className="font-display text-sm font-extrabold uppercase tracking-[0.12em] text-white">Nathan Scales Marketing</span>
            </div>
            <h2 className="mt-8 max-w-[14ch] font-display text-[clamp(2.2rem,4.2vw,4rem)] font-semibold leading-[1.03] tracking-[-0.045em]">Make your next move count.</h2>
            <p className="mt-5 max-w-[42ch] text-sm leading-[1.8] text-white/55">Websites, digital growth and business systems built to move your business forward.</p>
            <button onClick={onOpenForm} className="mt-8 inline-flex min-h-12 items-center rounded-md bg-[#FB5607] px-6 py-3 text-sm font-bold text-[#111923] transition-colors hover:bg-[#ff7130] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">Start a project</button>
          </div>
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-5 lg:col-start-8 lg:pt-2">
            <div>
              <p className="mb-5 text-[10px] font-semibold uppercase tracking-[.16em] text-[#A0BDDB]">Explore</p>
              <nav className="flex flex-col items-start gap-4 text-sm text-white/65">
                <a href="/home" onClick={(e) => handleNavClick('home', e)} className="transition-colors hover:text-white">Home</a>
                <a href="/services" onClick={(e) => handleNavClick('services', e)} className="transition-colors hover:text-white">Services</a>
                <a href="/work" onClick={(e) => handleNavClick('work', e)} className="transition-colors hover:text-white">Work</a>
              </nav>
            </div>
            <div>
              <p className="mb-5 text-[10px] font-semibold uppercase tracking-[.16em] text-[#A0BDDB]">Company</p>
              <nav className="flex flex-col items-start gap-4 text-sm text-white/65">
                <a href="/about" onClick={(e) => handleNavClick('about', e)} className="transition-colors hover:text-white">About</a>
                <a href="/contact" onClick={(e) => handleNavClick('contact', e)} className="transition-colors hover:text-white">Contact</a>
                <a href="/privacy" onClick={(e) => handleNavClick('privacy', e)} className="transition-colors hover:text-white">Privacy policy</a>
              </nav>
            </div>
            <div className="col-span-2 sm:col-span-1">
              <p className="mb-5 text-[10px] font-semibold uppercase tracking-[.16em] text-[#A0BDDB]">Get in touch</p>
              <button onClick={onOpenForm} className="text-left text-sm font-medium text-white/65 transition-colors hover:text-white">Start a project</button>
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-3 pt-6 text-[11px] text-white/35 sm:flex-row sm:items-center sm:justify-between">
          <span>© {new Date().getFullYear()} Nathan Scales Marketing. All rights reserved.</span>
          <span>Strategy. Design. Systems.</span>
        </div>
      </div>
    </footer>
  );
}
