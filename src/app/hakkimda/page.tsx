import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/content";
import portrait from "../../../public/deniz-aksoy.jpg";

export const metadata: Metadata = { title: "Hakkımda" };

const process = [
  ["Dinlemek", "Ürünü, markayı ve görselin nerede yaşayacağını anlamak için bir ilk görüşme."],
  ["Taslak", "Işık, malzeme ve kompozisyon için kaba render'lar ya da referans panoları."],
  ["Üretim", "Modelleme, set kurulumu, çekim ya da render. Her aşamada paylaşılan ara sonuçlar."],
  ["Teslim", "Her mecra için kırpılmış, renk düzeltmesi yapılmış dosyalar."],
];

const recognition = [
  ["2025", "Kristal Elma", "Zanaat, CGI"],
  ["2024", "ADC*E", "Gümüş, fotoğraf"],
  ["2023", "Behance", "Öne çıkan proje"],
  ["2022", "D&AD", "Kısa liste"],
];

const clients = ["Ege Zeytinevi", "Kubbe Sanat Vakfı", "Lumen Su", "Vela Parfüm", "Nox Saat", "Kalıp Atölye", "Prizma Optik", "Arı Kozmetik", "Oda Mobilya", "Rosa Atelier", "Akustik Lab", "Kahve Evi"];

export default function AboutPage() {
  return (
    <div className="gutter pt-32">
      <div className="grid gap-10 md:grid-cols-12">
        <h1 className="display text-[clamp(4rem,12vw,11rem)] md:col-span-12 [font-variation-settings:'wdth'_75,'opsz'_96]">
          Hakkımda
        </h1>
        <div className="relative aspect-[4/5] overflow-hidden rounded-md bg-fog-2 md:col-span-5">
          <Image src={portrait} alt={`${site.name}, elinde bir fotoğraf makinesiyle`} fill priority placeholder="blur" sizes="(min-width:768px) 40vw, 100vw" className="object-cover object-[50%_40%] grayscale" />
        </div>
        <div className="md:col-span-6 md:col-start-7">
          <p className="text-[clamp(1.5rem,2.4vw,2.2rem)] leading-[1.2] tracking-[-0.02em]">
            Ben {site.name}. {site.city}&apos;da bağımsız çalışan bir sanat yönetmeni ve 3D sanatçıyım. Henüz üretilmemiş
            ürünleri görünür kılıyorum; bazen bir render ile, bazen gerçek bir sette.
          </p>
          <div className="mt-8 max-w-[60ch] space-y-4 text-stone">
            <p>
              Grafik tasarım okudum, ilk yıllarımı bir reklam ajansının prodüksiyon ekibinde geçirdim. 2015&apos;ten beri
              kendi stüdyomda çalışıyorum ve projeye göre küçük ekipler kuruyorum.
            </p>
            <p>
              İşlerimin ortak noktası malzeme. Bir yüzeyin ışığı nasıl tuttuğu, bir kumaşın nasıl düştüğü, camın
              arkasında ne göründüğü. Görsel inandırıcıysa ürün de inandırıcı olur.
            </p>
          </div>
          <Link href="/iletisim" className="mt-8 inline-block border-b border-graphite pb-0.5 hover:border-cobalt hover:text-cobalt">
            Birlikte çalışalım
          </Link>
        </div>
      </div>

      <section className="mt-32" aria-labelledby="surec">
        <h2 id="surec" className="display text-[clamp(2.5rem,6vw,5rem)]">Nasıl çalışıyorum</h2>
        <ol className="hairline mt-10 grid border-t md:grid-cols-4">
          {process.map(([t, d], i) => (
            <li key={t} className="hairline border-b py-6 md:border-b-0 md:border-r md:pr-6 md:last:border-r-0 md:[&:not(:first-child)]:pl-6">
              <span className="tnum text-cobalt">{i + 1}</span>
              <h3 className="mt-8 font-display text-2xl font-semibold tracking-tight">{t}</h3>
              <p className="mt-2 text-stone">{d}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="mt-32 grid gap-16 md:grid-cols-2">
        <div>
          <h2 className="font-display text-2xl font-semibold tracking-tight">Ödüller</h2>
          <ul className="mt-6">
            {recognition.map(([y, a, n]) => (
              <li key={a} className="hairline grid grid-cols-[4rem_1fr_auto] gap-4 border-t py-3 last:border-b">
                <span className="tnum text-stone">{y}</span>
                <span>{a}</span>
                <span className="text-stone">{n}</span>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="font-display text-2xl font-semibold tracking-tight">Birlikte çalıştığım markalar</h2>
          <p className="mt-6 text-[clamp(1.4rem,2.2vw,2rem)] leading-[1.25] tracking-[-0.02em]">
            {clients.join(", ")}.
          </p>
        </div>
      </section>
    </div>
  );
}
