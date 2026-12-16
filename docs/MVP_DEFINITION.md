# Definición de la primera versión

## Propósito

Precisar el alcance, el contenido y los criterios de aceptación del primer
release del portafolio antes de iniciar su implementación. Este documento
separa los acuerdos existentes de las decisiones que requieren confirmación.

## Acuerdos confirmados por la usuaria

- **Objetivo:** apoyar una postulación doctoral en HCI, destacando procesamiento
  de señales, sistemas embebidos y Edge AI.
- **Secciones del MVP:** inicio, proyectos, publicaciones, docencia y contacto.
  La portada incluye además hitos, trayectoria y habilidades siguiendo la
  estructura de la referencia aprobada. Libros/apuntes y juego quedan fuera.
- **Idiomas:** español e inglés completos desde el primer release. Los textos
  deben traducirse y revisarse en ambos idiomas. El idioma predeterminado es
  inglés: `/` conduce a `/en/`; el selector permite cambiar a español.
- **Perfil público:** Marie González Inostroza; “Ingeniera de I+D | Computer
  Vision | Edge AI”; bio: “Ingeniera electrónica con Msc en Procesamiento de
  señales”.
- **Contacto:** `marie.gonz.ino@gmail.com`. No incluir enlace a CV ni fotografía.
- **LinkedIn:** mostrar un enlace con logo a
  [su perfil de LinkedIn](https://www.linkedin.com/in/marie-gonz%C3%A1lez-inostroza-478b5199/).
- **Estructura y contenido de portada:** la usuaria autorizó incluir la
  formación, hitos, trayectoria profesional, habilidades y publicaciones que
  aparecen en [propuestas-marie](https://ipassala.github.io/propuestas-marie/).
  Esta autorización cubre el texto de esas secciones; no autoriza reutilizar
  imágenes, código u otros recursos de terceros.
- **Dirección visual:** composición editorial y paleta clara inspiradas en
  [propuestas-marie](https://ipassala.github.io/propuestas-marie/): fondo
  cálido `#F7F6F2` y carbón `#16181D`. Teal primario `#0D7377` para títulos
  principales y enlaces; morado `#6A1B9A` para subtítulos, íconos y detalles.
  Amarillo dorado vivo `#F2C94C` para acentos y superficies, con fondo suave
  `#FFF4CC`; el texto asociado usa `#765600` (contraste 6.26:1 sobre el fondo
  cálido). Se mantiene el contraste accesible; la tipografía final sigue
  pendiente. También se
  sugirieron las tipografías Inconsolata o Titillium
  y la [galería de portafolios de Playbook](https://www.playbook.com/s/community/template-gallery).
  Como referencia adicional de contenido e interacción se compartió
  [Shanna Hollingworth's portfolio](https://shanna1408.github.io/#portfolio):
  usar imágenes de proyectos responsivas y revelar información al pasar el
  cursor sobre ellas. Esta interacción no debe depender únicamente del hover:
  también debe funcionar con teclado y en pantallas táctiles.
- **Accesibilidad:** se aprobaron diseño responsive, navegación por teclado,
  foco visible, alto contraste y respeto a la preferencia de movimiento reducido.
- **Inicio:** seguir la estructura editorial de la referencia: perfil y hechos
  destacados, proyectos, trayectoria, habilidades, publicaciones y contacto.
  La página puede desplazarse verticalmente también en escritorio; debe seguir
  siendo responsive y accesible.
- **Proyectos:** mostrar los proyectos publicables en una galería. Al seleccionar
  una tarjeta, abrir los detalles en un diálogo amplio, accesible por teclado y
  táctil, con opción para visitar la ficha dedicada. Cuando la ficha de
  inventario incluya `repo_url` público, mostrar un botón de acceso al
  repositorio; la URL se lee de ese archivo y no se duplica en el código del
  sitio.
- **Publicaciones:** mantener una ficha Markdown por publicación en
  `docs/inventario/publicaciones.md` como fuente directa de la página del sitio.
  El archivo contiene todas las fichas, cada una con un enlace, una imagen
  principal opcional mientras se preparan los recursos y figuras destacadas con
  texto alternativo y pies bilingües. Solo se publicarán imágenes autorizadas.
- **Publicación:** GitHub Pages público en
  `https://mewiss.github.io/PortafolioMCGI/`, manteniendo el nombre actual del
  repositorio y configurando el prefijo `/PortafolioMCGI`.
- **Stack y traducciones:** Astro aprobado. Los textos ES/EN se mantendrán en el
  repositorio y tendrán revisión humana; no se integrará inicialmente un servicio
  externo de traducción.
- **Contenido:** se usarán proyectos reales. El inventario se entregará después;
  no se deben crear ejemplos ficticios.
- **Privacidad:** hay materiales cuyo acceso debe concederse solo bajo solicitud.
  Incluye apuntes de sistemas digitales y electrónica digital; puede incluir
  código fuente de clases, pendiente de inventariar. Se aprobó un botón que
  inicie una solicitud por correo a `marie.gonz.ino@gmail.com`. Los archivos no
  se alojarán públicamente; se compartirán manualmente bajo solicitud.

## Estado actual del repositorio

- Hay una primera versión local en Astro con rutas ES/EN para inicio, proyectos,
  publicaciones, docencia y contacto. El build estático está configurado.
- Hay nueve fichas reales en `docs/inventario/proyectos/`. Arcontinuo, Plantitas
  y LARC autorizan publicar su contenido. POTIOC/INRIA, Woodtech, iHEALTH y
  Tornados requieren confirmación de permisos; PixelGuard debe limitar sus
  recursos a material propio o sintético y no usar imágenes reales de menores.
- El sitio contiene cuatro proyectos (Arcontinuo, Plantitas, LARC y Resguardo)
  y seis publicaciones (cinco asociadas a Arcontinuo). Las fichas de publicaciones ya están
  migradas a Markdown y enlazadas; faltan las imágenes y figuras autorizadas.
  Las traducciones al inglés son borradores y requieren revisión.
- La portada incorpora la formación, hitos, trayectoria y habilidades de la
  referencia aprobada. Los permisos para publicar fichas y recursos de
  proyectos adicionales siguen evaluándose por separado.
- Faltan imágenes autorizadas. Docencia y sus materiales aún no tienen ficha.
- La paleta clara, el teal `#0D7377`, el morado `#6A1B9A`, el amarillo dorado
  `#F2C94C` y la dirección editorial de propuestas-marie están confirmados; la
  tipografía de interfaz sigue pendiente de confirmación.
- Se eligió mantener el repositorio `PortafolioMCGI` y usar su URL de proyecto
  de GitHub Pages. El workflow de Actions está activo y completó el primer
  despliegue; el sitio está disponible en la URL elegida.

## Recomendación técnica: Astro y traducciones

Astro es una buena opción para este portafolio: genera HTML estático para GitHub
Pages, funciona bien con contenido editorial y colecciones tipadas, y permite
crear rutas separadas por idioma sin necesitar un backend. Los filtros y otros
comportamientos interactivos pueden añadirse como JavaScript puntual, sin
convertir todo el sitio en una aplicación cliente.

Astro no traduce el contenido automáticamente. Una opción sencilla es mantener
cada página o elemento de contenido en ES y EN dentro del repositorio y generar
rutas como `/es/projects/...` y `/en/projects/...`. El flujo sería: redactar el
contenido en español, preparar una traducción al inglés, hacer revisión humana
de precisión y tono, y publicar ambas versiones juntas. Esto evita dependencia
de un servicio y encaja bien con una cantidad inicial acotada; el costo es
mantener la paridad entre idiomas al editar contenido.

Alternativas:

- **Gestor de traducciones** (por ejemplo, Crowdin o Lokalise): ayuda a organizar
  cadenas, traducciones y revisiones en equipo; añade una herramienta externa y
  un paso de integración/exportación al repositorio.
- **API de traducción automática** (por ejemplo, DeepL o Google Cloud
  Translation): puede generar borradores en el flujo editorial; requiere
  credenciales y puede tener costo por uso. La traducción debe revisarse antes
  de publicar.
- **Servicio/widget de traducción web** (por ejemplo, Weglot): puede traducir
  páginas publicadas con menos trabajo manual inicial, pero introduce
  dependencia y posibles costos recurrentes, y ofrece menos control editorial
  que mantener textos revisados en el propio sitio.

**Decisión para este MVP:** Astro con textos ES/EN versionados en el repositorio
y traducción revisada por una persona, sin servicio externo.

## Opciones de URL para GitHub Pages

- **URL del proyecto actual:** `https://mewiss.github.io/PortafolioMCGI/`.
  No requiere comprar un dominio, aunque conserva el nombre de usuario y del
  repositorio en la URL. **Esta es la opción elegida.**
- **URL de sitio de usuario:** `https://mewiss.github.io/`. Para GitHub Pages,
  requiere publicar desde un repositorio llamado `mewiss.github.io` asociado a
  esa cuenta.
- **Dominio propio:** por ejemplo, `mariegonzalezinostroza.com` si está
  disponible. Requiere registrar/comprar el dominio y configurar DNS y GitHub
  Pages; la URL es más personalizada y tiene costo de registro/renovación.

La URL del proyecto quedó confirmada. El sitio usa `/PortafolioMCGI` como base
para que la navegación funcione bajo el nombre actual del repositorio.

## Formato del inventario de proyectos

Completar una ficha por proyecto real. Se puede copiar esta plantilla y
guardarla en `docs/inventario/proyectos/` con un archivo por proyecto, usando
el slug como nombre (por ejemplo, `slug-del-proyecto.md`). No hace falta
preparar archivos en el formato del sitio.
Los campos marcados **Obligatorio** son necesarios para publicar la ficha. Si
un dato no está disponible, escribir `Pendiente` en vez de inferirlo. No incluir
material confidencial en la ficha ni adjuntarlo al inventario.

```text
---
slug: slug-del-proyecto
repo_url: https://github.com/usuario/repositorio # o null si no hay enlace público confirmado
---

IDENTIFICACIÓN
- Slug sugerido (corto, sin espacios):                         [Obligatorio]
- Título original:                                              [Obligatorio]
- Título en español, si es distinto:
- Título en inglés, si está disponible:
- Periodo o año:
- Tipo: investigación / desarrollo / en curso                  [Obligatorio]

DESCRIPCIÓN Y CONTRIBUCIÓN
- Resumen en español (2–4 frases):                              [Obligatorio]
- Resumen en inglés (2–4 frases; puede quedar Pendiente):
- Problema o necesidad que aborda:
- Mi rol y contribuciones concretas:                            [Obligatorio]
- Métodos, tecnologías o herramientas relevantes:
- Resultado o estado actual (sin publicar resultados no aprobados):
- Relevancia para HCI, procesamiento de señales, sistemas embebidos
  o Edge AI, si corresponde:

RELACIONES Y ENLACES
- Centro(s), institución(es) o colaborador(es) que se pueden nombrar:
- Publicación(es) relacionadas (título y DOI/URL, si corresponde):
- Repositorio, demo o sitio público:

IMÁGENES Y PERMISOS
- Imagen(es) disponibles (nombre/URL y qué muestra cada una):
- Texto alternativo breve para cada imagen:
- Crédito o autoría, si corresponde:
- ¿Tengo permiso para publicar estas imágenes y el contenido del proyecto?
  sí / no / por confirmar                                        [Obligatorio]
- ¿Hay información, código o material que deba mantenerse privado?
  no / sí (describir qué debe excluirse) / por confirmar          [Obligatorio]
```

La ficha puede enviarse con las traducciones pendientes; antes de publicar,
cada proyecto debe tener título y resumen revisados en español e inglés, y
permiso confirmado para todo el contenido y los recursos visuales publicados.
Los enlaces a centros y publicaciones se usarán para relacionar las secciones,
sin duplicar sus fichas en el inventario del proyecto.

## Formato del inventario de publicaciones

Mantén todas las fichas como elementos de la lista `publications` en el único
archivo `docs/inventario/publicaciones.md`. Astro lee este inventario Markdown
directamente para generar la página bilingüe de publicaciones.

Cada ficha debe registrar el título original, autores, venue, año, tipo en ambos
idiomas y un enlace permanente. Puede relacionarse con un proyecto mediante su
slug. La imagen principal y las figuras destacadas se guardan bajo
`public/media/publications/<id>/`; cada recurso requiere texto alternativo ES/EN,
y las figuras además requieren pies ES/EN. No se mostrarán recursos visuales
ficticios ni imágenes cuya reutilización pública no esté autorizada.

## Decisiones pendientes

| Tema | Estado / siguiente decisión |
| --- | --- |
| Inventario real | Hay nueve fichas de proyectos. No se deben mostrar POTIOC/INRIA, Woodtech, iHEALTH ni Tornados hasta confirmar permisos; faltan las fichas de docencia y otros contenidos que se quieran incluir. |
| Textos bilingües | Pendiente: entregar textos en español para traducir y revisar las versiones en inglés. |
| Docencia y materiales públicos | Pendiente: entregar cursos, recursos públicos y los materiales que requieren solicitud. |
| Identidad visual | Paleta, estilo y referencias definidas. Falta elegir tipografía final y tonos concretos. |
| Repositorio de publicación | URL elegida: `https://mewiss.github.io/PortafolioMCGI/`; se conserva el repositorio actual. El primer despliegue mediante Actions se completó correctamente. |
| Privacidad | Botón por correo aprobado. Los apuntes de sistemas digitales y electrónica digital requieren solicitud; falta confirmar si también se restringirá código fuente específico. |

## Comparativa tipográfica inicial

- **Inconsolata:** monoespaciada; comunica código e ingeniería y puede reforzar el
  acento cyberpunk. Es más distintiva en títulos, etiquetas o detalles que como
  tipografía de lectura extensa.
- **Titillium Web:** sans serif con carácter tecnológico, más apropiada para
  navegación, párrafos y lectura continua.
- **Combinación recomendada:** Titillium Web para texto e interfaz, e Inconsolata
  para títulos breves, etiquetas y detalles visuales. Mantener tamaños,
  interlineado y contraste que hagan legibles ambos alfabetos y lenguas.

Esta combinación es una propuesta para revisar, no una selección final.

## Referencia para tarjetas de proyectos

La referencia de [Shanna Hollingworth](https://shanna1408.github.io/#portfolio)
se usará para orientar la presentación visual del portafolio: imágenes de
proyectos adaptables al espacio disponible y una capa de información que aparece
al interactuar con la imagen. Para cumplir los requisitos de accesibilidad y
dispositivos móviles, la información también debe poder descubrirse mediante
foco/teclado y toque; no usar hover como única forma de acceso. La referencia
orienta la interacción, no implica copiar contenido, código ni recursos visuales.

## Preguntas restantes

1. ¿Te parece bien combinar Titillium Web para lectura/interfaz e Inconsolata
   para acentos, o prefieres una sola tipografía?
2. ¿Quieres que se restrinja también algún código fuente de clases, además de
   los apuntes de sistemas digitales y electrónica digital?
3. Cuando tengas el inventario, incluye proyectos reales, publicaciones,
   centros y cursos/materiales de docencia; si es posible, indica idioma fuente,
   enlaces, recursos visuales y restricciones de publicación.

## Criterios de aceptación por definir

La primera versión no se considera lista para publicar hasta acordar y verificar:

- contenido real aprobado para cada sección, sin proyectos ficticios;
- textos de todas las páginas en español e inglés, revisados y con selector de
  idioma funcional;
- permiso confirmado para todo proyecto, publicación, nombre institucional y
  recurso visual presentado públicamente;
- perfil y enlaces de contacto/LinkedIn correctos, sin CV ni foto;
- diseño responsive con navegación por teclado, foco visible, alto contraste y
  respeto a la preferencia de movimiento reducido;
- tarjetas de proyecto con imágenes adaptables y contenido accesible tanto en
  hover como por teclado y toque;
- materiales privados fuera del despliegue público y botón de solicitud por
  correo funcional;
- build reproducible y despliegue en `https://mewiss.github.io/PortafolioMCGI/` con
  configuración de URL/base path correcta;
- ausencia de enlaces rotos en navegación y relaciones de contenido.

Actualizar esta lista con criterios verificables cuando se resuelvan las
preguntas pendientes. No publicar materiales restringidos.
