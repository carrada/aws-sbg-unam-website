import type { ReadingLessonContent } from "@/lib/learn/types";
import { learnPanel, textBody } from "@/lib/learn/styles";
import { cn } from "@/lib/utils";

interface ReadingLessonProps {
  content: ReadingLessonContent;
}

export default function ReadingLesson({ content }: ReadingLessonProps) {
  return (
    <div className="space-y-8">
      <article className="prose prose-invert max-w-none space-y-5">
        {content.blocks.map((block, i) => {
          if (block.type === "heading") {
            return (
              <h2
                key={i}
                className="font-display text-xl font-extrabold text-white md:text-2xl"
              >
                {block.content}
              </h2>
            );
          }
          if (block.type === "paragraph") {
            return (
              <p key={i} className={cn("leading-relaxed", textBody)}>
                {block.content}
              </p>
            );
          }
          if (block.type === "callout") {
            return (
              <div
                key={i}
                className="rounded-xl border-2 border-[#ff9900] bg-[#ff9900] p-4 text-sm text-[#232f3e]"
              >
                {block.content}
              </div>
            );
          }
          if (block.type === "list" && block.items) {
            return (
              <ul key={i} className={cn("list-disc space-y-2 pl-5", textBody)}>
                {block.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            );
          }
          return null;
        })}
      </article>

      <aside className={`${learnPanel} border-[#03e582] p-6`}>
        <h3 className="text-sm font-semibold uppercase tracking-wider text-[#03e582]">
          Key takeaways
        </h3>
        <ul className="mt-4 space-y-2">
          {content.keyTakeaways.map((item) => (
            <li key={item} className={cn("flex gap-2 text-sm", textBody)}>
              <span className="text-[#03e582]">✓</span>
              {item}
            </li>
          ))}
        </ul>
      </aside>
    </div>
  );
}
