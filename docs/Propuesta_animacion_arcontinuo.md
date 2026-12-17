# Propuestas de animación para Arcontinuo

## Objetivo

Conservar la animación actual y desarrollar una segunda propuesta para probar ambas antes de decidir cuál quedará. Se mostrarán una debajo de la otra y las dos serán demos conceptuales, no visualizaciones de datos medidos.

La primera animación está integrada en “My contribution” desde `ArcontinuoInteractionDemo.astro`. La segunda propuesta se implementó debajo de la primera para conservar ambas visibles y facilitar su comparación.

## Primera animación

Ilustra dedos sobre una superficie multitáctil, el procesamiento en FPGA y ondas de salida. Las ondas representan las posiciones de los dedos en los ejes X, Y y Z.

## Segunda propuesta

Flujo acordado:

**Posiciones y área de cada dedo → características físicas y factores Laban → mapeo difuso FLCTK → símbolo de sonido**

- **Entradas:** X, Y, Z/presión y área por dedo.
- **Características que se destacarán:** velocidad, curvatura, área total y centro de masa resumido.
- **Factores Laban:** Effort —Weight, Time, Space y Flow—.
- **Descriptores de tesis:** se mencionan 25 individuales y 19 grupales; la animación mostrará un subconjunto agrupado, no cada descriptor.
- **Mapeo:** FLCTK con membresías L/M/H y reglas IF–THEN.
- **Salida:** símbolo de sonido, sin reproducir audio.
- **Ondas:** señales conceptuales agrupadas; CoM se mostrará como resumen.

## Regla proporcionada

> IF (Shape is not M) AND (WeightEffort is H)<br>
> THEN (fc1 is H), (fc2 is H), (I1 is H), (I2 is H)<br>
> **Peso de la regla:** 0.7

Como esta regla usa `Shape`, la visualización debe incluirlo en la etapa de mapeo, aunque Shape no esté entre los factores seleccionados para las ondas destacadas.

## Consideraciones

- Mantener ambas propuestas disponibles para comparar; aún no se ha elegido una versión final.
- Etiquetar claramente las señales como ilustrativas, sin inventar mediciones ni valores numéricos.
- Respetar la preferencia de movimiento reducido y adaptar la comparación a distintos tamaños de pantalla.

## Estado de implementación

- La primera animación conserva el flujo de interacción en superficie multitáctil → FPGA → señales de posición.
- La segunda animación muestra entradas X/Y/Z-presión y área por dedo → características físicas y LMA → regla difusa FLCTK → parámetros ilustrativos y símbolo sonoro.
- Las salidas se agrupan en ondas de características físicas y factores Effort. CoM aparece como resumen; no se muestran datos medidos ni se reproduce audio.
- La regla de tesis se representa literalmente con `Shape is not M`, `WeightEffort is H`, las salidas `fc1/fc2/I1/I2 is H` y peso `0.7`.
- Ambas animaciones permanecen visibles una debajo de la otra y tienen movimiento reducido compatible.
- **Cambios respecto de la propuesta:** ninguno de alcance. Se agruparon las ondas y se mantuvo el símbolo sonoro sin audio, como se acordó.