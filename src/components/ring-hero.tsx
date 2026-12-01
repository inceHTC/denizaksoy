"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { disciplines, img, projects, site, type Discipline } from "@/lib/content";

const TAU = Math.PI * 2;
const ease = [0.16, 1, 0.3, 1] as const;

export function RingHero({ title = "İşler" }: { title?: string }) {
  const [filter, setFilter] = useState<Discipline | null>(null);
  const [hovered, setHovered] = useState<number | null>(null);
  const [entered, setEntered] = useState(false);
  const [settled, setSettled] = useState(false);
  const [dims, setDims] = useState({ r: 520, w: 190 });

  const ringRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const cardRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const angle = useRef(0);
  const velocity = useRef(0);
  const target = useRef<number | null>(null);
  const drag = useRef({ active: false, x: 0, moved: 0 });
  const paused = useRef(false);

  const visible = useMemo(
    () => projects.map((p, i) => (!filter || p.disciplines.includes(filter) ? i : -1)).filter((i) => i >= 0),
    [filter],
  );
  const thetas = useMemo(() => {
    const m = new Map<number, number>();
    visible.forEach((idx, k) => m.set(idx, (k / visible.length) * TAU));
    return m;
  }, [visible]);
  const thetasRef = useRef(thetas);
  useEffect(() => {
    thetasRef.current = thetas;
  }, [thetas]);

  // Boyutlar
  useEffect(() => {
    const resize = () => {
      const vw = window.innerWidth;
      const r = Math.min(vw * 0.42, 640);
      setDims({ r: Math.max(r, 150), w: Math.max(Math.min(r * 0.29, 180), 78) });
    };
    resize();
    window.addEventListener("resize", resize);
    let t2: ReturnType<typeof setTimeout>;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        setEntered(true);
        t2 = setTimeout(() => setSettled(true), 2400);
        io.disconnect();
      },
      { threshold: 0.35 },
    );
    if (sectionRef.current) io.observe(sectionRef.current);
    return () => {
      window.removeEventListener("resize", resize);
      io.disconnect();
      clearTimeout(t2);
    };
  }, []);

  // Döngü
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    const loop = () => {
      if (target.current !== null) {
        let diff = target.current - angle.current;
        diff = Math.atan2(Math.sin(diff), Math.cos(diff));
        angle.current += diff * 0.08;
        if (Math.abs(diff) < 0.001) target.current = null;
      } else if (!drag.current.active) {
        const idle = reduce || paused.current ? 0 : -0.0016;
        velocity.current += (idle - velocity.current) * 0.04;
        angle.current += velocity.current;
      }
      if (ringRef.current) {
        ringRef.current.style.transform = `rotateX(-15deg) rotateY(${angle.current}rad)`;
      }
      cardRefs.current.forEach((el, i) => {
        if (!el) return;
        const th = thetasRef.current.get(i);
        if (th === undefined) return;
        const depth = (Math.cos(th + angle.current) + 1) / 2; // 1 = öne bakıyor
        el.style.setProperty("--depth", depth.toFixed(3));
      });
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, []);

  const onPointerDown = (e: React.PointerEvent) => {
    drag.current = { active: true, x: e.clientX, moved: 0 };
    target.current = null;
  };
  const onPointerMove = (e: React.PointerEvent) => {
    if (!drag.current.active) return;
    const dx = e.clientX - drag.current.x;
    drag.current.x = e.clientX;
    drag.current.moved += Math.abs(dx);
    const step = dx * 0.0045;
    angle.current += step;
    velocity.current = step;
  };
  const endDrag = () => {
    drag.current.active = false;
  };

  const shown = hovered !== null ? projects[hovered] : null;

  return (
    <section
      ref={sectionRef}
      aria-label="Seçilmiş işler"
      className="relative h-[100svh] min-h-[640px] cursor-grab touch-pan-y select-none overflow-hidden active:cursor-grabbing"
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={endDrag}
      onPointerLeave={endDrag}
      onPointerCancel={endDrag}
    >
      <div className="absolute inset-0 [perspective:1700px]">
        <div className="absolute left-1/2 top-[56%] [transform-style:preserve-3d] md:top-[47%]">
          {/* İsim, halkanın içinden geçiyor */}
          <h2
            className="display pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-[calc(50%+11rem)] whitespace-nowrap text-center text-[clamp(4.5rem,13.5vw,14rem)] md:-translate-y-1/2 [font-variation-settings:'wdth'_75,'opsz'_96]"
            aria-label={title}
          >
            {title.split(" ").map((word, w) => (
              <span key={w} className="block md:inline-block">
                {w > 0 && <span className="hidden md:inline">{" "}</span>}
                {word.split("").map((ch, i) => (
                  <motion.span
                    key={i}
                    aria-hidden="true"
                    className="inline-block"
                    initial={{ y: "0.6em", opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    viewport={{ once: true, amount: 0.5 }}
                    transition={{ delay: 0.25 + (w * 6 + i) * 0.035, duration: 1, ease }}
                  >
                    {ch}
                  </motion.span>
                ))}
              </span>
            ))}
          </h2>

          <div ref={ringRef} className="absolute [transform-style:preserve-3d]">
            {projects.map((p, i) => {
              const th = thetas.get(i);
              const isOn = th !== undefined;
              const h = dims.w * 1.3;
              return (
                <Link
                  key={p.slug}
                  href={`/isler/${p.slug}`}
                  ref={(el) => {
                    cardRefs.current[i] = el;
                  }}
                  draggable={false}
                  tabIndex={isOn ? 0 : -1}
                  aria-hidden={!isOn}
                  aria-label={`${p.title}, ${p.client}, ${p.year}`}
                  onClickCapture={(e) => {
                    if (drag.current.moved > 6) e.preventDefault();
                  }}
                  onMouseEnter={() => {
                    setHovered(i);
                    paused.current = true;
                  }}
                  onMouseLeave={() => {
                    setHovered(null);
                    paused.current = false;
                  }}
                  onFocus={() => {
                    setHovered(i);
                    paused.current = true;
                    if (th !== undefined) target.current = -th;
                  }}
                  onBlur={() => {
                    setHovered(null);
                    paused.current = false;
                  }}
                  className="group absolute block overflow-hidden rounded-[14px] bg-fog-2 outline-offset-4 [backface-visibility:visible]"
                  style={{
                    width: dims.w,
                    height: h,
                    left: -dims.w / 2,
                    top: -h / 2,
                    transform: isOn && entered
                      ? `rotateY(${th}rad) translateZ(${dims.r}px)`
                      : `rotateY(${th ?? 0}rad) translateZ(0px) scale(0.2)`,
                    opacity: isOn && entered
                      ? hovered !== null && hovered !== i
                        ? 0.22
                        : "calc(0.4 + var(--depth, 1) * 0.6)"
                      : 0,
                    pointerEvents: isOn ? "auto" : "none",
                    transition: "transform 1.4s var(--ease-out-expo), opacity .5s ease",
                    transitionDelay: settled ? "0ms" : `${300 + i * 55}ms`,
                  }}
                >
                  <Image
                    src={img(p.cover, 600)}
                    alt=""
                    fill
                    sizes="220px"
                    draggable={false}
                    priority={i < 6}
                    className="object-cover transition-transform duration-700 ease-out-expo group-hover:scale-110"
                  />
                </Link>
              );
            })}
          </div>
        </div>
      </div>

      {/* Alt bilgi satırı */}
      <div className="gutter pointer-events-none absolute inset-x-0 bottom-0 grid gap-6 pb-6 md:grid-cols-[1fr_auto] md:items-end">
        <div className="min-h-[4.5rem] min-w-0" aria-live="polite">
          <AnimatePresence mode="wait">
            {shown ? (
              <motion.div
                key={shown.slug}
                initial={{ y: 12, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -8, opacity: 0 }}
                transition={{ duration: 0.35, ease }}
              >
                <p className="display text-4xl md:text-5xl">{shown.title}</p>
                <p className="mt-2 text-stone">
                  {shown.client}, {shown.year}
                </p>
              </motion.div>
            ) : (
              <motion.p
                key="intro"
                className="max-w-sm text-[15px] text-stone"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ delay: entered ? 0 : 1, duration: 0.4 }}
              >
                {site.role}. Halkayı sürükleyin, bir işin üzerine gelin, açmak için tıklayın.
              </motion.p>
            )}
          </AnimatePresence>
        </div>

        <div role="group" aria-label="Disipline göre filtrele" className="pointer-events-auto flex min-w-0 flex-wrap gap-1.5 text-sm">
          {[null, ...disciplines].map((d) => {
            const count = d ? projects.filter((p) => p.disciplines.includes(d)).length : projects.length;
            const active = filter === d;
            return (
              <button
                key={d ?? "all"}
                onPointerDown={(e) => e.stopPropagation()}
                onClick={() => setFilter(d)}
                aria-pressed={active}
                className={`rounded-full border px-3.5 py-1.5 transition-colors ${
                  active ? "border-graphite bg-graphite text-fog" : "hairline bg-fog/60 backdrop-blur hover:border-graphite"
                }`}
              >
                {d ?? "Hepsi"} <span className="tnum opacity-55">{count}</span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
