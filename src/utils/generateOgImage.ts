import { SITE } from '@config';
import { Resvg } from '@resvg/resvg-js';
import { loadMerriweatherFonts, renderOgImageSvg } from './og-image.mjs';

const fonts = await loadMerriweatherFonts();

export default async function generateOgImage(text: string) {
  const svg = await renderOgImageSvg({ text, site: SITE, fonts });

  return new Uint8Array(new Resvg(svg).render().asPng());
}
