/**
 * Registro de renderizadores por tipo de leccion (Open/Closed Principle).
 * Agregar un tipo nuevo: registrar aqui sin modificar la pagina de leccion.
 *
 * @see docs/MANUAL.md#liblearnlesson-registrytsx
 */
import type { ComponentType } from "react";
import FlashcardLesson from "@/components/learn/FlashcardLesson";
import LabLesson from "@/components/learn/LabLesson";
import QuizLesson from "@/components/learn/QuizLesson";
import ReadingLesson from "@/components/learn/ReadingLesson";
import type {
  FlashcardsLessonContent,
  LabLessonContent,
  LessonContent,
  QuizLessonContent,
  ReadingLessonContent,
} from "./types";

type LessonRendererProps<T extends LessonContent> = {
  content: T;
};

const READING_RENDERER: ComponentType<
  LessonRendererProps<ReadingLessonContent>
> = ReadingLesson;

const QUIZ_RENDERER: ComponentType<LessonRendererProps<QuizLessonContent>> =
  QuizLesson;

const LAB_RENDERER: ComponentType<LessonRendererProps<LabLessonContent>> =
  LabLesson;

const FLASHCARDS_RENDERER: ComponentType<
  LessonRendererProps<FlashcardsLessonContent>
> = FlashcardLesson;

/** Mapa extensible de tipo de leccion a componente React. */
export const lessonRenderers = {
  reading: READING_RENDERER,
  quiz: QUIZ_RENDERER,
  lab: LAB_RENDERER,
  flashcards: FLASHCARDS_RENDERER,
} as const;

/** Renderiza el componente de leccion segun el discriminador `content.type`. */
export function renderLessonContent(content: LessonContent) {
  switch (content.type) {
    case "reading":
      return <READING_RENDERER content={content} />;
    case "quiz":
      return <QUIZ_RENDERER content={content} />;
    case "lab":
      return <LAB_RENDERER content={content} />;
    case "flashcards":
      return <FLASHCARDS_RENDERER content={content} />;
    default: {
      const _exhaustive: never = content;
      return _exhaustive;
    }
  }
}
