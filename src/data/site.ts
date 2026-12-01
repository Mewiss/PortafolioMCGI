export const locales = ["es", "en"] as const;

export type Locale = (typeof locales)[number];
export type LocalizedText = Record<Locale, string>;

export const interfaceText: Record<
  Locale,
  {
    nav: { home: string; projects: string; publications: string; teaching: string; contact: string };
    role: string;
    bio: string;
    intro: string;
    projectsHeading: string;
    projectsIntro: string;
    allProjects: string;
    publicationsHeading: string;
    teachingHeading: string;
    teachingEmpty: string;
    contactHeading: string;
    contactIntro: string;
    email: string;
    linkedin: string;
    locationLabel: string;
    periodLabel: string;
    roleLabel: string;
    methodsLabel: string;
    outcomeLabel: string;
    relevanceLabel: string;
    relatedWorkLabel: string;
    imagePending: string;
    englishDraft: string;
    backToProjects: string;
    projectType: { research: string; ongoing: string };
    homePageTitle: string;
    projectsPageTitle: string;
    publicationsPageTitle: string;
    teachingPageTitle: string;
    contactPageTitle: string;
    skipToContent: string;
    footer: string;
  }
> = {
  es: {
    nav: { home: "Inicio", projects: "Proyectos", publications: "Publicaciones", teaching: "Docencia", contact: "Contacto" },
    role: "Ingeniera de I+D | Computer Vision | Edge AI",
    bio: "Ingeniera electrónica con Msc en Procesamiento de señales.",
    intro: "Diseño y desarrollo de sistemas interactivos que conectan percepción, hardware y experiencia humana.",
    projectsHeading: "Proyectos seleccionados",
    projectsIntro: "Investigación y desarrollo en interacción, procesamiento de señales y sistemas embebidos.",
    allProjects: "Ver todos los proyectos",
    publicationsHeading: "Publicaciones relacionadas",
    teachingHeading: "Docencia",
    teachingEmpty: "La información de cursos, metodologías y materiales docentes se añadirá cuando esté revisada.",
    contactHeading: "Hablemos",
    contactIntro: "Para consultas académicas, colaboraciones o más información:",
    email: "Enviar correo",
    linkedin: "LinkedIn",
    locationLabel: "Instituciones",
    periodLabel: "Periodo",
    roleLabel: "Contribución",
    methodsLabel: "Métodos y tecnologías",
    outcomeLabel: "Resultado",
    relevanceLabel: "Enfoque HCI y técnico",
    relatedWorkLabel: "Publicaciones asociadas",
    imagePending: "Imagen del proyecto pendiente de incorporar.",
    englishDraft: "",
    backToProjects: "Volver a proyectos",
    projectType: { research: "Investigación", ongoing: "En curso" },
    homePageTitle: "Portafolio académico y técnico",
    projectsPageTitle: "Proyectos",
    publicationsPageTitle: "Publicaciones",
    teachingPageTitle: "Docencia",
    contactPageTitle: "Contacto",
    skipToContent: "Saltar al contenido",
    footer: "Portafolio académico y técnico",
  },
  en: {
    nav: { home: "Home", projects: "Projects", publications: "Publications", teaching: "Teaching", contact: "Contact" },
    role: "R&D Engineer | Computer Vision | Edge AI",
    bio: "Electronics engineer with an MSc in Signal Processing.",
    intro: "I design and develop interactive systems connecting perception, hardware, and human experience.",
    projectsHeading: "Selected projects",
    projectsIntro: "Research and development in interaction, signal processing, and embedded systems.",
    allProjects: "View all projects",
    publicationsHeading: "Related publications",
    teachingHeading: "Teaching",
    teachingEmpty: "Course, methodology, and teaching-material information will be added once reviewed.",
    contactHeading: "Get in touch",
    contactIntro: "For academic inquiries, collaborations, or further information:",
    email: "Send an email",
    linkedin: "LinkedIn",
    locationLabel: "Institutions",
    periodLabel: "Period",
    roleLabel: "Contribution",
    methodsLabel: "Methods and technologies",
    outcomeLabel: "Outcome",
    relevanceLabel: "HCI and technical focus",
    relatedWorkLabel: "Related publications",
    imagePending: "Project image to be added.",
    englishDraft: "English copy is a draft and needs review before publication.",
    backToProjects: "Back to projects",
    projectType: { research: "Research", ongoing: "Ongoing" },
    homePageTitle: "Academic and technical portfolio",
    projectsPageTitle: "Projects",
    publicationsPageTitle: "Publications",
    teachingPageTitle: "Teaching",
    contactPageTitle: "Contact",
    skipToContent: "Skip to content",
    footer: "Academic and technical portfolio",
  },
};

export interface Project {
  slug: string;
  title: LocalizedText;
  period: LocalizedText;
  type: "research" | "ongoing";
  summary: LocalizedText;
  challenge: LocalizedText;
  contribution: LocalizedText;
  methods: LocalizedText[];
  outcome: LocalizedText;
  relevance: LocalizedText;
  institutions: string[];
  imageDescription: LocalizedText;
  publicationIds: string[];
}

export const projects: Project[] = [
  {
    slug: "deteccion-gestual-fpga-instrumentos-musicales",
    title: {
      es: "Detección gestual en tiempo real e instrumentos musicales digitales en FPGA",
      en: "Real-Time FPGA Finger Tracking and Expressive Mapping for Digital Musical Instruments",
    },
    period: { es: "2016–2019", en: "2016–2019" },
    type: "research",
    summary: {
      es: "Sistema embebido de análisis de imágenes y reconocimiento gestual en tiempo real, implementado sobre FPGA para controlar instrumentos musicales digitales expresivos. Combina detección de dedos de baja latencia con mapeo basado en lógica difusa y descriptores de movimiento.",
      en: "An embedded real-time image analysis and gesture recognition system implemented on FPGA to control expressive digital musical instruments. It combines low-latency finger detection with mapping based on fuzzy logic and movement descriptors.",
    },
    challenge: {
      es: "En instrumentos musicales digitales y superficies multitáctiles, la latencia y la falta de mapeos expresivos pueden degradar la experiencia performativa. El proyecto estudió el procesamiento de señales visuales y gestuales en hardware dedicado para responder en tiempo real.",
      en: "In digital musical instruments and multitouch surfaces, latency and limited expressive mappings can affect the performance experience. The project investigated real-time visual and gesture signal processing on dedicated hardware.",
    },
    contribution: {
      es: "Investigadora en CITA UC y en el marco de una tesis de Magíster en la PUC. Programé algoritmos de análisis y procesamiento de imágenes en FPGA (Verilog), desarrollé firmware embebido y estrategias de mapeo gestual mediante lógica difusa, y estructuré bases de datos de gestos y señales.",
      en: "Researcher at CITA UC and as part of an MSc thesis at PUC. I programmed image analysis and processing algorithms on FPGA (Verilog), developed embedded firmware and fuzzy-logic gesture-mapping strategies, and structured gesture and signal databases.",
    },
    methods: [
      { es: "FPGA y Verilog", en: "FPGA and Verilog" },
      { es: "Procesamiento de imágenes y señales en tiempo real", en: "Real-time image and signal processing" },
      { es: "C++ y Python", en: "C++ and Python" },
      { es: "Lógica difusa y descriptores de movimiento de Laban", en: "Fuzzy logic and Laban movement descriptors" },
      { es: "Síntesis sonora", en: "Sound synthesis" },
    ],
    outcome: {
      es: "Investigación finalizada con prototipos funcionales, una tesis de Magíster aprobada y publicaciones científicas revisadas por pares.",
      en: "Completed research resulting in functional prototypes, an approved MSc thesis, and peer-reviewed scientific publications.",
    },
    relevance: {
      es: "Integra procesamiento de señales e imágenes de baja latencia en sistemas embebidos con diseño de interacción expresiva, mostrando cómo el cómputo cercano al sensor puede habilitar experiencias HCI fluidas.",
      en: "It combines low-latency signal and image processing on embedded systems with expressive interaction design, showing how near-sensor computing can enable fluid HCI experiences.",
    },
    institutions: ["CITA UC", "Pontificia Universidad Católica de Chile"],
    imageDescription: {
      es: "Diagrama de flujo del sistema de detección de dedos en FPGA y mapeo gestual.",
      en: "Flow diagram of the FPGA finger-detection system and gesture mapping.",
    },
    publicationIds: ["cmj-2024", "nime-2018", "icmc-2017", "msc-thesis-2018"],
  },
  {
    slug: "plantitas-edge-ai-telemetria",
    title: {
      es: "Plantitas: telemetría de sensores y monitoreo con Edge AI para el cuidado de plantas",
      en: "Plantitas: Sensor Telemetry and Edge AI Monitoring for Plant Care",
    },
    period: { es: "2026 · En curso", en: "2026 · Ongoing" },
    type: "ongoing",
    summary: {
      es: "Sistema de monitoreo de humedad que combina sensores físicos, hardware embebido, registro de riegos y visualización del estado de cada planta. El proyecto contempla reunir series temporales para explorar modelos de estimación de riego e inferencia local con Edge AI y TinyML.",
      en: "A soil-moisture monitoring system combining physical sensors, embedded hardware, watering logs, and per-plant status visualisation. The project plans to collect time-series data to explore watering-estimation models and local inference with Edge AI and TinyML.",
    },
    challenge: {
      es: "Facilitar el seguimiento de la humedad del suelo y el registro de riegos en varias plantas, y explorar cómo presentar estados y alertas de forma clara.",
      en: "Make it easier to track soil moisture and watering across multiple plants, while exploring clear ways to present system status and alerts.",
    },
    contribution: {
      es: "Diseño integral de la arquitectura, selección de sensores y hardware embebido, estructuración del flujo de recolección de datos y registro de riegos, planificación del backend y diseño de la interfaz de visualización.",
      en: "End-to-end system architecture design, sensor and embedded-hardware selection, data-collection and watering-log design, backend planning, and status-dashboard design.",
    },
    methods: [
      { es: "Sensores de humedad de suelo", en: "Soil-moisture sensors" },
      { es: "ESP32 y Raspberry Pico", en: "ESP32 and Raspberry Pico" },
      { es: "Python y FastAPI", en: "Python and FastAPI" },
      { es: "Docker, Kubernetes y AWS", en: "Docker, Kubernetes, and AWS" },
      { es: "Edge AI y TinyML", en: "Edge AI and TinyML" },
    ],
    outcome: {
      es: "Proyecto en fase de definición, prototipado y estructuración de componentes; todavía sin resultados experimentales finales.",
      en: "The project is in the definition, prototyping, and component-planning stage; no final experimental results are available yet.",
    },
    relevance: {
      es: "Articula sistemas embebidos y captura de señales con Edge AI y visualización centrada en las personas para apoyar la comprensión del estado del entorno.",
      en: "It brings together embedded systems and sensor-signal capture with Edge AI and human-centred visualisation to support understanding of environmental conditions.",
    },
    institutions: ["Proyecto personal / independiente"],
    imageDescription: {
      es: "Diagrama de arquitectura de Plantitas con sensores, microcontrolador, backend y panel de estado.",
      en: "Plantitas system-architecture diagram showing sensors, microcontroller, backend, and status dashboard.",
    },
    publicationIds: [],
  },
];

export interface Publication {
  id: string;
  title: string;
  authors: string;
  venue: string;
  year: string;
  kind: { es: string; en: string };
  projectSlug: string;
}

export const publications: Publication[] = [
  {
    id: "cmj-2024",
    title: "A fuzzy gestural AI for expressive interactivity in multi-touch DMIs based on Laban's descriptors",
    authors: "González-Inostroza, M. & Cadiz, R.",
    venue: "Computer Music Journal",
    year: "2024",
    kind: { es: "Artículo", en: "Journal article" },
    projectSlug: "deteccion-gestual-fpga-instrumentos-musicales",
  },
  {
    id: "nime-2018",
    title: "Fuzzy Logic Control Toolkit 2.0: composing and synthesis by fuzzification",
    authors: "Cadiz, R. & González-Inostroza, M.",
    venue: "Proceedings of NIME",
    year: "2018",
    kind: { es: "Actas de conferencia", en: "Conference proceedings" },
    projectSlug: "deteccion-gestual-fpga-instrumentos-musicales",
  },
  {
    id: "msc-thesis-2018",
    title: "Design of a mapping strategy for computer sound synthesis in multi-touch surfaces based on gesture recognition",
    authors: "González-Inostroza, M.",
    venue: "Pontificia Universidad Católica de Chile",
    year: "2018",
    kind: { es: "Tesis de Magíster", en: "MSc thesis" },
    projectSlug: "deteccion-gestual-fpga-instrumentos-musicales",
  },
  {
    id: "icmc-2017",
    title: "Understanding Interaction in musical multi-touch surfaces",
    authors: "González-Inostroza, M., Sylleros, A. & Cadiz, R.F.",
    venue: "Proceedings of ICMC",
    year: "2017",
    kind: { es: "Actas de conferencia", en: "Conference proceedings" },
    projectSlug: "deteccion-gestual-fpga-instrumentos-musicales",
  },
];

export function getInterfaceText(locale: Locale) {
  return interfaceText[locale];
}
