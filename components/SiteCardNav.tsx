"use client";

import CardNav from "./CardNav";

const NAV_ITEMS = [
  {
    label: "Inicio",
    bgColor: "#ff9900",
    textColor: "#232f3e",
    links: [{ label: "Hero", href: "/", ariaLabel: "Ir al inicio" }],
  },
  {
    label: "Nosotros",
    bgColor: "#ff57ea",
    textColor: "#ffffff",
    links: [
      {
        label: "Comunidad",
        href: "/#nosotros",
        ariaLabel: "Ir a la sección nosotros",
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
        ariaLabel: "Ir a la página Aprender",
      },
      {
        label: "AWS Builder Center",
        href: "https://builder.aws.com/",
        ariaLabel: "Abrir AWS Builder Center",
      },
      {
        label: "Contacto",
        href: "mailto:carrada@ciencias.unam.mx",
        ariaLabel: "Enviar correo de contacto",
      },
    ],
  },
];

export default function SiteCardNav() {
  return (
    <CardNav
      logo="/AWS%20Student%20Builder%20Group-Icon_Blu.svg"
      logoAlt="AWS Student Builder Group UNAM"
      logoTitle="AWS Student Builder Group"
      logoHref="/"
      items={NAV_ITEMS}
      baseColor="#151d25"
      menuColor="#ffffff"
      buttonText="Aprender"
      buttonHref="/aprender"
      buttonBgColor="#42b4ff"
      buttonTextColor="#232f3e"
      ease="power3.out"
    />
  );
}
