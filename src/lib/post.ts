import { getCollection } from "astro:content";
import type { ImageMetadata } from "astro";

const images = import.meta.glob("../content/**/*.{png,jpg,jpeg,gif,webp}", {
  eager: true,
}) as Record<string, { default: ImageMetadata }>;

export type CollectionName = "blog" | "notes" | "writeups";

export type FeedItem = {
  href: string;
  title: string;
  description: string;
  date: Date;
  body: string;
  source: string;
  collection: CollectionName;
  id: string;
  tags?: string[];
  featuredImage?: string;
};

export const PAGE_SIZE = 10;

const SOURCE_LABEL: Record<CollectionName, string> = {
  blog: "Blog",
  notes: "Notes",
  writeups: "Writeups",
};

export async function feedItems(collection: CollectionName): Promise<FeedItem[]> {
  const entries = await getCollection(collection);
  return entries
    .filter((e) => !e.data.draft)
    .sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf())
    .map((e) => ({
      href: collection === "blog" ? `/${e.slug}` : `/${collection}/${e.slug}`,
      title: e.data.title,
      description: e.data.description,
      date: e.data.date,
      body: e.body,
      source: SOURCE_LABEL[collection],
      collection,
      id: e.id,
      tags: "tags" in e.data ? e.data.tags : undefined,
      featuredImage: "featuredImage" in e.data ? e.data.featuredImage : undefined,
    }));
}

export function readingTime(body: string): string {
  const minutes = Math.max(1, Math.round(body.trim().split(/\s+/).length / 200));
  return `${minutes} menit baca`;
}

export function topTags(items: FeedItem[], limit = 6): string[] {
  const counts = new Map<string, number>();
  for (const item of items) {
    for (const tag of item.tags ?? []) {
      counts.set(tag, (counts.get(tag) ?? 0) + 1);
    }
  }
  return [...counts.entries()]
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .slice(0, limit)
    .map(([tag]) => tag);
}

function resolveImage(
  collection: string,
  id: string,
  ref: string,
): ImageMetadata | null {
  const clean = ref.replace(/^\.\//, "");
  if (clean.startsWith("http")) return null;
  const dir = id.split("/").slice(0, -1).join("/");
  const keys = [
    `../content/${collection}/${dir ? `${dir}/` : ""}${clean}`,
    `../content/${collection}/${clean}`,
  ];
  for (const key of keys) {
    if (images[key]) return images[key].default;
  }
  return null;
}

export function coverImage(
  collection: string,
  id: string,
  body: string,
  featuredImage?: string,
): ImageMetadata | null {
  if (featuredImage) {
    const explicit = resolveImage(collection, id, featuredImage);
    if (explicit) return explicit;
  }
  const match = body.match(/!\[[^\]]*\]\(\s*<?([^)\s>]+)/);
  if (!match) return null;
  return resolveImage(collection, id, match[1]);
}
