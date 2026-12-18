// Google Tag Manager container. The GA4 tag itself is configured inside GTM
// (tagmanager.google.com), not here. Set VITE_GTM_ID to override; empty = off.
// Page changes inside the app are counted by GA4's enhanced measurement
// ("Page changes based on browser history events", on by default).
const GTM_ID = import.meta.env.VITE_GTM_ID ?? 'GTM-NQRPBNGP';

const isLocal = ['localhost', '127.0.0.1', '[::1]'].includes(window.location.hostname);

if (GTM_ID && !isLocal) {
  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() { window.dataLayer.push(arguments); };
  window.gtag('js', new Date());
  // Fires GTM's "All Pages" / Initialization triggers
  window.dataLayer.push({ 'gtm.start': new Date().getTime(), event: 'gtm.js' });

  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`;
  document.head.appendChild(script);
}
