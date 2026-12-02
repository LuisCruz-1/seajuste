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
  groupLabel: string;
  allGroups: string;
  previousCase: string;
  nextCase: string;
  caseNavigation: string;
  dossier: string;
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
    archiveTitle: "Intervenciones y registros técnicos",
    archiveIntro: "Explore reclamos, surveys y evaluaciones técnicas ordenados por sector. Use el buscador y los filtros para encontrar la intervención que le interesa.",
    groupLabel: "Sector",
    allGroups: "Todos los sectores",
    previousCase: "Intervención anterior",
    nextCase: "Siguiente intervención",
    caseNavigation: "Continuar explorando",
    dossier: "Dossier técnico",
    all: "Todas",
    specialty: "Filtrar por área de trabajo",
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
    enquiryTitle: "¿En qué podemos ayudarle?",
    enquiryText: "Cuéntenos el motivo de su consulta o necesidad. Estamos disponibles para conocer su requerimiento y evaluar la mejor manera de atenderlo.",
    contact: "Contáctenos",
    noteTitle: "Acerca de las intervenciones",
    note: "El catálogo reúne reclamos, surveys, evaluaciones técnicas y dossiers de varios equipos. El número de fichas no equivale al de siniestros independientes. Las imágenes de instalación o mantenimiento se identifican en sus pies. Los importes son referencias históricas del brochure y no garantizan resultados futuros.",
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
    archiveTitle: "Assignments and technical records",
    archiveIntro: "Browse claims, surveys and technical assessments grouped by sector. Use the search and filters to find an assignment.",
    groupLabel: "Sector",
    allGroups: "All sectors",
    previousCase: "Previous assignment",
    nextCase: "Next assignment",
    caseNavigation: "Continue exploring",
    dossier: "Technical dossier",
    all: "All",
    specialty: "Filter by area of work",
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
    enquiryTitle: "How can we help you?",
    enquiryText: "Tell us about your enquiry or what you need. We are available to understand your requirements and assess the best way to assist you.",
    contact: "Contact us",
    noteTitle: "About the assignments",
    note: "The catalogue includes claims, surveys, technical assessments and dossiers covering several items of equipment. The number of profiles does not correspond to the number of independent losses. Installation and maintenance images are identified in their captions. Amounts are historical brochure references and do not guarantee future outcomes.",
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
