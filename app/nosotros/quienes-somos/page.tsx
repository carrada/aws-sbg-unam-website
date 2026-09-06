import NosotrosPageLayout from "@/components/nosotros/NosotrosPageLayout";
import { ContentSection, PhotoGrid, SolidPanel } from "@/components/nosotros/NosotrosUi";
import { SERVERLESS_GALLERY, SUMMIT_GALLERY } from "@/lib/nosotros/assets";
import { textBody } from "@/lib/learn/styles";
import { cn } from "@/lib/utils";

export const metadata = {
  title: "Quiénes somos | AWS SBG UNAM",
  description:
    "Comunidad estudiantil AWS en la UNAM. Antes Cloud Club UNAM, hoy AWS Student Builder Group.",
};

export default function QuienesSomosPage() {
  return (
    <NosotrosPageLayout
      title="Quiénes somos"
      eyebrow="AWS Student Builder Group UNAM"
      description="Comunidad estudiantil liderada por builders que organiza clases, eventos y proyectos para aprender cloud computing y tecnologías AWS en Ciudad Universitaria."
      accentColor="#ff57ea"
    >
      <ContentSection title="Lo que somos hoy" accentColor="#42b4ff">
        <SolidPanel borderColor="#42b4ff" className="space-y-4">
          <p className={cn("leading-relaxed", textBody)}>
            Somos el <strong className="text-white">AWS Student Builder Group UNAM</strong>:
            una comunidad abierta a estudiantes de cualquier carrera que quieren aprender
            AWS, construir proyectos reales y prepararse para certificaciones como Cloud
            Practitioner.
          </p>
          <p className={cn("leading-relaxed", textBody)}>
            Organizamos talleres presenciales, labs guiados, charlas con la comunidad y
            participamos en eventos de AWS a nivel nacional e internacional.
          </p>
        </SolidPanel>
      </ContentSection>

      <ContentSection title="Antes éramos Cloud Club UNAM" accentColor="#ff9900">
        <SolidPanel borderColor="#ff9900" className="mb-6 space-y-4">
          <p className={cn("leading-relaxed", textBody)}>
            Nuestros orígenes están en el <strong className="text-[#ff9900]">Cloud Club UNAM</strong>,
            donde empezamos a reunir estudiantes curiosos por la nube, serverless y las
            primeras certificaciones AWS. Esas bases siguen vivas en cómo enseñamos y
            cómo recibimos a quien llega por primera vez.
          </p>
          <p className={cn("leading-relaxed", textBody)}>
            Estas fotos capturan esa etapa: sesiones, equipo y aprendizaje hands-on antes
            de convertirnos oficialmente en Student Builder Group.
          </p>
        </SolidPanel>
        <PhotoGrid
          photos={SERVERLESS_GALLERY}
          altPrefix="Cloud Club UNAM"
          columns="grid-cols-2 md:grid-cols-3"
        />
      </ContentSection>

      <ContentSection title="Hoy somos Student Builder Group" accentColor="#03e582">
        <SolidPanel borderColor="#03e582" className="mb-6 space-y-4">
          <p className={cn("leading-relaxed", textBody)}>
            Con el apoyo de AWS y la unión con builders del IPN, evolucionamos hacia el{" "}
            <strong className="text-[#03e582]">AWS Student Builder Group UNAM</strong>.
            El punto culminante hasta ahora: nuestro escenario{" "}
            <strong className="text-white">mx-central-unam-ipn-1</strong> en el AWS Summit
            México 2026 — el primer espacio estudiantil de este tipo a nivel mundial.
          </p>
          <p className={cn("leading-relaxed", textBody)}>
            Estas fotos muestran quiénes somos ahora: una sola comunidad, dos campus y
            muchas ganas de construir el futuro de la nube en México.
          </p>
        </SolidPanel>
        <PhotoGrid
          photos={SUMMIT_GALLERY.slice(0, 8)}
          altPrefix="AWS SBG UNAM Summit"
          columns="grid-cols-2 md:grid-cols-4"
        />
      </ContentSection>
    </NosotrosPageLayout>
  );
}
