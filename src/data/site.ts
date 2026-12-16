export const locales = ["es", "en"] as const;

export type Locale = (typeof locales)[number];
export type LocalizedText = Record<Locale, string>;

export const interfaceText: Record<
  Locale,
  {
    nav: { home: string; projects: string; experience: string; publications: string; teaching: string; contact: string };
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
    openProjectDetails: string;
    closeProjectDetails: string;
    fullProjectPage: string;
    englishDraft: string;
    backToProjects: string;
    projectType: { research: string; development: string; ongoing: string };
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
    nav: { home: "Inicio", projects: "Proyectos", experience: "Trayectoria", publications: "Publicaciones", teaching: "Docencia", contact: "Contacto" },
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
    openProjectDetails: "Ver detalles del proyecto",
    closeProjectDetails: "Cerrar detalles del proyecto",
    fullProjectPage: "Abrir ficha completa",
    englishDraft: "",
    backToProjects: "Volver a proyectos",
    projectType: { research: "Investigación", development: "Desarrollo", ongoing: "En curso" },
    homePageTitle: "Portafolio académico y técnico",
    projectsPageTitle: "Proyectos",
    publicationsPageTitle: "Publicaciones",
    teachingPageTitle: "Docencia",
    contactPageTitle: "Contacto",
    skipToContent: "Saltar al contenido",
    footer: "Portafolio académico y técnico",
  },
  en: {
    nav: { home: "Home", projects: "Projects", experience: "Experience", publications: "Publications", teaching: "Teaching", contact: "Contact" },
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
    openProjectDetails: "View project details",
    closeProjectDetails: "Close project details",
    fullProjectPage: "Open full project page",
    englishDraft: "English copy is a draft and needs review before publication.",
    backToProjects: "Back to projects",
    projectType: { research: "Research", development: "Development", ongoing: "Ongoing" },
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
  type: "research" | "development" | "ongoing";
  summary: LocalizedText;
  challenge: LocalizedText;
  contribution: LocalizedText;
  methods: LocalizedText[];
  outcome: LocalizedText;
  relevance: LocalizedText;
  institutions: string[];
  imageDescription: LocalizedText;
  videoPlaylistId?: string;
  figures?: {
    placement: "challenge" | "relevance";
    src: string;
    alt: LocalizedText;
    caption: LocalizedText;
  }[];
  image?: {
    src: string;
    alt: LocalizedText;
  };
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
    videoPlaylistId: "PLj4BX1QkmDLpEBLaOg5GEi53eXnpK0RnQ",
    figures: [
      {
        placement: "relevance",
        src: "/media/projects/deteccion-gestual-fpga-instrumentos-musicales/Features.png",
        alt: {
          es: "Trazas de características de gestos con gráficos de movimiento en la parte superior.",
          en: "Gesture-feature traces with movement diagrams above.",
        },
        caption: {
          es: "Características de gesto: CoMx, CoMy, CoMz, Weight, Shape y Direct.",
          en: "Gesture features: CoMx, CoMy, CoMz, Weight, Shape, and Direct.",
        },
      },
      {
        placement: "challenge",
        src: "/media/projects/deteccion-gestual-fpga-instrumentos-musicales/Interaction.png",
        alt: {
          es: "Diagrama de flujo desde una superficie multitáctil hasta el procesamiento gestual, el mapeo difuso y la síntesis.",
          en: "Flow diagram from a multitouch surface through gesture processing and fuzzy mapping to synthesis.",
        },
        caption: {
          es: "Flujo de interacción, procesamiento gestual expresivo, mapeo basado en lógica difusa y síntesis.",
          en: "Interaction, expressive gesture processing, fuzzy-logic mapping, and synthesis flow.",
        },
      },
    ],
    image: {
      src: "/media/projects/deteccion-gestual-fpga-instrumentos-musicales/cover.jpg",
      alt: {
        es: "Imagen de prueba: placa electrónica y circuitos.",
        en: "Test image: electronic board and circuits.",
      },
    },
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
    image: {
      src: "/media/projects/plantitas-edge-ai-telemetria/cover.jpg",
      alt: {
        es: "Imagen de prueba: plantas y jardinería.",
        en: "Test image: plants and gardening.",
      },
    },
  },
  {
    slug: "vision-embebida-raspberry-pi-robotica-larc",
    title: {
      es: "Sistema embebido de visión por computador para robótica autónoma (LARC)",
      en: "Embedded Raspberry Pi Computer Vision System for Autonomous Robotics (LARC)",
    },
    period: { es: "2016", en: "2016" },
    type: "development",
    summary: {
      es: "Sistema embebido de visión por computador implementado en C++ sobre Raspberry Pi para la percepción y navegación de robots autónomos en tiempo real. Realiza detección de patrones y análisis de escena bajo restricciones de cómputo y consumo energético. Obtuvo el tercer lugar en la Categoría Abierta del Latin American Robotics Contest (LARC), en Brasil.",
      en: "Embedded computer vision system implemented in C++ on a Raspberry Pi platform for real-time perception and navigation in autonomous robotics. The module performs pattern detection and scene analysis directly on onboard hardware under strict compute and power constraints. It placed third in the Open Category at the Latin American Robotics Contest (LARC) in Brazil.",
    },
    challenge: {
      es: "Dotar a un robot autónomo de percepción visual en tiempo real sin depender de servidores externos, realizando detección de patrones y análisis de escena directamente en hardware embebido de recursos limitados.",
      en: "Enable real-time visual perception on an autonomous robot without relying on external servers, performing pattern detection and scene analysis directly on resource-constrained embedded hardware.",
    },
    contribution: {
      es: "Desarrolladora del sistema de visión embarcado y líder del equipo de robótica ICARO (PUC). Implementé en C++ algoritmos de análisis de escena y detección de patrones en Raspberry Pi para operación en tiempo real; también gestioné financiamiento, donaciones y logística de competencia.",
      en: "Developer of the onboard vision system and team lead for the ICARO robotics team (PUC). I implemented C++ scene-analysis and pattern-detection algorithms on Raspberry Pi for real-time operation, and managed funding, donations, and competition logistics.",
    },
    methods: [
      { es: "C++ y OpenCV", en: "C++ and OpenCV" },
      { es: "Linux embebido y Raspberry Pi", en: "Embedded Linux and Raspberry Pi" },
      { es: "Procesamiento de imágenes en tiempo real", en: "Real-time image processing" },
      { es: "Robótica autónoma", en: "Autonomous robotics" },
    ],
    outcome: {
      es: "Proyecto finalizado; obtuvo el tercer lugar en la Categoría Abierta del Latin American Robotics Contest (LARC), Brasil (2016).",
      en: "Completed project; placed third in the Open Category at the Latin American Robotics Contest (LARC), Brazil (2016).",
    },
    relevance: {
      es: "Demuestra procesamiento visual en tiempo real directamente en hardware embebido para navegación robótica. Aporta experiencia en percepción visual bajo restricciones de cómputo y energía.",
      en: "Demonstrates real-time visual processing directly on embedded hardware for robotic navigation, with experience in visual perception under compute and energy constraints.",
    },
    institutions: ["Grupo ICARO (PUC)", "Pontificia Universidad Católica de Chile"],
    imageDescription: {
      es: "Prototipo de robot autónomo con cámara y placa Raspberry Pi desarrollado para la competencia LARC.",
      en: "Autonomous robot prototype with a camera and Raspberry Pi board, developed for the LARC competition.",
    },
    image: {
      src: "/media/projects/vision-embebida-raspberry-pi-robotica-larc/cover.jpg",
      alt: {
        es: "Imagen de prueba: robot humanoide.",
        en: "Test image: humanoid robot.",
      },
    },
  },
  {
    slug: "resguardo-proteccion-rostros",
    title: {
      es: "Resguardo: protección de rostros en fotos y videos",
      en: "Resguardo: face privacy in photos and videos",
    },
    period: { es: "Nov 2026 · En curso", en: "Nov 2026 · Ongoing" },
    type: "ongoing",
    summary: {
      es: "Aplicación web bilingüe que ayuda a proteger la privacidad de niñas, niños y adolescentes al compartir fotos y videos. Permite detectar rostros, elegir máscaras, revisar el resultado y descargarlo o compartirlo; la API integra Amazon Rekognition para la detección facial.",
      en: "A bilingual web application that helps protect children's and adolescents' privacy when sharing photos and videos. It lets people detect faces, choose masks, review the result, and download or share it; its API integrates Amazon Rekognition for face detection.",
    },
    challenge: {
      es: "Facilitar la protección de los rostros de menores en fotos y videos antes de compartirlos, sin tener que editar cada rostro manualmente.",
      en: "Make it easier to protect children's faces in photos and videos before sharing them, without having to edit each face manually.",
    },
    contribution: {
      es: "Participé en la ideación, el desarrollo del backend y la coordinación del equipo.",
      en: "I contributed to ideation and backend development, and coordinated the team.",
    },
    methods: [
      { es: "Python y FastAPI", en: "Python and FastAPI" },
      { es: "AWS Lambda y Amazon Rekognition", en: "AWS Lambda and Amazon Rekognition" },
      { es: "AWS Amplify, CloudFront y AWS WAF", en: "AWS Amplify, CloudFront, and AWS WAF" },
      { es: "Procesamiento de imágenes y video en el navegador", en: "Browser-based image and video processing" },
    ],
    outcome: {
      es: "Proyecto en curso con una aplicación web bilingüe y una demo pública.",
      en: "Ongoing project with a bilingual web application and a public demo.",
    },
    relevance: {
      es: "Aborda una necesidad de privacidad mediante una interfaz que permite seleccionar rostros, configurar máscaras y revisar el resultado antes de compartirlo. Combina diseño de interacción con visión por computador en una herramienta de impacto social.",
      en: "It addresses a privacy need through an interface that lets people select faces, configure masks, and review the result before sharing. It combines interaction design and computer vision in a social-impact tool.",
    },
    institutions: ["Equipo HermanitasMacagi", "Hackathon AWS × Código Facilito"],
    imageDescription: {
      es: "Recorrido animado por la interfaz de Resguardo con ilustraciones de rostros cubiertos.",
      en: "Animated walkthrough of the Resguardo interface with illustrations of covered faces.",
    },
    image: {
      src: "/media/projects/resguardo-proteccion-rostros/recorrido.gif",
      alt: {
        es: "Recorrido animado por la interfaz de Resguardo, con ilustraciones de rostros cubiertos y opciones para subir fotos o videos.",
        en: "Animated walkthrough of the Resguardo interface, with illustrations of covered faces and options to upload photos or videos.",
      },
    },
  },
];

export function getInterfaceText(locale: Locale) {
  return interfaceText[locale];
}

export function getSitePath(path: string) {
  const basePath = import.meta.env.BASE_URL.replace(/\/+$/, "");
  return `${basePath}/${path.replace(/^\/+/, "")}`;
}
