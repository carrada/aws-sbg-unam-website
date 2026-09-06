import Link from "next/link";
import { cn } from "@/lib/utils";
import { textMuted } from "@/lib/ui/styles";

interface LearnBreadcrumbProps {
  items: { label: string; href?: string }[];
}

export default function LearnBreadcrumb({ items }: LearnBreadcrumbProps) {
  return (
    <nav aria-label="Breadcrumb" className={cn("mb-6 text-sm", textMuted)}>
      <ol className="flex flex-wrap items-center gap-2">
        {items.map((item, i) => (
          <li key={`${item.label}-${i}`} className="flex items-center gap-2">
            {i > 0 && <span aria-hidden>/</span>}
            {item.href ? (
              <Link
                href={item.href}
                className="transition hover:text-[#42b4ff]"
              >
                {item.label}
              </Link>
            ) : (
              <span className="text-white">{item.label}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

interface LearnProgressBarProps {
  value: number;
  max: number;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function LearnProgressBar({
  value,
  max,
  label,
  accentColor = "#42b4ff",
  className,
}: LearnProgressBarProps) {
  const pct = max > 0 ? Math.round((value / max) * 100) : 0;

  return (
    <div className={cn("space-y-2", className)}>
      <div className={cn("flex items-center justify-between text-xs", textMuted)}>
        <span>{label ?? "Progreso"}</span>
        <span>
          {value}/{max} · {pct}%
        </span>
      </div>
      <div className="h-2 overflow-hidden rounded-full border-2 border-[#42b4ff] bg-[#232f3e]">
        <div
          className="h-full rounded-full transition-all duration-500"
          style={{ width: `${pct}%`, backgroundColor: accentColor }}
        />
      </div>
    </div>
  );
}

interface LessonTypeBadgeProps {
  type: string;
  className?: string;
}

const TYPE_LABELS: Record<string, string> = {
  reading: "Lectura",
  quiz: "Quiz",
  lab: "Lab",
  flashcards: "Flashcards",
};

const TYPE_COLORS: Record<string, string> = {
  reading: "#42b4ff",
  quiz: "#ff9900",
  lab: "#03e582",
  flashcards: "#ad5cff",
};

export function LessonTypeBadge({ type, className }: LessonTypeBadgeProps) {
  const color = TYPE_COLORS[type] ?? "#42b4ff";

  return (
    <span
      className={cn(
        "rounded-full px-2.5 py-0.5 text-xs font-semibold uppercase tracking-wide text-[#232f3e]",
        className
      )}
      style={{ backgroundColor: color }}
    >
      {TYPE_LABELS[type] ?? type}
    </span>
  );
}
