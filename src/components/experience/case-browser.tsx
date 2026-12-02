"use client";

import { useEffect, useId } from "react";
import { useSearchParams } from "next/navigation";
import { Search, X } from "lucide-react";
import { experienceCopy } from "@/lib/experience/copy";
import { catalogueReturnId, catalogueSearch, defaultCatalogueState, experienceGroups, filterExperienceItems, isHistoricalExperience, readCatalogueState, type ExperienceCatalogueState, type ExperienceCollection, type ExperienceGroup } from "@/lib/experience/catalogue";
import { t, type Locale } from "@/lib/i18n";
import type { ExperienceEquipment, ExperienceKind, ExperienceSpecialty } from "@/lib/experience/types";
import { ExperienceCard, type ExperienceCardData } from "./case-card";
import { rememberCataloguePosition, restoreCataloguePosition } from "./navigation-state";
import styles from "./experience.module.css";

export function ExperienceResults({ items, locale, state = defaultCatalogueState, onNavigate }: {
  items: ExperienceCardData[];
  locale: Locale;
  state?: ExperienceCatalogueState;
  onNavigate?: () => void;
}) {
  const c = experienceCopy[locale];
  const filtered = filterExperienceItems(items, state);
  const search = catalogueSearch(state);
  return <div className={styles.groupedResults}>
    {experienceGroups.map((group) => {
      const records = filtered.filter((item) => (group.cases as readonly string[]).includes(item.id));
      if (records.length === 0) return null;
      return <section className={styles.caseGroup} key={group.id} aria-labelledby={`experience-group-${group.id}`}>
        <div className={styles.groupHeading}><h3 id={`experience-group-${group.id}`}>{t(group.title, locale)}</h3><span>{records.length} {records.length === 1 ? c.result : c.results}</span></div>
        <div className={state.collection === "historical" ? styles.historicalList : styles.caseGrid}>
          {records.map((item) => <ExperienceCard key={item.id} item={{ ...item, href: `${item.href}?${search}&from=${item.id}` }} labels={c} onNavigate={onNavigate} headingAs="h4" />)}
        </div>
      </section>;
    })}
  </div>;
}

export function ExperienceBrowser({ items, locale }: { items: ExperienceCardData[]; locale: Locale }) {
  const id = useId();
  const c = experienceCopy[locale];
  const params = useSearchParams();
  const state = readCatalogueState(params);
  const search = catalogueSearch(state);
  const from = catalogueReturnId(params);
  const filtered = filterExperienceItems(items, state);
  const collections: ExperienceCollection[] = ["selected", "historical"];
  const collectionItems = items.filter((item) => isHistoricalExperience(item.id) === (state.collection === "historical"));
  const otherCollection = state.collection === "selected" ? "historical" : "selected";
  const otherCount = filterExperienceItems(items, { ...state, collection: otherCollection }).length;
  const hasFilters = state.group !== "all" || state.specialty !== "all" || state.equipment !== "all" || state.kind !== "all" || state.query.length > 0;

  useEffect(() => {
    if (!from) return;
    const frame = requestAnimationFrame(() => {
      if (!restoreCataloguePosition(locale, readCatalogueState(new URLSearchParams(search)))) {
        document.getElementById(`experience-case-${from}`)?.scrollIntoView({ block: "start" });
      }
    });
    return () => cancelAnimationFrame(frame);
  }, [from, locale, search]);

  function update(changes: Partial<ExperienceCatalogueState>) {
    const next = { ...state, ...changes };
    window.history.replaceState(null, "", `${window.location.pathname}?${catalogueSearch(next)}#intervenciones`);
  }

  return <div className={styles.browser}>
    <div className={styles.collectionTabs} role="group" aria-label={c.archiveTitle}>
      {collections.map((collection) => <button key={collection} type="button" aria-pressed={state.collection === collection} aria-controls={`${id}-results`} onClick={() => update({ collection, group: "all" })}>{c[collection]}<span>{items.filter((item) => isHistoricalExperience(item.id) === (collection === "historical")).length}</span></button>)}
      <p>{items.length} {c.totalRecords}</p>
    </div>
    {state.collection === "historical" && <p className={styles.historicalIntro}>{c.historicalIntro}</p>}
    <div className={styles.filters}>
      <div className={styles.searchControl}>
        <label htmlFor={`${id}-query`}>{c.search}</label>
        <div><Search size={19} aria-hidden="true" /><input id={`${id}-query`} type="search" value={state.query} maxLength={200} placeholder={c.searchPlaceholder} onChange={(event) => update({ query: event.target.value })} aria-controls={`${id}-results`} /></div>
      </div>
      <div className={styles.selectControl}>
        <label htmlFor={`${id}-group`}>{c.groupLabel}</label>
        <select id={`${id}-group`} value={state.group} onChange={(event) => update({ group: event.target.value as ExperienceGroup | "all" })} aria-controls={`${id}-results`}>
          <option value="all">{c.allGroups}</option>
          {experienceGroups.map((group) => <option key={group.id} value={group.id}>{t(group.title, locale)} ({collectionItems.filter((item) => (group.cases as readonly string[]).includes(item.id)).length})</option>)}
        </select>
      </div>
      <div className={styles.selectControl}>
        <label htmlFor={`${id}-specialty`}>{c.specialty}</label>
        <select id={`${id}-specialty`} value={state.specialty} onChange={(event) => update({ specialty: event.target.value as ExperienceSpecialty | "all" })} aria-controls={`${id}-results`}>
          <option value="all">{c.all}</option>
          {(Object.keys(c.specialties) as ExperienceSpecialty[]).map((key) => <option key={key} value={key}>{c.specialties[key]}</option>)}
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
      <p role="status" aria-live="polite" aria-atomic="true">{filtered.length} {filtered.length === 1 ? c.result : c.results} · {c[state.collection]}</p>
      {hasFilters && <button type="button" onClick={() => update({ ...defaultCatalogueState, collection: state.collection })}><X size={16} aria-hidden="true" />{c.clear}</button>}
    </div>
    <div id={`${id}-results`}>
      {filtered.length > 0
        ? <ExperienceResults items={items} locale={locale} state={state} onNavigate={() => rememberCataloguePosition(locale, state)} />
        : <div className={styles.empty}><Search size={30} strokeWidth={1.4} aria-hidden="true" /><p>{c.empty}</p>
          {otherCount > 0 && <button type="button" className={styles.secondaryAction} onClick={() => update({ collection: otherCollection })}>{c[otherCollection]} ({otherCount})</button>}
          <button type="button" className={styles.secondaryAction} onClick={() => update({ ...defaultCatalogueState, collection: state.collection })}>{c.clear}</button></div>}
    </div>
  </div>;
}
