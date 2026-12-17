// Optional Google Analytics 4 & Google Tag Manager integration
// Configure VITE_GA_MEASUREMENT_ID or VITE_GTM_ID in environment variables.
// Never sends personal information, form payloads, or confidential legal data.

const GA_ID = import.meta.env.VITE_GA_MEASUREMENT_ID || '';
const GTM_ID = import.meta.env.VITE_GTM_ID || '';

let initialized = false;

export function initAnalytics() {
  if (initialized || typeof window === 'undefined') return;
  initialized = true;

  if (GA_ID) {
    const script = document.createElement('script');
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA_ID)}`;
    document.head.appendChild(script);

    window.dataLayer = window.dataLayer || [];
    window.gtag = function gtag() {
      window.dataLayer.push(arguments);
    };
    window.gtag('js', new Date());
    window.gtag('config', GA_ID, { send_page_view: false });
  }

  if (GTM_ID) {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ 'gtm.start': new Date().getTime(), event: 'gtm.js' });
    const gtmScript = document.createElement('script');
    gtmScript.async = true;
    gtmScript.src = `https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(GTM_ID)}`;
    document.head.appendChild(gtmScript);
  }
}

export function trackPageView(path, title) {
  if (typeof window === 'undefined') return;
  if (typeof window.gtag === 'function' && GA_ID) {
    window.gtag('event', 'page_view', {
      page_path: path,
      page_title: title,
    });
  }
  if (Array.isArray(window.dataLayer) && GTM_ID) {
    window.dataLayer.push({
      event: 'virtual_page_view',
      page_path: path,
      page_title: title,
    });
  }
}

export function trackEvent(eventName, params = {}) {
  if (typeof window === 'undefined') return;
  if (typeof window.gtag === 'function' && GA_ID) {
    window.gtag('event', eventName, params);
  }
  if (Array.isArray(window.dataLayer) && GTM_ID) {
    window.dataLayer.push({ event: eventName, ...params });
  }
}

