/**
 * Abstraccion de acceso a datos del curso CLF (Dependency Inversion).
 * Sustituir `mockCourseRepository` por una implementacion API sin tocar paginas.
 *
 * @see docs/MANUAL.md#liblearncourse-repositoryts
 * @see docs/SOLID.md
 */
import type {
  CourseMeta,
  CourseModule,
  ExamConfig,
  LessonDetail,
  LessonSummary,
} from "./types";
import {
  CLF_COURSE,
  CLF_EXAM,
  CLF_MODULES,
  getAdjacentLessons as getAdjacentLessonsMock,
  getLesson as getLessonMock,
  getMockProgressTotal as getMockProgressTotalMock,
  getModule as getModuleMock,
} from "./mock-course";

/** Contrato que debe cumplir cualquier fuente de datos del curso. */
export interface CourseRepository {
  getCourseMeta(): CourseMeta;
  getModules(): CourseModule[];
  getModule(slug: string): CourseModule | undefined;
  getLesson(moduleSlug: string, lessonSlug: string): LessonDetail | undefined;
  getAdjacentLessons(
    moduleSlug: string,
    lessonSlug: string,
  ): { prev: LessonSummary | null; next: LessonSummary | null };
  getExamConfig(): ExamConfig;
  getProgressTotal(): number;
}

/** Implementacion mock para desarrollo y demo UI. */
export const mockCourseRepository: CourseRepository = {
  getCourseMeta: () => CLF_COURSE,
  getModules: () => CLF_MODULES,
  getModule: getModuleMock,
  getLesson: getLessonMock,
  getAdjacentLessons: getAdjacentLessonsMock,
  getExamConfig: () => CLF_EXAM,
  getProgressTotal: getMockProgressTotalMock,
};

/** Punto de entrada unico para paginas y componentes server. */
export const courseRepository: CourseRepository = mockCourseRepository;
