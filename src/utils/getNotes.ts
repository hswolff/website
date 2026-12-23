import { getCollection } from 'astro:content';
import { SITE } from '@config';

export interface Note {
  /** Anchor on /notes/, so each note has a permalink. */
  id: string;
  date: Date;
  /** Time zone that `date` should be shown in. */
  timeZone: string;
  /** The note as written: plain text from Bluesky, or Markdown source. */
  text: string;
  /** Rendered Markdown, for notes written in this repo. */
  html?: string;
  link?: { title: string; url: string };
  /** Set when the note came from Bluesky. */
  blueskyUrl?: string;
}

// `date: 2026-12-23` is parsed as midnight UTC, which is still the 22nd in New
// York. Dates without a time have to stay in UTC to show the day as written.
const timeZoneFor = (date: Date) =>
  date.getTime() % 86_400_000 === 0 ? 'UTC' : SITE.timeZone;

/** Every note, from this repo and from Bluesky, newest first. */
export default async function getNotes(): Promise<Note[]> {
  const written = await getCollection('notes', ({ data }) => !data.draft);
  const posted = await getCollection('bluesky');

  return [
    ...written.map(({ id, data, body = '', rendered }) => ({
      id,
      date: data.date,
      link: data.link,
      text: body.trim(),
      html: rendered?.html,
    })),
    ...posted.map(({ id, data }) => ({ id, ...data })),
  ]
    .map(note => ({ ...note, timeZone: timeZoneFor(note.date) }))
    .sort((a, b) => b.date.getTime() - a.date.getTime());
}
