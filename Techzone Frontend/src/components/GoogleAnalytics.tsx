import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';

declare global {
  interface Window {
    dataLayer: any[];
    gtag: (...args: any[]) => void;
  }
}

export function GoogleAnalytics() {
  const location = useLocation();
  const measurementId = import.meta.env.VITE_GA_MEASUREMENT_ID || 'G-XXXXXXXXXX';
  const isFirstRender = useRef(true);

  useEffect(() => {
    // If the ID is empty or the placeholder, do not run Google Analytics
    if (!measurementId || measurementId === 'G-XXXXXXXXXX') {
      return;
    }

    // Load gtag.js script if not already loaded (fallback if not loaded by index.html)
    if (!window.gtag) {
      const scriptId = 'google-analytics-script';
      let script = document.getElementById(scriptId) as HTMLScriptElement;
      
      if (!script) {
        script = document.createElement('script');
        script.id = scriptId;
        script.async = true;
        script.src = `https://www.googletagmanager.com/gtag/js?id=${measurementId}`;
        document.head.appendChild(script);
      }

      window.dataLayer = window.dataLayer || [];
      window.gtag = function gtag() {
        window.dataLayer.push(arguments);
      };

      window.gtag('js', new Date());
      window.gtag('config', measurementId, {
        send_page_view: false // Prevent double logging on initial page load
      });

      // Since we just loaded it dynamically, it hasn't sent an initial pageview yet.
      // Set first render to false and trigger the initial pageview now.
      isFirstRender.current = false;
      window.gtag('config', measurementId, {
        page_path: location.pathname + location.search
      });
    }
  }, [measurementId, location.pathname, location.search]);

  useEffect(() => {
    // Track page views on route changes
    if (window.gtag && measurementId && measurementId !== 'G-XXXXXXXXXX') {
      if (isFirstRender.current) {
        // Skip the first render if the script was already loaded by index.html (which already sent the pageview)
        isFirstRender.current = false;
        return;
      }
      window.gtag('config', measurementId, {
        page_path: location.pathname + location.search
      });
    }
  }, [location, measurementId]);

  return null;
}
