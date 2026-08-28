import Link from "next/link";

export default function AprenderPage() {
  return (
    <main className="scroll-mt-28 px-6 pb-16 pt-28">
      <div className="mx-auto max-w-4xl">
        <div className="rounded-3xl border border-[#ff9900]/30 bg-gradient-to-br from-[#232f3e] to-[#151d25] p-8 md:p-12">
          <p className="mb-3 text-sm font-medium uppercase tracking-[0.2em] text-[#ff9900]">
            Recursos
          </p>
          <h1 className="font-[family-name:var(--font-amazon-ember-display)] text-4xl font-extrabold tracking-tight text-white md:text-5xl">
            Aprender
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-white/70">
            Rutas, talleres y recursos para empezar o profundizar en AWS y cloud
            computing dentro del Student Builder Group UNAM.
          </p>

          <div className="mt-10 grid gap-4 md:grid-cols-2">
            <a
              href="https://builder.aws.com/"
              target="_blank"
              rel="noreferrer"
              className="rounded-2xl border border-white/10 bg-white/5 p-6 transition hover:border-[#ff9900]/40 hover:bg-white/[0.07]"
            >
              <h2 className="text-lg font-semibold text-white">
                AWS Builder Center
              </h2>
              <p className="mt-2 text-sm text-white/60">
                Perfil, badges, labs y comunidad oficial de AWS Builders.
              </p>
            </a>

            <a
              href="https://aws.amazon.com/training/"
              target="_blank"
              rel="noreferrer"
              className="rounded-2xl border border-white/10 bg-white/5 p-6 transition hover:border-[#ff9900]/40 hover:bg-white/[0.07]"
            >
              <h2 className="text-lg font-semibold text-white">
                AWS Training
              </h2>
              <p className="mt-2 text-sm text-white/60">
                Cursos, rutas de aprendizaje y certificaciones oficiales.
              </p>
            </a>
          </div>

          <Link
            href="/"
            className="mt-10 inline-flex items-center text-sm font-medium text-[#ff9900] transition hover:text-[#ffb84d]"
          >
            ← Volver al inicio
          </Link>
        </div>
      </div>
    </main>
  );
}
