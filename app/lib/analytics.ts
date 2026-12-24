export const GA_MEASUREMENT_ID = "G-0E9ZBVG955";

type GtagParams = Record<string, string | number | boolean | undefined>;

declare global {
  interface Window {
    gtag?: (command: "event", eventName: string, params?: GtagParams) => void;
  }
}

// Sends a GA4 event if gtag has loaded. Never pass personal data (names, emails, message text).
export function trackEvent(eventName: string, params?: GtagParams) {
  if (typeof window === "undefined" || typeof window.gtag !== "function") return;
  window.gtag("event", eventName, params);
}
