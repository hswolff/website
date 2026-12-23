// @ts-check

const API = 'https://public.api.bsky.app/xrpc/app.bsky.feed.getAuthorFeed';

/** @param {string} url */
const withoutProtocol = url =>
  url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');

/**
 * Bluesky appends a shortened copy of the shared URL to the text
 * ("example.com/some-lo..."). The link card already shows it, so drop it.
 *
 * @param {any} record
 * @param {string | undefined} cardUrl
 */
function textWithoutCardUrl(record, cardUrl) {
  // Facet positions are UTF-8 byte offsets, not string indexes
  const bytes = Buffer.from(record.text);
  const trailing = (record.facets ?? []).find(
    (/** @type {any} */ facet) =>
      facet.features.some((/** @type {any} */ f) => f.uri === cardUrl) &&
      bytes.subarray(facet.index.byteEnd).toString().trim() === ''
  );
  const end = cardUrl && trailing ? trailing.index.byteStart : bytes.length;
  return bytes.subarray(0, end).toString().trim();
}

/** @param {any} embed @param {string} postUrl */
function linkFor(embed, postUrl) {
  switch (embed?.$type) {
    case 'app.bsky.embed.external#view': {
      const { uri, title } = embed.external;
      return { title: title || withoutProtocol(uri), url: uri };
    }
    case 'app.bsky.embed.images#view':
      return {
        title:
          embed.images.length > 1
            ? 'See the photos on Bluesky'
            : 'See the photo on Bluesky',
        url: postUrl,
      };
    case undefined:
      return undefined;
    // Quoted posts, videos and anything added later make no sense without it
    default:
      return { title: 'See the full post on Bluesky', url: postUrl };
  }
}

/**
 * Turns one entry of the author feed into a note, or null if it is not one
 * (someone else's post, or a reply).
 *
 * @param {any} item
 * @param {string} handle
 */
export function toNote({ post, reason, reply }, handle) {
  if (reason || reply || post.record.reply) return null;

  const id = post.uri.split('/').pop();
  const blueskyUrl = `https://bsky.app/profile/${handle}/post/${id}`;
  const link = linkFor(post.embed, blueskyUrl);

  return {
    id,
    date: post.record.createdAt,
    text: textWithoutCardUrl(post.record, post.embed?.external?.uri),
    link,
    blueskyUrl,
  };
}

/**
 * Loads an account's own posts at build time. A failed request fails the build
 * on purpose: the previous deployment stays up instead of losing its notes.
 *
 * @param {{ handle: string, since: string }} options
 * @returns {() => Promise<any[]>}
 */
export function blueskyLoader({ handle, since }) {
  return async () => {
    const notes = [];
    let cursor;

    do {
      const params = new URLSearchParams({
        actor: handle,
        filter: 'posts_no_replies',
        limit: '100',
        ...(cursor && { cursor }),
      });
      const response = await fetch(`${API}?${params}`, {
        signal: AbortSignal.timeout(15_000),
      });
      if (!response.ok) {
        throw new Error(
          `Bluesky returned ${response.status} for ${handle}'s posts.`
        );
      }
      const page = await response.json();

      const pageNotes = page.feed
        .map((/** @type {any} */ item) => toNote(item, handle))
        .filter(Boolean);
      const recent = pageNotes.filter(
        (/** @type {any} */ note) => new Date(note.date) >= new Date(since)
      );
      notes.push(...recent);

      // Newest first, so an older post means the rest are older still
      cursor = recent.length < pageNotes.length ? undefined : page.cursor;
    } while (cursor);

    return notes;
  };
}
