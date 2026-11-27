import Image from "next/image";
import { profile } from "@/content/profile";
import { SectionHeading } from "@/app/components/ui/SectionHeading";

/** Proyek (#proyek) — design-system.md §2 poin 7, sumber: docs/Main.dc.html.
 *  Ghost "Karya Pilihan", tiga kartu proyek besar (gambar, judul, tipe,
 *  deskripsi, chip teknologi, tautan Demo/Kode bila tersedia).
 *  Animasi reveal via data-reveal (komponen Reveal, design-system.md §4.1). */

const { proyek, proyekUtama } = profile;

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

      {/* Tiga kartu proyek besar */}
      <div className="rs-projects grid grid-cols-3 gap-5">
        {proyekUtama.map((kartu, index) => {
          const tautan = kartu as {
            linkDemo?: string;
            linkKode?: string;
          };
          const linkDemo = tautan.linkDemo;
          const linkKode = tautan.linkKode;

          return (
          <article
            key={kartu.nama}
            className="rs-tile flex flex-col overflow-hidden rounded-card border border-border-dark bg-surface-dark"
            data-reveal="up"
            data-delay={index * 140}
          >
            <div className="relative aspect-[16/10] overflow-hidden">
              <Image
                className="object-cover object-left-top"
                src={kartu.gambar}
                alt={kartu.alt}
                fill
                sizes="(max-width: 1100px) 100vw, 33vw"
              />
            </div>
            <div className="flex flex-1 flex-col gap-3 p-[22px]">
              <div className="text-[13px] font-extrabold uppercase text-accent">
                {kartu.tipe}
              </div>
              <h3 className="m-0 font-display text-[30px] uppercase">
                {kartu.nama}
              </h3>
              <p className="m-0 text-[15px] leading-[1.6]">{kartu.deskripsi}</p>
              <ul className="m-0 flex list-none flex-wrap gap-2 p-0">
                {kartu.teknologi.map((teknologi) => (
                  <li
                    key={teknologi}
                    className="rounded-full border border-border-dark px-2.5 py-1 text-[12px] font-semibold text-muted"
                  >
                    {teknologi}
                  </li>
                ))}
              </ul>
              {(linkDemo || linkKode) && (
                <div className="mt-auto flex gap-6 pt-2 text-sm font-extrabold uppercase">
                  {linkDemo && (
                    <a
                      href={linkDemo}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Demo ${kartu.nama}`}
                      className="flex min-h-11 items-center border-b-2 border-accent"
                    >
                      Demo
                    </a>
                  )}
                  {linkKode && (
                    <a
                      href={linkKode}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Kode ${kartu.nama}`}
                      className="flex min-h-11 items-center border-b-2 border-accent"
                    >
                      Kode
                    </a>
                  )}
                </div>
              )}
            </div>
          </article>
          );
        })}
      </div>
    </section>
  );
}
