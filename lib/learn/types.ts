/** Contrato de datos del modulo Aprender — compatible con respuestas de API. */

export type LessonType = "reading" | "quiz" | "lab" | "flashcards";

export type ModuleStatus = "available" | "coming_soon";

export interface CourseMeta {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  certification: string;
  totalModules: number;
  estimatedHours: number;
}

export interface LessonSummary {
  slug: string;
  title: string;
  type: LessonType;
  durationMin: number;
  order: number;
}

export interface CourseModule {
  id: string;
  slug: string;
  title: string;
  description: string;
  domain: string;
  examWeight: string;
  accentColor: string;
  status: ModuleStatus;
  lessons: LessonSummary[];
}

export interface ReadingBlock {
  type: "heading" | "paragraph" | "list" | "callout";
  content: string;
  items?: string[];
}

export interface ReadingLessonContent {
  type: "reading";
  keyTakeaways: string[];
  blocks: ReadingBlock[];
}

export interface QuizOption {
  id: string;
  label: string;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: QuizOption[];
  correctOptionId: string;
  explanation: string;
}

export interface QuizLessonContent {
  type: "quiz";
  passingScore: number;
  questions: QuizQuestion[];
}

export interface LabStep {
  id: string;
  title: string;
  description: string;
  tip?: string;
}

export interface LabLessonContent {
  type: "lab";
  prerequisites: string[];
  steps: LabStep[];
}

export interface Flashcard {
  id: string;
  front: string;
  back: string;
}

export interface FlashcardsLessonContent {
  type: "flashcards";
  cards: Flashcard[];
}

export type LessonContent =
  | ReadingLessonContent
  | QuizLessonContent
  | LabLessonContent
  | FlashcardsLessonContent;

export interface LessonDetail extends LessonSummary {
  moduleSlug: string;
  moduleTitle: string;
  content: LessonContent;
}

export interface ExamQuestion extends QuizQuestion {
  domain: string;
}

export interface ExamConfig {
  title: string;
  durationMin: number;
  questionCount: number;
  passingScore: number;
  questions: ExamQuestion[];
}
