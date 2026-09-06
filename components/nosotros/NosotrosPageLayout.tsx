import Link from "next/link";
import { cn } from "@/lib/utils";
import { textBody, textMuted } from "@/lib/learn/styles";

interface NosotrosPageLayoutProps {
  children: React.ReactNode;
  title: string;
  eyebrow?: string;
  description?: string;
  accentColor?: string;
  className?: string;
}

export default function NosotrosPageLayout({
  children,
  title,
  eyebrow,
  description,
  accentColor = "#ff57ea",
  className,
}: NosotrosPageLayoutProps) {
  return (
    <main className={cn("mx-auto max-w-6xl scroll-mt-28 px-6 pb-20 pt-28", className)}>
      <nav aria-label="Breadcrumb" className={cn("mb-8 text-sm", textMuted)}>
        <ol className="flex flex-wrap items-center gap-2">
          <li>
            <Link href="/" className="transition hover:text-[#42b4ff]">
              Inicio
            </Link>
          </li>
          <li aria-hidden>/</li>
          <li>
            <Link href="/nosotros/quienes-somos" className="transition hover:text-[#42b4ff]">
              Nosotros
            </Link>
          </li>
          <li aria-hidden>/</li>
          <li className="text-white">{title}</li>
        </ol>
      </nav>

      <header
        className="rounded-2xl border-2 bg-[#232f3e] p-8 md:p-10"
        style={{ borderColor: accentColor }}
      >
        {eyebrow && (
          <p
            className="text-sm font-semibold uppercase tracking-[0.2em]"
            style={{ color: accentColor }}
          >
            {eyebrow}
          </p>
        )}
        <h1 className="font-display mt-3 text-4xl font-extrabold tracking-tight text-white md:text-5xl">
          {title}
        </h1>
        {description && (
          <p className={cn("mt-4 max-w-3xl text-lg leading-relaxed", textBody)}>
            {description}
          </p>
        )}
      </header>

      <div className="mt-10 space-y-16">{children}</div>
    </main>
  );
}
