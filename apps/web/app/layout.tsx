import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";
import { Providers } from "./providers";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "SELEX Ayuda",
  description: "Centro de Ayuda Interactivo de SELEX — resolvé, aprendé y explorá SELEX.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className={`${geistSans.variable} min-h-screen bg-slate-50 font-sans text-slate-900 antialiased`}>
        <Providers>
          <a
            href="#contenido-principal"
            className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-blue-700 focus:px-4 focus:py-2 focus:text-white"
          >
            Saltar al contenido principal
          </a>
          <SiteHeader />
          <main id="contenido-principal">{children}</main>
          <SiteFooter />
        </Providers>
      </body>
    </html>
  );
}
