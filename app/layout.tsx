import type { Metadata } from "next";
import amazonEmber, { amazonEmberDuospace, amazonEmberDisplay } from "./fonts";
import SiteFooter from "@/components/SiteFooter";
import SiteCardNav from "@/components/SiteCardNav";
import SiteLoader from "@/components/SiteLoader";
import "./globals.css";

export const metadata: Metadata = {
  title: "AWS Student Builder Group UNAM",
  description:
    "Comunidad estudiantil de AWS en la UNAM. Aprende cloud computing, construye proyectos y conecta con builders.",
  icons: {
    icon: "/awsunamlogo.png",
    shortcut: "/awsunamlogo.png",
    apple: "/awsunamlogo.png",
  },
  openGraph: {
    title: "AWS Student Builder Group UNAM",
    description:
      "Comunidad estudiantil de AWS en la UNAM. Aprende cloud computing, construye proyectos y conecta con builders.",
    type: "website",
    locale: "es_MX",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className="dark">
      <body
        className={`${amazonEmber.variable} ${amazonEmberDuospace.variable} ${amazonEmberDisplay.variable} ${amazonEmberDuospace.className} antialiased`}
      >
        <SiteLoader />
        <div className="min-h-screen bg-[#151d25] text-white">
          <SiteCardNav />
          {children}
          <SiteFooter />
        </div>
      </body>
    </html>
  );
}
