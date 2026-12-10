import { getCollection } from "astro:content";

export async function getProjectRepositoryUrl(slug: string) {
  const entries = await getCollection("projectInventory", ({ data }) => data.slug === slug);

  if (entries.length > 1) {
    throw new Error(`Expected one project inventory entry for "${slug}", received ${entries.length}.`);
  }

  return entries[0]?.data.repo_url ?? null;
}
