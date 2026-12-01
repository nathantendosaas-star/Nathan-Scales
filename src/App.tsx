import { useState, useEffect, useCallback } from 'react';
import Lenis from 'lenis';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { Analytics } from '@vercel/analytics/react';
import Header from './components/Header';
import Footer from './components/Footer';
import ProjectModal from './components/ProjectModal';
import FloatingCTA from './components/FloatingCTA';
import HomePage from './pages/HomePage';
import ServicesPage from './pages/ServicesPage';
import WorkPage from './pages/WorkPage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';

type AnalyticsParams = Record<string, string | number | boolean>;

function trackAnalyticsEvent(eventName: string, params: AnalyticsParams = {}) {
  const gtag = (window as Window & {
    gtag?: (command: 'event', eventName: string, params?: AnalyticsParams) => void;
  }).gtag;

  if (typeof gtag === 'function') {
    gtag('event', eventName, params);
  }
}

const validTabs = ['services', 'work', 'about', 'contact', 'home'];

function getTabFromPath() {
  const path = window.location.pathname.replace(/^\\/+/, '').toLowerCase();
  return validTabs.includes(path) ? path : 'home';
}

export default function App() {
  const [activeTab, setActiveTab] = useState(getTabFromPath);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (shouldReduceMotion) return;

    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      wheelMultiplier: 1,
      touchMultiplier: 2,
    });

    let frameId = 0;
    function raf(time: number) {
      lenis.raf(time);
      frameId = requestAnimationFrame(raf);
    }

    frameId = requestAnimationFrame(raf);
    return () => {
      cancelAnimationFrame(frameId);
      lenis.destroy();
    };
  }, [shouldReduceMotion]);

  useEffect(() => {
    const handlePopState = () => setActiveTab(getTabFromPath());

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Track every client-side route change as a GA4 page view.
  useEffect(() => {
    trackAnalyticsEvent('page_view', {
      page_title: document.title,
      page_location: window.location.href,
      page_path: window.location.pathname,
    });
  }, [activeTab]);

  // Track high-value outbound contact actions without sending email addresses
  // or full destination URLs to Google Analytics.
  useEffect(() => {
    const handleTrackedLinkClick = (event: MouseEvent) => {
      const target = event.target;
      if (!(target instanceof Element)) return;

      const link = target.closest('a');
      if (!link) return;

      if (link.protocol === 'mailto:') {
        trackAnalyticsEvent('email_click', { link_type: 'email' });
        return;
      }

      const hostname = link.hostname.toLowerCase();
      const platform = hostname.includes('instagram.com')
        ? 'instagram'
        : hostname.includes('facebook.com')
          ? 'facebook'
          : hostname === 'wa.me' || hostname.includes('whatsapp.com')
            ? 'whatsapp'
            : null;

      if (platform) {
        trackAnalyticsEvent('social_link_click', { platform });
      }
    };

    document.addEventListener('click', handleTrackedLinkClick);
    return () => document.removeEventListener('click', handleTrackedLinkClick);
  }, []);

  const handleTabChange = (tab: string) => {
    setActiveTab(tab);
    const targetPath = `/${tab}`;
    if (window.location.pathname !== targetPath) {
      window.history.pushState({}, '', targetPath);
    }
  };

  const handleContextNavigation = (tab: string) => {
    handleTabChange(tab);
    window.scrollTo({ top: 0, behavior: shouldReduceMotion ? 'auto' : 'smooth' });
  };

  const handleOpenForm = () => {
    trackAnalyticsEvent('contact_modal_open', {
      page_path: window.location.pathname,
    });
    setIsFormOpen(true);
  };

  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    if (e.key === 'Escape') setIsFormOpen(false);
  }, []);

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);

  useEffect(() => {
    document.body.style.overflow = isFormOpen ? 'hidden' : 'unset';
  }, [isFormOpen]);

  const renderPage = () => {
    switch (activeTab) {
      case 'services':
        return <ServicesPage onOpenForm={handleOpenForm} />;
      case 'work':
        return <WorkPage onOpenForm={handleOpenForm} />;
      case 'about':
        return <AboutPage onOpenForm={handleOpenForm} />;
      case 'contact':
        return <ContactPage onOpenForm={handleOpenForm} />;
      case 'home':
      default:
        return <HomePage onOpenForm={handleOpenForm} setActiveTab={handleTabChange} />;
    }
  };

  return (
    <div className="min-h-screen bg-[#FBFBF9] text-[#0F172A] font-sans selection:bg-[#0F172A] selection:text-white antialiased flex flex-col justify-between">
      <Header
        activeTab={activeTab}
        setActiveTab={handleTabChange}
        onOpenForm={handleOpenForm}
      />

      <main className="pt-24 flex-grow">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={shouldReduceMotion ? undefined : { opacity: 0, y: -12 }}
            transition={shouldReduceMotion ? { duration: 0 } : { duration: 0.25, ease: 'easeInOut' }}
          >
            {renderPage()}
          </motion.div>
        </AnimatePresence>
      </main>

      <div className="pb-28">
        <Footer
          setActiveTab={handleTabChange}
          onOpenForm={handleOpenForm}
        />
      </div>

      {!isFormOpen && (
        <FloatingCTA
          activeTab={activeTab}
          onNavigate={handleContextNavigation}
          onOpenForm={handleOpenForm}
        />
      )}

      <ProjectModal
        isOpen={isFormOpen}
        onClose={() => setIsFormOpen(false)}
      />

      <Analytics />
    </div>
  );
}
