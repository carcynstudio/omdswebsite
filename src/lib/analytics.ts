// Thin wrapper around gtag so tracking calls are safe even before GA4 loads
// (ad blockers, slow network) and so event names live in one place.
type GtagFn = (...args: unknown[]) => void;

export function trackEvent(name: string, params: Record<string, unknown> = {}): void {
  const gtag = (window as unknown as { gtag?: GtagFn }).gtag;
  gtag?.("event", name, params);
}
