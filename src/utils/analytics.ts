import { businessConfig } from '../data/business';

export type ConsentChoice = 'accepted' | 'declined' | null;

const CONSENT_STORAGE_KEY = 'adam_studija_analytics_consent_v1';

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

export function getStoredConsent(): ConsentChoice {
  try {
    const val = window.localStorage.getItem(CONSENT_STORAGE_KEY);
    if (val === 'accepted' || val === 'declined') {
      return val;
    }
  } catch {
    return null;
  }
  return null;
}

export function saveConsent(choice: Exclude<ConsentChoice, null>): void {
  try {
    window.localStorage.setItem(CONSENT_STORAGE_KEY, choice);
  } catch {
    // Ignore storage quota or privacy restrictions
  }
  if (choice === 'accepted') {
    loadGoogleAnalyticsIfConfigured();
  }
}

export function loadGoogleAnalyticsIfConfigured(): void {
  const id = businessConfig.analytics.gaMeasurementId.trim();
  if (!id || typeof document === 'undefined') {
    return;
  }
  if (document.getElementById('ga4-script')) {
    return;
  }

  window.dataLayer = window.dataLayer || [];
  const gtag = (...args: unknown[]) => {
    window.dataLayer?.push(args);
  };
  window.gtag = gtag;
  gtag('js', new Date());
  gtag('config', id, { anonymize_ip: true });

  const script = document.createElement('script');
  script.id = 'ga4-script';
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}`;
  document.head.appendChild(script);
}
