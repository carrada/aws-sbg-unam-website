/**
 * Tokens de estilo compartidos del sitio (colores solidos, sin degradados).
 * Usado por Aprender, Nosotros y componentes de pagina interna.
 *
 * @see docs/MANUAL.md#libuistylests
 */

/** Texto y hovers solidos — sin opacidades ni degradados */
export const textBody = "text-[#d1d5db]";
export const textMuted = "text-[#97a6b5]";
export const textSoft = "text-[#b8c4ce]";
export const textOnAccent = "text-[#232f3e]";
export const textOnAccentMuted = "text-[#151d25]";

export const hoverBlueSolid = "hover:bg-[#6bc4ff]";
export const hoverOrangeSolid = "hover:bg-[#ffb84d]";
export const hoverGreenSolid = "hover:bg-[#00f592]";
export const hoverPinkSolid = "hover:bg-[#ff7ef0]";

/** Caja solida visible sobre fondo #151d25 */
export const solidBox =
  "rounded-xl border-2 border-[#42b4ff] bg-[#232f3e]";

/** Paneles — borde de color visible */
export const learnPanel = "rounded-2xl border-2 border-[#42b4ff] bg-[#232f3e]";

export const learnCardSolid = {
  orange: "rounded-2xl border-2 border-[#ff9900] bg-[#ff9900]",
  blue: "rounded-2xl border-2 border-[#42b4ff] bg-[#42b4ff]",
  green: "rounded-2xl border-2 border-[#03e582] bg-[#03e582]",
  pink: "rounded-2xl border-2 border-[#ff57ea] bg-[#ff57ea]",
  purple: "rounded-2xl border-2 border-[#ad5cff] bg-[#ad5cff]",
  dark: "rounded-2xl border-2 border-[#42b4ff] bg-[#232f3e]",
} as const;

export const learnHeading =
  "font-display font-extrabold tracking-tight text-white";
