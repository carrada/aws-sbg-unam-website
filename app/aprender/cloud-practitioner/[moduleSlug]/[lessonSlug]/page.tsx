import { notFound } from "next/navigation";
import LearnPageLayout from "@/components/learn/LearnPageLayout";
import LessonShell from "@/components/learn/LessonShell";
import LearnBreadcrumb from "@/components/learn/LearnUi";
import { courseRepository } from "@/lib/learn/course-repository";
import { renderLessonContent } from "@/lib/learn/lesson-registry";

interface LessonPageProps {
  params: Promise<{ moduleSlug: string; lessonSlug: string }>;
}

export default async function LessonPage({ params }: LessonPageProps) {
  const { moduleSlug, lessonSlug } = await params;
  const course = courseRepository.getCourseMeta();
  const mod = courseRepository.getModule(moduleSlug);
  const lesson = courseRepository.getLesson(moduleSlug, lessonSlug);

  if (!mod || mod.status !== "available" || !lesson) notFound();

  const { prev, next } = courseRepository.getAdjacentLessons(
    moduleSlug,
    lessonSlug,
  );

  return (
    <LearnPageLayout maxWidth="4xl">
      <LearnBreadcrumb
        items={[
          { label: "Aprender", href: "/aprender" },
          { label: course.title, href: "/aprender/cloud-practitioner" },
          { label: mod.title, href: `/aprender/cloud-practitioner/${moduleSlug}` },
          { label: lesson.title },
        ]}
      />

      <LessonShell
        moduleSlug={moduleSlug}
        moduleTitle={mod.title}
        accentColor={mod.accentColor}
        lesson={lesson}
        prev={prev}
        next={next}
      >
        {renderLessonContent(lesson.content)}
      </LessonShell>
    </LearnPageLayout>
  );
}
