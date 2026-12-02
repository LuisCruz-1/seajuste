import type { Locale } from "@/lib/i18n";

function positionKey(locale: Locale, search: string) {
  return `experience-position:${locale}:${search}`;
}

export function rememberCataloguePosition(locale: Locale, search: string) {
  try {
    sessionStorage.setItem(positionKey(locale, search), String(window.scrollY));
  } catch {
    // Navigation and anchor restoration still work when storage is unavailable.
  }
}

export function restoreCataloguePosition(locale: Locale, search: string) {
  try {
    const value = sessionStorage.getItem(positionKey(locale, search));
    if (value === null) return false;
    const top = Number(value);
    if (!Number.isFinite(top) || top < 0) return false;
    window.scrollTo({ top, behavior: "instant" });
    return true;
  } catch {
    return false;
  }
}
