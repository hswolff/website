import { defineCollection } from 'astro:content';
import { blogSchema, blueskyNoteSchema, noteSchema } from '@content/_schemas';
import { BLUESKY } from '@config';
import { glob } from 'astro/loaders';
import { blueskyLoader } from './loaders/bluesky.mjs';

const blog = defineCollection({
  schema: blogSchema,
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
});

// Notes written in this repo. Files starting with _ are ignored.
const notes = defineCollection({
  schema: noteSchema,
  loader: glob({ pattern: '**/[^_]*.md', base: './src/content/notes' }),
});

// Notes posted to Bluesky, fetched on every build
const bluesky = defineCollection({
  schema: blueskyNoteSchema,
  loader: blueskyLoader(BLUESKY),
});

export const collections = { blog, notes, bluesky };
