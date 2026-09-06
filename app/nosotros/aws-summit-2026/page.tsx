import NosotrosPageLayout from "@/components/nosotros/NosotrosPageLayout";
import {
  ContentSection,
  PhotoGrid,
  SolidPanel,
  SummitPosters,
} from "@/components/nosotros/NosotrosUi";
import { SUMMIT_GALLERY, SUMMIT_POSTERS } from "@/lib/nosotros/assets";
import { hoverBlueSolid, textBody, textSoft } from "@/lib/learn/styles";
import { cn } from "@/lib/utils";

export const metadata = {
  title: "AWS Summit 2026 | AWS SBG UNAM",
  description:
    "Escenario mx-central-unam-ipn-1 en el AWS Summit México 2026 — espacio por y para estudiantes UNAM e IPN.",
};

export default function AwsSummit2026Page() {
  return (
    <NosotrosPageLayout
      title="AWS Summit México 2026"
      eyebrow="Escenario mx-central-unam-ipn-1"
      description="Por primera vez en un AWS Summit a nivel mundial: un espacio por y para estudiantes."
      accentColor="#42b4ff"
    >
      <ContentSection title="Posters oficiales" accentColor="#ff9900">
        <SummitPosters posters={SUMMIT_POSTERS} />
      </ContentSection>

      <ContentSection title="Nuestro escenario" accentColor="#42b4ff">
        <SolidPanel borderColor="#42b4ff" className="space-y-5">
          <p className={cn("text-lg leading-relaxed", textBody)}>
            <strong className="text-[#42b4ff]">
              ¡Bienvenidxs al escenario mx-central-unam-ipn-1!
            </strong>
          </p>
          <p className={cn("leading-relaxed", textBody)}>
            Dos Student Builder Groups unidos como uno solo. Un escenario.{" "}
            <strong className="text-white">7 sesiones.</strong> Y mucho más.
          </p>
          <p className="text-lg font-semibold text-[#03e582]">
            ¡El futuro de la nube está en el IPN y en la UNAM!
          </p>
          <p className="text-lg font-semibold text-[#ff9900]">
            ¡Nos vemos en mx-central-unam-ipn-1!
          </p>
          <a
            href="https://builder.aws.com/connect/space/fe9003b6-662b-30f2-ab89-24f17b77949a/mx-central-unam-1"
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
              "inline-flex rounded-xl bg-[#42b4ff] px-5 py-3 text-sm font-semibold text-[#232f3e] transition",
              hoverBlueSolid,
            )}
          >
            Ver espacio en AWS Builder Center →
          </a>
        </SolidPanel>
      </ContentSection>

      <ContentSection title="Galería del Summit" accentColor="#ff57ea">
        <p className={cn("mb-6 max-w-2xl", textSoft)}>
          Así vivimos el Summit con builders de UNAM e IPN: aprendizaje, networking
          y mucha nube en Ciudad de México.
        </p>
        <PhotoGrid photos={SUMMIT_GALLERY} altPrefix="AWS Summit México 2026" />
      </ContentSection>
    </NosotrosPageLayout>
  );
}
