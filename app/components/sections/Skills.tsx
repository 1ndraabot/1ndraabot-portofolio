import Image from "next/image";
import { profile } from "@/content/profile";
import { SectionHeading } from "@/app/components/ui/SectionHeading";
import { warnaKartu } from "@/app/components/ui/warna";

/** Keahlian (#keahlian) — design-system.md §2 poin 8, sumber: docs/Main.dc.html.
 *  Latar foto gelap full-bleed, ghost "Alat & Teknologi", 4 kartu warna
 *  (teal/oranye/kuning/lime) berisi ilustrasi SVG dan chip teknologi.
 *  Animasi reveal via data-reveal (komponen Reveal, design-system.md §4.1). */

const { keahlian, kartuKeahlian } = profile;

/** Ilustrasi per kartu — warna diwarisi dari kartu (currentColor = text-bg). */
function Ilustrasi({ judul }: { judul: string }) {
  if (judul === "Frontend") {
    return (
      <svg
        viewBox="0 0 240 160"
        className="h-auto w-full"
        fill="none"
        stroke="currentColor"
        strokeWidth={3}
        aria-hidden="true"
      >
        <rect x="2" y="2" width="236" height="156" rx="10" />
        <path d="M2 30h236M20 52h110M20 68h80" />
        <rect x="150" y="46" width="70" height="46" fill="currentColor" />
        <rect x="20" y="108" width="60" height="34" />
        <rect x="90" y="108" width="60" height="34" />
        <rect x="160" y="108" width="60" height="34" />
      </svg>
    );
  }

  if (judul === "Backend") {
    return (
      <svg
        viewBox="0 0 240 160"
        className="h-auto w-full"
        fill="none"
        stroke="currentColor"
        strokeWidth={3}
        aria-hidden="true"
      >
        <ellipse cx="120" cy="34" rx="78" ry="22" fill="currentColor" />
        <path d="M42 34v92c0 12 35 22 78 22s78-10 78-22V34M42 66c0 12 35 22 78 22s78-10 78-22M42 96c0 12 35 22 78 22s78-10 78-22" />
      </svg>
    );
  }

  if (judul === "Alat Kerja") {
    return (
      <svg
        viewBox="0 0 240 160"
        className="h-auto w-full"
        fill="none"
        stroke="currentColor"
        strokeWidth={3}
        aria-hidden="true"
      >
        <rect x="2" y="2" width="236" height="156" rx="10" />
        <path d="M2 30h236" />
        <path d="M30 58l28 24-28 24M74 112h50" strokeWidth={8} />
      </svg>
    );
  }

  // Cara Kerja
  return (
    <svg
      viewBox="0 0 240 160"
      className="h-auto w-full"
      fill="none"
      stroke="currentColor"
      strokeWidth={3}
      aria-hidden="true"
    >
      <circle cx="86" cy="66" r="30" fill="currentColor" />
      <circle cx="162" cy="66" r="30" />
      <path d="M34 148c0-30 23-46 52-46s52 16 52 46M146 104c38-8 64 14 64 44" />
    </svg>
  );
}

export function Skills() {
  return (
    <section id="keahlian" className="rs-sec px-gutter pb-8 pt-32">
      {/* Latar foto gelap full-bleed */}
      <Image
        className="rs-bg object-cover"
        src="/images/latar-gelap.png"
        alt=""
        fill
        sizes="100vw"
        aria-hidden
      />

      {/* Teks ghost & stiker dekoratif */}
      <div className="rs-bg rs-ghost left-[8%] top-2">Alat &amp; Teknologi</div>
      <Image
        className="rs-bg rs-float animate-float left-[-180px] top-[240px] h-auto w-[330px]"
        src="/images/stiker-melayang-2.png"
        alt=""
        width={560}
        height={560}
        sizes="330px"
        aria-hidden
      />
      <Image
        className="rs-bg rs-float animate-float-slow right-[-170px] bottom-[-70px] h-auto w-[320px]"
        src="/images/stiker-melayang-1.png"
        alt=""
        width={560}
        height={560}
        sizes="320px"
        aria-hidden
      />

      {/* Pendamping + heading (heading di bawah paragraf saat wrap) */}
      <div
        className="mb-8 flex flex-wrap items-end justify-between gap-6 gap-x-12"
        data-reveal="up"
      >
        <p className="m-0 max-w-[420px] text-[17px] leading-[1.6]">
          {keahlian.pendamping}
        </p>
        <div className="ml-auto">
          <SectionHeading posisiBintang="kanan">
            {keahlian.heading}
          </SectionHeading>
        </div>
      </div>

      {/* Grid kartu keahlian */}
      <div className="rs-skills grid grid-cols-4 gap-5">
        {kartuKeahlian.map((kartu, index) => (
          <article
            key={kartu.judul}
            className={`flex flex-col gap-[22px] rounded-card p-6 ${warnaKartu[kartu.warna]}`}
            data-reveal="up"
            data-delay={index * 120}
          >
            <Ilustrasi judul={kartu.judul} />
            <h3 className="m-0 font-display text-[36px] uppercase">
              {kartu.judul}
            </h3>
            <ul className="m-0 flex list-none flex-wrap gap-2 p-0 text-[13px] font-semibold">
              {kartu.items.map((item) => (
                <li
                  key={item}
                  className="rounded-full border-2 border-bg px-3 py-1.5"
                >
                  {item}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
