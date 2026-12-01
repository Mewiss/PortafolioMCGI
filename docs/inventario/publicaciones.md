---
publications:
  - id: cmj-2023
    title: "A Fuzzy Gestural AI Approach for Expressive Interactivity in Multitouch Digital Musical Instruments Based on Laban Descriptors"
    authors: "González-Inostroza, M. y Cádiz, R. F."
    venue: "Computer Music Journal"
    year: 2023
    kind:
      es: "Artículo de revista"
      en: "Journal article"
    url: "https://doi.org/10.1162/comj_a_00673"
    projectSlug: "deteccion-gestual-fpga-instrumentos-musicales"
    image:
      src: "/media/publications/cmj-2023/cover.jpg"
      alt:
        es: "Imagen de prueba: dispositivos electrónicos y tecnología retro."
        en: "Test image: electronic devices and retro technology."
    featuredFigures: []

  - id: icmc-2019
    title: "Play Your Tablet: A Survey of Performative Musical Apps, Focused on Interaction"
    authors: "González-Inostroza, M. y Cádiz, R. F."
    venue: "Proceedings of the International Computer Music Conference"
    year: 2019
    kind:
      es: "Actas de conferencia"
      en: "Conference proceedings"
    url: "https://dblp.org/db/conf/icmc/icmc2019.html"
    projectSlug: "deteccion-gestual-fpga-instrumentos-musicales"
    image: null
    featuredFigures: []

  - id: msc-thesis-2019
    title: "Design of a Mapping Strategy for Computer Sound Synthesis in Multi-Touch Surfaces Based on Expressive Analysis of Gestures"
    authors: "González-Inostroza, M."
    venue: "Pontificia Universidad Católica de Chile"
    year: 2019
    kind:
      es: "Tesis de Magíster"
      en: "Master's thesis"
    url: "https://doi.org/10.7764/tesisuc/ing/22270"
    projectSlug: "deteccion-gestual-fpga-instrumentos-musicales"
    image: null
    featuredFigures: []

  - id: nime-2018
    title: "Fuzzy Logic Control Toolkit 2.0: Composing and Synthesis by Fuzzification"
    authors: "Cádiz, R. F. y González-Inostroza, M."
    venue: "Proceedings of the International Conference on New Interfaces for Musical Expression"
    year: 2018
    kind:
      es: "Actas de conferencia"
      en: "Conference proceedings"
    url: "https://doi.org/10.5281/zenodo.1302640"
    projectSlug: "deteccion-gestual-fpga-instrumentos-musicales"
    image: null
    featuredFigures: []

  - id: icmc-2017
    title: "Understanding Interaction in Musical Multi-Touch Surfaces"
    authors: "González-Inostroza, M., Sylleros, A. y Cádiz, R. F."
    venue: "Proceedings of the International Computer Music Conference"
    year: 2017
    kind:
      es: "Actas de conferencia"
      en: "Conference proceedings"
    url: "https://dblp.org/db/conf/icmc/icmc2017.html#InostrozaSC17"
    projectSlug: "deteccion-gestual-fpga-instrumentos-musicales"
    image: null
    featuredFigures: []

  - id: icmc-2015
    title: "Fuzzy Equalization of Musical Genres"
    authors: "González, M., De la Cuadra, P. y Cádiz, R. F."
    venue: "Proceedings of the International Computer Music Conference"
    year: 2015
    kind:
      es: "Actas de conferencia"
      en: "Conference proceedings"
    url: "https://quod.lib.umich.edu/i/icmc/bbp2372.2015.054"
    projectSlug: null
    image: null
    featuredFigures: []
---

# Inventario de publicaciones

Este es el único archivo de inventario. Astro usa la lista `publications`
anterior como fuente para la página pública; agrega cada publicación como un
nuevo elemento de esa lista.

Cada elemento requiere identificador único, título, autores, venue, año, tipo
en español e inglés y URL permanente (idealmente DOI o página de la editorial).
`projectSlug` es opcional; si se usa, debe coincidir con el slug de un proyecto.

## Imagen de portada y figuras destacadas

Guarda los recursos autorizados en `public/media/publications/<id>/`, por
ejemplo `public/media/publications/cmj-2023/cover.webp` y
`public/media/publications/cmj-2023/figures/figura-1.webp`. Anota las rutas
públicas en `image.src` o `featuredFigures[].src`.

Cada imagen requiere texto alternativo ES/EN. Cada figura destacada también
requiere pie de figura en ambos idiomas. Mientras no existan recursos listos,
usa `image: null` y `featuredFigures: []`; el sitio no mostrará imágenes
inventadas. Publica únicamente recursos propios o con permiso para reutilizarlos
públicamente.

Ejemplo de campos visuales cuando ya tengas los archivos:

```yaml
image:
  src: "/media/publications/id-de-publicacion/cover.webp"
  alt:
    es: "Descripción breve de la imagen"
    en: "Brief description of the image"
featuredFigures:
  - src: "/media/publications/id-de-publicacion/figures/figura-1.webp"
    alt:
      es: "Descripción breve de la figura"
      en: "Brief description of the figure"
    caption:
      es: "Pie de figura"
      en: "Figure caption"
```
