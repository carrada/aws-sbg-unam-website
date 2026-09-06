"use client";

import CardNav from "./CardNav";
import { SITE_NAV_BRAND, SITE_NAV_ITEMS } from "@/lib/site/nav-config";

/** Wrapper de marca: inyecta configuracion del sitio en CardNav generico. */
export default function SiteCardNav() {
  return (
    <CardNav
      logo={SITE_NAV_BRAND.logo}
      logoAlt={SITE_NAV_BRAND.logoAlt}
      logoTitle={SITE_NAV_BRAND.logoTitle}
      logoHref={SITE_NAV_BRAND.logoHref}
      items={SITE_NAV_ITEMS}
      baseColor={SITE_NAV_BRAND.baseColor}
      menuColor={SITE_NAV_BRAND.menuColor}
      buttonText={SITE_NAV_BRAND.buttonText}
      buttonHref={SITE_NAV_BRAND.buttonHref}
      buttonBgColor={SITE_NAV_BRAND.buttonBgColor}
      buttonTextColor={SITE_NAV_BRAND.buttonTextColor}
      ease={SITE_NAV_BRAND.ease}
    />
  );
}
