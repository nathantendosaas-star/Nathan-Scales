const MEASUREMENT_ID = 'G-X6S13T47VZ';
const CONSENT_KEY = 'nsm-analytics-consent';
const CONSENT_COOKIE = 'nsm_analytics_consent';
const CONSENT_MAX_AGE = 60 * 60 * 24 * 180;

function readConsentCookie(): 'granted' | 'denied' | null {
  if (typeof document === 'undefined') return null;
  const entry = document.cookie.split(';').map((part) => part.trim()).find((part) => part.startsWith(CONSENT_COOKIE + '='));
  if (!entry) return null;
  const value = decodeURIComponent(entry.slice(CONSENT_COOKIE.length + 1));
  return value === 'granted' || value === 'denied' ? value : null;
}

function writeConsentCookie(value: 'granted' | 'denied'): void {
  if (typeof document === 'undefined') return;
  const secure = window.location.protocol === 'https:' ? '; Secure' : '';
  document.cookie = CONSENT_COOKIE + '=' + value + '; Max-Age=' + CONSENT_MAX_AGE + '; Path=/; SameSite=Lax' + secure;
}

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

export type AnalyticsParams = Record<string, string | number | boolean>;

export function getAnalyticsConsent(): 'granted' | 'denied' | null {
  const cookieValue = readConsentCookie();
  if (cookieValue) return cookieValue;

  try {
    const legacyValue = window.localStorage.getItem(CONSENT_KEY);
    if (legacyValue === 'granted' || legacyValue === 'denied') {
      writeConsentCookie(legacyValue);
      if (readConsentCookie() === legacyValue) window.localStorage.removeItem(CONSENT_KEY);
      return legacyValue;
    }
  } catch {
    // If browser storage is unavailable, show the consent prompt.
  }
  return null;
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
  const value = accepted ? 'granted' : 'denied';
  writeConsentCookie(value);
  try {
    if (readConsentCookie() === value) {
      window.localStorage.removeItem(CONSENT_KEY);
    } else {
      // Fallback only when the browser blocks first-party cookies.
      window.localStorage.setItem(CONSENT_KEY, value);
    }
  } catch {
    // The first-party cookie remains the primary persistence mechanism.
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
