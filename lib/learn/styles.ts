/**
 * Re-export de tokens de estilo desde la capa UI compartida.
 * Mantener este archivo evita romper imports legacy de `@/lib/learn/styles`.
 *
 * @deprecated Preferir importar desde `@/lib/ui/styles`.
 * @see docs/MANUAL.md#liblearnstylests
 */
export {
  hoverBlueSolid,
  hoverGreenSolid,
  hoverOrangeSolid,
  hoverPinkSolid,
  learnCardSolid,
  learnHeading,
  learnPanel,
  solidBox,
  textBody,
  textMuted,
  textOnAccent,
  textOnAccentMuted,
  textSoft,
} from "@/lib/ui/styles";
