"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { catalogueReturnId, catalogueSearch, catalogueShownCount, filterExperienceItems, readCatalogueState } from "@/lib/experience/catalogue";
import { experienceCopy } from "@/lib/experience/copy";
import { experienceHref, type ExperienceId } from "@/lib/experience/routes";
import type { Locale } from "@/lib/i18n";
import type { ExperienceCardData } from "./case-card";
import styles from "./experience.module.css";

function useCatalogueNavigation(id: ExperienceId, items: ExperienceCardData[], locale: Locale) {
  const params = useSearchParams();
  const state = readCatalogueState(params);
  const filtered = filterExperienceItems(items, state);
  const index = filtered.findIndex((item) => item.id === id);
  const requestedOrigin = catalogueReturnId(params);
  const requestedIndex = filtered.findIndex((item) => item.id === requestedOrigin);
  const originIndex = requestedIndex < 0 ? index : requestedIndex;
  const from = filtered[originIndex]?.id;
  const shown = catalogueShownCount(state.shown, originIndex, filtered.length);
  const search = catalogueSearch({ ...state, shown }, from);
  const query = search ? `?${search}` : "";
  const anchor = from ? `experience-case-${from}` : "intervenciones";
  return {
    from,
    query,
    backHref: `${experienceHref(locale)}${query}#${anchor}`,
    previous: index > 0 ? filtered[index - 1] : undefined,
    next: index >= 0 ? filtered[index + 1] : undefined,
  };
}

export function ExperienceReturnLink({ id, items, locale }: { id: ExperienceId; items: ExperienceCardData[]; locale: Locale }) {
  const { backHref, from } = useCatalogueNavigation(id, items, locale);
  const c = experienceCopy[locale];
  return <Link className={styles.backLink} href={backHref} scroll={!from}><ArrowLeft size={17} aria-hidden="true" />{c.back}</Link>;
}

export function ExperienceCaseNavigation({ id, items, locale }: { id: ExperienceId; items: ExperienceCardData[]; locale: Locale }) {
  const { backHref, from, query, previous, next } = useCatalogueNavigation(id, items, locale);
  const c = experienceCopy[locale];
  return <nav className={styles.caseNavigation} aria-label={c.caseNavigation}>
    {previous
      ? <Link href={`${previous.href}${query}`} rel="prev"><ArrowLeft size={20} aria-hidden="true" /><span><small>{c.previousCase}</small>{previous.title}</span></Link>
      : <span className={styles.navigationEnd} aria-disabled="true">{c.previousCase}</span>}
    <Link className={styles.navigationBack} href={backHref} scroll={!from}>{c.back}</Link>
    {next
      ? <Link href={`${next.href}${query}`} rel="next"><span><small>{c.nextCase}</small>{next.title}</span><ArrowRight size={20} aria-hidden="true" /></Link>
      : <span className={styles.navigationEnd} aria-disabled="true">{c.nextCase}</span>}
  </nav>;
}
