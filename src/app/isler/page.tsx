import type { Metadata } from "next";
import { WorkIndex } from "@/components/work-index";
import { projects } from "@/lib/content";

export const metadata: Metadata = { title: "İşler" };

export default function WorkPage() {
  return (
    <div className="gutter pt-32">
      <div className="mb-12 grid gap-6 md:grid-cols-12 md:items-end">
        <h1 className="display text-[clamp(4rem,12vw,11rem)] md:col-span-8 [font-variation-settings:'wdth'_75,'opsz'_96]">
          İşler
        </h1>
        <p className="max-w-sm text-stone md:col-span-4 md:mb-4">
          2022&apos;den bu yana markalar ve ajanslar için yaptığım {projects.length} proje. CGI, natürmort ve
          kampanya işleri bir arada.
        </p>
      </div>
      <WorkIndex />
    </div>
  );
}
