"use client";

import { useState } from "react";
import type { QuizLessonContent } from "@/lib/learn/types";
import { cn } from "@/lib/utils";
import { hoverBlueSolid, learnPanel, textBody, textMuted } from "@/lib/ui/styles";
import { QuizOptionButton, QuizResultPanel } from "./QuizUi";

interface QuizLessonProps {
  content: QuizLessonContent;
  onComplete?: (score: number, passed: boolean) => void;
}

export default function QuizLesson({ content, onComplete }: QuizLessonProps) {
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [revealed, setRevealed] = useState(false);
  const [correctCount, setCorrectCount] = useState(0);
  const [finished, setFinished] = useState(false);
  const [finalScore, setFinalScore] = useState(0);

  const question = content.questions[current];
  const isCorrect = selected === question.correctOptionId;

  const handleCheck = () => {
    if (!selected || revealed) return;
    if (selected === question.correctOptionId) {
      setCorrectCount((c) => c + 1);
    }
    setRevealed(true);
  };

  const finishQuiz = () => {
    const score = Math.round((correctCount / content.questions.length) * 100);
    setFinalScore(score);
    setFinished(true);
    onComplete?.(score, score >= content.passingScore);
  };

  const handlePrimary = () => {
    if (finished) return;
    if (!revealed) {
      handleCheck();
      return;
    }
    if (current < content.questions.length - 1) {
      setCurrent((c) => c + 1);
      setSelected(null);
      setRevealed(false);
    } else {
      finishQuiz();
    }
  };

  if (finished) {
    const passed = finalScore >= content.passingScore;
    return (
      <QuizResultPanel
        score={finalScore}
        passed={passed}
        passingScore={content.passingScore}
        subtitle={
          passed
            ? "Aprobaste. Sigue con la siguiente leccion."
            : `Necesitas ${content.passingScore}% para aprobar. Repasa e intenta de nuevo.`
        }
      />
    );
  }

  return (
    <div className="space-y-6">
      <div className={cn("flex items-center justify-between text-sm", textMuted)}>
        <span>
          Pregunta {current + 1} de {content.questions.length}
        </span>
        <span>Aprobar: {content.passingScore}%</span>
      </div>

      <h2 className="font-display text-xl font-extrabold leading-snug text-white md:text-2xl">
        {question.question}
      </h2>

      <ul className="space-y-3">
        {question.options.map((opt) => (
          <li key={opt.id}>
            <QuizOptionButton
              option={opt}
              selected={selected === opt.id}
              revealed={revealed}
              isCorrect={opt.id === question.correctOptionId}
              isSelectedWrong={opt.id === selected && !isCorrect}
              onSelect={setSelected}
            />
          </li>
        ))}
      </ul>

      {revealed && (
        <div className={cn(`${learnPanel} border-[#42b4ff] p-4 text-sm`, textBody)}>
          <strong className="text-[#42b4ff]">
            {isCorrect ? "Correcto" : "Incorrecto"} —
          </strong>{" "}
          {question.explanation}
        </div>
      )}

      <button
        type="button"
        onClick={handlePrimary}
        disabled={!selected}
        className={cn(
          "rounded-xl bg-[#42b4ff] px-6 py-3 text-sm font-semibold text-[#232f3e] transition disabled:cursor-not-allowed disabled:border-2 disabled:border-[#97a6b5] disabled:bg-[#232f3e] disabled:text-[#8494a3]",
          hoverBlueSolid,
        )}
      >
        {!revealed
          ? "Comprobar"
          : current < content.questions.length - 1
            ? "Siguiente"
            : "Ver resultado"}
      </button>
    </div>
  );
}
