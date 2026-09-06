"use client";

import Link from "next/link";
import PixelBlast from "./PixelBlast";

const HERO_PIXEL_COLORS = [
  "#FF57E9",
  "#00E582",
  "#AD5CFF",
  "#42B4FF",
  "#FF9900",
];

export default function HeroSection() {
  return (
    <section id="inicio" className="relative min-h-screen w-full scroll-mt-24">
      <div className="absolute inset-0 z-0 bg-[#151d25]">
        <PixelBlast
          variant="square"
          pixelSize={8}
          colors={HERO_PIXEL_COLORS}
          patternScale={2}
          patternDensity={1}
          pixelSizeJitter={0}
          enableRipples
          liquid={false}
          speed={0.5}
          edgeFade={0.25}
          transparent
        />
      </div>

      <div className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-b from-[#151d25]/20 via-transparent to-[#151d25]/90" />

      <div className="relative z-[2] mx-auto flex min-h-screen max-w-4xl items-center justify-center px-6 py-16 md:py-20">
        <div className="pointer-events-auto text-center">
          <h1 className="font-display text-4xl font-extrabold leading-tight text-white drop-shadow-lg md:text-6xl lg:text-7xl">
            Construimos El Futuro de la Nube en la UNAM
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-white/75 md:mt-8 md:text-lg md:leading-8">
            Comunidad estudiantil en la UNAM,{" "}
            <span className="text-white/90">liderada por estudiantes</span>{" "}
            para aprender cloud computing y{" "}
            <span className="font-medium text-[#42b4ff]">Amazon Web Services</span>.
          </p>

          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-5">
            <Link
              href="/#nosotros"
              className="min-w-[160px] rounded-xl border border-white/20 bg-white/5 px-6 py-3 text-sm font-semibold text-white transition hover:border-white/40 hover:bg-white/10"
            >
              Nosotros
            </Link>
            <Link
              href="/aprender/cloud-practitioner"
              className="min-w-[160px] rounded-xl bg-[#42b4ff] px-6 py-3 text-sm font-semibold text-[#232f3e] transition hover:bg-[#6bc4ff]"
            >
              Aprender AWS
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
