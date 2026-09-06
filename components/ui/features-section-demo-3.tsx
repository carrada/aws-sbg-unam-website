"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { IconBrandYoutubeFilled } from "@tabler/icons-react";
import { cn } from "@/lib/utils";
import {
  MEETUP_EVENT_URL,
  YOUTUBE_CHANNEL_URL,
} from "@/lib/home/constants";
import {
  SUMMIT_GALLERY_HOME,
  SUMMIT_PHOTOS_BASE,
} from "@/lib/nosotros/assets";

const SUMMIT_PHOTOS = SUMMIT_GALLERY_HOME;

const IMAGE_ROTATIONS = [-6, 4, -3, 5, -4, 3, -5, 4, -3, 6];

/** Seccion bento de la home (#nosotros): eventos, galeria, YouTube y rutas de aprendizaje. */
export default function FeaturesSectionDemo() {
  const features: {
    title: string;
    description: string;
    skeleton: React.ReactNode;
    className: string;
    stretchMedia?: boolean;
    alignMedia?: boolean;
    centerMedia?: boolean;
    largeTitle?: boolean;
    wideDescription?: boolean;
  }[] = [
    {
      title: "¡No te pierdas nuestra próxima clase!",
      description:
        "Únete en Meetup a talleres, labs y sesiones presenciales con la comunidad SBG en Ciudad Universitaria.",
      skeleton: <NextClassCard />,
      className:
        "col-span-1 lg:col-span-4 border-b lg:border-r dark:border-neutral-800",
      centerMedia: true,
      largeTitle: true,
    },
    {
      title: "AWS Summit México 2026",
      description:
        "Así vivimos el Summit con builders de UNAM e IPN: aprendizaje, networking y mucha nube.",
      skeleton: <SummitGallery />,
      className: "col-span-1 lg:col-span-2 border-b dark:border-neutral-800",
      alignMedia: true,
    },
    {
      title: "Sigue nuestro canal",
      description:
        "Charlas, recap de eventos y tips de certificación AWS desde el Student Builder Group UNAM.",
      skeleton: <YoutubeCard />,
      className:
        "col-span-1 lg:col-span-3 lg:border-r dark:border-neutral-800",
    },
    {
      title: "Empieza tu ruta en la nube",
      description:
        "Explora módulos interactivos, simulacros CLF y recursos curados para avanzar a tu ritmo.",
      skeleton: <LearnPathCard />,
      className: "col-span-1 lg:col-span-3 border-b lg:border-none",
      wideDescription: true,
    },
  ];

  return (
    <div className="relative z-20 mx-auto max-w-7xl py-10 lg:py-28">
      <div className="px-8">
        <h4 className="font-display mx-auto max-w-5xl text-center text-3xl font-extrabold tracking-tight text-white lg:text-5xl lg:leading-tight">
          Somos el AWS Student Builder Group UNAM
        </h4>

        <p className="mx-auto my-4 max-w-2xl text-center text-sm font-normal text-white/65 lg:text-base">
          Comunidad estudiantil liderada por builders que organiza clases,
          eventos y proyectos para aprender cloud computing y tecnologías AWS.
        </p>
      </div>

      <div className="relative">
        <div className="mt-12 grid grid-cols-1 rounded-md lg:grid-cols-6 lg:items-start xl:border dark:border-neutral-800">
          {features.map((feature) => (
            <FeatureCard key={feature.title} className={feature.className}>
              <FeatureTitle large={feature.largeTitle}>{feature.title}</FeatureTitle>
              <FeatureDescription wide={feature.wideDescription}>
                {feature.description}
              </FeatureDescription>
              <div
                className={cn(
                  "w-full",
                  feature.alignMedia && "mt-4 w-full sm:flex sm:w-auto sm:justify-start",
                  feature.centerMedia && "mt-4 flex justify-center",
                  !feature.alignMedia &&
                    !feature.centerMedia &&
                    "mt-3 sm:mt-4",
                )}
              >
                {feature.skeleton}
              </div>
            </FeatureCard>
          ))}
        </div>
      </div>
    </div>
  );
}

const FeatureCard = ({
  children,
  className,
}: {
  children?: React.ReactNode;
  className?: string;
}) => {
  return (
    <div className={cn("relative overflow-hidden p-4 sm:p-8", className)}>
      {children}
    </div>
  );
};

const FeatureTitle = ({
  children,
  large,
}: {
  children?: React.ReactNode;
  large?: boolean;
}) => {
  return (
    <p
      className={cn(
        "max-w-5xl text-left tracking-tight text-white",
        large
          ? "font-display text-2xl font-extrabold md:text-3xl lg:text-4xl lg:leading-tight"
          : "font-display text-xl font-extrabold md:text-2xl md:leading-snug",
      )}
    >
      {children}
    </p>
  );
};

const FeatureDescription = ({
  children,
  wide,
}: {
  children?: React.ReactNode;
  wide?: boolean;
}) => {
  return (
    <p
      className={cn(
        "mt-1.5 text-left text-sm leading-snug text-white/70",
        wide ? "max-w-none pr-0 sm:pr-4" : "max-w-sm",
      )}
    >
      {children}
    </p>
  );
};

/** Galería: scroll horizontal en móvil, grid compacto en desktop */
const GALLERY_CELL =
  "h-[4.75rem] w-[4.75rem] shrink-0 snap-center sm:h-14 sm:w-14 sm:shrink";
const PORTADA_BLOCK_H = "h-[13rem] sm:h-[17rem] lg:h-[22rem]";

function NextClassCard() {
  return (
    <a
      href={MEETUP_EVENT_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "group relative inline-block w-full max-w-[340px] overflow-hidden rounded-xl border-2 border-[#42b4ff] bg-[#232f3e] transition hover:brightness-110 sm:max-w-[480px] lg:max-w-[580px]",
        PORTADA_BLOCK_H,
      )}
    >
      <div className="flex h-full items-center justify-center bg-[#151d25] p-3 pb-10 sm:p-4 sm:pb-12">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/portadacertopsavif.avif"
          alt="Próxima clase AWS SBG UNAM"
          className="max-h-full max-w-full object-contain transition duration-300 group-hover:scale-[1.02]"
        />
      </div>
      <div className="absolute inset-x-0 bottom-0 bg-[#42b4ff] px-3 py-2 sm:py-2.5">
        <span className="text-xs font-semibold text-[#232f3e] sm:text-sm">
          Ver en Meetup →
        </span>
      </div>
    </a>
  );
}

const GALLERY_BORDER_COLORS = [
  "#42b4ff",
  "#ff9900",
  "#03e582",
  "#ff57ea",
  "#ad5cff",
  "#42b4ff",
  "#ff9900",
  "#03e582",
  "#ff57ea",
  "#ad5cff",
];

function SummitGallery() {
  const imageVariants = {
    whileHover: { scale: 1.08, rotate: 0, zIndex: 20 },
    whileTap: { scale: 1.05, rotate: 0, zIndex: 20 },
  };

  return (
    <div
      className={cn(
        "w-full max-w-full",
        "flex snap-x snap-mandatory gap-3 overflow-x-auto overscroll-x-contain pb-2",
        "[scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden",
        "sm:grid sm:w-fit sm:snap-none sm:grid-cols-5 sm:gap-1.5 sm:overflow-visible sm:pb-0",
      )}
    >
      {SUMMIT_PHOTOS.map((image, idx) => (
        <motion.div
          key={image}
          variants={imageVariants}
          style={{
            rotate: IMAGE_ROTATIONS[idx],
            borderColor: GALLERY_BORDER_COLORS[idx],
          }}
          whileHover="whileHover"
          whileTap="whileTap"
          className={cn(
            "relative overflow-hidden rounded-lg border-2 bg-[#151d25] p-0.5 shadow-sm",
            GALLERY_CELL,
          )}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={image}
            alt={`AWS Summit México 2026 ${idx + 1}`}
            className="h-full w-full rounded-md object-cover"
          />
        </motion.div>
      ))}
    </div>
  );
}

function YoutubeCard() {
  return (
    <a
      href={YOUTUBE_CHANNEL_URL}
      target="_blank"
      rel="noopener noreferrer"
      className="group relative block overflow-hidden rounded-xl border-2 border-[#ff57ea] bg-[#ff57ea]"
    >
      <div className="relative aspect-video bg-[#232f3e]">
        <IconBrandYoutubeFilled className="absolute inset-0 z-10 m-auto h-16 w-16 text-white transition group-hover:scale-110" />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={`${SUMMIT_PHOTOS_BASE}/IMG-20260817-WA0063.jpg`}
          alt="Canal de YouTube AWS SBG UNAM"
          className="h-full w-full object-cover transition group-hover:brightness-75"
        />
      </div>
    </a>
  );
}

function LearnPathCard() {
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      <Link
        href="/aprender/cloud-practitioner"
        className="rounded-xl bg-[#ff9900] p-4 transition hover:brightness-110"
      >
        <p className="text-xs font-semibold uppercase tracking-wider text-[#232f3e]/75">
          Certificación
        </p>
        <p className="mt-2 text-sm font-semibold text-[#232f3e]">
          Ruta Cloud Practitioner
        </p>
      </Link>
      <a
        href="https://builder.aws.com/connect/space/fe9003b6-662b-30f2-ab89-24f17b77949a/mx-central-unam-1"
        target="_blank"
        rel="noopener noreferrer"
        className="rounded-xl bg-[#03e582] p-4 transition hover:brightness-110"
      >
        <p className="text-xs font-semibold uppercase tracking-wider text-[#232f3e]/75">
          Comunidad
        </p>
        <p className="mt-2 text-sm font-semibold text-[#232f3e]">
          AWS Builder Center
        </p>
      </a>
      <Link
        href="/nosotros/quienes-somos"
        className="rounded-xl bg-[#42b4ff] p-4 transition hover:brightness-110 sm:col-span-2"
      >
        <p className="text-xs font-semibold uppercase tracking-wider text-[#232f3e]/75">
          Nosotros
        </p>
        <p className="mt-2 text-sm font-semibold text-[#232f3e]">
          Conoce al equipo y únete a la comunidad en la UNAM
        </p>
      </Link>
    </div>
  );
}
