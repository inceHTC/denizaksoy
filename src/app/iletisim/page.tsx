import type { Metadata } from "next";
import { site } from "@/lib/content";
import { ContactForm } from "./contact-form";

export const metadata: Metadata = { title: "İletişim" };

export default function ContactPage() {
  return (
    <div className="gutter grid gap-16 pt-32 md:grid-cols-12">
      <div className="md:col-span-5">
        <h1 className="display text-[clamp(4rem,11vw,10rem)] [font-variation-settings:'wdth'_75,'opsz'_96]">
          İletişim
        </h1>
        <p className="mt-8 max-w-sm text-lg">{site.availability} Genellikle 48 saat içinde yanıt veririm.</p>
        <div className="mt-10 space-y-1">
          <p className="text-sm text-stone">Doğrudan yazmak isterseniz</p>
          <a href={`mailto:${site.email}`} className="font-display text-2xl font-semibold tracking-tight hover:text-cobalt">
            {site.email}
          </a>
        </div>
      </div>
      <div className="md:col-span-6 md:col-start-7 md:pt-8">
        <ContactForm />
      </div>
    </div>
  );
}
