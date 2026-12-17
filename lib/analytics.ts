/**
 * Tiny analytics stub. Pushes to window.dataLayer (works with Google Tag Manager / GA4)
 * and logs to the console in development. Wire your real provider here.
 */
type Payload = Record<string, unknown>;
declare global {
  interface Window {
    dataLayer?: Payload[];
  }
}
export function track(event: string, data: Payload = {}) {
  if (typeof window === "undefined") return;
  const entry = { event, ...data, ts: Date.now() };
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push(entry);
  if (process.env.NODE_ENV !== "production") console.info("[track]", entry);
}
