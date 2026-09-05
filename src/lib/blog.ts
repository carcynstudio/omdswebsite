import { getCollection, type CollectionEntry } from "astro:content";
import type { Locale } from "./i18n";

export type BlogPost = CollectionEntry<"blog">;

/** All published posts for a language, newest first. Drafts are excluded from production builds. */
export async function getBlogPosts(lang: Locale): Promise<BlogPost[]> {
  const posts = await getCollection("blog", (entry) => {
    const [entryLang] = entry.id.split("/");
    if (entryLang !== lang) return false;
    if (entry.data.draft && import.meta.env.PROD) return false;
    return true;
  });
  return posts.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

/** The post's URL slug, i.e. its filename without the language folder or extension. */
export function postSlug(post: BlogPost): string {
  return post.id.split("/").slice(1).join("/");
}

/** The equivalent post in the other language, matched by `translationKey`. */
export async function findTranslation(
  post: BlogPost,
  targetLang: Locale,
): Promise<BlogPost | undefined> {
  const posts = await getCollection("blog", (entry) => entry.id.startsWith(`${targetLang}/`));
  return posts.find((p) => p.data.translationKey === post.data.translationKey);
}
