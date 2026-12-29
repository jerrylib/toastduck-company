// Only send event categories and route paths, never form fields or search terms.
export function track(event, source) {
  window.gtag?.("event", event, { source, page_path: window.location.pathname });
}

export function trackLink(event) {
  const link = event.target.closest?.("a[href]");
  if (!link) return;
  if (link.hostname === "wa.me") track("whatsapp_click", "link");
  if (link.hostname === "www.toastduck.com") track("store_click", "link");
}
