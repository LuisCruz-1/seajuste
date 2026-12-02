"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { catalogueReturnId, catalogueSearch, filterExperienceItems, isHistoricalExperience, readCatalogueState } from "@/lib/experience/catalogue";
import { experienceCopy } from "@/lib/experience/copy";
import { experienceHref, type ExperienceId } from "@/lib/experience/routes";
import type { Locale } from "@/lib/i18n";
import { ExperienceCard, type ExperienceCardData } from "./case-card";
import styles from "./experience.module.css";

function useCatalogueNavigation(id: ExperienceId, items: ExperienceCardData[]) {
  const params = useSearchParams();
  const collection = isHistoricalExperience(id) ? "historical" : "selected";
  const state = readCatalogueState(params, collection);
  const filtered = filterExperienceItems(items, state);
  const from = catalogueReturnId(params) || id;
  const index = filtered.findIndex((item) => item.id === id);
  return { state, from, previous: index < 0 ? undefined : filtered[index - 1], next: index < 0 ? undefined : filtered[index + 1] };
}

export function ExperienceReturnLink({ id, items, locale }: { id: ExperienceId; items: ExperienceCardData[]; locale: Locale }) {
  const { state, from } = useCatalogueNavigation(id, items);
  const c = experienceCopy[locale];
  return <Link className={styles.backLink} href={`${experienceHref(locale)}?${catalogueSearch(state)}&from=${from}#experience-case-${from}`} scroll={false}><ArrowLeft size={17} aria-hidden="true" />{c.back}</Link>;
}

export function ExperienceCaseNavigation({ id, items, locale }: { id: ExperienceId; items: ExperienceCardData[]; locale: Locale }) {
  const { state, from, previous, next } = useCatalogueNavigation(id, items);
  const c = experienceCopy[locale];
  const search = `${catalogueSearch(state)}&from=${from}`;
  return <nav className={styles.caseNavigation} aria-label={c.caseNavigation}>
    {previous
      ? <Link href={`${previous.href}?${search}`} rel="prev"><ArrowLeft size={20} aria-hidden="true" /><span><small>{c.previousCase}</small>{previous.title}</span></Link>
      : <span className={styles.navigationEnd} aria-disabled="true">{c.previousCase}</span>}
    <Link className={styles.navigationBack} href={`${experienceHref(locale)}?${search}#experience-case-${from}`} scroll={false}>{c.back}</Link>
    {next
      ? <Link href={`${next.href}?${search}`} rel="next"><span><small>{c.nextCase}</small>{next.title}</span><ArrowRight size={20} aria-hidden="true" /></Link>
      : <span className={styles.navigationEnd} aria-disabled="true">{c.nextCase}</span>}
  </nav>;
}

export function ExperienceRelatedCases({ id, items, locale }: { id: ExperienceId; items: ExperienceCardData[]; locale: Locale }) {
  const params = useSearchParams();
  const c = experienceCopy[locale];
  const state = readCatalogueState(params, isHistoricalExperience(id) ? "historical" : "selected");
  const from = catalogueReturnId(params) || id;
  const search = `${catalogueSearch(state)}&from=${from}`;
  return <div className={styles.caseGrid}>{items.map((item) => <ExperienceCard key={item.id} item={{ ...item, href: `${item.href}?${search}` }} labels={c} />)}</div>;
}
