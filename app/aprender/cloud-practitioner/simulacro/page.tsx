import LearnPageLayout from "@/components/learn/LearnPageLayout";
import ExamSimulator from "@/components/learn/ExamSimulator";
import LearnBreadcrumb from "@/components/learn/LearnUi";
import { courseRepository } from "@/lib/learn/course-repository";

export default function SimulacroPage() {
  const course = courseRepository.getCourseMeta();
  const exam = courseRepository.getExamConfig();

  return (
    <LearnPageLayout maxWidth="4xl">
      <LearnBreadcrumb
        items={[
          { label: "Aprender", href: "/aprender" },
          { label: course.title, href: "/aprender/cloud-practitioner" },
          { label: "Simulacro" },
        ]}
      />

      <ExamSimulator config={exam} />
    </LearnPageLayout>
  );
}
