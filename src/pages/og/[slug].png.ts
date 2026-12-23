import { getCollection } from 'astro:content';
import type { APIRoute, GetStaticPaths } from 'astro';
import generateOgImage from '@utils/generateOgImage';
import slugify from '@utils/slugify';

export const getStaticPaths = (async () => {
  const posts = await getCollection('blog', ({ data }) => !data.draft);

  return posts
    .filter(({ data }) => !data.ogImage)
    .map(({ data }) => ({
      params: { slug: slugify(data) },
      props: { title: data.title },
    }));
}) satisfies GetStaticPaths;

export const GET: APIRoute<{ title: string }> = async ({ props }) => {
  const png = await generateOgImage(props.title);

  return new Response(png, { headers: { 'Content-Type': 'image/png' } });
};
