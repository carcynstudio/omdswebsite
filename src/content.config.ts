import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "zod";

const blog = defineCollection({
  loader: glob({ pattern: "*/*.md", base: "./src/content/blog" }),
  schema: z.object({
    title: z.string(),
    excerpt: z.string(),
    category: z.enum(["event", "guide"]),
    date: z.coerce.date(),
    // Path under /public, e.g. "/images/blog/my-post-cover.webp" —
    // uploaded through the CMS media library, not Astro's asset pipeline.
    coverImage: z.string(),
    coverImageAlt: z.string(),
    // Shared across the EN/ES pair of a post so each language version
    // can find its counterpart for the language switcher and hreflang tag.
    translationKey: z.string(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { blog };
