import { text, type Localized } from "../i18n";
import type { ExperienceId } from "./routes";
import type { ExperienceEquipment, ExperienceKind, ExperienceSpecialty } from "./types";

type ExperienceGroupDefinition = { id: string; title: Localized; cases: readonly ExperienceId[] };

// Exclusive categories and order supplied in the client's 01/12/2026 review.
// Commercial specialties remain cross-cutting tags, not duplicate case records.
export const experienceGroups = [
  { id: "turbines", title: text("Turbinas a gas, turbinas de vapor y generadores", "Gas turbines, steam turbines and generators"), cases: ["tg5", "tv1", "tg4", "trinitaria1998", "santaRosaTg3", "agoyan"] },
  { id: "transformers", title: text("Transformadores de potencia en servicio", "In-service power transformers"), cases: ["pascuales", "milagro", "milagro2010", "machala", "trinitariaPhaseC", "pascualesPhaseB", "pascualesPhasesAC", "auxiliaryTransformer"] },
  { id: "engines", title: text("Motores terrestres y grupos electrógenos", "Land-based engines and generating sets"), cases: ["jaramijo", "diesel", "guangopolo", "jaramijo10", "propicia", "manta2"] },
  { id: "boilers", title: text("Calderas de vapor", "Steam boilers"), cases: ["boiler"] },
  { id: "pumps", title: text("Bombas y sistemas de agua de alimentación", "Pumps and feedwater systems"), cases: ["pump", "feedwaterSystem"] },
  { id: "transmission", title: text("Líneas de transmisión y equipos eléctricos", "Transmission lines and electrical equipment"), cases: ["pauteLine", "trinitariaFeeder", "trinitariaDisconnector", "santaRosaSwitchgear"] },
  { id: "cargo", title: text("Project Cargo: survey, transporte marítimo y terrestre, montaje", "Project Cargo: surveys, sea and inland transport, assembly"), cases: ["transformer", "cargo", "port2009", "trinitariaTransport", "abbTransport"] },
  { id: "marine", title: text("Survey de embarcaciones y maquinaria de propulsión marina", "Vessel surveys and marine propulsion machinery"), cases: ["propulsion", "barge"] },
  { id: "civil", title: text("Edificios, comercio e infraestructura civil", "Buildings, retail and civil infrastructure"), cases: ["artefacta", "buildings", "roads"] },
  { id: "machinery", title: text("Maquinaria pesada y equipo caminero", "Heavy machinery and earthmoving equipment"), cases: ["excavator"] },
  { id: "vehicles", title: text("Reconstrucción de accidentes de tránsito", "Road accident reconstruction"), cases: ["urban", "highway"] },
] as const satisfies readonly ExperienceGroupDefinition[];

export type ExperienceGroup = (typeof experienceGroups)[number]["id"];

// These profiles keep their detail pages and leave the public catalogue.
const excludedCatalogueIds: readonly ExperienceId[] = [
  "trinitariaFeeder",
  "trinitariaDisconnector",
  "santaRosaSwitchgear",
];

export const orderedExperienceIds: readonly ExperienceId[] = experienceGroups
  .flatMap(({ cases }) => [...cases])
  .filter((id) => !excludedCatalogueIds.includes(id));

export const experiencePageSize = 9;

export type ExperienceCatalogueState = {
  group: ExperienceGroup | "all";
  specialty: ExperienceSpecialty | "all";
  equipment: ExperienceEquipment | "all";
  kind: ExperienceKind | "all";
  query: string;
  shown: number;
};

export const defaultCatalogueState: ExperienceCatalogueState = {
  group: "all", specialty: "all", equipment: "all", kind: "all", query: "", shown: experiencePageSize,
};

const specialties: readonly ExperienceSpecialty[] = ["energy", "engineering", "marine", "interruption"];
const equipment: readonly ExperienceEquipment[] = ["turbines", "transformers", "engines", "boilers", "pumps", "transmission", "barges", "machinery", "infrastructure", "vehicles"];
const kinds: readonly ExperienceKind[] = ["claim", "survey", "technical"];

export function readCatalogueState(params: Pick<URLSearchParams, "get">): ExperienceCatalogueState {
  const group = params.get("group");
  const specialty = params.get("specialty");
  const itemEquipment = params.get("equipment");
  const kind = params.get("kind");
  const shown = Number(params.get("shown"));
  return {
    group: experienceGroups.some((item) => item.id === group) ? group as ExperienceGroup : "all",
    specialty: specialties.includes(specialty as ExperienceSpecialty) ? specialty as ExperienceSpecialty : "all",
    equipment: equipment.includes(itemEquipment as ExperienceEquipment) ? itemEquipment as ExperienceEquipment : "all",
    kind: kinds.includes(kind as ExperienceKind) ? kind as ExperienceKind : "all",
    query: (params.get("q") || "").slice(0, 200),
    shown: Number.isSafeInteger(shown) && shown > experiencePageSize
      ? Math.min(shown, orderedExperienceIds.length)
      : experiencePageSize,
  };
}

export function catalogueSearch(state: ExperienceCatalogueState, from?: ExperienceId) {
  const params = new URLSearchParams();
  if (state.group !== "all") params.set("group", state.group);
  if (state.specialty !== "all") params.set("specialty", state.specialty);
  if (state.equipment !== "all") params.set("equipment", state.equipment);
  if (state.kind !== "all") params.set("kind", state.kind);
  if (state.query) params.set("q", state.query);
  if (state.shown > experiencePageSize) params.set("shown", String(state.shown));
  if (from) params.set("from", from);
  return params.toString();
}

export function catalogueReturnId(params: Pick<URLSearchParams, "get">): ExperienceId | undefined {
  const from = params.get("from");
  return orderedExperienceIds.find((id) => id === from);
}

export function catalogueShownCount(shown: number, originIndex: number, total: number) {
  if (originIndex < shown) return shown;
  return Math.min(total, Math.ceil((originIndex + 1) / experiencePageSize) * experiencePageSize);
}

export type ExperienceCatalogueItem = {
  id: ExperienceId;
  title: string;
  client: string;
  location: string;
  summary: string;
  equipment: ExperienceEquipment;
  equipmentLabel: string;
  kind: ExperienceKind;
  kindLabel: string;
  specialties: ExperienceSpecialty[];
  specialtyLabels: string[];
};

export function filterExperienceItems<T extends ExperienceCatalogueItem>(items: T[], state: ExperienceCatalogueState) {
  const normalize = (value: string) => value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  const words = normalize(state.query.trim()).split(/\s+/).filter(Boolean);
  const group: ExperienceGroupDefinition | undefined = experienceGroups.find((entry) => entry.id === state.group);
  return items.filter((item) => {
    const searchable = normalize([item.title, item.client, item.location, item.summary, item.equipmentLabel, item.kindLabel, ...item.specialtyLabels].join(" "));
    return (!group || group.cases.includes(item.id))
      && (state.specialty === "all" || item.specialties.includes(state.specialty))
      && (state.equipment === "all" || item.equipment === state.equipment)
      && (state.kind === "all" || item.kind === state.kind)
      && words.every((word) => searchable.includes(word));
  });
}
