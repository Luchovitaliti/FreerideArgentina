import type { Metadata } from "next";
import "./globals.css";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: {
    default: "Freeride Argentina — Competencia Oficial",
    template: "%s | Freeride Argentina",
  },
  description:
    "Freeride Argentina es la competencia de freeride más prestigiosa de Sudamérica. Esquí y snowboard extremo en los Andes argentinos.",
  keywords: ["freeride", "argentina", "esqui", "snowboard", "competencia", "andes", "nieve"],
  openGraph: {
    title: "Freeride Argentina",
    description: "Competencia de Freeride de Alto Nivel en los Andes Argentinos",
    type: "website",
    locale: "es_AR",
  },
  twitter: {
    card: "summary_large_image",
    title: "Freeride Argentina",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className="bg-[#202020] text-white antialiased">
        <Navigation />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
