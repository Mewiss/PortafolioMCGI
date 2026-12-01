# Portafolio MCGI

Sitio estático bilingüe (español e inglés) para el portafolio académico y
técnico de Marie González Inostroza. Está construido con Astro; el destino de
publicación previsto es GitHub Pages.

## Desarrollo local

Requiere Node.js 22.23.4 o posterior.

```sh
npm install
npm run dev
```

Para validar la versión estática:

```sh
npm run build
npm run preview
```

## Rutas

- `/es/` y `/en/`: inicio
- `/es/projects/` y `/en/projects/`: proyectos y sus fichas
- `/es/publications/` y `/en/publications/`: publicaciones
- `/es/teaching/` y `/en/teaching/`: docencia
- `/es/contact/` y `/en/contact/`: contacto

Los datos del portafolio se mantienen en `src/data/site.ts`. Las fichas de
inventario están en `docs/inventario/proyectos/`; este repositorio puede hacerse
público, así que no guardes allí información confidencial ni recursos sin
permiso de publicación.

## Estado de publicación

Esta primera versión es un borrador local: las traducciones al inglés requieren
revisión humana y aún faltan imágenes autorizadas. El proyecto POTIOC/INRIA no
se incluye en el sitio mientras sus permisos estén por confirmar. No desplegar
hasta resolver estas condiciones. Los tonos de color y las fuentes usados en
esta versión también son provisionales.
