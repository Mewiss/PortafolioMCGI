# Definición de la primera versión

## Propósito

Precisar el alcance, el contenido y los criterios de aceptación del primer
release del portafolio antes de iniciar su implementación. Este documento
separa los acuerdos existentes de las decisiones que requieren confirmación.

## Acuerdos confirmados por la usuaria

- **Objetivo:** apoyar una postulación doctoral en HCI, destacando procesamiento
  de señales, sistemas embebidos y Edge AI.
- **Secciones del MVP:** inicio, proyectos, publicaciones, docencia y contacto.
  Libros/apuntes y juego quedan fuera de alcance por ahora.
- **Idiomas:** español e inglés completos desde el primer release. Los textos
  deben traducirse y revisarse en ambos idiomas.
- **Perfil público:** Marie González Inostroza; “Ingeniera de I+D | Computer
  Vision | Edge AI”; bio: “Ingeniera electrónica con Msc en Procesamiento de
  señales”.
- **Contacto:** `marie.gonz.ino@gmail.com`. No incluir enlace a CV ni fotografía.
- **LinkedIn:** mostrar un enlace con logo a
  [su perfil de LinkedIn](https://www.linkedin.com/in/marie-gonz%C3%A1lez-inostroza-478b5199/).
- **Dirección visual:** paleta con teal, rosado y amarillo; mezcla de estilos
  cyberpunk y dopamina; alto contraste. Se sugirieron las tipografías
  Inconsolata o Titillium y dos referencias:
  [galería de portafolios de Playbook](https://www.playbook.com/s/community/template-gallery).
  Como referencia adicional de contenido e interacción se compartió
  [Shanna Hollingworth's portfolio](https://shanna1408.github.io/#portfolio):
  usar imágenes de proyectos responsivas y revelar información al pasar el
  cursor sobre ellas. Esta interacción no debe depender únicamente del hover:
  también debe funcionar con teclado y en pantallas táctiles.
- **Accesibilidad:** se aprobaron diseño responsive, navegación por teclado,
  foco visible, alto contraste y respeto a la preferencia de movimiento reducido.
- **Publicación:** GitHub Pages público en `https://mewiss.github.io/`. Para
  publicar en esa URL, el repositorio del sitio deberá llamarse `mewiss.github.io`.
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

- No hay aplicación ni configuración de build/despliegue implementadas.
- `README.md` solo contiene el título del repositorio.
- Aún no se ha proporcionado el inventario real de proyectos, publicaciones,
  cursos, centros, imágenes ni textos en inglés.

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
  repositorio en la URL.
- **URL de sitio de usuario:** `https://mewiss.github.io/`. Para GitHub Pages,
  requiere publicar desde un repositorio llamado `mewiss.github.io` asociado a
  esa cuenta. **Esta es la opción elegida.**
- **Dominio propio:** por ejemplo, `mariegonzalezinostroza.com` si está
  disponible. Requiere registrar/comprar el dominio y configurar DNS y GitHub
  Pages; la URL es más personalizada y tiene costo de registro/renovación.

La URL elegida queda confirmada; antes de desplegar habrá que renombrar el
repositorio o configurar el sitio para publicarse desde `mewiss.github.io`.

## Decisiones pendientes

| Tema | Estado / siguiente decisión |
| --- | --- |
| Inventario real | Pendiente: proyectos, publicaciones, centros y contenido de docencia. La usuaria lo enviará más adelante; no reemplazarlo con proyectos ficticios. |
| Textos bilingües | Pendiente: entregar textos en español para traducir y revisar las versiones en inglés. |
| Docencia y materiales públicos | Pendiente: entregar cursos, recursos públicos y los materiales que requieren solicitud. |
| Identidad visual | Paleta, estilo y referencias definidas. Falta elegir tipografía final y tonos concretos. |
| Repositorio de publicación | URL elegida: `https://mewiss.github.io/`; la publicación requiere un repositorio llamado `mewiss.github.io`. Falta decidir el cambio de nombre/migración del repositorio actual al preparar el despliegue. |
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
3. Al preparar el despliegue de `https://mewiss.github.io/`, confirma si se puede
   renombrar el repositorio actual a `mewiss.github.io` o si prefieres crear ese
   repositorio y migrar allí el sitio.
4. Cuando tengas el inventario, incluye proyectos reales, publicaciones,
   centros y cursos/materiales de docencia; si es posible, indica idioma fuente,
   enlaces, recursos visuales y restricciones de publicación.

## Criterios de aceptación por definir

La primera versión no se considera lista para publicar hasta acordar y verificar:

- contenido real aprobado para cada sección, sin proyectos ficticios;
- textos de todas las páginas en español e inglés, revisados y con selector de
  idioma funcional;
- perfil y enlaces de contacto/LinkedIn correctos, sin CV ni foto;
- diseño responsive con navegación por teclado, foco visible, alto contraste y
  respeto a la preferencia de movimiento reducido;
- tarjetas de proyecto con imágenes adaptables y contenido accesible tanto en
  hover como por teclado y toque;
- materiales privados fuera del despliegue público y botón de solicitud por
  correo funcional;
- build reproducible y despliegue en `https://mewiss.github.io/` con
  configuración de URL/base path correcta;
- ausencia de enlaces rotos en navegación y relaciones de contenido.

Actualizar esta lista con criterios verificables cuando se resuelvan las
preguntas pendientes. No publicar materiales restringidos.
