import { useEffect, useState } from 'react';
import { getAnalyticsConsent, initializeGoogleAnalytics, setAnalyticsConsent, trackAnalyticsEvent } from '../lib/analytics';

export default function AnalyticsConsent() {
  const [choice, setChoice] = useState<'granted' | 'denied' | null>(null);
  const [showPanel, setShowPanel] = useState(false);

  useEffect(() => {
    const saved = getAnalyticsConsent();
    setChoice(saved);
    if (saved === 'granted') initializeGoogleAnalytics();
  }, []);

  function choose(accepted: boolean) {
    setAnalyticsConsent(accepted);
    setChoice(accepted ? 'granted' : 'denied');
    setShowPanel(false);
    if (accepted) {
      trackAnalyticsEvent('page_view', {
        page_title: document.title,
        page_location: window.location.href,
        page_path: window.location.pathname,
      });
    }
  }

  if (choice === null || showPanel) {
    return (
      <aside aria-label="Cookie and analytics preferences" className="fixed inset-x-3 bottom-3 z-[150] mx-auto max-w-3xl rounded-2xl border border-[#D8DEE5] bg-white p-5 text-[#212529] shadow-[0_18px_60px_rgba(15,23,42,.22)] sm:inset-x-6 sm:bottom-6 sm:p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-xl">
            <p className="text-sm font-bold">Your privacy choices</p>
            <p className="mt-2 text-xs leading-6 text-[#59636D]">Google Analytics 4 is optional and will only load if you accept. If you decline, GA4 will not be loaded. Privacy-focused Vercel Web Analytics remains active to provide aggregate, cookieless site measurements. You can change this choice later.</p>
            <a href="/privacy" className="mt-2 inline-block text-xs font-semibold text-[#212529] underline underline-offset-4">Read our Privacy Policy</a>
          </div>
          <div className="flex shrink-0 flex-wrap gap-2">
            <button type="button" onClick={() => choose(false)} className="min-h-10 rounded-lg border border-[#CBD5E1] px-4 text-xs font-semibold text-[#334155] hover:bg-[#F1F5F9]">Reject optional analytics</button>
            <button type="button" onClick={() => choose(true)} className="min-h-10 rounded-lg bg-[#FB5607] px-4 text-xs font-bold text-[#101820] hover:bg-[#ff7130]">Accept analytics</button>
          </div>
        </div>
      </aside>
    );
  }

  return (
    <button type="button" onClick={() => setShowPanel(true)} className="fixed bottom-3 left-3 z-[140] rounded-full border border-[#CBD5E1] bg-white/95 px-3 py-2 text-[10px] font-semibold text-[#334155] shadow-lg backdrop-blur hover:bg-white" aria-label="Change cookie and analytics preferences">
      Cookie settings
    </button>
  );
}
