import { catalogueSearch, type ExperienceCatalogueState } from "@/lib/experience/catalogue";
import type { Locale } from "@/lib/i18n";

function positionKey(locale: Locale, state: ExperienceCatalogueState) {
  return `experience-position:${locale}:${catalogueSearch(state)}`;
}

export function rememberCataloguePosition(locale: Locale, state: ExperienceCatalogueState) {
  try {
    sessionStorage.setItem(positionKey(locale, state), String(window.scrollY));
  } catch {
    // Navigation and anchor restoration still work when storage is unavailable.
  }
}

export function restoreCataloguePosition(locale: Locale, state: ExperienceCatalogueState) {
  try {
    const value = sessionStorage.getItem(positionKey(locale, state));
    if (value === null) return false;
    const top = Number(value);
    if (!Number.isFinite(top) || top < 0) return false;
    window.scrollTo({ top, behavior: "instant" });
    return true;
  } catch {
    return false;
  }
}
