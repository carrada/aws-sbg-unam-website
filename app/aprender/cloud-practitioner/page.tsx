"use client";

import Link from "next/link";
import LearnPageLayout from "@/components/learn/LearnPageLayout";
import ModuleRoadmapCard from "@/components/learn/ModuleRoadmapCard";
import LearnBreadcrumb, { LearnProgressBar } from "@/components/learn/LearnUi";
import { courseRepository } from "@/lib/learn/course-repository";
import { hoverOrangeSolid, learnHeading, learnPanel, solidBox, textBody, textMuted } from "@/lib/learn/styles";
import { cn } from "@/lib/utils";

/** Demo: progreso hardcodeado hasta que el backend conecte progreso real */
const DEMO_COMPLETED = 2;

export default function CloudPractitionerHubPage() {
  const course = courseRepository.getCourseMeta();
  const modules = courseRepository.getModules();

  return (
    <LearnPageLayout maxWidth="6xl">
      <LearnBreadcrumb
        items={[
          { label: "Aprender", href: "/aprender" },
          { label: course.title },
        ]}
      />

      <header className={`${learnPanel} border-[#42b4ff] p-8 md:p-10`}>
        <p className="text-sm font-medium uppercase tracking-[0.2em] text-[#42b4ff]">
          Certificacion · {course.certification}
        </p>
        <h1 className={`${learnHeading} mt-3 text-4xl md:text-5xl`}>
          {course.title}
        </h1>
        <p className={cn("mt-4 max-w-3xl text-lg", textBody)}>{course.subtitle}</p>

        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          <Stat label="Modulos" value={String(course.totalModules)} />
          <Stat label="Horas est." value={`~${course.estimatedHours}h`} />
          <Stat label="UI demo" value="Frontend" />
        </div>

        <div className="mt-8">
          <LearnProgressBar
            value={DEMO_COMPLETED}
            max={courseRepository.getProgressTotal()}
            label="Progreso global (mock)"
            accentColor="#42b4ff"
          />
        </div>

        <Link
          href="/aprender/cloud-practitioner/simulacro"
          className={cn(
            "mt-8 inline-flex rounded-xl bg-[#ff9900] px-5 py-3 text-sm font-semibold text-[#232f3e] transition",
            hoverOrangeSolid,
          )}
        >
          Simulacro de examen →
        </Link>
      </header>

      <section className="mt-10">
        <h2 className="font-display mb-6 text-xl font-extrabold text-white">
          Roadmap por dominio
        </h2>
        <div className="grid gap-5 md:grid-cols-2">
          {modules.map((mod) => (
            <ModuleRoadmapCard
              key={mod.id}
              module={mod}
              completedLessons={mod.status === "available" ? 1 : 0}
            />
          ))}
        </div>
      </section>

      <aside className={cn("mt-10 rounded-2xl border-2 border-dashed border-[#ad5cff] bg-[#232f3e] p-6 text-sm", textMuted)}>
        <strong className="text-[#ad5cff]">Nota para backend:</strong> los datos vienen
        de <code className="text-[#42b4ff]">lib/learn/mock-course.ts</code>. Reemplaza
        las funciones <code className="text-[#42b4ff]">getModule</code> /{" "}
        <code className="text-[#42b4ff]">getLesson</code> por llamadas API manteniendo
        los tipos en <code className="text-[#42b4ff]">lib/learn/types.ts</code>.
      </aside>
    </LearnPageLayout>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className={`${solidBox} px-4 py-3`}>
      <p className="text-xs uppercase tracking-wider text-[#42b4ff]">{label}</p>
      <p className="mt-1 text-lg font-semibold text-white">{value}</p>
    </div>
  );
}
