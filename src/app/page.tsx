import Link from "next/link";
import { AboutHero } from "@/components/about-hero";
import { RingHero } from "@/components/ring-hero";
import { ProjectTile } from "@/components/project-tile";
import { projects } from "@/lib/content";

export default function Home() {
  const featured = projects.filter((p) => p.featured);

  return (
    <>
      <AboutHero />

      <RingHero />

      <section aria-labelledby="secilmis" className="gutter pt-24">
        <div className="hairline mb-10 flex items-end justify-between border-b pb-4">
          <h2 id="secilmis" className="display text-[clamp(2.5rem,6vw,5.5rem)]">
            Seçilmiş işler
          </h2>
          <Link href="/isler" className="mb-2 hover:text-cobalt">
            Bütün işler ({projects.length})
          </Link>
        </div>

        <div className="grid gap-x-6 gap-y-16 md:grid-cols-12">
          {featured.map((p, i) => {
            const layout = [
              "md:col-span-7",
              "md:col-span-4 md:col-start-9 md:mt-40",
              "md:col-span-5 md:col-start-2",
              "md:col-span-6 md:col-start-7 md:-mt-24",
            ][i % 4];
            return (
              <div key={p.slug} className={layout}>
                <ProjectTile project={p} ratio={i % 3 === 0 ? "aspect-[5/4]" : "aspect-[4/5]"} />
              </div>
            );
          })}
        </div>
      </section>

    </>
  );
}
