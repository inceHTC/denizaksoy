"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { site } from "@/lib/content";
import portrait from "../../public/deniz-aksoy.jpg";

const ease = [0.16, 1, 0.3, 1] as const;

export function AboutHero() {
  return (
    <section
      aria-labelledby="tanitim"
      className="gutter @container flex min-h-[100svh] flex-col justify-end pb-12 pt-28"
    >
      {/* İsim: ekran genişliğinde tek satır */}
      <h1
        id="tanitim"
        aria-label={site.name}
        className="display overflow-hidden whitespace-nowrap pb-[0.04em] text-[calc(100cqw/4.86)] leading-[0.8] [font-variation-settings:'wdth'_75,'opsz'_96]"
      >
        <motion.span
          aria-hidden="true"
          className="block"
          initial={{ y: "100%" }}
          animate={{ y: 0 }}
          transition={{ delay: 0.15, duration: 1.1, ease }}
        >
          {site.name}
        </motion.span>
      </h1>

      <div className="hairline mt-6 flex flex-col gap-8 border-t pt-6 md:flex-row md:gap-12">
        {/* Fotoğraf */}
        <motion.div
          initial={{ clipPath: "inset(100% 0 0 0)" }}
          animate={{ clipPath: "inset(0% 0 0 0)" }}
          transition={{ delay: 0.35, duration: 1.2, ease }}
          className="relative order-2 aspect-[4/5] w-full overflow-hidden rounded-md bg-fog-2 md:order-none md:h-[34svh] md:min-h-[260px] md:w-auto md:shrink-0"
        >
          <motion.div
            className="absolute inset-0"
            initial={{ scale: 1.15 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.35, duration: 1.8, ease }}
          >
            <Image
              src={portrait}
              alt={`${site.name}, elinde bir fotoğraf makinesiyle`}
              fill
              priority
              placeholder="blur"
              sizes="(min-width:768px) 25vw, 100vw"
              className="object-cover object-[50%_40%] grayscale"
            />
          </motion.div>
        </motion.div>

        {/* Tanıtım */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.9, ease }}
          className="flex flex-1 flex-col justify-between gap-8"
        >
          <p className="max-w-[26ch] text-[clamp(1.5rem,2.6vw,2.6rem)] leading-[1.12] tracking-[-0.025em]">
            {site.city}&apos;da bağımsız çalışan bir sanat yönetmeni ve 3D sanatçıyım. Henüz üretilmemiş ürünleri
            görünür kılıyorum.
          </p>
          <div className="flex flex-wrap gap-3 text-[15px]">
            <Link href="/hakkimda" className="rounded-full bg-graphite px-5 py-2.5 text-fog transition-colors hover:bg-cobalt">
              Hakkımda
            </Link>
            <Link href="/iletisim" className="hairline rounded-full border px-5 py-2.5 transition-colors hover:border-graphite">
              İletişime geç
            </Link>
          </div>
        </motion.div>

        {/* Kısa bilgiler */}
        <motion.dl
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.9 }}
          className="hidden w-60 shrink-0 content-start gap-5 text-[15px] lg:grid"
        >
          <div>
            <dt className="text-stone">Uzmanlık</dt>
            <dd>CGI, natürmort, kampanya</dd>
          </div>
          <div>
            <dt className="text-stone">Konum</dt>
            <dd>{site.city}</dd>
          </div>
          <div>
            <dt className="text-stone">Durum</dt>
            <dd>{site.availability}</dd>
          </div>
        </motion.dl>
      </div>
    </section>
  );
}
