"use client";

import { useState } from "react";
import type { LabLessonContent } from "@/lib/learn/types";
import { cn } from "@/lib/utils";
import { learnPanel, textBody, textMuted } from "@/lib/learn/styles";

interface LabLessonProps {
  content: LabLessonContent;
}

export default function LabLesson({ content }: LabLessonProps) {
  const [done, setDone] = useState<Record<string, boolean>>({});

  const completed = Object.values(done).filter(Boolean).length;

  return (
    <div className="space-y-8">
      <div className={`${learnPanel} border-[#42b4ff] p-5`}>
        <h3 className="text-sm font-semibold uppercase tracking-wider text-[#42b4ff]">
          Prerrequisitos
        </h3>
        <ul className={cn("mt-3 space-y-1 text-sm", textBody)}>
          {content.prerequisites.map((p) => (
            <li key={p} className="flex gap-2">
              <span className="text-[#42b4ff]">•</span>
              {p}
            </li>
          ))}
        </ul>
      </div>

      <ol className="space-y-4">
        {content.steps.map((step, index) => {
          const checked = !!done[step.id];
          return (
            <li
              key={step.id}
              className={cn(
                learnPanel,
                "p-5 transition",
                checked ? "border-[#03e582]" : "border-[#42b4ff]",
              )}
            >
              <div className="flex gap-4">
                <button
                  type="button"
                  onClick={() =>
                    setDone((prev) => ({ ...prev, [step.id]: !prev[step.id] }))
                  }
                  className={cn(
                    "mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md border-2 text-xs font-bold",
                    checked
                      ? "border-[#03e582] bg-[#03e582] text-[#232f3e]"
                      : "border-[#42b4ff] bg-[#232f3e] text-[#42b4ff]"
                  )}
                  aria-pressed={checked}
                >
                  {checked ? "✓" : index + 1}
                </button>
                <div>
                  <h4 className="font-semibold text-white">{step.title}</h4>
                  <p className={cn("mt-2 text-sm leading-relaxed", textBody)}>
                    {step.description}
                  </p>
                  {step.tip && (
                    <p className="mt-3 rounded-lg border-2 border-[#ff9900] bg-[#ff9900] px-3 py-2 text-xs text-[#232f3e]">
                      Tip CLF: {step.tip}
                    </p>
                  )}
                </div>
              </div>
            </li>
          );
        })}
      </ol>

      <p className={cn("text-sm", textMuted)}>
        Progreso del lab: {completed}/{content.steps.length} pasos marcados
      </p>
    </div>
  );
}
