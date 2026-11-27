import Image from "next/image";
import { profile } from "@/content/profile";
import { SectionHeading } from "@/app/components/ui/SectionHeading";
import { warnaKartu } from "@/app/components/ui/warna";

/** Tentang (#tentang) — design-system.md §2 poin 5, sumber: docs/Main.dc.html.
 *  Ghost text "Profil Developer", stiker melayang, karakter "{ }", media video
 *  perkenalan (placeholder, tanpa pemutar), dan 3 kartu fakta.
 *  Animasi reveal via data-reveal (komponen Reveal, design-system.md §4.1). */

const { tentang, media, fakta } = profile;

export function About() {
  return (
    <section id="tentang" className="rs-sec px-gutter pb-8 pt-32">
      {/* Teks ghost latar */}
      <div className="rs-bg rs-ghost left-0 top-2">Profil Developer</div>

      {/* Stiker & karakter dekoratif */}
      <Image
        className="rs-bg rs-float animate-float right-[-170px] top-[260px] h-auto w-[340px]"
        src="/images/stiker-melayang-2.png"
        alt=""
        width={560}
        height={560}
        sizes="340px"
        aria-hidden
      />
      <Image
        className="rs-bg rs-float animate-float-slow left-[-180px] bottom-[-80px] h-auto w-[340px]"
        src="/images/stiker-melayang-1.png"
        alt=""
        width={560}
        height={560}
        sizes="340px"
        aria-hidden
      />
      <div
        className="rs-bg rs-float rs-wide animate-float left-[48%] top-[108px] -rotate-12 font-display text-[110px] leading-none text-teal"
        aria-hidden
      >
        {"{ }"}
      </div>

      {/* Heading + pendamping */}
      <div
        className="mb-8 flex flex-wrap items-end justify-between gap-6 gap-x-12"
        data-reveal="up"
      >
        <SectionHeading>{tentang.heading}</SectionHeading>
        <p className="rs-right m-0 max-w-[480px] text-[17px] leading-[1.6]">
          {tentang.pendamping}
        </p>
      </div>

      {/* Media video perkenalan (placeholder) */}
      <div
        className="relative h-[clamp(260px,38vw,560px)] overflow-hidden"
        data-reveal="zoom"
      >
        <Image
          className="absolute inset-0 h-full w-full object-cover object-left-top"
          src={media.video.poster}
          alt="Editor kode sebagai sampul video perkenalan"
          fill
          sizes="100vw"
        />

        {/* Kolom kuning berisi foto diri + selotip (tersembunyi ≤700px) */}
        <div className="rs-hide absolute bottom-0 right-[9%] top-[8%] flex w-[24%] items-end bg-accent">
          <Image
            className="block h-auto w-full"
            src={media.fotoDiri.src}
            alt=""
            width={560}
            height={660}
            sizes="24vw"
          />
          <div className="absolute left-[-34px] top-[-4px] h-[26px] w-[90px] -rotate-[38deg] bg-tape" />
          <div className="absolute right-[-34px] top-[-4px] h-[26px] w-[90px] rotate-[38deg] bg-tape" />
        </div>

        {/* Tombol putar (placeholder — pemutar video di luar cakupan v1) */}
        <button
          type="button"
          aria-label="Putar video perkenalan"
          className="rs-pill absolute left-[calc(50%-52px)] top-[calc(50%-52px)] flex h-[104px] w-[104px] cursor-pointer items-center justify-center rounded-full border-0 bg-cream p-0 text-bg"
        >
          <svg
            className="ml-2"
            width={34}
            height={36}
            viewBox="0 0 34 36"
            aria-hidden="true"
          >
            <path d="M0 0L34 18L0 36Z" fill="currentColor" />
          </svg>
        </button>
        <div className="absolute left-1/2 top-[calc(50%+68px)] -translate-x-1/2 whitespace-nowrap rounded-full bg-cream px-4 py-2 text-[13px] font-semibold text-bg">
          {media.video.keterangan}
        </div>
      </div>

      {/* Kartu fakta */}
      <div className="rs-facts mt-5 grid grid-cols-3 gap-5">
        {fakta.map((faktaItem, index) => (
          <div
            key={faktaItem.label}
            className={`rounded-badge px-6 py-[22px] ${warnaKartu[faktaItem.warna]}`}
            data-reveal="up"
            data-delay={index * 120}
          >
            <div className="text-[13px] font-semibold uppercase">
              {faktaItem.label}
            </div>
            <div className="mt-1.5 font-display text-[30px] uppercase">
              {faktaItem.nilai}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
