import { getCollection } from "astro:content";

export async function getPublications() {
  const entries = await getCollection("publications");
  const [inventory] = entries;

  if (entries.length !== 1 || !inventory) {
    throw new Error(`Expected one Markdown publication inventory, received ${entries.length}.`);
  }

  return inventory.data.publications;
}
