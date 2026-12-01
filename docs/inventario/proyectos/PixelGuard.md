## Proyecto 8: Privacidad Infantil On-Device (Detección y Difuminado Local de Rostros)

### IDENTIFICACIÓN
- **Slug sugerido (corto, sin espacios):** `privacidad-infantil-on-device-edge-ai`
- **Título original:** On-Device Child Privacy: Local Face Detection and Blurring Pipeline
- **Título en español, si es distinto:** Privacidad Infantil On-Device: Pipeline Local de Detección y Difuminado de Rostros
- **Título en inglés, si está disponible:** On-Device Child Privacy: Local Face Detection and Blurring Pipeline
- **Periodo o año:** 2026 (en curso / pendiente)
- **Tipo:** en curso

### DESCRIPCIÓN Y CONTRIBUCIÓN
- **Resumen en español (2–4 frases):** Pipeline de visión por computador ejecutado íntegramente en el dispositivo (*on-device* / *Edge AI*) para detectar y difuminar rostros infantiles de forma local sin enviar imágenes ni video a la nube. El sistema emplea modelos cuantizados (`INT8`) en TensorFlow Lite y OpenCV para garantizar baja latencia y preservación de la privacidad por diseño. Busca explorar cómo la inferencia local y la transparencia del procesamiento visual refuerzan la confianza del usuario en entornos educativos y familiares.
- **Resumen en inglés (2–4 frases; puede quedar Pendiente):** Pendiente
- **Problema o necesidad que aborda:** Proteger la privacidad y los datos biométricos de niños en fotografías o flujos de video cotidianos y educativos, evitando los riesgos de exposición asociados al procesamiento en servidores externos en la nube.
- **Mi rol y contribuciones concretas:** Diseño de la arquitectura *on-device*, implementación del pipeline de detección facial y desenfoque local en Python y OpenCV, conversión y cuantización (`INT8`) del modelo a TensorFlow Lite, y evaluación comparativa de latencia (FPS) y precisión en hardware local.
- **Métodos, tecnologías o herramientas relevantes:** Python, OpenCV, MediaPipe / YOLO, TensorFlow Lite (cuantización `INT8`), procesamiento de imágenes en tiempo real y evaluación de latencia en el borde (*Edge AI*).
- **Resultado o estado actual (sin publicar resultados no aprobados):** Proyecto en desarrollo / pendiente de cierre; arquitectura y módulo base definidos, pendiente de finalizar benchmarks de FPS/latencia y publicar demostración en repositorio.
- **Relevancia para HCI, procesamiento de señales, sistemas embebidos o Edge AI, si corresponde:** Conecta directamente **Edge AI** (cuantización e inferencia local de baja latencia) con **HCI centrada en privacidad y ética**, demostrando cómo el cómputo en el borde protege datos sensibles en contextos educativos y domésticos sin sacrificar fluidez interactiva.

### RELACIONES Y ENLACES
- **Centro(s), institución(es) o colaborador(es) que se pueden nombrar:** Proyecto personal / independiente.
- **Publicación(es) relacionadas (título y DOI/URL, si corresponde):** No aplica.
- **Repositorio, demo o sitio público:** Por definir / pendiente de publicar enlace de GitHub.

### IMÁGENES Y PERMISOS
- **Imagen(es) disponibles (nombre/URL y qué muestra cada una):** Pendiente de adjuntar (ej. diagrama de flujo *on-device* sin conexión a la nube o captura de prueba usando imágenes sintéticas/de dominio público sin menores reales).
- **Texto alternativo breve para cada imagen:** Diagrama de arquitectura del pipeline de privacidad infantil que muestra detección facial y difuminado local en el dispositivo sin transmisión a la nube.
- **Crédito o autoría, si corresponde:** Marie González-Inostroza.
- **¿Tengo permiso para publicar estas imágenes y el contenido del proyecto?** sí (utilizando únicamente diagramas propios e imágenes de prueba sintéticas o libres de derechos).
- **¿Hay información, código o material que deba mantenerse privado?** sí (nunca utilizar ni publicar fotografías reales de menores de edad en pruebas, repositorios o demostraciones).
