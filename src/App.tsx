import { useState, useEffect, useCallback } from 'react';
import Lenis from 'lenis';
import { motion, AnimatePresence } from 'motion/react';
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

  // Initialize Lenis smooth scroll
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      wheelMultiplier: 1,
      touchMultiplier: 2,
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  // Sync path to active tab on mount and popstate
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

  // Allow the homepage's understated final prompt to open the existing project modal.
  useEffect(() => {
    const openProjectForm = () => setIsFormOpen(true);
    window.addEventListener('open-project-form', openProjectForm);
    return () => window.removeEventListener('open-project-form', openProjectForm);
  }, []);

  // Modal ESC key listener
  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    if (e.key === 'Escape') {
      setIsFormOpen(false);
    }
  }, []);

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);

  useEffect(() => {
    if (isFormOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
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
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
          >
            {renderPage()}
          </motion.div>
        </AnimatePresence>
      </main>

      <Footer
        setActiveTab={handleTabChange}
        onOpenForm={() => setIsFormOpen(true)}
      />

      <div className="pointer-events-none fixed inset-x-0 bottom-0 z-[60] flex justify-center px-4 pb-[calc(env(safe-area-inset-bottom)+14px)]">
        <div className="pointer-events-auto flex w-full max-w-[430px] items-center gap-1 rounded-full border border-white/55 bg-[#F4F3EF]/78 p-1.5 shadow-[0_10px_40px_rgba(15,23,42,0.18)] backdrop-blur-2xl">
          <button
            onClick={() => handleTabChange('services')}
            className="flex min-h-12 flex-1 items-center justify-center rounded-full px-4 text-[13px] font-semibold text-[#212529] transition-colors hover:bg-white/75 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FB5607]"
          >
            What we do
          </button>
          <button
            onClick={() => setIsFormOpen(true)}
            className="flex min-h-12 flex-1 items-center justify-center gap-2 rounded-full bg-[#212529] px-4 text-[13px] font-semibold text-[#F7F7F4] transition-colors hover:bg-[#30383E] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FB5607]"
          >
            Start a project <span className="text-[#FB5607]">↗</span>
          </button>
        </div>
      </div>

      <ProjectModal
        isOpen={isFormOpen}
        onClose={() => setIsFormOpen(false)}
      />
    </div>
  );
}
