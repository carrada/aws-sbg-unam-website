"use client";

import { useEffect, useState } from "react";
import type { ExamConfig } from "@/lib/learn/types";
import { cn } from "@/lib/utils";
import {
  hoverBlueSolid,
  hoverOrangeSolid,
  learnPanel,
  solidBox,
  textBody,
  textMuted,
} from "@/lib/ui/styles";
import { QuizResultPanel } from "./QuizUi";

interface ExamSimulatorProps {
  config: ExamConfig;
}

export default function ExamSimulator({ config }: ExamSimulatorProps) {
  const [started, setStarted] = useState(false);
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(config.durationMin * 60);

  useEffect(() => {
    if (!started || submitted) return;
    const id = window.setInterval(() => {
      setSecondsLeft((s) => {
        if (s <= 1) {
          window.clearInterval(id);
          setSubmitted(true);
          return 0;
        }
        return s - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [started, submitted]);

  const mins = Math.floor(secondsLeft / 60);
  const secs = secondsLeft % 60;

  const score = config.questions.reduce((acc, q) => {
    return acc + (answers[q.id] === q.correctOptionId ? 1 : 0);
  }, 0);
  const scorePct = Math.round((score / config.questions.length) * 100);
  const passed = scorePct >= config.passingScore;

  if (!started) {
    return (
      <div className={`${learnPanel} border-[#ff9900] p-8 md:p-10`}>
        <h2 className="font-display text-2xl font-extrabold text-white">
          {config.title}
        </h2>
        <ul className={cn("mt-6 space-y-2 text-sm", textBody)}>
          <li>{config.questionCount} preguntas de muestra (demo UI)</li>
          <li>Tiempo: {config.durationMin} minutos</li>
          <li>Puntaje mínimo: {config.passingScore}%</li>
        </ul>
        <button
          type="button"
          onClick={() => setStarted(true)}
          className={cn(
            "mt-8 rounded-xl bg-[#ff9900] px-6 py-3 text-sm font-semibold text-[#232f3e] transition",
            hoverOrangeSolid,
          )}
        >
          Iniciar simulacro
        </button>
      </div>
    );
  }

  if (submitted) {
    return (
      <QuizResultPanel
        score={scorePct}
        passed={passed}
        passingScore={config.passingScore}
        borderColor="#42b4ff"
        subtitle={
          passed
            ? `${score} de ${config.questions.length} correctas. Vas bien encaminado para el CLF-C02.`
            : `${score} de ${config.questions.length} correctas. Refuerza los dominios con menor puntaje.`
        }
      />
    );
  }

  const q = config.questions[current];

  return (
    <div className="space-y-6">
      <div className={`${solidBox} flex flex-wrap items-center justify-between gap-3 px-4 py-3 text-sm`}>
        <span className={textBody}>
          Pregunta {current + 1}/{config.questions.length}
        </span>
        <span className="rounded-full bg-[#ad5cff] px-3 py-1 text-[#232f3e]">
          {q.domain}
        </span>
        <span className="font-mono text-[#ff9900]">
          {mins}:{secs.toString().padStart(2, "0")}
        </span>
      </div>

      <h2 className="font-display text-xl font-extrabold text-white">{q.question}</h2>

      <ul className="space-y-3">
        {q.options.map((opt) => (
          <li key={opt.id}>
            <button
              type="button"
              onClick={() => setAnswers((a) => ({ ...a, [q.id]: opt.id }))}
              className={cn(
                "w-full rounded-xl border-2 px-4 py-3 text-left text-sm transition",
                answers[q.id] === opt.id
                  ? "border-[#42b4ff] bg-[#42b4ff] text-[#232f3e]"
                  : "border-2 border-[#42b4ff] bg-[#232f3e] text-white hover:border-[#42b4ff] hover:bg-[#42b4ff] hover:text-[#232f3e]"
              )}
            >
              {opt.label}
            </button>
          </li>
        ))}
      </ul>

      <div className="flex flex-wrap gap-3">
        {current > 0 && (
          <button
            type="button"
            onClick={() => setCurrent((c) => c - 1)}
            className="rounded-xl border-2 border-[#42b4ff] bg-[#232f3e] px-5 py-2.5 text-sm text-[#42b4ff] transition hover:bg-[#42b4ff] hover:text-[#232f3e]"
          >
            Anterior
          </button>
        )}
        {current < config.questions.length - 1 ? (
          <button
            type="button"
            onClick={() => setCurrent((c) => c + 1)}
            className={cn(
              "rounded-xl bg-[#42b4ff] px-5 py-2.5 text-sm font-semibold text-[#232f3e] transition",
              hoverBlueSolid,
            )}
          >
            Siguiente
          </button>
        ) : (
          <button
            type="button"
            onClick={() => setSubmitted(true)}
            className={cn(
              "rounded-xl bg-[#ff9900] px-5 py-2.5 text-sm font-semibold text-[#232f3e] transition",
              hoverOrangeSolid,
            )}
          >
            Enviar examen
          </button>
        )}
      </div>
    </div>
  );
}
