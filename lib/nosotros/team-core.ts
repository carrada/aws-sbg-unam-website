/**
 * Datos placeholder del Team Core 2026.
 * Reemplazar con miembros reales, roles y enlaces sociales.
 *
 * @see docs/MANUAL.md#libnosotrosteam-corets
 */
  href: string;
  label: string;
  icon: string;
  hoverColor: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  description: string;
  accentColor: string;
  initials: string;
  socials: TeamMemberSocial[];
}

const PLACEHOLDER_SOCIALS: TeamMemberSocial[] = [
  {
    href: "https://www.linkedin.com/",
    label: "LinkedIn",
    icon: "/icons8-linkedin-ios-27-glyph/icons8-linkedin-100.svg",
    hoverColor: "#03e582",
  },
  {
    href: "https://www.instagram.com/aws.unam",
    label: "Instagram",
    icon: "/icons8-instagram-ios-27-glyph/icons8-instagram-100.svg",
    hoverColor: "#ff57ea",
  },
  {
    href: "mailto:cloudclubunam@gmail.com",
    label: "Correo",
    icon: "/icons8-sobre-ios-27-glyph/icons8-sobre-100.svg",
    hoverColor: "#42b4ff",
  },
];

export const TEAM_CORE_2026: TeamMember[] = [
  {
    id: "maria-gonzalez",
    name: "María González",
    role: "Community Lead",
    description:
      "Coordina la visión del grupo, las alianzas con campus y la experiencia de bienvenida para nuevos builders.",
    accentColor: "#ff9900",
    initials: "MG",
    socials: PLACEHOLDER_SOCIALS,
  },
  {
    id: "carlos-mendoza",
    name: "Carlos Mendoza",
    role: "Technical Lead",
    description:
      "Diseña labs, talleres y contenido técnico sobre AWS. Enfocado en arquitecturas serverless y buenas prácticas.",
    accentColor: "#42b4ff",
    initials: "CM",
    socials: PLACEHOLDER_SOCIALS,
  },
  {
    id: "ana-ruiz",
    name: "Ana Ruiz",
    role: "Events & Outreach",
    description:
      "Organiza meetups, hackathons y presencia en eventos como el AWS Summit. Conecta a la comunidad con oportunidades reales.",
    accentColor: "#ff57ea",
    initials: "AR",
    socials: PLACEHOLDER_SOCIALS,
  },
  {
    id: "diego-herrera",
    name: "Diego Herrera",
    role: "Cloud Education",
    description:
      "Lidera rutas de aprendizaje, simulacros CLF y sesiones introductorias para estudiantes que empiezan en la nube.",
    accentColor: "#03e582",
    initials: "DH",
    socials: PLACEHOLDER_SOCIALS,
  },
  {
    id: "sofia-torres",
    name: "Sofía Torres",
    role: "Design & Media",
    description:
      "Cuida la identidad visual, redes y materiales del SBG. Documenta eventos y convierte ideas en contenido claro.",
    accentColor: "#ad5cff",
    initials: "ST",
    socials: PLACEHOLDER_SOCIALS,
  },
  {
    id: "luis-ramirez",
    name: "Luis Ramírez",
    role: "Partnerships UNAM–IPN",
    description:
      "Puente entre builders de Ciudad Universitaria y el IPN. Impulsó la unión de comunidades en mx-central-unam-ipn-1.",
    accentColor: "#42b4ff",
    initials: "LR",
    socials: PLACEHOLDER_SOCIALS,
  },
  {
    id: "valentina-cruz",
    name: "Valentina Cruz",
    role: "Operations",
    description:
      "Gestiona logística, calendarios y seguimiento de proyectos. Asegura que cada sesión y evento salga adelante.",
    accentColor: "#ff9900",
    initials: "VC",
    socials: PLACEHOLDER_SOCIALS,
  },
];
