"use client";

import { useState } from "react";
import type { FlashcardsLessonContent } from "@/lib/learn/types";
import { cn } from "@/lib/utils";
import { hoverGreenSolid, hoverPinkSolid, textBody, textMuted } from "@/lib/learn/styles";

interface FlashcardLessonProps {
  content: FlashcardsLessonContent;
}

export default function FlashcardLesson({ content }: FlashcardLessonProps) {
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [known, setKnown] = useState(0);

  const card = content.cards[index];
  const isLast = index >= content.cards.length - 1;

  const next = (gotIt: boolean) => {
    if (gotIt) setKnown((k) => k + 1);
    setFlipped(false);
    if (!isLast) setIndex((i) => i + 1);
  };

  if (!card) return null;

  return (
    <div className="mx-auto max-w-lg space-y-6">
      <div className={cn("flex items-center justify-between text-sm", textMuted)}>
        <span>
          Tarjeta {index + 1} / {content.cards.length}
        </span>
        <span>Domino: {known}</span>
      </div>

      <button
        type="button"
        onClick={() => setFlipped((f) => !f)}
        className={cn(
          "relative min-h-[220px] w-full rounded-2xl border-2 p-8 text-left transition",
          flipped
            ? "border-[#ad5cff] bg-[#ad5cff] text-[#232f3e]"
            : "border-[#42b4ff] bg-[#42b4ff] text-[#232f3e]"
        )}
      >
        <p className="text-xs uppercase tracking-wider text-[#151d25]">
          {flipped ? "Respuesta" : "Concepto"}
        </p>
        <p className="mt-4 text-xl font-semibold leading-snug">
          {flipped ? card.back : card.front}
        </p>
        <p className="absolute bottom-4 right-5 text-xs text-[#151d25]">
          Toca para voltear
        </p>
      </button>

      {flipped && (
        <div className="flex gap-3">
          <button
            type="button"
            onClick={() => next(false)}
            className={cn(
              "flex-1 rounded-xl border-2 border-[#ff57ea] bg-[#ff57ea] py-3 text-sm font-semibold text-[#232f3e] transition",
              hoverPinkSolid,
            )}
          >
            Repasar
          </button>
          <button
            type="button"
            onClick={() => next(true)}
            className={cn(
              "flex-1 rounded-xl bg-[#03e582] py-3 text-sm font-semibold text-[#232f3e] transition",
              hoverGreenSolid,
            )}
          >
            {isLast ? "Terminar" : "La sabía"}
          </button>
        </div>
      )}

      {isLast && flipped && (
        <p className={cn("text-center text-sm", textBody)}>
          Terminaste el mazo. Repasa las que marcaste como &quot;Repasar&quot;.
        </p>
      )}
    </div>
  );
}
