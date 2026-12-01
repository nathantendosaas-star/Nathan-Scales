import { useState, useEffect, useCallback } from 'react';
import Lenis from 'lenis';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import Header from './components/Header';
import Footer from './components/Footer';
import ProjectModal from './components/ProjectModal';
import HomePage from './pages/HomePage';
import ServicesPage from './pages/ServicesPage';
import WorkPage from './pages/WorkPage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';

export default function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [heroOutOfView, setHeroOutOfView] = useState(false);
  const [finalCtaInView, setFinalCtaInView] = useState(false);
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

  // The homepage bar appears after the hero and gets out of the way for the final CTA.
  useEffect(() => {
    setHeroOutOfView(false);
    setFinalCtaInView(false);
    if (activeTab !== 'home') return;

    const hero = document.getElementById('home-hero');
    const finalCta = document.getElementById('home-final-cta');
    if (!hero || !finalCta || !('IntersectionObserver' in window)) return;

    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.target === hero) setHeroOutOfView(!entry.isIntersecting);
        if (entry.target === finalCta) setFinalCtaInView(entry.isIntersecting);
      }
    }, { threshold: 0.05 });

    observer.observe(hero);
    observer.observe(finalCta);
    return () => observer.disconnect();
  }, [activeTab]);

  useEffect(() => {
    const handlePopState = () => {
      const path = window.location.pathname.replace(/^\/+/, '').toLowerCase();
      if (['services', 'work', 'about', 'contact', 'home'].includes(path)) {
        setActiveTab(path);
      } else {
        setActiveTab('home');
      }
    };

    handlePopState();
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const handleTabChange = (tab: string) => {
    setActiveTab(tab);
    const targetPath = `/${tab}`;
    if (window.location.pathname !== targetPath) {
      window.history.pushState({}, '', targetPath);
    }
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
        return <ServicesPage onOpenForm={() => setIsFormOpen(true)} />;
      case 'work':
        return <WorkPage onOpenForm={() => setIsFormOpen(true)} />;
      case 'about':
        return <AboutPage onOpenForm={() => setIsFormOpen(true)} />;
      case 'contact':
        return <ContactPage onOpenForm={() => setIsFormOpen(true)} />;
      case 'home':
      default:
        return <HomePage onOpenForm={() => setIsFormOpen(true)} setActiveTab={handleTabChange} />;
    }
  };

  const showFloatingBar = !isFormOpen && (
    activeTab !== 'home' || (heroOutOfView && !finalCtaInView)
  );

  return (
    <div className="min-h-screen bg-[#FBFBF9] text-[#0F172A] font-sans selection:bg-[#0F172A] selection:text-white antialiased flex flex-col justify-between">
      <Header
        activeTab={activeTab}
        setActiveTab={handleTabChange}
        onOpenForm={() => setIsFormOpen(true)}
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
          onOpenForm={() => setIsFormOpen(true)}
        />
      </div>

      {showFloatingBar && (
        <div className="pointer-events-none fixed inset-x-0 bottom-[calc(16px+env(safe-area-inset-bottom))] z-[60] flex justify-center px-4 sm:bottom-[calc(24px+env(safe-area-inset-bottom))] sm:px-6">
          <div className="ns-floating-glass pointer-events-auto inline-flex w-fit max-w-full items-center gap-1.5 rounded-full p-1.5 pl-2.5">
            <button
              onClick={() => { handleTabChange('services'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
              className="min-h-11 rounded-full px-4 text-[13px] font-semibold text-white/90 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FB5607]"
            >
              What we do
            </button>
            <button
              onClick={() => setIsFormOpen(true)}
              className="min-h-11 whitespace-nowrap rounded-full bg-[#FB5607] px-5 text-[13px] font-bold text-[#212529] shadow-[0_2px_10px_rgba(251,86,7,.22)] transition-all hover:bg-[#ff7130] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Start a project
            </button>
          </div>
        </div>
      )}

      <ProjectModal
        isOpen={isFormOpen}
        onClose={() => setIsFormOpen(false)}
      />
    </div>
  );
}
