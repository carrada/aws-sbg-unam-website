import "./nosotros.css";
import { cn } from "@/lib/utils";
import type { TeamMemberSocial } from "@/lib/nosotros/team-core";

interface ContentSectionProps {
  title: string;
  accentColor?: string;
  children: React.ReactNode;
  className?: string;
}

export function ContentSection({
  title,
  accentColor = "#42b4ff",
  children,
  className,
}: ContentSectionProps) {
  return (
    <section className={className}>
      <h2
        className="font-display mb-6 text-2xl font-extrabold text-white md:text-3xl"
        style={{ color: accentColor }}
      >
        {title}
      </h2>
      {children}
    </section>
  );
}

interface SolidPanelProps {
  children: React.ReactNode;
  borderColor?: string;
  className?: string;
}

export function SolidPanel({
  children,
  borderColor = "#42b4ff",
  className,
}: SolidPanelProps) {
  return (
    <div
      className={cn("rounded-2xl border-2 bg-[#232f3e] p-6 md:p-8", className)}
      style={{ borderColor }}
    >
      {children}
    </div>
  );
}

export function PhotoGrid({
  photos,
  altPrefix,
  columns = "grid-cols-2 sm:grid-cols-3 lg:grid-cols-4",
}: {
  photos: readonly string[];
  altPrefix: string;
  columns?: string;
}) {
  const borderColors = [
    "#42b4ff",
    "#ff9900",
    "#03e582",
    "#ff57ea",
    "#ad5cff",
  ];

  return (
    <div className={cn("grid gap-3", columns)}>
      {photos.map((src, idx) => (
        <div
          key={src}
          className="overflow-hidden rounded-xl border-2 bg-[#232f3e]"
          style={{ borderColor: borderColors[idx % borderColors.length] }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={src}
            alt={`${altPrefix} ${idx + 1}`}
            className="aspect-[4/3] w-full object-cover transition hover:scale-[1.02]"
          />
        </div>
      ))}
    </div>
  );
}

export function SummitPosters({ posters }: { posters: readonly string[] }) {
  const borders = ["#42b4ff", "#ff9900"];

  return (
    <div className="grid gap-6 md:grid-cols-2">
      {posters.map((src, idx) => (
        <div
          key={src}
          className="overflow-hidden rounded-2xl border-2 bg-[#232f3e] p-3"
          style={{ borderColor: borders[idx] }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={src}
            alt={`Poster oficial AWS Summit México 2026 ${idx + 1}`}
            className="w-full rounded-xl object-contain"
          />
        </div>
      ))}
    </div>
  );
}

export function MemberSocialLinks({
  socials,
  accentColor = "#42b4ff",
}: {
  socials: TeamMemberSocial[];
  accentColor?: string;
}) {
  return (
    <ul className="mt-4 flex flex-wrap gap-2">
      {socials.map((link) => (
        <li key={`${link.label}-${link.href}`}>
          <a
            href={link.href}
            target={link.href.startsWith("mailto:") ? undefined : "_blank"}
            rel={link.href.startsWith("mailto:") ? undefined : "noopener noreferrer"}
            aria-label={link.label}
            className="member-social-link inline-flex h-9 w-9 items-center justify-center rounded-lg border-2 bg-[#232f3e]"
            style={{
              borderColor: accentColor,
              ["--icon-hover" as string]: link.hoverColor,
            }}
          >
            <span
              className="member-social-icon h-5 w-5 bg-white"
              style={{
                WebkitMaskImage: `url(${link.icon})`,
                maskImage: `url(${link.icon})`,
                WebkitMaskSize: "contain",
                maskSize: "contain",
                WebkitMaskRepeat: "no-repeat",
                maskRepeat: "no-repeat",
                WebkitMaskPosition: "center",
                maskPosition: "center",
              }}
            />
          </a>
        </li>
      ))}
    </ul>
  );
}
