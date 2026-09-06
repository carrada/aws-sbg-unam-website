import NosotrosPageLayout from "@/components/nosotros/NosotrosPageLayout";
import TeamMemberCard from "@/components/nosotros/TeamMemberCard";
import { ContentSection, SolidPanel } from "@/components/nosotros/NosotrosUi";
import { TEAM_CORE_2026 } from "@/lib/nosotros/team-core";
import { textBody } from "@/lib/learn/styles";
import { cn } from "@/lib/utils";

export const metadata = {
  title: "Team Core 2026 | AWS SBG UNAM",
  description:
    "Equipo core del AWS Student Builder Group UNAM para 2026 — 7 builders organizando la comunidad.",
};

export default function TeamCore2026Page() {
  return (
    <NosotrosPageLayout
      title="Team Core 2026"
      eyebrow="7 builders · 1 comunidad"
      description="El equipo que organiza eventos, contenido, alianzas y la experiencia del SBG UNAM durante 2026. Nombres de ejemplo — estructura lista para datos reales."
      accentColor="#ad5cff"
    >
      <ContentSection title="Nuestro equipo" accentColor="#ad5cff">
        <SolidPanel borderColor="#ad5cff" className="mb-8">
          <p className={cn("leading-relaxed", textBody)}>
            Siete espacios para quienes lideran la operación del grupo: desde talleres
            y certificación hasta diseño, alianzas UNAM–IPN y logística de eventos como
            el AWS Summit.
          </p>
        </SolidPanel>

        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {TEAM_CORE_2026.map((member) => (
            <TeamMemberCard key={member.id} member={member} />
          ))}
        </div>
      </ContentSection>
    </NosotrosPageLayout>
  );
}
