---
slug: deteccion-gestual-fpga-instrumentos-musicales
repo_url: https://github.com/rcadiz/flctk
---

## Proyecto 2: Detección Gestual en Tiempo Real e Instrumentos Musicales Digitales en FPGA

### IDENTIFICACIÓN
- **Slug sugerido (corto, sin espacios):** `deteccion-gestual-fpga-instrumentos-musicales`
- **Título original:** Real-Time FPGA Finger Tracking and Expressive Mapping for Digital Musical Instruments
- **Título en español, si es distinto:** Detección Gestual en Tiempo Real e Instrumentos Musicales Digitales en FPGA
- **Título en inglés, si está disponible:** Real-Time FPGA Finger Tracking and Expressive Mapping for Digital Musical Instruments
- **Periodo o año:** 2016 – 2019
- **Tipo:** investigación

### DESCRIPCIÓN Y CONTRIBUCIÓN
- **Resumen en español (2–4 frases):** Sistema embebido de análisis de imágenes y reconocimiento gestual en tiempo real implementado sobre hardware reconfigurable (FPGA) para controlar instrumentos musicales digitales expresivos. El proyecto combina procesamiento de imágenes de ultra baja latencia para detección de dedos con estrategias de mapeo basadas en lógica difusa y descriptores de movimiento para síntesis sonora. Su arquitectura demuestra cómo el cómputo cercano al sensor habilita interacciones expresivas y fluidas.
- **Resumen en inglés (2–4 frases; puede quedar Pendiente):** Embedded real-time image analysis and gesture recognition system implemented on reconfigurable hardware (FPGA) to control expressive digital musical instruments (DMIs). The project combines ultra-low-latency image processing for finger detection with fuzzy logic mapping strategies and movement descriptors for sound synthesis. Its architecture demonstrates how near-sensor computing enables fluid, expressive human-computer interaction.
- **Problema o necesidad que aborda:** En instrumentos musicales digitales y superficies multitáctiles, la latencia y la falta de mapeos expresivos degradan la experiencia performativa; se requería procesar señales visuales y gestuales en tiempo real directamente en hardware dedicado para lograr respuesta inmediata y control continuo sobre la síntesis de sonido.
- **Mi rol y contribuciones concretas:** Investigadora en CITA UC y tesis de Magíster (PUC). Programé algoritmos de análisis y procesamiento de imágenes en FPGAs (Verilog) para detección y seguimiento de dedos en tiempo real, desarrollé firmware embebido, diseñé estrategias de mapeo gestual mediante lógica difusa (Fuzzy Logic Control Toolkit 2.0) y estructuré bases de datos de gestos y señales.
- **Métodos, tecnologías o herramientas relevantes:** FPGAs (Verilog), procesamiento digital de imágenes y señales en tiempo real, C++, Python, lógica difusa (Fuzzy Logic), descriptores de movimiento de Laban y síntesis sonora.
- **Resultado o estado actual (sin publicar resultados no aprobados):** Investigación finalizada con prototipos funcionales (como el instrumento *Arcontinuo* y *Fuzzy Logic Control Toolkit 2.0*), tesis de Magíster aprobada y múltiples publicaciones científicas internacionales revisadas por pares.
- **Relevancia para HCI, procesamiento de señales, sistemas embebidos o Edge AI, si corresponde:** Integra procesamiento de señales/imágenes en hardware embebido de baja latencia (FPGA / cómputo en el borde) con diseño de interacción expresiva (HCI), demostrando cómo las restricciones de tiempo real moldean el diseño de interfaces naturales.

### RELACIONES Y ENLACES
- **Centro(s), institución(es) o colaborador(es) que se pueden nombrar:** Centro de Investigación en Tecnología de Audio (CITA UC) y Pontificia Universidad Católica de Chile (PUC); coautoría con Rodrigo F. Cádiz.
- **Publicación(es) relacionadas (título y DOI/URL, si corresponde):**
  - González-Inostroza, M. & Cadiz, R. (2024). *A fuzzy gestural AI for expressive interactivity in multi-touch DMIs based on Laban's descriptors*. Computer Music Journal.
  - Cadiz, R. & González-Inostroza, M. (2018). *Fuzzy Logic Control Toolkit 2.0: composing and synthesis by fuzzification*. Proc. NIME 2018.
  - González-Inostroza, M., Sylleros, A. & Cadiz, R.F. (2017). *Understanding Interaction in musical multi-touch surfaces*. Proc. ICMC 2017.
  - González-Inostroza, M. (2018). *Design of a mapping strategy for computer sound synthesis in multi-touch surfaces based on gesture recognition*. MSc Thesis, Pontificia Universidad Católica de Chile.
- **Repositorio, demo o sitio público:** [Fuzzy Logic Control Toolkit](https://github.com/rcadiz/flctk), herramienta publicada en NIME 2018.

### IMÁGENES Y PERMISOS
- **Imagen(es) disponibles (nombre/URL y qué muestra cada una):** Pendiente de adjuntar (ej. diagrama de arquitectura del procesamiento en FPGA o captura de la interfaz de mapeo gestual / instrumento *Arcontinuo*).
- **Texto alternativo breve para cada imagen:** Diagrama de flujo del sistema de detección de dedos en tiempo real en FPGA y mapeo difuso para síntesis sonora.
- **Crédito o autoría, si corresponde:** Marie González-Inostroza, Rodrigo F. Cádiz / CITA UC (PUC).
- **¿Tengo permiso para publicar estas imágenes y el contenido del proyecto?** sí (el contenido metodológico y resultados ya son públicos a través de publicaciones académicas en CMJ, NIME e ICMC y tesis de Magíster).
- **¿Hay información, código o material que deba mantenerse privado?** no (para los resultados y herramientas publicadas; verificar únicamente si se incluyen fotos de terceros/participantes).
```[cite: 1, 2, 3, 6, 8]

Si quieres, podemos preparar una tercera planilla para tu proyecto en **Woodtech MS** (visión estereoscópica y optimización en tiempo real C++/CUDA) o para **Plantitas** (proyecto en curso de Edge AI + IoT) para que tengas un portafolio de 3 proyectos que cubra todo el espectro de tu postulación.