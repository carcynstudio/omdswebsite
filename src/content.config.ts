import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "zod";

const blog = defineCollection({
  loader: glob({ pattern: "*/*.md", base: "./src/content/blog" }),
  schema: z.object({
    title: z.string(),
    // Optional shorter title for the <title> tag / search results, when the
    // on-page headline (H1) is long or stylized. Falls back to `title`.
    seoTitle: z.string().optional(),
    excerpt: z.string(),
    category: z.enum(["event", "guide", "story", "announcement"]),
    date: z.coerce.date(),
    // Path under /public, e.g. "/images/blog/my-post-cover.webp" —
    // uploaded through the CMS media library, not Astro's asset pipeline.
    coverImage: z.string(),
    coverImageAlt: z.string(),
    // Shared across the EN/ES pair of a post so each language version
    // can find its counterpart for the language switcher and hreflang tag.
    translationKey: z.string(),
    // Optional named byline (e.g. "Cynthia") — falls back to the
    // organization name when a post isn't signed by a specific person.
    author: z.string().optional(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { blog };
