const highlights = [
  {
    title: "Workshops y labs",
    description:
      "Sesiones prácticas sobre AWS, arquitectura cloud y herramientas del ecosistema.",
  },
  {
    title: "Proyectos reales",
    description:
      "Construimos soluciones con impacto: desde hackathons hasta iniciativas comunitarias.",
  },
  {
    title: "Comunidad UNAM",
    description:
      "Red de estudiantes apasionados por la tecnología, el aprendizaje y la colaboración.",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-[#0f1419] text-white">
      <header className="border-b border-white/10 bg-[#232f3e]/80 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#ff9900] font-bold text-[#232f3e]">
              SBG
            </div>
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#ff9900]">
                AWS
              </p>
              <p className="text-sm text-white/80">Student Builder Group UNAM</p>
            </div>
          </div>
          <a
            href="mailto:carrada@ciencias.unam.mx"
            className="rounded-full border border-[#ff9900]/40 px-4 py-2 text-sm font-medium text-[#ff9900] transition hover:bg-[#ff9900] hover:text-[#232f3e]"
          >
            Contacto
          </a>
        </div>
      </header>

      <main>
        <section className="mx-auto max-w-6xl px-6 py-20 md:py-28">
          <div className="max-w-3xl">
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.25em] text-[#ff9900]">
              UNAM · Cloud · Community
            </p>
            <h1 className="text-4xl font-bold leading-tight md:text-6xl">
              Construimos el futuro en la nube desde la UNAM
            </h1>
            <p className="mt-6 text-lg leading-8 text-white/75 md:text-xl">
              AWS Student Builder Group UNAM es la comunidad estudiantil donde
              aprendemos, experimentamos y compartimos conocimiento sobre AWS y
              desarrollo en la nube.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <a
                href="#actividades"
                className="rounded-full bg-[#ff9900] px-6 py-3 text-sm font-semibold text-[#232f3e] transition hover:bg-[#ffb84d]"
              >
                Conoce el grupo
              </a>
              <a
                href="https://builder.aws.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-white/20 px-6 py-3 text-sm font-semibold text-white transition hover:border-[#ff9900] hover:text-[#ff9900]"
              >
                AWS Builder Center
              </a>
            </div>
          </div>
        </section>

        <section id="actividades" className="border-y border-white/10 bg-[#232f3e]/40">
          <div className="mx-auto grid max-w-6xl gap-6 px-6 py-16 md:grid-cols-3">
            {highlights.map((item) => (
              <article
                key={item.title}
                className="rounded-2xl border border-white/10 bg-[#0f1419]/70 p-6"
              >
                <h2 className="text-xl font-semibold text-[#ff9900]">
                  {item.title}
                </h2>
                <p className="mt-3 text-sm leading-7 text-white/70">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-6 py-16">
          <div className="rounded-3xl border border-[#ff9900]/30 bg-gradient-to-br from-[#232f3e] to-[#0f1419] p-8 md:p-12">
            <h2 className="text-3xl font-bold md:text-4xl">
              Sitio en construcción
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-7 text-white/75">
              Estamos preparando la nueva web del grupo. Muy pronto encontrarás
              eventos, equipo, recursos y formas de participar.
            </p>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/10 px-6 py-8 text-center text-sm text-white/50">
        © {new Date().getFullYear()} AWS Student Builder Group UNAM
      </footer>
    </div>
  );
}
