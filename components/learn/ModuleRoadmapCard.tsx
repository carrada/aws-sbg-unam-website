"use client";

import Link from "next/link";
import type { CourseModule } from "@/lib/learn/types";
import { cn } from "@/lib/utils";
import { LearnProgressBar } from "./LearnUi";
import { learnPanel, textBody } from "@/lib/learn/styles";

interface ModuleRoadmapCardProps {
  module: CourseModule;
  completedLessons?: number;
  basePath?: string;
}

export default function ModuleRoadmapCard({
  module,
  completedLessons = 0,
  basePath = "/aprender/cloud-practitioner",
}: ModuleRoadmapCardProps) {
  const isAvailable = module.status === "available";
  const totalLessons = module.lessons.length;

  const inner = (
    <article
      className={cn(
        learnPanel,
        "relative overflow-hidden p-6 transition",
        isAvailable ? "hover:border-[#42b4ff]" : "cursor-not-allowed border-[#97a6b5] bg-[#232f3e]",
      )}
      style={
        isAvailable
          ? { borderColor: module.accentColor }
          : undefined
      }
    >
      <div
        className="absolute inset-x-0 top-0 h-1"
        style={{ backgroundColor: module.accentColor }}
      />
      <div className="flex items-start justify-between gap-3">
        <div>
          <p
            className="text-xs font-medium uppercase tracking-wider"
            style={{ color: isAvailable ? module.accentColor : "#8494a3" }}
          >
            {module.domain} · {module.examWeight}
          </p>
          <h3 className={cn("font-display mt-2 text-xl font-extrabold", isAvailable ? "text-white" : "text-[#8494a3]")}>
            {module.title}
          </h3>
        </div>
        {!isAvailable && (
          <span className="shrink-0 rounded-full bg-[#ff57ea] px-2 py-1 text-[10px] font-semibold uppercase tracking-wide text-[#232f3e]">
            Próximamente
          </span>
        )}
      </div>
      <p className={cn("mt-3 text-sm leading-relaxed", isAvailable ? textBody : "text-[#8494a3]")}>
        {module.description}
      </p>
      <div className="mt-5">
        <LearnProgressBar
          value={completedLessons}
          max={totalLessons}
          accentColor={module.accentColor}
          label={`${totalLessons} lecciones`}
        />
      </div>
      {isAvailable && (
        <p
          className="mt-4 text-sm font-semibold group-hover:underline"
          style={{ color: module.accentColor }}
        >
          Ver módulo →
        </p>
      )}
    </article>
  );

  if (!isAvailable) return inner;

  return (
    <Link href={`${basePath}/${module.slug}`} className="group block">
      {inner}
    </Link>
  );
}
