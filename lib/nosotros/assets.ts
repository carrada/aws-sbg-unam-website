/**
 * Rutas publicas de imagenes para paginas Nosotros y secciones relacionadas.
 * Fuente unica de verdad para galerias (evita duplicar URLs en componentes).
 *
 * @see docs/MANUAL.md#libnosotrosassetsts
 */
export const SUMMIT_PHOTOS_BASE =
  "/mx-central-unam-ipn-1%20_%20AWS%20Summit%20M%C3%A9xico%202026";

export const SERVERLESS_BASE = "/serverless%21";

export const POSTERS_BASE = "/posters-summit";

export const SUMMIT_POSTERS = [
  `${POSTERS_BASE}/1.png`,
  `${POSTERS_BASE}/2.png`,
] as const;

export const SUMMIT_GALLERY = [
  `${SUMMIT_PHOTOS_BASE}/IMG-20260817-WA0062.jpg`,
  `${SUMMIT_PHOTOS_BASE}/IMG-20260814-WA0060.jpg`,
  `${SUMMIT_PHOTOS_BASE}/IMG_20260812_122039.jpg`,
  `${SUMMIT_PHOTOS_BASE}/774469166_18454899655142358_4702247850614479729_n.jpg`,
  `${SUMMIT_PHOTOS_BASE}/IMG-20260817-WA0061.jpg`,
  `${SUMMIT_PHOTOS_BASE}/20260812_145335.jpg`,
  `${SUMMIT_PHOTOS_BASE}/IMG-20260814-WA0064.jpg`,
  `${SUMMIT_PHOTOS_BASE}/IMG_20260812_122939.jpg`,
  `${SUMMIT_PHOTOS_BASE}/20260812_181858.jpg`,
  `${SUMMIT_PHOTOS_BASE}/IMG-20260817-WA0058.jpg`,
  `${SUMMIT_PHOTOS_BASE}/IMG-20260817-WA0063.jpg`,
  `${SUMMIT_PHOTOS_BASE}/IMG_20260812_143054.jpg`,
] as const;

/** Subconjunto usado en la galeria compacta de la home. */
export const SUMMIT_GALLERY_HOME = SUMMIT_GALLERY.slice(0, 10);

export const SERVERLESS_GALLERY = [
  `${SERVERLESS_BASE}/20250815_164023.jpg`,
  `${SERVERLESS_BASE}/20250815_164109.jpg`,
  `${SERVERLESS_BASE}/20250815_165527.jpg`,
  `${SERVERLESS_BASE}/20250815_173912.jpg`,
  `${SERVERLESS_BASE}/20250815_174758.jpg`,
  `${SERVERLESS_BASE}/20250815_180207.jpg`,
  `${SERVERLESS_BASE}/IMG-20250815-WA0048.jpg`,
] as const;
