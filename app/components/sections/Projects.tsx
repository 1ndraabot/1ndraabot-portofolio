import Image from "next/image";
import { profile } from "@/content/profile";
import { SectionHeading } from "@/app/components/ui/SectionHeading";

/** Proyek (#proyek) — design-system.md §2 poin 7, sumber: docs/Main.dc.html.
 *  Ghost "Karya Pilihan", grid bento 4 kolom (tile utama 2×2 + overlay demo)
 *  dan 3 kartu proyek rinci dengan link Demo/Kode.
 *  Animasi reveal via data-reveal (komponen Reveal, design-system.md §4.1). */

const { proyek, proyekTiles, proyekRinci } = profile;

export function Projects() {
  return (
    <section id="proyek" className="rs-sec px-gutter pb-8 pt-32">
      {/* Teks ghost, stiker & goyangan dekoratif */}
      <div className="rs-bg rs-ghost left-0 top-2">Karya Pilihan</div>
      <Image
        className="rs-bg rs-float animate-float right-[-220px] top-20 h-auto w-[320px]"
        src="/images/stiker-melayang-1.png"
        alt=""
        width={560}
        height={560}
        sizes="320px"
        aria-hidden
      />
      <Image
        className="rs-bg rs-float animate-float-slow left-[-170px] top-[55%] h-auto w-[320px]"
        src="/images/stiker-melayang-3.png"
        alt=""
        width={560}
        height={560}
        sizes="320px"
        aria-hidden
      />
      <svg
        className="rs-bg rs-float rs-wide animate-float left-[40%] top-[150px] text-accent"
        width={220}
        height={50}
        viewBox="0 0 220 50"
        fill="none"
        stroke="currentColor"
        strokeWidth={6}
        strokeLinecap="round"
        aria-hidden="true"
      >
        <path d="M4 26Q31 -8 58 26T112 26T166 26T216 26" />
      </svg>

      {/* Heading + pendamping */}
      <div
        className="mb-8 flex flex-wrap-reverse items-end justify-between gap-6 gap-x-12"
        data-reveal="up"
      >
        <SectionHeading>{proyek.heading}</SectionHeading>
        <p className="rs-right m-0 max-w-[440px] text-[17px] leading-[1.6]">
          {proyek.pendamping}
        </p>
      </div>

      {/* Grid bento tile proyek */}
      <div className="rs-works grid grid-cols-4 gap-5 [grid-auto-rows:clamp(170px,18vw,270px)]">
        {proyekTiles.map((tile, index) => {
          const besar = tile.ukuran === "besar";
          return (
            <figure
              key={tile.nama}
              className={`rs-tile relative m-0 overflow-hidden ${
                besar ? "col-span-2 row-span-2" : ""
              }`}
              data-reveal={besar ? "zoom" : "up"}
              data-delay={besar ? undefined : index * 100}
            >
              <Image
                className="block h-full w-full object-cover object-top"
                src={tile.gambar}
                alt={tile.alt}
                fill
                sizes={besar ? "(max-width: 700px) 100vw, 50vw" : "(max-width: 700px) 50vw, 25vw"}
              />
              <figcaption
                className={`absolute bottom-3 left-3 rounded-[6px] bg-bg text-cream ${
                  besar ? "px-3.5 py-2" : "px-2.5 py-1.5"
                }`}
              >
                <div
                  className={`font-display uppercase ${
                    besar ? "text-[24px]" : "text-[18px]"
                  }`}
                >
                  {tile.nama}
                </div>
                <div
                  className={`font-semibold ${
                    besar ? "text-xs" : "text-[11px]"
                  }`}
                >
                  {tile.tipe}
                </div>
              </figcaption>
              {tile.overlayDemo && tile.linkDemo && (
                <div className="absolute inset-0 flex items-center justify-center bg-overlay-dark">
                  <a
                    href={tile.linkDemo}
                    className="rs-pill flex min-h-11 items-center whitespace-nowrap rounded-full bg-cream px-[22px] text-sm font-semibold uppercase text-bg"
                  >
                    Lihat demo
                  </a>
                </div>
              )}
            </figure>
          );
        })}
      </div>

      {/* Kartu proyek rinci */}
      <div className="rs-row mt-5 grid grid-cols-3 gap-5">
        {proyekRinci.map((kartu, index) => (
          <article
            key={kartu.nama}
            className="rs-tile flex flex-col overflow-hidden rounded-card border border-border-dark bg-surface-dark"
            data-reveal="up"
            data-delay={index * 140}
          >
            <div className="relative h-[clamp(220px,22vw,300px)] overflow-hidden">
              <Image
                className="object-cover object-left-top"
                src={kartu.gambar}
                alt={kartu.alt}
                fill
                sizes="(max-width: 700px) 100vw, 33vw"
              />
            </div>
            <div className="flex flex-1 flex-col gap-2.5 p-[22px]">
              <h3 className="m-0 font-display text-[30px] uppercase">
                {kartu.nama}
              </h3>
              <p className="m-0 text-[15px] leading-[1.6]">{kartu.deskripsi}</p>
              <div className="text-[13px] text-muted">
                Peran: {kartu.peran} · {kartu.teknologi}
              </div>
              <div className="mt-auto flex gap-6 text-sm font-extrabold uppercase">
                <a
                  href={kartu.linkDemo}
                  aria-label={`Demo ${kartu.nama}`}
                  className="flex min-h-11 items-center border-b-2 border-accent"
                >
                  Demo
                </a>
                <a
                  href={kartu.linkKode}
                  aria-label={`Kode ${kartu.nama}`}
                  className="flex min-h-11 items-center border-b-2 border-accent"
                >
                  Kode
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
