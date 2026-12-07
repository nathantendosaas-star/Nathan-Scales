const MEASUREMENT_ID = 'G-X6S13T47VZ';
const CONSENT_KEY = 'nsm-analytics-consent';

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

export type AnalyticsParams = Record<string, string | number | boolean>;

export function getAnalyticsConsent(): 'granted' | 'denied' | null {
  try {
    const value = window.localStorage.getItem(CONSENT_KEY);
    return value === 'granted' || value === 'denied' ? value : null;
  } catch {
    return null;
  }
}

export function initializeGoogleAnalytics(): void {
  if (typeof window === 'undefined' || getAnalyticsConsent() !== 'granted') return;
  if (window.gtag) return;

  window.dataLayer = window.dataLayer || [];
  window.gtag = (...args: unknown[]) => window.dataLayer?.push(args);
  window.gtag('js', new Date());
  window.gtag('config', MEASUREMENT_ID, { send_page_view: false });

  if (!document.getElementById('nsm-google-analytics')) {
    const script = document.createElement('script');
    script.id = 'nsm-google-analytics';
    script.async = true;
    script.src = 'https://www.googletagmanager.com/gtag/js?id=' + MEASUREMENT_ID;
    document.head.appendChild(script);
  }
}

export function setAnalyticsConsent(accepted: boolean): void {
  try {
    window.localStorage.setItem(CONSENT_KEY, accepted ? 'granted' : 'denied');
  } catch {
    // Consent remains session-only if browser storage is unavailable.
  }

  if (accepted) {
    initializeGoogleAnalytics();
    return;
  }

  if (window.gtag) window.gtag('consent', 'update', { analytics_storage: 'denied' });
  for (const cookie of document.cookie.split(';')) {
    const name = cookie.trim().split('=')[0];
    if (name.startsWith('_ga')) {
      document.cookie = name + '=; Max-Age=0; path=/; SameSite=Lax';
      document.cookie = name + '=; Max-Age=0; path=/; domain=' + window.location.hostname + '; SameSite=Lax';
    }
  }
}

export function trackAnalyticsEvent(eventName: string, params: AnalyticsParams = {}): void {
  if (typeof window !== 'undefined' && getAnalyticsConsent() === 'granted') {
    initializeGoogleAnalytics();
    window.gtag?.('event', eventName, params);
  }
}
