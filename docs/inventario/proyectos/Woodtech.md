## Proyecto 4: Sistema Industrial de Visión Estereoscópica y Segmentación en Tiempo Real (Woodtech MS)

### IDENTIFICACIÓN
- **Slug sugerido (corto, sin espacios):** `vision-estereo-industrial-woodtech`
- **Título original:** Real-Time Stereoscopic Vision and Deep Learning Segmentation for Industrial Measurement
- **Título en español, si es distinto:** Sistema Industrial de Visión Estereoscópica y Segmentación en Tiempo Real
- **Título en inglés, si está disponible:** Real-Time Stereoscopic Vision and Deep Learning Segmentation for Industrial Measurement
- **Periodo o año:** Febrero 2019 – Julio 2022
- **Tipo:** investigación / desarrollo

### DESCRIPCIÓN Y CONTRIBUCIÓN
- **Resumen en español (2–4 frases):** Desarrollo de sistemas de visión por computador en tiempo real para medición industrial en condiciones exteriores exigentes. La solución combina visión estereoscópica para estimación de profundidad, modelos de aprendizaje profundo (basados en YOLO) para segmentación de troncos y aceleración de hardware en C++, OpenCV y CUDA/GPU, junto con interfaces web para visualización de resultados. Demuestra la capacidad de llevar percepción visual robusta y de baja latencia a entornos físicos reales.
- **Resumen en inglés (2–4 frases; puede quedar Pendiente):** Development of real-time computer vision systems for industrial measurement under demanding outdoor conditions. The solution integrates stereoscopic vision for depth estimation, deep learning models (YOLO-based) for trunk segmentation, and hardware-accelerated pipelines in C++, OpenCV, and CUDA/GPU, alongside web interfaces for data visualization. This work demonstrates robust, low-latency visual perception deployed in physical environments.
- **Problema o necesidad que aborda:** Realizar mediciones volumétricas y conteo automatizado en entornos industriales exteriores con alta variabilidad de iluminación, movimiento y oclusiones, manteniendo tiempos de respuesta en tiempo real.
- **Mi rol y contribuciones concretas:** Ingeniera de I+D en Woodtech MS. Implementé pipelines de procesamiento en tiempo real en C++ y OpenCV con programación multihilo y aceleración en GPU/CUDA; desarrollé sistemas de visión estereoscópica, adquisición y preprocesamiento de datos, entrenamiento de modelos YOLO para segmentación, algoritmos heurísticos de tracking, adaptación automática de parámetros de cámara e interfaces web de visualización, además de mentoría de practicantes y memoristas.
- **Métodos, tecnologías o herramientas relevantes:** C++, OpenCV, CUDA / GPU, multithreading, SIMD, Python, PyTorch / YOLO, visión estereoscópica, tracking de objetos, HTML/JavaScript y bases de datos.
- **Resultado o estado actual (sin publicar resultados no aprobados):** Sistema desarrollado y presentado en conferencias de IA y robótica de campo (como el *First Japan-Chilean Symposium in Field Robotics* y la *Escuela de Verano de Inteligencia Computacional* en 2021).
- **Relevancia para HCI, procesamiento de señales, sistemas embebidos o Edge AI, si corresponde:** Evidencia dominio en optimización en el borde (Edge / GPU embebida), procesamiento visual en tiempo real bajo restricciones físicas y diseño de interfaces web para traducir salidas complejas de sensores e IA en información interpretable por operadores humanos.

### RELACIONES Y ENLACES
- **Centro(s), institución(es) o colaborador(es) que se pueden nombrar:** Woodtech MS (Santiago, Chile).
- **Publicación(es) relacionadas (título y DOI/URL, si corresponde):**
  - Presentación: *Logmeter – An automatic measurement system for the forestry industry*, First Japan-Chilean Symposium in Field Robotics (2021).
  - Tutorial/Charla: *Logmeter – Automatic industrial mediation system for wood volume prediction and real-time vision-based classification*, Escuela de Verano de Inteligencia Computacional (2021).
- **Repositorio, demo o sitio público:** Privado (propiedad intelectual de Woodtech MS).

### IMÁGENES Y PERMISOS
- **Imagen(es) disponibles (nombre/URL y qué muestra cada una):** Pendiente de adjuntar (usar únicamente diagramas conceptuales propios o material público presentado en las conferencias de 2021).
- **Texto alternativo breve para cada imagen:** Diagrama conceptual del pipeline de visión estereoscópica y segmentación en tiempo real.
- **Crédito o autoría, si corresponde:** Marie González-Inostroza / Woodtech MS.
- **¿Tengo permiso para publicar estas imágenes y el contenido del proyecto?** por confirmar (la descripción general y los títulos de las charlas son públicos; cualquier imagen de planta o interfaz interna requiere autorización expresa de Woodtech MS).
- **¿Hay información, código o material que deba mantenerse privado?** sí (todo el código fuente, datasets propietarios, parámetros de calibración específicos y detalles comerciales/industriales de Woodtech MS deben mantenerse privados).