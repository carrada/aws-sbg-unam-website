/**
 * Componentes UI reutilizables para quizzes y simulacros (DRY / Single Responsibility).
 *
 * @see docs/MANUAL.md#componentslearnquizuitsx
 */
"use client";

import { cn } from "@/lib/utils";
import { learnPanel, textBody } from "@/lib/ui/styles";
import type { QuizOption } from "@/lib/learn/types";

interface QuizOptionButtonProps {
  option: QuizOption;
  selected: boolean;
  revealed: boolean;
  isCorrect: boolean;
  isSelectedWrong: boolean;
  disabled?: boolean;
  onSelect: (optionId: string) => void;
}

/** Boton de opcion con estados solidos de la paleta del sitio. */
export function QuizOptionButton({
  option,
  selected,
  revealed,
  isCorrect,
  isSelectedWrong,
  disabled,
  onSelect,
}: QuizOptionButtonProps) {
  let stateClass =
    "border-2 border-[#42b4ff] bg-[#232f3e] text-white hover:bg-[#42b4ff] hover:text-[#232f3e]";

  if (revealed && isCorrect) {
    stateClass = "border-2 border-[#03e582] bg-[#03e582] text-[#232f3e]";
  } else if (revealed && isSelectedWrong) {
    stateClass = "border-2 border-[#ff57ea] bg-[#ff57ea] text-[#232f3e]";
  } else if (selected) {
    stateClass = "border-2 border-[#42b4ff] bg-[#42b4ff] text-[#232f3e]";
  }

  return (
    <button
      type="button"
      disabled={disabled || revealed}
      onClick={() => onSelect(option.id)}
      className={cn(
        "w-full rounded-xl px-4 py-3 text-left text-sm transition md:text-base",
        stateClass,
      )}
    >
      {option.label}
    </button>
  );
}

interface QuizResultPanelProps {
  score: number;
  passed: boolean;
  passingScore: number;
  subtitle?: string;
  borderColor?: string;
}

/** Panel de resultado con puntaje y mensaje. */
export function QuizResultPanel({
  score,
  passed,
  passingScore,
  subtitle,
  borderColor = "#42b4ff",
}: QuizResultPanelProps) {
  return (
    <div
      className={`${learnPanel} p-8 text-center`}
      style={{ borderColor }}
    >
      <p className="text-sm uppercase tracking-wider" style={{ color: borderColor }}>
        Resultado
      </p>
      <p
        className={cn(
          "mt-2 text-5xl font-bold",
          passed ? "text-[#03e582]" : "text-[#ff57ea]",
        )}
      >
        {score}%
      </p>
      <p className={cn("mt-3", textBody)}>
        {subtitle ??
          (passed
            ? "Aprobaste. Sigue con la siguiente leccion."
            : `Necesitas ${passingScore}% para aprobar. Repasa e intenta de nuevo.`)}
      </p>
    </div>
  );
}
