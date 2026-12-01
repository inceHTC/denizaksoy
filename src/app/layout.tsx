import type { Metadata } from "next";
import { Suspense } from "react";
import { Bricolage_Grotesque, Instrument_Sans } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { SmoothScroll } from "@/components/smooth-scroll";
import { site } from "@/lib/content";

const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin", "latin-ext"],
  axes: ["opsz", "wdth"],
});

const instrument = Instrument_Sans({
  variable: "--font-instrument",
  subsets: ["latin", "latin-ext"],
});

export const metadata: Metadata = {
  title: { default: `${site.name}: ${site.role}`, template: `%s | ${site.name}` },
  description: `${site.name}, ${site.city} merkezli ${site.role.toLowerCase()}. Markalar için render, set ve durağan görseller.`,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="tr" className={`${bricolage.variable} ${instrument.variable} antialiased`}>
      <body className="min-h-dvh flex flex-col">
        <Suspense fallback={null}>
          <SmoothScroll />
        </Suspense>
        <a
          href="#icerik"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-graphite focus:text-fog focus:px-4 focus:py-2"
        >
          İçeriğe geç
        </a>
        <Suspense fallback={null}>
          <Header />
        </Suspense>
        <main id="icerik" className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
