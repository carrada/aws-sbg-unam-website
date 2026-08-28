"use client";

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

      <div className="pointer-events-none relative z-[2] mx-auto flex min-h-screen max-w-6xl items-center justify-center px-6 py-16 md:py-20">
        <h1 className="max-w-5xl text-center text-4xl font-bold leading-tight text-white drop-shadow-lg md:text-6xl lg:text-7xl">
          Construimos El Futuro de la Nube en la UNAM
        </h1>
      </div>
    </section>
  );
}
