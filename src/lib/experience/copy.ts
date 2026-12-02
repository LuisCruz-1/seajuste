import type { Locale } from "../i18n";
import type { ExperienceEquipment, ExperienceKind, ExperienceSpecialty } from "./types";

type ExperienceCopy = {
  eyebrow: string;
  title: string;
  intro: string;
  browse: string;
  heroReference: string;
  archiveTitle: string;
  archiveIntro: string;
  selected: string;
  historical: string;
  historicalIntro: string;
  historicalContext: string;
  groupLabel: string;
  allGroups: string;
  featured: string;
  totalRecords: string;
  loading: string;
  previousCase: string;
  nextCase: string;
  caseNavigation: string;
  recordView: string;
  dossier: string;
  historicalNote: string;
  all: string;
  specialty: string;
  equipmentLabel: string;
  kindLabel: string;
  allEquipment: string;
  allKinds: string;
  search: string;
  searchPlaceholder: string;
  clear: string;
  result: string;
  results: string;
  empty: string;
  more: string;
  view: string;
  back: string;
  context: string;
  intervention: string;
  scope: string;
  facts: string;
  client: string;
  location: string;
  nature: string;
  source: string;
  settlement: string;
  settlementNote: string;
  gallery: string;
  galleryIntro: string;
  contextual: string;
  record: string;
  records: string;
  open: string;
  close: string;
  previous: string;
  next: string;
  showAll: string;
  showLess: string;
  documentation: string;
  openDocument: string;
  related: string;
  enquiryTitle: string;
  enquiryText: string;
  contact: string;
  noteTitle: string;
  note: string;
  specialties: Record<ExperienceSpecialty, string>;
  equipment: Record<ExperienceEquipment, string>;
  kinds: Record<ExperienceKind, string>;
};

export const experienceCopy: Record<Locale, ExperienceCopy> = {
  es: {
    eyebrow: "Experiencia · SEAJUSTE",
    title: "Siniestros complejos.\nExperiencia en campo.",
    intro: "Casos de generación eléctrica, maquinaria, carga e infraestructura. Explore el contexto de cada intervención, su alcance técnico y el registro que la respalda.",
    browse: "Explorar intervenciones",
    heroReference: "Del equipo al detalle",
    archiveTitle: "Intervenciones por especialidad",
    archiveIntro: "Explore los reclamos, surveys y evaluaciones técnicas por especialidad. Cada intervención tiene una sola ficha; lucro cesante y las demás áreas de trabajo se consultan como etiquetas transversales.",
    selected: "Casos e inspecciones",
    historical: "Archivo histórico",
    historicalIntro: "Referencias del archivo profesional, organizadas por equipo y encargo. Se presentan de forma resumida, separadas de los casos e inspecciones desarrollados.",
    historicalContext: "Referencia histórica",
    groupLabel: "Especialidad técnica",
    allGroups: "Todas las especialidades",
    featured: "Caso destacado",
    totalRecords: "fichas en el catálogo",
    loading: "Cargando intervenciones…",
    previousCase: "Intervención anterior",
    nextCase: "Siguiente intervención",
    caseNavigation: "Continuar explorando",
    recordView: "Consultar referencia",
    dossier: "Dossier técnico",
    historicalNote: "Esta referencia forma parte del archivo histórico. La síntesis recoge la identificación y el alcance descritos en sus fuentes.",
    all: "Todas",
    specialty: "Área de trabajo transversal",
    equipmentLabel: "Equipo o instalación",
    kindLabel: "Tipo de intervención",
    allEquipment: "Todos los equipos",
    allKinds: "Todos los tipos",
    search: "Buscar intervenciones",
    searchPlaceholder: "Equipo, empresa o instalación",
    clear: "Limpiar filtros",
    result: "intervención",
    results: "intervenciones",
    empty: "No encontramos coincidencias. Pruebe con otro equipo o quite los filtros.",
    more: "Ver más intervenciones",
    view: "Ver intervención",
    back: "Volver a todas las intervenciones",
    context: "El contexto",
    intervention: "La intervención",
    scope: "Alcance técnico",
    facts: "Ficha de intervención",
    client: "Empresa / ámbito",
    location: "Ubicación / aplicación",
    nature: "Naturaleza del trabajo",
    source: "Referencia documental",
    settlement: "Indemnización publicada",
    settlementNote: "Importe histórico publicado en el brochure corporativo para este caso o conjunto de reclamos.",
    gallery: "Registro gráfico y fotográfico",
    galleryIntro: "Fotografías, croquis y reconstrucciones del archivo técnico. Los pies identifican el equipo, la etapa del trabajo y las imágenes de referencia.",
    contextual: "Referencia del equipo",
    record: "Registro técnico",
    records: "Registros de inspección",
    open: "Ampliar imagen",
    close: "Cerrar imagen",
    previous: "Imagen anterior",
    next: "Imagen siguiente",
    showAll: "Ver todas las imágenes",
    showLess: "Mostrar menos",
    documentation: "Soporte documental",
    openDocument: "Abrir extracto en PDF",
    related: "Intervenciones relacionadas",
    enquiryTitle: "¿En qué podemos ayudarle?",
    enquiryText: "Cuéntenos el motivo de su consulta o necesidad. Estamos disponibles para conocer su requerimiento y evaluar la mejor manera de atenderlo.",
    contact: "Contáctenos",
    noteTitle: "Acerca de las intervenciones",
    note: "El catálogo distingue reclamos, surveys, evaluaciones técnicas y dossiers de varios equipos. Las referencias históricas se consultan por separado y el número de fichas no equivale al de siniestros independientes. Las imágenes de instalación o mantenimiento se identifican en sus pies. Los importes son referencias históricas del brochure y no garantizan resultados futuros.",
    specialties: {
      energy: "Energía y generación",
      engineering: "Ingeniería especializada aplicada en reclamos & siniestros",
      marine: "Marine y carga",
      interruption: "Lucro cesante",
    },
    equipment: {
      turbines: "Turbinas y generadores",
      transformers: "Transformadores",
      engines: "Motores y grupos electrógenos",
      boilers: "Calderas de vapor",
      pumps: "Bombas y sistemas de alimentación",
      transmission: "Transmisión y equipos eléctricos",
      barges: "Barcazas",
      machinery: "Equipo caminero",
      infrastructure: "Edificios y vías",
      vehicles: "Vehículos",
    },
    kinds: { claim: "Siniestro / reclamo", survey: "Survey / inspección", technical: "Evaluación técnica" },
  },
  en: {
    eyebrow: "Experience · SEAJUSTE",
    title: "Complex losses.\nExperience in the field.",
    intro: "Power generation, machinery, cargo and infrastructure assignments. Explore the context of each intervention, its technical scope and the supporting record.",
    browse: "Explore assignments",
    heroReference: "From equipment to detail",
    archiveTitle: "Assignments by specialty",
    archiveIntro: "Explore claims, surveys and technical assessments by specialty. Each assignment has a single profile; business interruption and other areas of work are cross-cutting tags.",
    selected: "Cases and surveys",
    historical: "Historical archive",
    historicalIntro: "Professional archive references, organised by equipment and assignment. These concise records are presented separately from the developed cases and surveys.",
    historicalContext: "Historical reference",
    groupLabel: "Technical specialty",
    allGroups: "All specialties",
    featured: "Featured case",
    totalRecords: "profiles in the catalogue",
    loading: "Loading assignments…",
    previousCase: "Previous assignment",
    nextCase: "Next assignment",
    caseNavigation: "Continue exploring",
    recordView: "View reference",
    dossier: "Technical dossier",
    historicalNote: "This reference belongs to the historical archive. The summary reflects the identification and scope described in its sources.",
    all: "All",
    specialty: "Cross-cutting area of work",
    equipmentLabel: "Equipment or installation",
    kindLabel: "Assignment type",
    allEquipment: "All equipment",
    allKinds: "All types",
    search: "Search assignments",
    searchPlaceholder: "Equipment, company or installation",
    clear: "Clear filters",
    result: "assignment",
    results: "assignments",
    empty: "No matching assignments. Try another piece of equipment or clear the filters.",
    more: "View more assignments",
    view: "View assignment",
    back: "Back to all assignments",
    context: "Context",
    intervention: "The assignment",
    scope: "Technical scope",
    facts: "Assignment profile",
    client: "Company / sector",
    location: "Location / application",
    nature: "Nature of the work",
    source: "Documentary reference",
    settlement: "Published indemnity",
    settlementNote: "Historical amount published in the corporate brochure for this case or group of claims.",
    gallery: "Visual and photographic record",
    galleryIntro: "Photographs, diagrams and reconstructions from the technical archive. Captions identify the equipment, work stage and reference images.",
    contextual: "Equipment reference",
    record: "Technical record",
    records: "Inspection records",
    open: "Enlarge image",
    close: "Close image",
    previous: "Previous image",
    next: "Next image",
    showAll: "View all images",
    showLess: "Show fewer",
    documentation: "Supporting documentation",
    openDocument: "Open PDF excerpt",
    related: "Related assignments",
    enquiryTitle: "How can we help you?",
    enquiryText: "Tell us about your enquiry or what you need. We are available to understand your requirements and assess the best way to assist you.",
    contact: "Contact us",
    noteTitle: "About the assignments",
    note: "The catalogue distinguishes claims, surveys, technical assessments and dossiers covering several items of equipment. Historical references are presented separately, and the profile count is not a count of independent losses. Installation and maintenance images are identified in their captions. Amounts are historical brochure references and do not guarantee future outcomes.",
    specialties: {
      energy: "Energy and power",
      engineering: "Specialised engineering applied to claims & losses",
      marine: "Marine and cargo",
      interruption: "Business interruption",
    },
    equipment: {
      turbines: "Turbines and generators",
      transformers: "Transformers",
      engines: "Engines and generating sets",
      boilers: "Steam boilers",
      pumps: "Pumps and feedwater systems",
      transmission: "Transmission and electrical equipment",
      barges: "Barges",
      machinery: "Earthmoving equipment",
      infrastructure: "Buildings and roads",
      vehicles: "Vehicles",
    },
    kinds: { claim: "Loss / claim", survey: "Survey / inspection", technical: "Technical assessment" },
  },
};
