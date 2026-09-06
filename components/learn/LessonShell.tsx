"use client";

import Link from "next/link";
import type { LessonSummary } from "@/lib/learn/types";
import { cn } from "@/lib/utils";
import { LessonTypeBadge } from "./LearnUi";
import { hoverBlueSolid, hoverGreenSolid, learnPanel, textMuted } from "@/lib/learn/styles";

interface LessonShellProps {
  moduleSlug: string;
  moduleTitle: string;
  accentColor: string;
  lesson: LessonSummary;
  children: React.ReactNode;
  prev: LessonSummary | null;
  next: LessonSummary | null;
}

export default function LessonShell({
  moduleSlug,
  moduleTitle,
  accentColor,
  lesson,
  children,
  prev,
  next,
}: LessonShellProps) {
  const base = `/aprender/cloud-practitioner/${moduleSlug}`;

  return (
    <div className="space-y-8">
      <header
        className={cn(learnPanel, "p-6 md:p-8")}
        style={{ borderColor: accentColor }}
      >
        <p className="text-xs uppercase tracking-wider" style={{ color: accentColor }}>
          {moduleTitle}
        </p>
        <div className="mt-3 flex flex-wrap items-center gap-3">
          <h1 className="font-display text-2xl font-extrabold text-white md:text-3xl">
            {lesson.title}
          </h1>
          <LessonTypeBadge type={lesson.type} />
          <span className={cn("text-sm", textMuted)}>{lesson.durationMin} min</span>
        </div>
      </header>

      <div>{children}</div>

      <footer className="flex flex-col gap-3 border-t-2 border-[#232f3e] pt-6 sm:flex-row sm:justify-between">
        {prev ? (
          <Link
            href={`${base}/${prev.slug}`}
            className="rounded-xl border-2 border-[#42b4ff] bg-[#232f3e] px-4 py-3 text-sm text-[#42b4ff] transition hover:bg-[#42b4ff] hover:text-[#232f3e]"
          >
            ← {prev.title}
          </Link>
        ) : (
          <span />
        )}
        {next ? (
          <Link
            href={`${base}/${next.slug}`}
            className={cn(
              "rounded-xl bg-[#42b4ff] px-4 py-3 text-sm font-semibold text-[#232f3e] transition sm:text-right",
              hoverBlueSolid,
            )}
          >
            Siguiente: {next.title} →
          </Link>
        ) : (
          <Link
            href={`/aprender/cloud-practitioner/${moduleSlug}`}
            className={cn(
              "rounded-xl bg-[#03e582] px-4 py-3 text-sm font-semibold text-[#232f3e] transition",
              hoverGreenSolid,
            )}
          >
            Volver al módulo
          </Link>
        )}
      </footer>
    </div>
  );
}
