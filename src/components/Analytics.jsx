import { useEffect, useState } from "react";
import { ANALYTICS_CONSENT_KEY } from "../analytics.js";

export default function Analytics() {
  const [consent, setConsent] = useState(null);
  const [consentError, setConsentError] = useState("");

  useEffect(() => {
    try {
      setConsent(window.localStorage.getItem(ANALYTICS_CONSENT_KEY));
    } catch (error) {
      console.error("Could not read analytics consent:", error);
    }
  }, []);

  useEffect(() => {
    const measurementId = import.meta.env.VITE_GA_MEASUREMENT_ID;
    const clarityProjectId = import.meta.env.VITE_CLARITY_PROJECT_ID;
    if (consent !== "granted") return;

    if (measurementId && !document.querySelector(`[data-ga-id="${measurementId}"]`)) {
      window.dataLayer = window.dataLayer || [];
      window.gtag = window.gtag || function gtag() {
        window.dataLayer.push(arguments);
      };
      window[`ga-disable-${measurementId}`] = false;
      window.gtag("consent", "default", {
        analytics_storage: "denied",
        ad_storage: "denied",
        ad_user_data: "denied",
        ad_personalization: "denied",
      });
      window.gtag("consent", "update", {
        analytics_storage: "granted",
        ad_storage: "denied",
        ad_user_data: "denied",
        ad_personalization: "denied",
      });
      window.gtag("js", new Date());
      window.gtag("config", measurementId);

      const script = document.createElement("script");
      script.async = true;
      script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(measurementId)}`;
      script.dataset.gaId = measurementId;
      document.head.appendChild(script);
    }

    if (clarityProjectId && !document.querySelector(`[data-clarity-id="${clarityProjectId}"]`)) {
      window.clarity = window.clarity || function clarity() {
        (window.clarity.q = window.clarity.q || []).push(arguments);
      };
      window.clarity("consentv2", { ad_Storage: "denied", analytics_Storage: "granted" });
      const script = document.createElement("script");
      script.async = true;
      script.src = `https://www.clarity.ms/tag/${encodeURIComponent(clarityProjectId)}`;
      script.dataset.clarityId = clarityProjectId;
      document.head.appendChild(script);
    }
  }, [consent]);

  const chooseConsent = (value) => {
    try {
      window.localStorage.setItem(ANALYTICS_CONSENT_KEY, value);
      const analyticsGranted = value === "granted";
      const measurementId = import.meta.env.VITE_GA_MEASUREMENT_ID;
      if (measurementId) {
        window[`ga-disable-${measurementId}`] = !analyticsGranted;
        if (typeof window.gtag === "function") {
          window.gtag("consent", "update", {
            analytics_storage: analyticsGranted ? "granted" : "denied",
            ad_storage: "denied",
            ad_user_data: "denied",
            ad_personalization: "denied",
          });
          if (analyticsGranted && consent === "denied") window.gtag("event", "page_view");
        }
      }
      if (import.meta.env.VITE_CLARITY_PROJECT_ID && typeof window.clarity === "function") {
        window.clarity("consentv2", {
          ad_Storage: "denied",
          analytics_Storage: analyticsGranted ? "granted" : "denied",
        });
      }
      setConsent(value);
      setConsentError("");
    } catch (error) {
      console.error("Could not save analytics consent:", error);
      setConsentError("Your choice could not be saved. Please enable browser storage and try again.");
    }
  };

  const trackingConfigured = import.meta.env.VITE_GA_MEASUREMENT_ID || import.meta.env.VITE_CLARITY_PROJECT_ID;
  const reopenPreferences = () => {
    try {
      window.localStorage.removeItem(ANALYTICS_CONSENT_KEY);
      setConsent(null);
      setConsentError("");
    } catch (error) {
      console.error("Could not reopen analytics preferences:", error);
      setConsentError("Your privacy choices could not be opened. Please enable browser storage and try again.");
    }
  };

  if (!trackingConfigured) return null;
  if (consent) {
    return (
      <>
        <button type="button" className="analytics-consent-settings" onClick={reopenPreferences}>Privacy choices</button>
        {consentError && <p className="analytics-consent-settings-error" role="alert">{consentError}</p>}
      </>
    );
  }

  return (
    <aside className="analytics-consent" aria-label="Analytics privacy choices">
      <div>
        <strong>Help us improve OpenNest</strong>
        <p>Allow optional analytics to measure website visits and improve the experience. You can decline and still use the site.</p>
        {consentError && <p className="analytics-consent-error" role="alert">{consentError}</p>}
      </div>
      <div className="analytics-consent-actions">
        <button type="button" className="analytics-consent-reject" onClick={() => chooseConsent("denied")}>Decline</button>
        <button type="button" className="analytics-consent-accept" onClick={() => chooseConsent("granted")}>Allow analytics</button>
      </div>
    </aside>
  );
}
