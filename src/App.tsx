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

export default function App() {
  const [activeTab, setActiveTab] = useState('home');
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

  const handleContextNavigation = (tab: string) => {
    handleTabChange(tab);
    window.scrollTo({ top: 0, behavior: shouldReduceMotion ? 'auto' : 'smooth' });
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

      {!isFormOpen && (
        <FloatingCTA
          activeTab={activeTab}
          onNavigate={handleContextNavigation}
          onOpenForm={() => setIsFormOpen(true)}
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
