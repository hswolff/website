import { z } from 'astro/zod';

export const blogCategoryEnumValues = ['code', 'personal', 'career'] as const;

export const blogSchema = z
  .object({
    title: z.string(),
    // Transform string to Date object
    date: z
      .string()
      .or(z.date())
      .transform(val => new Date(val)),
    updated: z
      .string()
      .or(z.date())
      .transform(val => new Date(val))
      .optional(),
    category: z.enum(blogCategoryEnumValues),
    postSlug: z.string(),
    tags: z.array(z.string()).optional(),
    draft: z.boolean().optional(),
    featured: z.boolean().optional(),
    ogImage: z.string().optional(),
    description: z.string().optional(),
    canonicalURL: z.string().optional(),
  })
  .strict();

export type BlogFrontmatter = z.infer<typeof blogSchema>;

const noteLinkSchema = z.object({ title: z.string(), url: z.url() });

export const noteSchema = z
  .object({
    date: z.coerce.date(),
    /** Link card shown under the text */
    link: noteLinkSchema.optional(),
    draft: z.boolean().optional(),
  })
  .strict();

export const blueskyNoteSchema = z.object({
  date: z.coerce.date(),
  text: z.string(),
  link: noteLinkSchema.optional(),
  blueskyUrl: z.url(),
});
