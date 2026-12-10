# Portafolio MCGI

Sitio estático bilingüe (español e inglés) para el portafolio académico y
técnico de Marie González Inostroza. Está construido con Astro y publicado en
[GitHub Pages](https://mewiss.github.io/PortafolioMCGI/).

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

La ruta raíz `/` abre por defecto la versión en inglés (`/en/`).

## Configuración de GitHub Pages

En **Settings → Pages → Build and deployment → Source**, selecciona **GitHub
Actions**. El workflow `.github/workflows/deploy.yml` compila el sitio con Astro
y publica `dist`; la opción **Deploy from a branch** activa el builder Jekyll,
que no puede procesar los archivos `.astro`.

Los proyectos y los textos de interfaz se mantienen en `src/data/site.ts`; el
contenido de perfil, hitos, trayectoria y habilidades de la portada está en
`src/data/profile.ts`. Las fichas de publicaciones están en
`docs/inventario/publicaciones.md`. Este repositorio puede hacerse público, así
que no guardes allí información confidencial ni recursos sin permiso de
publicación.

## Estado de publicación

La versión publicada sigue siendo un borrador: las traducciones al inglés
requieren revisión humana y aún faltan imágenes autorizadas. El proyecto
POTIOC/INRIA no se incluye mientras sus permisos estén por confirmar. La paleta
usa fondo cálido (`#F7F6F2`), teal (`#0D7377`), morado (`#6A1B9A`) y amarillo
dorado vivo (`#F2C94C`); la tipografía final sigue pendiente.
