import { useEffect, useRef, useState } from 'react';

interface HeaderProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onOpenForm: () => void;
}

const navItems = [
  { id: 'home', label: 'Home', path: '/', description: 'The thinking behind the work.' },
  { id: 'services', label: 'What we do', path: '/services', description: 'Strategy, design and connected digital systems.' },
  { id: 'work', label: 'Work', path: '/work', description: 'Selected projects and practical explorations.' },
  { id: 'about', label: 'About', path: '/about', description: 'The studio, its approach and point of view.' },
  { id: 'contact', label: 'Contact', path: '/contact', description: 'Start a conversation about what comes next.' },
  { id: 'audit', label: 'Free audit', path: '/audit', description: 'A closer look at your digital presence.' },
];

export default function Header({ activeTab, setActiveTab, onOpenForm }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const navigationTimerRef = useRef<number | null>(null);
  const isHome = activeTab === 'home';

  const handleNavClick = (id: string, e?: React.MouseEvent) => {
    if (e && (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey)) return;
    if (e) e.preventDefault();
    if (navigationTimerRef.current !== null) {
      window.clearTimeout(navigationTimerRef.current);
      navigationTimerRef.current = null;
    }
    const navigate = () => {
      navigationTimerRef.current = null;
      setActiveTab(id);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    if (menuOpen) {
      setMenuOpen(false);
      navigationTimerRef.current = window.setTimeout(navigate, 280);
      return;
    }
    navigate();
  };

  useEffect(() => {
    setMenuOpen(false);
  }, [activeTab]);

  useEffect(() => () => {
    if (navigationTimerRef.current !== null) window.clearTimeout(navigationTimerRef.current);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const previousOverflow = document.body.style.overflow;
    const firstLink = menuRef.current?.querySelector<HTMLElement>('a[href]');
    document.body.style.overflow = 'hidden';
    firstLink?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        setMenuOpen(false);
        triggerRef.current?.focus();
        return;
      }
      if (event.key !== 'Tab' || !menuRef.current) return;
      const focusable = Array.from(menuRef.current.querySelectorAll<HTMLElement>('a[href], button:not([disabled])'));
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [menuOpen]);


  return (
    <header className={`nsm-site-header ${isHome && !menuOpen ? 'nsm-site-header-home' : ''} ${menuOpen ? 'nsm-site-header-open' : ''}`}>
      <div className="nsm-header-inner">
        <a href="/" onClick={(e) => handleNavClick('home', e)} className="nsm-header-brand" aria-label="Nathan Scales Marketing home">
          <img src="/NSM-logo.svg" alt="Nathan Scales Marketing logo" />
          <span className="nsm-header-wordmark">
            <strong>Nathan Scales</strong>
            <small>Marketing</small>
          </span>
        </a>

        <div className="nsm-header-actions">
          <button type="button" className="nsm-header-project" onClick={onOpenForm}>Start a project</button>
          <button
            ref={triggerRef}
            type="button"
            className="nsm-nav-trigger"
            aria-expanded={menuOpen}
            aria-controls="nsm-site-navigation"
            aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
            onClick={() => {
              if (navigationTimerRef.current !== null) {
                window.clearTimeout(navigationTimerRef.current);
                navigationTimerRef.current = null;
              }
              setMenuOpen((open) => !open);
            }}
          >
            <span className="nsm-nav-trigger-label">{menuOpen ? 'Close' : 'Discover'}</span>
            <span className="nsm-nav-trigger-icon" aria-hidden="true"><i /><i /></span>
          </button>
        </div>
      </div>

      <nav
        ref={menuRef}
        id="nsm-site-navigation"
        className={`nsm-editorial-navigation ${menuOpen ? 'is-open' : ''}`}
        aria-label="Main navigation"
        aria-hidden={!menuOpen}
        inert={!menuOpen}
      >
        <div className="nsm-nav-top">
          <span>Nathan Scales Marketing</span>
          <span>Strategy / Design / Technology</span>
        </div>
        <div className="nsm-nav-main">
          <div className="nsm-nav-intro">
            <span className="nsm-nav-index">INDEPENDENT DIGITAL STUDIO</span>
            <p>Make the next move<br />with more clarity<br />and intent.</p>
            <span className="nsm-nav-location">Kampala, Uganda · Working everywhere</span>
          </div>
          <div className="nsm-nav-links">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={item.path}
                onClick={(e) => handleNavClick(item.id, e)}
                aria-current={activeTab === item.id ? 'page' : undefined}
                tabIndex={menuOpen ? 0 : -1}
                className={`nsm-nav-link ${activeTab === item.id ? 'is-active' : ''}`}
              >
                <span className="nsm-nav-link-copy">
                  <span className="nsm-nav-title">{item.label}</span>
                  <span className="nsm-nav-description">{item.description}</span>
                </span>
              </a>
            ))}
          </div>
        </div>
        <div className="nsm-nav-bottom">
          <span>Digital presence · Growth systems · Business technology</span>
        </div>
      </nav>
    </header>
  );
}
