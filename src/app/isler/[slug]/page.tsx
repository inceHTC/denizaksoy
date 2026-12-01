import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProject, img, projects } from "@/lib/content";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/isler/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = getProject(slug);
  return p ? { title: p.title, description: p.summary } : {};
}

export default async function ProjectPage({ params }: PageProps<"/isler/[slug]">) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const i = projects.indexOf(project);
  const next = projects[(i + 1) % projects.length];

  const meta = [
    ["Müşteri", project.client],
    ["Yıl", String(project.year)],
    ["Rol", project.role],
    ["Araçlar", project.tools],
  ];

  return (
    <article>
      <header className="gutter pt-36">
        <Link href="/isler" className="text-sm text-stone hover:text-cobalt">
          Bütün işler
        </Link>
        <h1 className="display mt-6 text-[clamp(3.5rem,11vw,10rem)] [font-variation-settings:'wdth'_75,'opsz'_96]">
          {project.title}
        </h1>
        <p className="mt-6 max-w-xl text-xl leading-snug">{project.summary}</p>
        <dl className="hairline mt-12 grid grid-cols-2 gap-6 border-t pt-5 md:grid-cols-4">
          {meta.map(([k, v]) => (
            <div key={k}>
              <dt className="text-sm text-stone">{k}</dt>
              <dd className="mt-1">{v}</dd>
            </div>
          ))}
        </dl>
      </header>

      <div className="gutter mt-12">
        <div className="relative aspect-[16/10] overflow-hidden rounded-md bg-fog-2 md:aspect-[16/8]">
          <Image src={img(project.cover, 2400)} alt={project.title} fill priority sizes="100vw" className="object-cover" />
        </div>
      </div>

      <div className="gutter grid gap-8 py-24 md:grid-cols-12">
        <h2 className="font-display text-xl font-semibold md:col-span-3">Proje hakkında</h2>
        <div className="space-y-6 text-[clamp(1.15rem,1.6vw,1.45rem)] leading-[1.45] md:col-span-7 md:col-start-5 max-w-[62ch]">
          {project.body.map((para) => (
            <p key={para.slice(0, 20)}>{para}</p>
          ))}
        </div>
      </div>

      <div className="gutter grid gap-6 md:grid-cols-12">
        {project.gallery.map((g, k) => (
          <div
            key={g}
            className={`relative overflow-hidden rounded-md bg-fog-2 ${
              k === 0 ? "aspect-[4/5] md:col-span-5" : "aspect-[4/5] md:col-span-6 md:col-start-7 md:mt-32"
            }`}
          >
            <Image src={img(g, 1400)} alt={`${project.title}, süreç görseli ${k + 1}`} fill sizes="(min-width:768px) 45vw, 100vw" className="object-cover" />
          </div>
        ))}
      </div>

      <Link href={`/isler/${next.slug}`} className="gutter group mt-32 block">
        <div className="hairline grid items-end gap-6 border-t pt-8 md:grid-cols-12">
          <div className="md:col-span-8">
            <p className="text-stone">Sonraki proje</p>
            <p className="display mt-3 text-[clamp(3rem,9vw,8rem)] transition-colors group-hover:text-cobalt [font-variation-settings:'wdth'_75,'opsz'_96]">
              {next.title}
            </p>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-md md:col-span-4">
            <Image
              src={img(next.cover, 900)}
              alt=""
              fill
              sizes="(min-width:768px) 30vw, 100vw"
              className="object-cover transition-transform duration-[1200ms] ease-out-expo group-hover:scale-105"
            />
          </div>
        </div>
      </Link>
    </article>
  );
}
