"use client";

import Image from "next/image";
import Link from "next/link";
import signature from "../../public/imza.png";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { site } from "@/lib/content";

const links = [
  { href: "/isler", label: "İşler" },
  { href: "/hakkimda", label: "Hakkımda" },
  { href: "/iletisim", label: "İletişim" },
];

function Clock() {
  const [time, setTime] = useState<string | null>(null);
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("tr-TR", {
      timeZone: "Europe/Istanbul",
      hour: "2-digit",
      minute: "2-digit",
    });
    const tick = () => setTime(fmt.format(new Date()));
    tick();
    const id = setInterval(tick, 10_000);
    return () => clearInterval(id);
  }, []);
  return (
    <span className="tnum text-stone">
      {site.city}, {time ?? "--:--"}
    </span>
  );
}

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const [prevPath, setPrevPath] = useState(pathname);
  if (pathname !== prevPath) {
    setPrevPath(pathname);
    setOpen(false);
  }
  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <>
      <header className="gutter absolute inset-x-0 top-0 z-50 flex items-center justify-between py-5 text-[15px]">
        <Link href="/" aria-label={`${site.name}, ana sayfa`} className="-ml-3 block rounded-full bg-fog/70 px-3 py-1 backdrop-blur-md">
          <Image src={signature} alt="" priority className="h-10 w-auto md:h-14" />
        </Link>

        <div className="hidden items-center gap-4 md:flex">
          <span className="rounded-full bg-fog/70 px-3 py-1 backdrop-blur-md"><Clock /></span>
          <nav aria-label="Ana menü" className="flex gap-1 rounded-full bg-fog/70 p-1 backdrop-blur-md">
            {links.map((l) => {
              const active = pathname.startsWith(l.href);
              return (
                <Link
                  key={l.href}
                  href={l.href}
                  aria-current={active ? "page" : undefined}
                  className="relative rounded-full px-4 py-1.5 transition-colors hover:text-cobalt"
                >
                  {active && (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 rounded-full bg-graphite"
                      transition={{ type: "spring", bounce: 0.2, duration: 0.5 }}
                    />
                  )}
                  <span className={`relative ${active ? "text-fog" : ""}`}>{l.label}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        <button
          className="relative z-[60] rounded-full bg-graphite px-4 py-1.5 text-fog ring-1 ring-fog/25 md:hidden"
          aria-expanded={open}
          aria-controls="mobil-menu"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? "Kapat" : "Menü"}
        </button>
      </header>

      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobil-menu"
            aria-label="Mobil menü"
            className="gutter fixed inset-0 z-40 flex flex-col justify-end bg-cobalt pb-10 text-white md:hidden"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <Link href="/" className="display py-2 text-6xl">Ana sayfa</Link>
            {links.map((l, i) => (
              <motion.div
                key={l.href}
                initial={{ y: 40, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.15 + i * 0.06, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              >
                <Link href={l.href} className="display block py-2 text-6xl">
                  {l.label}
                </Link>
              </motion.div>
            ))}
            <a href={`mailto:${site.email}`} className="mt-10 underline underline-offset-4">
              {site.email}
            </a>
          </motion.nav>
        )}
      </AnimatePresence>
    </>
  );
}
