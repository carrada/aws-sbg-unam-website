/**
 * Enlaces de redes sociales del footer (Single Responsibility).
 *
 * @see docs/MANUAL.md#libsitefooter-configts
 */
export interface SocialLink {
  href: string;
  label: string;
  icon: string;
  hoverColor: string;
  external: boolean;
}

export const SITE_SOCIAL_LINKS: SocialLink[] = [
  {
    href: "https://www.meetup.com/aws-sbg-at-national-autonomous-univ-of-mexico-central-campus/",
    label: "Meetup — AWS SBG UNAM",
    icon: "/icons8-reunirse-ios-27-filled/icons8-reunirse-100.svg",
    hoverColor: "#ff9900",
    external: true,
  },
  {
    href: "https://www.instagram.com/aws.unam",
    label: "Instagram @aws.unam",
    icon: "/icons8-instagram-ios-27-glyph/icons8-instagram-100.svg",
    hoverColor: "#ff57ea",
    external: true,
  },
  {
    href: "https://www.youtube.com/channel/UC7ooXp2qj49majX2DCCEvug",
    label: "YouTube — AWS SBG UNAM",
    icon: "/icons8-youtube-play-ios-27-filled/icons8-youtube-play-100.svg",
    hoverColor: "#ad5cff",
    external: true,
  },
  {
    href: "https://tr.ee/TuT8PO9nWG",
    label: "Telegram SBG UNAM",
    icon: "/icons8-telegrama-ios-27-filled/icons8-telegrama-100.svg",
    hoverColor: "#42b4ff",
    external: true,
  },
  {
    href: "https://tr.ee/MiF1G5BV-g",
    label: "LinkedIn SBG UNAM",
    icon: "/icons8-linkedin-ios-27-glyph/icons8-linkedin-100.svg",
    hoverColor: "#03e582",
    external: true,
  },
  {
    href: "mailto:cloudclubunam@gmail.com",
    label: "Correo cloudclubunam@gmail.com",
    icon: "/icons8-sobre-ios-27-glyph/icons8-sobre-100.svg",
    hoverColor: "#42b4ff",
    external: false,
  },
];
