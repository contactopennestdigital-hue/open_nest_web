import { useEffect } from "react";

export default function Analytics() {
  useEffect(() => {
    const measurementId = import.meta.env.VITE_GA_MEASUREMENT_ID;
    const clarityProjectId = import.meta.env.VITE_CLARITY_PROJECT_ID;

    if (measurementId && !document.querySelector(`[data-ga-id="${measurementId}"]`)) {
      const script = document.createElement("script");
      script.async = true;
      script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(measurementId)}`;
      script.dataset.gaId = measurementId;
      document.head.appendChild(script);

      window.dataLayer = window.dataLayer || [];
      window.gtag = function gtag() {
        window.dataLayer.push(arguments);
      };
      window.gtag("js", new Date());
      window.gtag("config", measurementId);
    }

    if (clarityProjectId && !document.querySelector(`[data-clarity-id="${clarityProjectId}"]`)) {
      const script = document.createElement("script");
      script.async = true;
      script.src = `https://www.clarity.ms/tag/${encodeURIComponent(clarityProjectId)}`;
      script.dataset.clarityId = clarityProjectId;
      document.head.appendChild(script);
    }
  }, []);

  return null;
}
