import type { LocalizedText } from "./site";

export interface ExperienceEntry {
  period: string;
  role: LocalizedText;
  institution: string;
  summary: LocalizedText;
}

export interface SkillGroup {
  title: LocalizedText;
  skills: LocalizedText[];
}

export interface HomeHighlight {
  category: LocalizedText;
  period: string;
  title: LocalizedText;
  subtitle: LocalizedText;
  summary: LocalizedText;
  link: LocalizedText;
  projectSlug?: string;
  href?: string;
}

export const profileRoles: LocalizedText[] = [
  { es: "Ingeniera de I+D", en: "R&D Engineer" },
  { es: "Visión por computador", en: "Computer vision" },
  { es: "Procesamiento de señales", en: "Signal processing" },
  { es: "Edge AI", en: "Edge AI" },
];

export const profileSummary: LocalizedText = {
  es: "Llevo visión por computador y procesamiento de señales a hardware embebido. Ingeniera electrónica con magíster en procesamiento de señales (PUC). Programé seguimiento de dedos en FPGA para instrumentos musicales y la visión de un robot que obtuvo el tercer lugar en LARC 2016. Hoy desarrollo un sistema de sensores con Edge AI.",
  en: "I bring computer vision and signal processing to embedded hardware. I am an electronics engineer with an MSc in signal processing (PUC). I programmed FPGA finger tracking for musical instruments and the vision system of a robot that placed third at LARC 2016. I am currently developing an Edge AI sensor system.",
};

export const educationSummary = {
  title: {
    es: "Ingeniera electrónica · Magíster en procesamiento de señales",
    en: "Electronics engineer · MSc in signal processing",
  },
  institution: "Pontificia Universidad Católica de Chile",
  year: "2019",
};

export const homeHighlights: HomeHighlight[] = [
  {
    category: { es: "Competencia", en: "Competition" },
    period: "2016",
    title: { es: "3.er lugar", en: "3rd place" },
    subtitle: {
      es: "Latin American Robotics Contest",
      en: "Latin American Robotics Contest",
    },
    summary: {
      es: "Categoría Abierta, Brasil. Desarrollé la visión embarcada del robot en C++ sobre Raspberry Pi y lideré al equipo ICARO de la PUC.",
      en: "Open Category, Brazil. I developed the robot's onboard vision in C++ on Raspberry Pi and led the PUC ICARO team.",
    },
    projectSlug: "vision-embebida-raspberry-pi-robotica-larc",
    link: { es: "Ver el proyecto", en: "View project" },
  },
  {
    category: { es: "Publicación", en: "Publication" },
    period: "2023",
    title: { es: "Computer Music Journal", en: "Computer Music Journal" },
    subtitle: {
      es: "IA gestual difusa para instrumentos multitáctiles",
      en: "Fuzzy gestural AI for multitouch instruments",
    },
    summary: {
      es: "Artículo con Rodrigo F. Cádiz sobre mapeo gestual con lógica difusa y descriptores de Laban. Cierra mi tesis de magíster.",
      en: "A paper with Rodrigo F. Cádiz on fuzzy-logic gesture mapping and Laban descriptors, completing my master's thesis.",
    },
    href: "https://doi.org/10.1162/comj_a_00673",
    link: { es: "Leer el artículo", en: "Read the paper" },
  },
  {
    category: { es: "Trayectoria", en: "Experience" },
    period: "2016–2026",
    title: { es: "10 años en I+D", en: "10 years in R&D" },
    subtitle: {
      es: "Investigación, industria y salud",
      en: "Research, industry, and healthcare",
    },
    summary: {
      es: "De la FPGA en CITA UC a la visión industrial en Woodtech MS y las imágenes médicas con deep learning en iHEALTH.",
      en: "From FPGA research at CITA UC to industrial vision at Woodtech MS and deep-learning medical imaging at iHEALTH.",
    },
    href: "#experience",
    link: { es: "Ver trayectoria", en: "View experience" },
  },
];

export const experience: ExperienceEntry[] = [
  {
    period: "2022–2026",
    role: { es: "Ingeniera de investigación", en: "Research Engineer" },
    institution: "Instituto Milenio iHEALTH",
    summary: {
      es: "Súper-resolución 3D con deep learning para resonancia magnética cardíaca. Póster en CMR 2024, Londres.",
      en: "3D super-resolution with deep learning for cardiac MRI. Poster presented at CMR 2024 in London.",
    },
  },
  {
    period: "2019–2022",
    role: { es: "Ingeniera de I+D", en: "R&D Engineer" },
    institution: "Woodtech MS",
    summary: {
      es: "Visión estéreo y segmentación en tiempo real (C++, CUDA, YOLO) para medición industrial en exteriores.",
      en: "Stereo vision and real-time segmentation (C++, CUDA, YOLO) for outdoor industrial measurement.",
    },
  },
  {
    period: "2018",
    role: { es: "Pasantía de investigación", en: "Research Internship" },
    institution: "Inria Bordeaux · equipo Potioc",
    summary: {
      es: "Interfaz educativa tangible con sensores, Bluetooth e impresión 3D.",
      en: "Tangible educational interface using sensors, Bluetooth, and 3D printing.",
    },
  },
  {
    period: "2016–2019",
    role: { es: "Investigadora", en: "Researcher" },
    institution: "CITA UC · PUC",
    summary: {
      es: "Seguimiento de dedos en FPGA y mapeo gestual para instrumentos musicales. Tesis de magíster.",
      en: "FPGA finger tracking and gesture mapping for musical instruments. Master's thesis.",
    },
  },
  {
    period: "2016",
    role: { es: "Líder de equipo", en: "Team Lead" },
    institution: "Robótica ICARO · PUC",
    summary: {
      es: "Visión embarcada del robot. Tercer lugar en LARC, Brasil.",
      en: "Robot onboard vision. Third place at LARC, Brazil.",
    },
  },
];

export const skillGroups: SkillGroup[] = [
  {
    title: { es: "Visión por computador", en: "Computer vision" },
    skills: [
      { es: "OpenCV", en: "OpenCV" },
      { es: "Procesamiento de imágenes en tiempo real", en: "Real-time image processing" },
      { es: "Detección de patrones", en: "Pattern detection" },
      { es: "Seguimiento de dedos", en: "Finger tracking" },
    ],
  },
  {
    title: { es: "Hardware y sistemas embebidos", en: "Hardware and embedded systems" },
    skills: [
      { es: "FPGA · Verilog", en: "FPGA · Verilog" },
      { es: "Raspberry Pi · Linux embebido", en: "Raspberry Pi · Embedded Linux" },
      { es: "ESP32 · Raspberry Pi Pico", en: "ESP32 · Raspberry Pi Pico" },
      { es: "Firmware", en: "Firmware" },
      { es: "Sensores", en: "Sensors" },
    ],
  },
  {
    title: { es: "Señales e IA", en: "Signals and AI" },
    skills: [
      { es: "Procesamiento digital de señales", en: "Digital signal processing" },
      { es: "Lógica difusa", en: "Fuzzy logic" },
      { es: "Edge AI · TinyML", en: "Edge AI · TinyML" },
      { es: "Síntesis sonora", en: "Sound synthesis" },
    ],
  },
  {
    title: { es: "Software", en: "Software" },
    skills: [
      { es: "C++", en: "C++" },
      { es: "Python", en: "Python" },
      { es: "FastAPI", en: "FastAPI" },
      { es: "Docker · Kubernetes · AWS", en: "Docker · Kubernetes · AWS" },
    ],
  },
  {
    title: { es: "Interacción (HCI)", en: "Interaction (HCI)" },
    skills: [
      { es: "Instrumentos musicales digitales", en: "Digital musical instruments" },
      { es: "Superficies multitáctiles", en: "Multitouch surfaces" },
      { es: "Descriptores de movimiento de Laban", en: "Laban movement descriptors" },
      { es: "Visualización de estado", en: "Status visualisation" },
    ],
  },
  {
    title: { es: "Equipo", en: "Team" },
    skills: [
      { es: "Liderazgo de equipo", en: "Team leadership" },
      { es: "Gestión de financiamiento", en: "Funding management" },
      { es: "Escritura científica", en: "Scientific writing" },
    ],
  },
];
