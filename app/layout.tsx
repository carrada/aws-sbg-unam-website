import type { Metadata } from "next";
import amazonEmber, { amazonEmberDisplay } from "./fonts";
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
        className={`${amazonEmber.variable} ${amazonEmberDisplay.variable} ${amazonEmber.className} antialiased`}
      >
        <SiteLoader />
        <div className="min-h-screen bg-[#151d25] text-white">
          <SiteCardNav />
          {children}
          <footer className="border-t border-white/10 px-6 py-8 text-center text-sm text-white/50">
            © {new Date().getFullYear()} AWS Student Builder Group UNAM
          </footer>
        </div>
      </body>
    </html>
  );
}
