import assert from 'node:assert/strict';
import { afterEach, describe, it, mock } from 'node:test';

import { blueskyLoader, toNote } from '../../src/loaders/bluesky.mjs';

const handle = 'hswolff.com';
const post = (text, { embed, facets, createdAt, id = 'abc' } = {}) => ({
  post: {
    uri: `at://did:plc:x/app.bsky.feed.post/${id}`,
    record: { text, facets, createdAt: createdAt ?? '2026-01-01T12:00:00Z' },
    embed,
  },
});
const external = (uri, title = 'A title') => ({
  $type: 'app.bsky.embed.external#view',
  external: { uri, title },
});
const linkFacet = (text, part, uri) => {
  const byteStart = Buffer.byteLength(text.slice(0, text.indexOf(part)));
  return {
    index: { byteStart, byteEnd: byteStart + Buffer.byteLength(part) },
    features: [{ uri }],
  };
};

describe('toNote', () => {
  it('drops the shortened URL when the link card shows it', () => {
    const uri = 'https://example.com/a-long-article';
    // Multi-byte characters shift byte offsets away from string indexes
    const text = '“Great” read 👍 example.com/a-long...';
    const note = toNote(
      post(text, {
        embed: external(uri),
        facets: [linkFacet(text, 'example.com/a-long...', uri)],
      }),
      handle
    );
    assert.equal(note.text, '“Great” read 👍');
    assert.deepEqual(note.link, { title: 'A title', url: uri });
    assert.equal(
      note.blueskyUrl,
      'https://bsky.app/profile/hswolff.com/post/abc'
    );
  });

  it('keeps a URL that is part of the sentence', () => {
    const uri = 'https://example.com/';
    const text = 'Try example.com today';
    const facets = [linkFacet(text, 'example.com', uri)];
    const note = toNote(post(text, { embed: external(uri), facets }), handle);
    assert.equal(note.text, text);
  });

  it('names untitled links after their address', () => {
    const embed = external('https://www.example.com/', '');
    assert.equal(
      toNote(post('hi', { embed }), handle).link.title,
      'example.com'
    );
  });

  it('links photos and quotes back to Bluesky', () => {
    const images = { $type: 'app.bsky.embed.images#view', images: [{}] };
    const quote = { $type: 'app.bsky.embed.record#view' };
    for (const embed of [images, quote]) {
      const note = toNote(post('look', { embed }), handle);
      assert.equal(note.link.url, note.blueskyUrl);
    }
    assert.equal(toNote(post('plain'), handle).link, undefined);
  });

  it('skips reposts and replies', () => {
    assert.equal(toNote({ ...post('x'), reason: {} }, handle), null);
    assert.equal(toNote({ ...post('x'), reply: {} }, handle), null);
  });
});

describe('blueskyLoader', () => {
  afterEach(() => mock.restoreAll());

  it('follows pages until it reaches posts older than the start date', async () => {
    const pages = [
      { feed: [post('new', { id: 'a' })], cursor: 'next' },
      {
        feed: [
          post('newish', { id: 'b' }),
          post('old', { id: 'c', createdAt: '2023-04-26T00:00:00Z' }),
        ],
        cursor: 'more',
      },
    ];
    const fetchMock = mock.method(globalThis, 'fetch', async () =>
      Response.json(pages.shift())
    );
    const notes = await blueskyLoader({ handle, since: '2025-01-01' })();
    assert.deepEqual(
      notes.map(note => note.id),
      ['a', 'b']
    );
    assert.equal(fetchMock.mock.callCount(), 2);
  });

  it('fails rather than publishing without notes', async () => {
    mock.method(
      globalThis,
      'fetch',
      async () => new Response('', { status: 503 })
    );
    await assert.rejects(
      blueskyLoader({ handle, since: '2025-01-01' })(),
      /Bluesky returned 503/
    );
  });
});
