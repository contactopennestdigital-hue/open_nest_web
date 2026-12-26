export const ANALYTICS_CONSENT_KEY = "opennest_analytics_consent";

export function hasAnalyticsConsent() {
  try {
    return window.localStorage.getItem(ANALYTICS_CONSENT_KEY) === "granted";
  } catch {
    return false;
  }
}

export function trackAnalyticsEvent(eventName, parameters = {}) {
  if (!hasAnalyticsConsent() || typeof window.gtag !== "function") return;
  window.gtag("event", eventName, parameters);
}
