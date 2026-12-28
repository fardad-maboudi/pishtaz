export function cn(
  ...classes: Array<string | false | null | undefined>
): string {
  return classes.filter(Boolean).join(" ");
}

export const PHONE = "09116532415";
export const PHONE_DISPLAY = "۰۹۱۱۶۵۳۲۴۱۵";
export const WHATSAPP_NUMBER = "989116532415";

export function whatsappLink(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function scrollToId(id: string) {
  if (typeof document === "undefined") return;
  document
    .getElementById(id)
    ?.scrollIntoView({ behavior: "smooth", block: "start" });
}

/**
 * Broadcasts a tab-switch request to the products showcase
 * (header nav, category cards, footer and search all use this).
 */
export function gotoProductsTab(tab: string) {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new CustomEvent("pishtaz:goto-tab", { detail: tab }));
}
