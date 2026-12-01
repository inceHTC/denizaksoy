import Image from "next/image";
import Link from "next/link";
import { img, type Project } from "@/lib/content";

export function ProjectTile({
  project,
  ratio = "aspect-[4/5]",
  sizes = "(min-width: 768px) 45vw, 100vw",
}: {
  project: Project;
  ratio?: string;
  sizes?: string;
}) {
  return (
    <Link href={`/isler/${project.slug}`} className="group block">
      <div className={`relative overflow-hidden rounded-md bg-fog-2 ${ratio}`}>
        <Image
          src={img(project.cover)}
          alt={project.title}
          fill
          sizes={sizes}
          className="object-cover transition-transform duration-[1200ms] ease-out-expo group-hover:scale-[1.04]"
        />
      </div>
      <div className="mt-3 flex items-baseline justify-between gap-4">
        <h3 className="font-display text-xl font-semibold tracking-tight group-hover:text-cobalt">
          {project.title}
        </h3>
        <p className="tnum shrink-0 text-sm text-stone">
          {project.client}, {project.year}
        </p>
      </div>
    </Link>
  );
}
