import Image from "next/image";
import { profile } from "@/content/profile";

/** Panel keahlian — design-system.md §2 poin 3, sumber: docs/Main.dc.html.
 *  Panel krem dengan grid-garis 72px, rounded sisi kanan, menjorok dari margin
 *  kanan. Isi: kolom stiker kiri, foto diri (placeholder), kolom stiker kanan.
 *  Animasi reveal via data-reveal (komponen Reveal, design-system.md §4.1). */

const { stikerKeahlian, media } = profile;

function LingkaranKiri() {
  return (
    <div className="flex h-[196px] w-[196px] -rotate-6 flex-col items-center justify-center gap-2 rounded-full bg-teal text-center" data-reveal="zoom">
      <svg
        width={48}
        height={30}
        viewBox="0 0 48 30"
        fill="none"
        stroke="currentColor"
        strokeWidth={2.5}
        aria-hidden="true"
      >
        <rect x={1.5} y={1.5} width={31} height={22} rx={2} />
        <path d="M8 28.5h18" />
        <rect x={36} y={9} width={10.5} height={19.5} rx={2} />
      </svg>
      <div className="font-display text-[30px] uppercase leading-[1.05]">
        {stikerKeahlian.lingkaranKiri.judul.map((baris) => (
          <span key={baris}>
            {baris}
            <br />
          </span>
        ))}
      </div>
      <div className="text-[11px] font-semibold uppercase leading-[1.35]">
        {stikerKeahlian.lingkaranKiri.keterangan.map((baris) => (
          <span key={baris}>
            {baris}
            <br />
          </span>
        ))}
      </div>
    </div>
  );
}

function LingkaranTeksMelingkar() {
  return (
    <div className="h-[200px] w-[200px] rounded-full bg-lime" data-reveal="zoom" data-delay="300">
      <svg
        className="animate-spin-slow"
        width={200}
        height={200}
        viewBox="0 0 200 200"
        role="img"
        aria-label="Kode rapi dan mudah dirawat"
      >
        <defs>
          <path id="rs-ring" d="M100 22a78 78 0 1 1 -0.1 0" />
        </defs>
        <text className="font-display" fontSize={23} fill="currentColor">
          <textPath href="#rs-ring" textLength={486} lengthAdjust="spacing">
            {stikerKeahlian.teksMelingkar}
          </textPath>
        </text>
        <path
          d="M82 80L60 100L82 120M118 80L140 100L118 120M108 74L92 126"
          fill="none"
          stroke="currentColor"
          strokeWidth={7}
        />
      </svg>
    </div>
  );
}

export function SkillsPanel() {
  return (
    <section
      aria-label="Keahlian utama"
      className="rs-grid-panel mr-panel-inset rounded-r-panel text-bg"
    >
      <div className="rs-sec flex flex-wrap items-stretch justify-center gap-x-6 pl-gutter pr-panel-pad">
        {/* Stiker dekoratif (tersembunyi ≤1100px) */}
        <Image
          className="rs-bg rs-float rs-wide animate-float left-[24%] top-2.5 h-auto w-[170px]"
          src="/images/stiker-melayang-1.png"
          alt=""
          width={560}
          height={560}
          sizes="170px"
          aria-hidden
        />
        <Image
          className="rs-bg rs-float rs-wide animate-float-slow right-[22%] bottom-[30px] h-auto w-[160px]"
          src="/images/stiker-melayang-3.png"
          alt=""
          width={560}
          height={560}
          sizes="160px"
          aria-hidden
        />

        {/* Kolom stiker kiri */}
        <div className="rs-stickers flex flex-[1_1_260px] flex-wrap content-evenly items-center justify-center gap-8 py-10">
          <LingkaranKiri />
          <div
            className="self-center whitespace-pre-line -rotate-7 rounded-badge bg-accent px-5 py-3.5 font-display text-[30px] uppercase leading-[1.12]"
            data-reveal="left"
            data-delay="140"
          >
            {stikerKeahlian.badge1}
          </div>
          <div
            className="whitespace-pre-line rotate-10 rounded-badge bg-orange px-5 py-3.5 font-display text-[28px] uppercase leading-[1.12]"
            data-reveal="up"
            data-delay="260"
          >
            {stikerKeahlian.badge2}
            <svg
              className="mt-1.5 block"
              width={96}
              height={14}
              viewBox="0 0 96 14"
              fill="none"
              stroke="currentColor"
              strokeWidth={3}
              aria-hidden="true"
            >
              <path d="M0 7h92M85 1l7 6-7 6" />
            </svg>
          </div>
        </div>

        {/* Foto diri (placeholder) */}
        <div
          className="rs-photo relative flex min-w-0 flex-[0_1_470px] flex-col items-center justify-end pt-10"
          data-reveal="up"
          data-delay="100"
        >
          <Image
            className="block h-auto w-full max-w-[470px]"
            src={media.fotoDiri.src}
            alt="Tempat untuk foto diri"
            width={560}
            height={660}
            sizes="(max-width: 1100px) 100vw, 470px"
          />
          <div className="absolute bottom-5 whitespace-nowrap rounded-full border-2 border-dashed border-bg bg-cream px-[18px] py-2 text-[13px] font-semibold">
            {media.fotoDiri.keterangan}
          </div>
        </div>

        {/* Kolom stiker kanan */}
        <div className="rs-stickers flex flex-[1_1_260px] flex-wrap content-evenly items-center justify-center gap-12 py-10">
          <div
            className="whitespace-pre-line rotate-8 rounded-badge bg-red px-[22px] py-3.5 text-center font-display text-[34px] uppercase leading-[1.12]"
            data-reveal="right"
            data-delay="180"
          >
            {stikerKeahlian.badge3}
          </div>
          <LingkaranTeksMelingkar />
        </div>
      </div>
    </section>
  );
}
