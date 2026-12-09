import { useState } from 'react';

interface HeaderProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onOpenForm: () => void;
}

export default function Header({ activeTab, setActiveTab, onOpenForm }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { id: 'home', label: 'Home', path: '/home' },
    { id: 'services', label: 'What we do', path: '/services' },
    { id: 'work', label: 'Work', path: '/work' },
    { id: 'about', label: 'About', path: '/about' },
    { id: 'contact', label: 'Contact', path: '/contact' },
    { id: 'audit', label: 'Free audit', path: '/audit' }
  ];

  const handleNavClick = (id: string, e?: React.MouseEvent) => {
    if (e && (e.ctrlKey || e.metaKey)) return;
    if (e) e.preventDefault();
    setActiveTab(id);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="fixed left-0 top-0 z-50 w-full border-b border-[#212529]/[0.07] bg-[#F4F3EF]/85 backdrop-blur-2xl supports-[backdrop-filter]:bg-[#F4F3EF]/75">
      <div className="mx-auto flex h-[76px] max-w-[1440px] items-center justify-between px-6 sm:h-20 sm:px-10 lg:px-16">
        <a href="/home" onClick={(e) => handleNavClick('home', e)} className="group flex items-center gap-3 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FB5607]">
          <img src="/NSM-logo.svg" alt="Nathan Scales Logo" className="h-8 w-auto object-contain transition-transform duration-300 group-hover:scale-[1.04]" />
          <span className="flex flex-col items-start gap-0.5 leading-none">
            <span className="font-display text-sm font-extrabold uppercase tracking-[0.08em] text-[#212529] sm:text-base">Nathan Scales</span>
            <span className="text-[9px] font-semibold uppercase tracking-[0.22em] text-[#68737A] sm:text-[10px]">Marketing</span>
          </span>
        </a>

        <nav aria-label="Main navigation" className="hidden items-center gap-7 text-[13px] font-medium text-[#68737A] md:flex lg:gap-9">
          {navItems.map((item) => (
            <a key={item.id} href={item.path} onClick={(e) => handleNavClick(item.id, e)} aria-current={activeTab === item.id ? 'page' : undefined} className={`relative py-2 transition-colors duration-200 hover:text-[#212529] after:absolute after:bottom-0 after:left-0 after:h-px after:bg-[#FB5607] after:transition-all after:duration-300 ${activeTab === item.id ? 'font-semibold text-[#212529] after:w-full' : 'after:w-0 hover:after:w-full'}`}>
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <a href="/audit" onClick={(e) => handleNavClick('audit', e)} className="inline-flex min-h-11 items-center justify-center rounded-full bg-[#FB5607] px-5 text-xs font-bold text-[#212529] shadow-[0_5px_18px_rgba(251,86,7,.16)] transition-colors hover:bg-[#ff7130]">Free audit</a>
          <button onClick={onOpenForm} className="inline-flex min-h-11 items-center justify-center rounded-full bg-[#212529] px-5 text-xs font-semibold tracking-wide text-white shadow-[0_5px_18px_rgba(33,37,41,.12)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#343B42] hover:shadow-[0_9px_24px_rgba(33,37,41,.18)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#FB5607]">Start a project</button>
        </div>

        <a href="/audit" onClick={(e) => handleNavClick('audit', e)} className="mr-2 inline-flex min-h-10 items-center justify-center rounded-full bg-[#FB5607] px-3 text-[11px] font-bold text-[#212529] md:hidden">Free audit</a>
        <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#212529]/10 bg-white/60 text-[#212529] transition-colors hover:bg-white md:hidden" aria-label="Toggle Menu" aria-expanded={mobileMenuOpen} aria-controls="mobile-navigation">
          <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
            {mobileMenuOpen ? <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" /> : <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />}
          </svg>
        </button>
      </div>

      {mobileMenuOpen && (
        <div id="mobile-navigation" className="border-t border-[#212529]/10 bg-[#F4F3EF]/95 px-6 pb-7 pt-4 shadow-[0_20px_40px_rgba(33,37,41,.10)] backdrop-blur-2xl md:hidden">
          <nav aria-label="Mobile navigation" className="mx-auto flex max-w-[1440px] flex-col">
            {navItems.map((item) => (
              <a key={item.id} href={item.path} onClick={(e) => handleNavClick(item.id, e)} aria-current={activeTab === item.id ? 'page' : undefined} className={`border-b border-[#212529]/[0.08] py-4 text-lg font-medium tracking-[-.02em] transition-colors hover:text-[#FB5607] ${activeTab === item.id ? 'text-[#212529]' : 'text-[#68737A]'}`}>{item.label}</a>
            ))}
          </nav>
          <a href="/audit" onClick={(e) => handleNavClick('audit', e)} className="mt-6 flex min-h-12 w-full items-center justify-center rounded-full border border-[#212529]/15 px-5 text-sm font-semibold text-[#212529]">Explore the free audit</a>
          <button onClick={() => { setMobileMenuOpen(false); onOpenForm(); }} className="mt-3 flex min-h-12 w-full items-center justify-center rounded-full bg-[#212529] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#343B42]">Start a project</button>
        </div>
      )}
    </header>
  );
}
