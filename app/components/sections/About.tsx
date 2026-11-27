import Image from "next/image";
import { profile } from "@/content/profile";
import { SectionHeading } from "@/app/components/ui/SectionHeading";
import { warnaKartu } from "@/app/components/ui/warna";

/** Tentang (#tentang) — design-system.md §2 poin 5, sumber: docs/Main.dc.html.
 *  Ghost text "Profil Developer", stiker melayang, karakter "{ }", panel
 *  deskripsi diri + kolom foto (menggantikan video perkenalan), dan 3 kartu
 *  fakta. Animasi reveal via data-reveal (komponen Reveal, §4.1). */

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

      {/* Panel deskripsi diri + foto (menggantikan video perkenalan) */}
      <div className="flex flex-wrap items-stretch gap-5" data-reveal="zoom">
        <div className="flex min-w-0 flex-[999_1_520px] flex-col justify-center gap-5 rounded-card border border-border-dark bg-surface-dark p-[clamp(24px,4vw,52px)]">
          {tentang.deskripsiDiri.map((paragraf, index) => (
            <p
              key={index}
              className="m-0 text-[clamp(16px,1.35vw,19px)] leading-[1.75]"
            >
              {paragraf}
            </p>
          ))}
        </div>

        {/* Kolom kuning berisi foto diri + selotip (tersembunyi ≤700px) */}
        <div className="rs-hide relative flex min-h-[clamp(240px,26vw,400px)] w-[clamp(200px,22vw,300px)] flex-[0_1_300px] items-end justify-center self-stretch overflow-hidden bg-accent">
          <Image
            className="block h-auto w-full object-contain object-bottom"
            src={media.fotoDiri.src}
            alt="Foto diri Adhitya Raynar Indrasta"
            width={560}
            height={660}
            sizes="(max-width: 700px) 0px, 22vw"
          />
          <div className="absolute left-[-34px] top-[-4px] h-[26px] w-[90px] -rotate-[38deg] bg-tape" />
          <div className="absolute right-[-34px] top-[-4px] h-[26px] w-[90px] rotate-[38deg] bg-tape" />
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
