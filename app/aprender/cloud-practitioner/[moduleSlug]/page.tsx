import Link from "next/link";
import { notFound } from "next/navigation";
import LearnPageLayout from "@/components/learn/LearnPageLayout";
import LearnBreadcrumb, {
  LearnProgressBar,
  LessonTypeBadge,
} from "@/components/learn/LearnUi";
import { courseRepository } from "@/lib/learn/course-repository";
import { learnHeading, learnPanel, textBody, textMuted } from "@/lib/learn/styles";
import { cn } from "@/lib/utils";

interface ModulePageProps {
  params: Promise<{ moduleSlug: string }>;
}

export default async function ModulePage({ params }: ModulePageProps) {
  const { moduleSlug } = await params;
  const course = courseRepository.getCourseMeta();
  const mod = courseRepository.getModule(moduleSlug);

  if (!mod || mod.status !== "available") notFound();

  const base = `/aprender/cloud-practitioner/${moduleSlug}`;

  return (
    <LearnPageLayout>
      <LearnBreadcrumb
        items={[
          { label: "Aprender", href: "/aprender" },
          { label: course.title, href: "/aprender/cloud-practitioner" },
          { label: mod.title },
        ]}
      />

      <header
        className={`${learnPanel} p-6 md:p-8`}
        style={{ borderColor: mod.accentColor }}
      >
        <p
          className="text-xs uppercase tracking-wider"
          style={{ color: mod.accentColor }}
        >
          {mod.domain} · {mod.examWeight}
        </p>
        <h1 className={`${learnHeading} mt-2 text-3xl`}>{mod.title}</h1>
        <p className={cn("mt-3", textBody)}>{mod.description}</p>
        <div className="mt-6">
          <LearnProgressBar
            value={0}
            max={mod.lessons.length}
            accentColor={mod.accentColor}
            label="Progreso del módulo (mock)"
          />
        </div>
      </header>

      <ol className="mt-8 space-y-3">
        {mod.lessons.map((lesson, index) => (
          <li key={lesson.slug}>
            <Link
              href={`${base}/${lesson.slug}`}
              className={cn(learnPanel, "flex items-center gap-4 p-4 transition hover:border-[#42b4ff]")}
              style={{ borderColor: mod.accentColor }}
            >
              <span
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-sm font-bold text-[#232f3e]"
                style={{ backgroundColor: mod.accentColor }}
              >
                {index + 1}
              </span>
              <div className="min-w-0 flex-1">
                <p className="font-semibold text-white">{lesson.title}</p>
                <div className="mt-1 flex flex-wrap items-center gap-2">
                  <LessonTypeBadge type={lesson.type} />
                  <span className={cn("text-xs", textMuted)}>
                    {lesson.durationMin} min
                  </span>
                </div>
              </div>
              <span style={{ color: mod.accentColor }}>→</span>
            </Link>
          </li>
        ))}
      </ol>
    </LearnPageLayout>
  );
}
