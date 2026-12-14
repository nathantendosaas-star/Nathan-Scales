import { useState } from 'react';

interface HeaderProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onOpenForm: () => void;
}

export default function Header({ activeTab, setActiveTab, onOpenForm }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const isHome = activeTab === 'home';
  const navItems = [
    { id: 'home', label: 'Home', path: '/home' },
    { id: 'services', label: 'What we do', path: '/services' },
    { id: 'work', label: 'Work', path: '/work' },
    { id: 'about', label: 'About', path: '/about' },
    { id: 'contact', label: 'Contact', path: '/contact' },
    { id: 'audit', label: 'Free audit', path: '/audit' },
  ];
  const handleNavClick = (id: string, e?: React.MouseEvent) => {
    if (e && (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey)) return;
    if (e) e.preventDefault();
    setActiveTab(id);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className={`fixed left-0 top-0 z-50 w-full border-b backdrop-blur-2xl transition-colors duration-300 ${isHome ? 'border-white/10 bg-[#171916]/90 text-[#f2f0e9]' : 'border-[#212529]/[0.07] bg-[#F4F3EF]/85 text-[#212529] supports-[backdrop-filter]:bg-[#F4F3EF]/75'}`}>
      <div className="mx-auto flex h-[76px] max-w-[1440px] items-center justify-between px-6 sm:h-20 sm:px-10 lg:px-16">
        <a href="/home" onClick={(e) => handleNavClick('home', e)} className="flex items-center gap-3 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#e4ff4f]">
          <img src="/NSM-logo.svg" alt="Nathan Scales" className="h-8 w-auto object-contain" />
          <span className="flex flex-col items-start gap-0.5 leading-none">
            <span className={`font-display text-sm font-extrabold uppercase tracking-[0.08em] sm:text-base ${isHome ? 'text-white' : 'text-[#212529]'}`}>Nathan Scales</span>
            <span className={`text-[9px] font-semibold uppercase tracking-[0.22em] sm:text-[10px] ${isHome ? 'text-white/50' : 'text-[#68737A]'}`}>Marketing</span>
          </span>
        </a>
        <nav aria-label="Main navigation" className={`hidden items-center gap-7 text-[13px] font-medium md:flex lg:gap-9 ${isHome ? 'text-white/65' : 'text-[#68737A]'}`}>
          {navItems.map((item) => (
            <a key={item.id} href={item.path} onClick={(e) => handleNavClick(item.id, e)} aria-current={activeTab === item.id ? 'page' : undefined}
              className={`relative py-2 transition-colors after:absolute after:bottom-0 after:left-0 after:h-px after:transition-all after:duration-300 ${isHome ? 'after:bg-[#e4ff4f] hover:text-white' : 'after:bg-[#FB5607] hover:text-[#212529]'} ${activeTab === item.id ? (isHome ? 'font-semibold text-white after:w-full' : 'font-semibold text-[#212529] after:w-full') : 'after:w-0 hover:after:w-full'}`}>
              {item.label}
            </a>
          ))}
        </nav>
        <div className="hidden items-center gap-3 md:flex">
          <a href="/audit" onClick={(e) => handleNavClick('audit', e)} className={`inline-flex min-h-11 items-center justify-center px-5 text-xs font-bold transition-colors ${isHome ? 'bg-[#e4ff4f] text-[#171916]' : 'rounded-full bg-[#FB5607] text-[#212529] shadow-[0_5px_18px_rgba(251,86,7,.16)] hover:bg-[#ff7130]'}`}>Free audit</a>
          <button onClick={onOpenForm} className={`inline-flex min-h-11 items-center justify-center px-5 text-xs font-semibold tracking-wide transition-colors ${isHome ? 'border border-white/35 text-white hover:bg-white/10' : 'rounded-full bg-[#212529] text-white hover:bg-[#343B42]'}`}>Start a project</button>
        </div>
        <a href="/audit" onClick={(e) => handleNavClick('audit', e)} className={`mr-2 inline-flex min-h-10 items-center justify-center px-3 text-[11px] font-bold md:hidden ${isHome ? 'bg-[#e4ff4f] text-[#171916]' : 'rounded-full bg-[#FB5607] text-[#212529]'}`}>Free audit</a>
        <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className={`inline-flex h-11 w-11 items-center justify-center border md:hidden ${isHome ? 'border-white/20 text-white hover:bg-white/10' : 'rounded-full border-[#212529]/10 bg-white/60 text-[#212529] hover:bg-white'}`} aria-label="Toggle Menu" aria-expanded={mobileMenuOpen} aria-controls="mobile-navigation">
          <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
            {mobileMenuOpen ? <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" /> : <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />}
          </svg>
        </button>
      </div>
      {mobileMenuOpen && (
        <div id="mobile-navigation" className={`border-t px-6 pb-7 pt-4 backdrop-blur-2xl md:hidden ${isHome ? 'border-white/10 bg-[#171916]/98' : 'border-[#212529]/10 bg-[#F4F3EF]/95 shadow-[0_20px_40px_rgba(33,37,41,.10)]'}`}>
          <nav aria-label="Mobile navigation" className="mx-auto flex max-w-[1440px] flex-col">
            {navItems.map((item) => (
              <a key={item.id} href={item.path} onClick={(e) => handleNavClick(item.id, e)} aria-current={activeTab === item.id ? 'page' : undefined}
                className={`border-b py-4 text-lg font-medium tracking-[-.02em] transition-colors ${isHome ? 'border-white/10 hover:text-white' : 'border-[#212529]/[0.08] hover:text-[#FB5607]'} ${activeTab === item.id ? (isHome ? 'text-white' : 'text-[#212529]') : (isHome ? 'text-white/55' : 'text-[#68737A]')}`}>{item.label}</a>
            ))}
          </nav>
          <a href="/audit" onClick={(e) => handleNavClick('audit', e)} className={`mt-6 flex min-h-12 w-full items-center justify-center border px-5 text-sm font-semibold ${isHome ? 'border-white/30 text-white' : 'rounded-full border-[#212529]/15 text-[#212529]'}`}>Explore the free audit</a>
          <button onClick={() => { setMobileMenuOpen(false); onOpenForm(); }} className={`mt-3 flex min-h-12 w-full items-center justify-center px-5 text-sm font-semibold ${isHome ? 'bg-[#e4ff4f] text-[#171916]' : 'rounded-full bg-[#212529] text-white'}`}>Start a project</button>
        </div>
      )}
    </header>
  );
}
