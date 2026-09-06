import Link from "next/link";
import LearnPageLayout from "@/components/learn/LearnPageLayout";
import {
  hoverBlueSolid,
  hoverGreenSolid,
  hoverOrangeSolid,
  learnCardSolid,
  learnHeading,
  learnPanel,
  textBody,
  textOnAccent,
  textOnAccentMuted,
} from "@/lib/learn/styles";
import { cn } from "@/lib/utils";

export default function AprenderPage() {
  return (
    <LearnPageLayout maxWidth="4xl">
      <div className={`${learnPanel} border-[#ff9900] p-8 md:p-12`}>
        <p className="mb-3 text-sm font-medium uppercase tracking-[0.2em] text-[#ff9900]">
          Recursos
        </p>
        <h1 className={`${learnHeading} text-4xl md:text-5xl`}>Aprender</h1>
        <p className={cn("mt-4 max-w-2xl text-lg", textBody)}>
          Rutas, talleres y recursos para empezar o profundizar en AWS y cloud
          computing dentro del Student Builder Group UNAM.
        </p>

        <div className="mt-10 grid gap-4">
          <Link
            href="/aprender/cloud-practitioner"
            className={cn(
              "group block p-6 transition",
              learnCardSolid.blue,
              hoverBlueSolid,
            )}
          >
            <p className={cn("text-xs font-semibold uppercase tracking-wider", textOnAccentMuted)}>
              Ruta interactiva · Demo UI
            </p>
            <h2 className={cn("font-display mt-2 text-xl font-extrabold", textOnAccent)}>
              AWS Cloud Practitioner (CLF-C02)
            </h2>
            <p className={cn("mt-2 text-sm", textOnAccentMuted)}>
              Módulos, quizzes, labs, flashcards y simulacro — frontend listo
              para conectar backend.
            </p>
            <span className={cn("mt-4 inline-block text-sm font-semibold group-hover:underline", textOnAccent)}>
              Explorar roadmap →
            </span>
          </Link>

          <div className="grid gap-4 md:grid-cols-2">
            <a
              href="https://builder.aws.com/connect/space/fe9003b6-662b-30f2-ab89-24f17b77949a/mx-central-unam-1"
              target="_blank"
              rel="noreferrer"
              className={cn("block p-6 transition", learnCardSolid.orange, hoverOrangeSolid)}
            >
              <h2 className={cn("font-display text-lg font-extrabold", textOnAccent)}>
                AWS Builder Center
              </h2>
              <p className={cn("mt-2 text-sm", textOnAccentMuted)}>
                Perfil, badges, labs y comunidad oficial de AWS Builders.
              </p>
            </a>

            <a
              href="https://aws.amazon.com/training/"
              target="_blank"
              rel="noreferrer"
              className={cn("block p-6 transition", learnCardSolid.green, hoverGreenSolid)}
            >
              <h2 className={cn("font-display text-lg font-extrabold", textOnAccent)}>
                AWS Training
              </h2>
              <p className={cn("mt-2 text-sm", textOnAccentMuted)}>
                Cursos, rutas de aprendizaje y certificaciones oficiales.
              </p>
            </a>
          </div>
        </div>

        <Link
          href="/"
          className="mt-10 inline-flex items-center text-sm font-semibold text-[#ff9900] transition hover:text-[#ffb84d]"
        >
          ← Volver al inicio
        </Link>
      </div>
    </LearnPageLayout>
  );
}
