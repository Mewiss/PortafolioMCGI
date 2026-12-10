import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const localizedText = z.object({
  es: z.string(),
  en: z.string(),
});

const publicationImage = z.object({
  src: z.string().startsWith("/media/publications/"),
  alt: localizedText,
});

const publication = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  authors: z.string().min(1),
  venue: z.string().min(1),
  year: z.number().int(),
  kind: localizedText,
  url: z.string().url(),
  projectSlug: z.string().nullable().optional(),
  image: publicationImage.nullable(),
  featuredFigures: z.array(
    publicationImage.extend({
      caption: localizedText,
    }),
  ),
});

const publications = defineCollection({
  loader: glob({
    pattern: "publicaciones.md",
    base: "./docs/inventario",
  }),
  schema: z.object({
    publications: z.array(publication).min(1),
  }),
});

const projectInventory = defineCollection({
  loader: glob({
    pattern: ["*.md", "!README.md"],
    base: "./docs/inventario/proyectos",
  }),
  schema: z.object({
    slug: z.string().optional(),
    repo_url: z.string().url().nullable().optional(),
  }),
});

export const collections = { publications, projectInventory };
