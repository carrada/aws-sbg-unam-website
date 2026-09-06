/**
 * Configuracion de navegacion del sitio (Single Responsibility).
 * Editar enlaces del menu sin tocar la logica de animacion de CardNav.
 *
 * @see docs/MANUAL.md#libsitenav-configts
 */
import type { CardNavItem } from "@/components/CardNav";

export const SITE_NAV_ITEMS: CardNavItem[] = [
  {
    label: "Inicio",
    bgColor: "#ff9900",
    textColor: "#232f3e",
    links: [{ label: "Inicio", href: "/#inicio", ariaLabel: "Ir al inicio" }],
  },
  {
    label: "Nosotros",
    bgColor: "#ff57ea",
    textColor: "#ffffff",
    links: [
      {
        label: "AWS Summit 2026",
        href: "/nosotros/aws-summit-2026",
        ariaLabel: "Ir a AWS Summit 2026",
      },
      {
        label: "Quienes somos",
        href: "/nosotros/quienes-somos",
        ariaLabel: "Ir a quienes somos",
      },
      {
        label: "Team Core 2026",
        href: "/nosotros/team-core-2026",
        ariaLabel: "Ir a Team Core 2026",
      },
    ],
  },
  {
    label: "Recursos",
    bgColor: "#03e582",
    textColor: "#232f3e",
    links: [
      {
        label: "Aprender",
        href: "/aprender",
        ariaLabel: "Ir a la pagina Aprender",
      },
      {
        label: "AWS Builder Center",
        href: "https://builder.aws.com/connect/space/fe9003b6-662b-30f2-ab89-24f17b77949a/mx-central-unam-1",
        ariaLabel: "Abrir espacio mx-central-unam-1 en AWS Builder Center",
      },
      {
        label: "Contacto",
        href: "mailto:cloudclubunam@gmail.com",
        ariaLabel: "Enviar correo a cloudclubunam@gmail.com",
      },
    ],
  },
];

export const SITE_NAV_BRAND = {
  logo: "/AWS%20Student%20Builder%20Group-Icon_Blu.svg",
  logoAlt: "AWS Student Builder Group UNAM",
  logoTitle: "AWS Student Builder Group UNAM",
  logoHref: "/",
  baseColor: "#151d25",
  menuColor: "#ffffff",
  buttonText: "Aprender",
  buttonHref: "/aprender",
  buttonBgColor: "#42b4ff",
  buttonTextColor: "#232f3e",
  ease: "power3.out" as const,
};
