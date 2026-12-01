DECISIONES DE ARQUITECTURA Y CONTENIDO DEL PORTAFOLIO

Este archivo contiene el contexto del producto y las reglas para agentes que
trabajen en el repositorio. La definición de la primera versión, sus preguntas
pendientes y sus criterios de aceptación están en `docs/MVP_DEFINITION.md`.
Si ambos documentos parecen contradecirse, no inventes una resolución:
señala el conflicto y pide confirmación.

1. OBJETIVO Y ENFOQUE PRINCIPAL
- Crear un portafolio académico y técnico muy visual orientado a postulación doctoral en Human-Computer Interaction (HCI) con base en procesamiento de señales, sistemas embebidos y Edge AI.
- Idiomas: Bilingüe completo (Español e Inglés) con rutas separadas (/es/... y /en/...) y selector de idioma visible en la barra de navegación.

2. HOSTING Y STACK TÉCNICO
- Hosting: GitHub Pages (costo $0), automatizado mediante GitHub Actions (.github/workflows/deploy.yml).
- Arquitectura del sitio: Generador de sitios estáticos moderno (ej. Astro) con contenido estructurado en archivos Markdown/JSON/YAML y sin backend pesado.

3. MAPA DE RUTAS Y SECCIONES (DUPLICADO EN /es/ Y /en/)
La lista siguiente describe la visión general original, no el alcance autorizado
del primer release. Para el MVP, `docs/MVP_DEFINITION.md` prevalece: implementar
solo inicio, proyectos, publicaciones, docencia y contacto. Libros/apuntes y el
juego quedan fuera hasta nueva confirmación.
- /{lang}/ (Inicio / Hero HCI): Posicionamiento claro en HCI e ingeniería aplicada, acceso directo a CV, Proyectos y Publicaciones, franja de proyectos destacados (incluyendo proyectos en curso y adelanto del futuro juego) y franja de centros/instituciones colaboradoras.
- /{lang}/projects/ y /{lang}/projects/[slug]/ (Proyectos): Galería visual filtrable por tipo (Investigación, Desarrollo, En curso, Juego) y por centro/etiqueta. Cada ficha incluye medios visuales (capturas, GIFs, diagramas), enfoque HCI/técnico, rol, enlaces a repositorios, publicaciones asociadas y centros vinculados. Debe contemplar un espacio reservado para integrar un juego a futuro (como proyecto tipo "game").
- /{lang}/publications/ (Publicaciones y Centros): Listado filtrable por año, centro o proyecto, mostrando de forma explícita qué publicaciones nacieron de qué proyectos y con qué centros/instituciones se trabajó en cada una.
- /{lang}/teaching/ (Docencia): Presentación visual y práctica de metodologías pedagógicas usadas en clases, con enlaces directos a diapositivas públicas (PDFs o enlaces externos) y tutoriales de código (repositorios, notebooks o guías), vinculados a cursos y libros de apuntes.
- /{lang}/notes/ (Libros de Apuntes): Catálogo visual de libros y apuntes con descripción, temario/índice y dos modalidades de acceso:
  * Públicos: enlace directo de lectura o descarga.
  * Bajo solicitud: botón o flujo claro para pedir acceso o copia (ej. correo o formulario externo).

4. MODELO DE DATOS Y RELACIONES ENTRE ENTIDADES
- Evitar duplicación manual de información conectando entidades mediante IDs/slugs:
  * Centers (centers/): nombre, sigla, país/ciudad, logo/insignia, periodo, rol.
  * Projects (projects/): título (ES/EN), resumen visual, tipo (research, development, ongoing, game), highlights HCI/técnicos, media (imágenes/GIFs/videos), center_ids, publication_ids, repo_url.
  * Publications (publications/): título, autores, venue/año, resumen breve, enlace/DOI, project_ids, center_ids.
  * Teaching (teaching/): curso/institución, metodologías explicadas, enlaces a diapositivas públicas, enlaces a tutoriales de código, book_ids.
  * Books / Notes (books/): título (ES/EN), descripción, índice/temas, estado de acceso (public | on_request), enlace directo o URL/acción de solicitud.

5. ESTRUCTURA DE CARPETAS DEL REPOSITORIO
Esta estructura es una propuesta inicial; crear únicamente carpetas y modelos
necesarios para el alcance aprobado en `docs/MVP_DEFINITION.md`.
portfolio/
├── .github/workflows/deploy.yml    # Build y despliegue automático a GitHub Pages
├── public/
│   ├── media/
│   │   ├── projects/               # Imágenes, GIFs y diagramas por proyecto
│   │   ├── centers/                # Logos de centros e instituciones
│   │   └── game/                   # Assets o demos del futuro juego
│   └── slides/                     # Diapositivas públicas en PDF
├── src/
│   ├── i18n/                       # Diccionarios de interfaz ES / EN
│   ├── content/
│   │   ├── centers/
│   │   ├── projects/
│   │   ├── publications/
│   │   ├── teaching/
│   │   └── books/
│   ├── components/                 # Tarjetas visuales, filtros, badges de relación, selector ES/EN
│   ├── layouts/
│   └── pages/
│       ├── es/
│       └── en/
└── README.md

6. ORDEN DE IMPLEMENTACIÓN SUGERIDO PARA COPILOT
- Paso 1: Inicializar el proyecto estático con soporte i18n (/es/ y /en/) y configurar GitHub Actions para GitHub Pages.
- Paso 2: Definir los esquemas/colecciones de datos (centers, projects, publications, teaching, books) validando las relaciones por ID.
- Paso 3: Construir los componentes visuales reutilizables (tarjetas con etiquetas de estado, badges de centros/publicaciones vinculadas, filtros dinámicos y selector de idioma).
- Paso 4: Implementar las páginas principales (/es/ y /en/) con datos de ejemplo para validar todas las vistas y enlaces cruzados.

7. REGLAS DE TRABAJO PARA AGENTES
- Lee este archivo y `docs/MVP_DEFINITION.md` antes de proponer o implementar cambios.
- Trata como confirmadas solo las decisiones marcadas explícitamente como tales.
  Los ejemplos, sugerencias y preguntas abiertas no son requisitos aprobados.
- Para decisiones que afecten alcance, contenido, experiencia, datos o despliegue,
  pregunta antes de asumir. Registra las respuestas en la documentación.
- Mantén los cambios acotados al alcance acordado; no inventes biografía,
  proyectos, publicaciones, instituciones ni materiales personales.
- No presentes contenido ficticio como real. Usa placeholders identificables
  únicamente cuando se hayan aprobado para prototipos.
- Define criterios verificables antes de dar por terminada una fase y valida
  contra ellos. Actualiza la documentación cuando cambie una decisión.
- Evita duplicar especificaciones: `AGENTS.md` contiene instrucciones de trabajo;
  `docs/MVP_DEFINITION.md` es la fuente de verdad para alcance y decisiones del MVP.