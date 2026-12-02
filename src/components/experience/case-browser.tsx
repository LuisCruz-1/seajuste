"use client";

import { useEffect, useId } from "react";
import { useSearchParams } from "next/navigation";
import { Search, X } from "lucide-react";
import { experienceCopy } from "@/lib/experience/copy";
import {
  catalogueReturnId,
  catalogueSearch,
  catalogueShownCount,
  defaultCatalogueState,
  experienceGroups,
  experiencePageSize,
  filterExperienceItems,
  readCatalogueState,
  type ExperienceCatalogueState,
  type ExperienceGroup,
} from "@/lib/experience/catalogue";
import { t, type Locale } from "@/lib/i18n";
import type { ExperienceEquipment, ExperienceKind, ExperienceSpecialty } from "@/lib/experience/types";
import { ExperienceCard, type ExperienceCardData } from "./case-card";
import { rememberCataloguePosition, restoreCataloguePosition } from "./navigation-state";
import styles from "./experience.module.css";

export function ExperienceResults({ items, locale, state }: {
  items: ExperienceCardData[];
  locale: Locale;
  state?: ExperienceCatalogueState;
}) {
  const c = experienceCopy[locale];
  return <div className={styles.caseGrid}>
    {items.slice(0, state?.shown ?? experiencePageSize).map((item) => {
      const search = state ? catalogueSearch(state, item.id) : "";
      return <ExperienceCard
        key={item.id}
        item={search ? { ...item, href: `${item.href}?${search}` } : item}
        labels={c}
        onNavigate={search ? () => rememberCataloguePosition(locale, search) : undefined}
      />;
    })}
  </div>;
}

export function ExperienceBrowser({ items, locale }: { items: ExperienceCardData[]; locale: Locale }) {
  const id = useId();
  const c = experienceCopy[locale];
  const params = useSearchParams();
  const urlState = readCatalogueState(params);
  const filtered = filterExperienceItems(items, urlState);
  const requestedOrigin = catalogueReturnId(params);
  const originIndex = filtered.findIndex((item) => item.id === requestedOrigin);
  const from = filtered[originIndex]?.id;
  const shown = catalogueShownCount(urlState.shown, originIndex, filtered.length);
  const state = { ...urlState, shown };
  const search = catalogueSearch(state, from);
  const hasFilters = state.group !== "all" || state.specialty !== "all" || state.equipment !== "all" || state.kind !== "all" || state.query.length > 0;

  useEffect(() => {
    if (!from) return;
    const frame = requestAnimationFrame(() => {
      if (!restoreCataloguePosition(locale, search)) {
        document.getElementById(`experience-case-${from}`)?.scrollIntoView({ block: "start" });
      }
    });
    return () => cancelAnimationFrame(frame);
  }, [from, locale, search]);

  function update(changes: Partial<ExperienceCatalogueState>) {
    const nextSearch = catalogueSearch({ ...state, shown: experiencePageSize, ...changes });
    const query = nextSearch ? `?${nextSearch}` : "";
    window.history.replaceState(null, "", `${window.location.pathname}${query}#intervenciones`);
  }

  return <div className={styles.browser}>
    <div className={styles.specialties} role="group" aria-label={c.specialty}>
      <button type="button" aria-pressed={state.specialty === "all"} aria-controls={`${id}-results`} onClick={() => update({ specialty: "all" })}>{c.all}<span>{items.length}</span></button>
      {(Object.keys(c.specialties) as ExperienceSpecialty[]).map((specialty) => (
        <button type="button" key={specialty} aria-pressed={state.specialty === specialty} aria-controls={`${id}-results`} onClick={() => update({ specialty })}>
          {c.specialties[specialty]}<span>{items.filter((item) => item.specialties.includes(specialty)).length}</span>
        </button>
      ))}
    </div>
    <div className={styles.filters}>
      <div className={styles.searchControl}>
        <label htmlFor={`${id}-query`}>{c.search}</label>
        <div><Search size={19} aria-hidden="true" /><input id={`${id}-query`} type="search" value={state.query} maxLength={200} placeholder={c.searchPlaceholder} onChange={(event) => update({ query: event.target.value })} aria-controls={`${id}-results`} /></div>
      </div>
      <div className={styles.selectControl}>
        <label htmlFor={`${id}-group`}>{c.groupLabel}</label>
        <select id={`${id}-group`} value={state.group} onChange={(event) => update({ group: event.target.value as ExperienceGroup | "all" })} aria-controls={`${id}-results`}>
          <option value="all">{c.allGroups}</option>
          {experienceGroups.map((group) => {
            const count = group.cases.filter((caseId) => items.some((item) => item.id === caseId)).length;
            return <option key={group.id} value={group.id}>{t(group.title, locale)} ({count})</option>;
          })}
        </select>
      </div>
      <div className={styles.selectControl}>
        <label htmlFor={`${id}-equipment`}>{c.equipmentLabel}</label>
        <select id={`${id}-equipment`} value={state.equipment} onChange={(event) => update({ equipment: event.target.value as ExperienceEquipment | "all" })} aria-controls={`${id}-results`}>
          <option value="all">{c.allEquipment}</option>
          {(Object.keys(c.equipment) as ExperienceEquipment[]).map((key) => <option key={key} value={key}>{c.equipment[key]}</option>)}
        </select>
      </div>
      <div className={styles.selectControl}>
        <label htmlFor={`${id}-kind`}>{c.kindLabel}</label>
        <select id={`${id}-kind`} value={state.kind} onChange={(event) => update({ kind: event.target.value as ExperienceKind | "all" })} aria-controls={`${id}-results`}>
          <option value="all">{c.allKinds}</option>
          {(Object.keys(c.kinds) as ExperienceKind[]).map((key) => <option key={key} value={key}>{c.kinds[key]}</option>)}
        </select>
      </div>
    </div>
    <div className={styles.browserStatus}>
      <p role="status" aria-live="polite" aria-atomic="true">{filtered.length} {filtered.length === 1 ? c.result : c.results}</p>
      {hasFilters && <button type="button" onClick={() => update(defaultCatalogueState)}><X size={16} aria-hidden="true" />{c.clear}</button>}
    </div>
    <div id={`${id}-results`}>
      {filtered.length > 0
        ? <ExperienceResults items={filtered} locale={locale} state={state} />
        : <div className={styles.empty}><Search size={30} strokeWidth={1.4} aria-hidden="true" /><p>{c.empty}</p><button type="button" className={styles.secondaryAction} onClick={() => update(defaultCatalogueState)}>{c.clear}</button></div>}
    </div>
    {shown < filtered.length && <div className={styles.more}>
      <button type="button" className={styles.secondaryAction} onClick={() => update({ shown: Math.min(shown + experiencePageSize, filtered.length) })} aria-controls={`${id}-results`}>
        {c.more}<span>{shown} / {filtered.length}</span>
      </button>
    </div>}
  </div>;
}
