import Link from "next/link";
import Image from "next/image";
import { SITE_SOCIAL_LINKS } from "@/lib/site/footer-config";
import "./SiteFooter.css";

/** Pie de pagina global con logo y enlaces a redes sociales. */
export default function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="site-footer__inner">
        <div className="site-footer__brand">
          <Link href="/" className="site-footer__logo-link" aria-label="Inicio">
            <Image
              src="/AWS Student Builder Group-Icon_Blu.svg"
              alt="AWS Student Builder Group UNAM"
              width={48}
              height={48}
              className="site-footer__logo"
            />
          </Link>
          <p className="site-footer__title">AWS Student Builder Group UNAM</p>
        </div>

        <ul className="site-footer__socials">
          {SITE_SOCIAL_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                {...(link.external
                  ? { target: "_blank", rel: "noopener noreferrer" }
                  : {})}
                aria-label={link.label}
                className="site-footer__social-link"
                style={{ ["--icon-hover" as string]: link.hoverColor }}
              >
                <span
                  className="site-footer__social-icon"
                  style={{
                    WebkitMaskImage: `url(${link.icon})`,
                    maskImage: `url(${link.icon})`,
                  }}
                />
              </a>
            </li>
          ))}
        </ul>

        <p className="site-footer__copy">
          © {year} AWS Student Builder Group UNAM
        </p>
      </div>
    </footer>
  );
}
