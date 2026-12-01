"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion, useMotionValue, useSpring } from "motion/react";
import { disciplines, img, projects, type Discipline } from "@/lib/content";
import { ProjectTile } from "./project-tile";

const ease = [0.16, 1, 0.3, 1] as const;

export function WorkIndex() {
  const [filter, setFilter] = useState<Discipline | null>(null);
  const [view, setView] = useState<"grid" | "list">("grid");
  const [preview, setPreview] = useState<number | null>(null);

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 260, damping: 28 });
  const sy = useSpring(y, { stiffness: 260, damping: 28 });

  const list = projects.filter((p) => !filter || p.disciplines.includes(filter));

  return (
    <>
      <div className="hairline sticky top-0 z-30 -mx-[var(--gutter)] mb-10 flex flex-wrap items-center justify-between gap-4 border-b bg-fog/85 px-[var(--gutter)] py-3 backdrop-blur-md">
        <div role="group" aria-label="Disipline göre filtrele" className="flex flex-wrap gap-1.5 text-sm">
          {[null, ...disciplines].map((d) => {
            const active = filter === d;
            const count = d ? projects.filter((p) => p.disciplines.includes(d)).length : projects.length;
            return (
              <button
                key={d ?? "all"}
                onClick={() => setFilter(d)}
                aria-pressed={active}
                className={`rounded-full border px-3.5 py-1.5 transition-colors ${
                  active ? "border-graphite bg-graphite text-fog" : "hairline hover:border-graphite"
                }`}
              >
                {d ?? "Hepsi"} <span className="tnum opacity-55">{count}</span>
              </button>
            );
          })}
        </div>
        <div role="group" aria-label="Görünüm" className="flex rounded-full bg-fog-2 p-1 text-sm">
          {(["grid", "list"] as const).map((v) => (
            <button
              key={v}
              onClick={() => setView(v)}
              aria-pressed={view === v}
              className="relative rounded-full px-4 py-1"
            >
              {view === v && (
                <motion.span layoutId="view-pill" className="absolute inset-0 rounded-full bg-fog shadow-sm" />
              )}
              <span className="relative">{v === "grid" ? "Izgara" : "Liste"}</span>
            </button>
          ))}
        </div>
      </div>

      {view === "grid" ? (
        <motion.div layout className="grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {list.map((p, i) => (
              <motion.div
                key={p.slug}
                layout
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.7, ease, delay: i * 0.03 }}
                className={i % 3 === 1 ? "lg:mt-16" : ""}
              >
                <ProjectTile project={p} sizes="(min-width:1024px) 31vw, (min-width:640px) 48vw, 100vw" />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      ) : (
        <div
          onMouseMove={(e) => {
            x.set(e.clientX);
            y.set(e.clientY);
          }}
          onMouseLeave={() => setPreview(null)}
        >
          <ul className="group/list">
            {list.map((p) => {
              const idx = projects.indexOf(p);
              return (
                <li key={p.slug} className="hairline border-b first:border-t">
                  <Link
                    href={`/isler/${p.slug}`}
                    onMouseEnter={() => setPreview(idx)}
                    onFocus={() => setPreview(null)}
                    className="grid grid-cols-[1fr_auto] items-baseline gap-4 py-5 transition-[color,padding] duration-500 ease-out-expo group-hover/list:text-stone hover:!text-graphite md:grid-cols-[2fr_1.2fr_1.4fr_4rem] md:hover:pl-4"
                  >
                    <span className="display text-[clamp(1.8rem,3.4vw,3rem)] [font-variation-settings:'wdth'_90,'opsz'_48]">
                      {p.title}
                    </span>
                    <span className="hidden md:block">{p.client}</span>
                    <span className="hidden text-stone md:block">{p.disciplines.join(", ")}</span>
                    <span className="tnum text-right">{p.year}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
          <motion.div
            aria-hidden="true"
            className="pointer-events-none fixed left-0 top-0 z-40 hidden aspect-[4/5] w-60 overflow-hidden rounded-md md:block"
            style={{ x: sx, y: sy, translateX: "-50%", translateY: "-50%" }}
            animate={{ opacity: preview !== null ? 1 : 0, scale: preview !== null ? 1 : 0.85 }}
            transition={{ duration: 0.3 }}
          >
            {projects.map((p, i) => (
              <Image
                key={p.slug}
                src={img(p.cover, 600)}
                alt=""
                fill
                sizes="240px"
                className={`object-cover transition-opacity duration-300 ${preview === i ? "opacity-100" : "opacity-0"}`}
              />
            ))}
          </motion.div>
        </div>
      )}
    </>
  );
}
