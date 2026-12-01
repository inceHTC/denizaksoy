import Link from "next/link";
import { site } from "@/lib/content";
import { BackToTop, CopyEmail } from "./footer-actions";

const pages = [
  { href: "/", label: "Ana sayfa" },
  { href: "/isler", label: "İşler" },
  { href: "/hakkimda", label: "Hakkımda" },
  { href: "/iletisim", label: "İletişim" },
];

export function Footer() {
  return (
    <footer className="gutter mt-32 pb-[var(--gutter)]">
      <div className="overflow-hidden rounded-[28px] bg-graphite px-[clamp(1.5rem,4vw,4rem)] pt-[clamp(3rem,7vw,6rem)] pb-8 text-fog">
        {/* Çağrı */}
        <p className="text-fog/55">{site.availability}</p>
        <h2 className="display mt-4 max-w-[14ch] text-[clamp(3rem,8vw,8.5rem)] [font-variation-settings:'wdth'_80,'opsz'_96]">
          Bir projen mi var?
        </h2>
        <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4">
          <a
            href={`mailto:${site.email}`}
            className="font-display text-[clamp(1.5rem,3vw,2.75rem)] font-semibold tracking-tight underline decoration-fog/30 decoration-2 underline-offset-[0.2em] transition-colors hover:text-cobalt-soft hover:decoration-cobalt-soft"
          >
            {site.email}
          </a>
          <CopyEmail email={site.email} />
          <Link
            href="/iletisim"
            className="rounded-full bg-cobalt px-5 py-2 text-sm text-white transition-colors hover:bg-white hover:text-graphite"
          >
            Formu doldur
          </Link>
        </div>

        {/* Bağlantılar */}
        <div className="mt-[clamp(4rem,8vw,7rem)] grid grid-cols-2 gap-x-6 gap-y-10 border-t border-fog/15 pt-8 text-[15px] md:grid-cols-4">
          <nav aria-label="Alt menü">
            <p className="mb-3 text-fog/50">Sayfalar</p>
            <ul className="space-y-1.5">
              {pages.map((p) => (
                <li key={p.href}>
                  <Link href={p.href} className="transition-colors hover:text-cobalt-soft">
                    {p.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div>
            <p className="mb-3 text-fog/50">Sosyal</p>
            <ul className="space-y-1.5">
              {site.socials.map((s) => (
                <li key={s.label}>
                  <a href={s.href} target="_blank" rel="noreferrer" className="transition-colors hover:text-cobalt-soft">
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="mb-3 text-fog/50">Stüdyo</p>
            <p>{site.city}, Türkiye</p>
            <p className="text-fog/70">Hafta içi 10.00 – 18.00</p>
          </div>
          <div>
            <p className="mb-3 text-fog/50">{site.name}</p>
            <p className="max-w-[26ch] text-fog/70">{site.role}. Markalar için render, set ve durağan görseller.</p>
          </div>
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 text-sm text-fog/50">
          <p>© 2026 {site.name}. Tüm hakları saklıdır.</p>
          <BackToTop />
        </div>
      </div>
    </footer>
  );
}
