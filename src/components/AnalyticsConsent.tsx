import { useEffect, useState } from 'react';
import { getAnalyticsConsent, initializeGoogleAnalytics, setAnalyticsConsent, trackAnalyticsEvent } from '../lib/analytics';

export default function AnalyticsConsent() {
  const [choice, setChoice] = useState<'granted' | 'denied' | null>(null);

  useEffect(() => {
    setChoice(getAnalyticsConsent());
  }, []);

  useEffect(() => {
    if (choice === 'granted') initializeGoogleAnalytics();
  }, [choice]);

  useEffect(() => {
    document.documentElement.classList.toggle('nsm-consent-pending', choice === null);
    return () => document.documentElement.classList.remove('nsm-consent-pending');
  }, [choice]);

  function choose(accepted: boolean) {
    setAnalyticsConsent(accepted);
    setChoice(accepted ? 'granted' : 'denied');
    window.dispatchEvent(new Event('nsm:analytics-consent-change'));
    if (accepted) {
      trackAnalyticsEvent('page_view', {
        page_title: document.title,
        page_location: window.location.href,
        page_path: window.location.pathname,
      });
    }
  }

  if (choice !== null) {
    return (
      <button type="button" onClick={() => setChoice(null)} className="nsm-privacy-trigger fixed bottom-[calc(16px+env(safe-area-inset-bottom))] left-4 z-[var(--nsm-z-privacy-banner)] rounded-sm border border-[#212529]/15 bg-[#F4F3EF]/95 px-3 py-2 text-[10px] font-semibold text-[#52616C] shadow-sm backdrop-blur-sm transition-colors hover:bg-white hover:text-[#212529] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#536F84]">
        Privacy choices
      </button>
    );
  }

  return (
    <aside aria-label="Cookie and analytics preferences" className="fixed inset-x-3 bottom-3 z-[var(--nsm-z-privacy-banner)] mx-auto max-w-3xl rounded-2xl border border-[#D8DEE5] bg-white p-5 text-[#212529] shadow-[0_18px_60px_rgba(15,23,42,.22)] sm:inset-x-6 sm:bottom-6 sm:p-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="max-w-xl">
          <p className="text-sm font-bold">Your privacy choices</p>
          <p className="mt-2 text-xs leading-6 text-[#59636D]">Google Analytics 4 is optional and loads only if you accept. Omnisend marketing tracking is also optional and is loaded only on the free-audit page after acceptance. If you decline, neither optional provider is loaded. Privacy-focused Vercel Web Analytics remains active for aggregate, cookieless measurements. Your choice is saved on this browser for 180 days.</p>
          <a href="/privacy" className="mt-2 inline-block text-xs font-semibold text-[#212529] underline underline-offset-4">Read our Privacy Policy</a>
        </div>
        <div className="flex shrink-0 flex-wrap gap-2">
          <button type="button" onClick={() => choose(false)} className="min-h-10 rounded-lg border border-[#CBD5E1] px-4 text-xs font-semibold text-[#334155] hover:bg-[#F1F5F9]">Reject optional analytics</button>
          <button type="button" onClick={() => choose(true)} className="min-h-10 rounded-lg bg-[#F9CDCD] px-4 text-xs font-bold text-[#212529] hover:bg-[#F2BFC4]">Accept analytics</button>
        </div>
      </div>
    </aside>
  );
}
