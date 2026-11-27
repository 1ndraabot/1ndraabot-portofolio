import Image from "next/image";
import { profile } from "@/content/profile";

/** Hero (#atas) — design-system.md §2 poin 2, sumber: docs/Main.dc.html.
 *  Animasi reveal via data-reveal (komponen Reveal, design-system.md §4.1). */

// H1 = peran dipecah per kata: "Website" / "Developer".
const kataPeran = profile.peran.split(" ");

export function Hero() {
  return (
    <header id="atas" className="rs-sec px-gutter pb-14">
      {/* Latar foto gelap full-bleed, menjorok 80px ke belakang nav */}
      <div className="rs-bg left-0 top-[-80px] h-[calc(100%+80px)] w-full" aria-hidden>
        <Image
          src="/images/latar-gelap.png"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
      </div>

      {/* Stiker melayang dekoratif (alt kosong + aria-hidden) */}
      <Image
        className="rs-bg rs-float animate-float left-[-160px] top-6 h-auto w-[300px]"
        src="/images/stiker-melayang-1.png"
        alt=""
        width={560}
        height={560}
        sizes="300px"
        aria-hidden
      />
      <Image
        className="rs-bg rs-float rs-wide animate-float-slow left-[45%] top-2 h-auto w-[150px]"
        src="/images/stiker-melayang-2.png"
        alt=""
        width={560}
        height={560}
        sizes="150px"
        aria-hidden
      />

      <div className="relative pt-[clamp(104px,10vw,140px)]">
        {/* Stiker polaroid miring */}
        <Image
          className="animate-float absolute left-[1%] top-[18px] z-[2] h-auto w-[clamp(84px,10vw,144px)] -rotate-9 border-[5px] border-cream object-cover"
          src="/images/foto-kode.jpg"
          alt="Potongan kode website"
          width={600}
          height={600}
          sizes="144px"
        />
        <Image
          className="rs-hide animate-float-slow absolute left-[14%] top-[44px] h-auto w-[clamp(64px,7vw,100px)] rotate-7 border-4 border-cream object-cover"
          src="/images/foto-restoran.jpg"
          alt="Tampilan website restoran"
          width={600}
          height={600}
          sizes="100px"
        />

        {/* Bintang berputar */}
        <svg
          className="rs-wide animate-spin-slow absolute left-[31%] top-[38px] text-accent"
          width={64}
          height={64}
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M12 0C13 7 17 11 24 12C17 13 13 17 12 24C11 17 7 13 0 12C7 11 11 7 12 0Z" />
        </svg>

        {/* Tag terminal + label teknologi */}
        <div
          className="rs-tag absolute right-[-80px] top-[34px] z-[2] flex rotate-3 items-center"
          data-reveal="right"
          data-delay="250"
        >
          <Image
            className="h-auto w-[clamp(72px,7vw,96px)] border-4 border-cream object-cover"
            src="/images/foto-terminal.jpg"
            alt="Terminal saat menayangkan website"
            width={600}
            height={600}
            sizes="96px"
          />
          <div className="bg-accent py-2 pl-[18px] pr-24 font-display text-[clamp(16px,1.6vw,22px)] uppercase whitespace-nowrap text-bg">
            {profile.tagHero}
          </div>
        </div>

        {/* Judul besar dua kata */}
        <h1 className="relative m-0 flex flex-wrap justify-between gap-x-[0.2em] font-display text-hero font-normal uppercase">
          {kataPeran.map((kata, index) => (
            <span key={kata} data-reveal="up" data-delay={index * 140}>
              {kata}
            </span>
          ))}
        </h1>
      </div>

      {/* Perkenalan + CTA */}
      <div className="flex flex-wrap items-end justify-between gap-6 gap-x-12 pt-7 text-base leading-[1.6]">
        <p className="m-0 max-w-[400px] flex-[1_1_280px]" data-reveal="up" data-delay="260">
          {profile.intro.utama}
        </p>
        <p className="m-0 max-w-[380px] flex-[1_1_280px]" data-reveal="up" data-delay="340">
          {profile.intro.ketersediaan}
        </p>
        <div
          className="flex flex-wrap items-center gap-4 gap-x-7"
          data-reveal="up"
          data-delay="420"
        >
          <a
            href={profile.linkCv}
            className="rs-pill flex min-h-[52px] items-center gap-2.5 rounded-full bg-accent px-7 font-extrabold uppercase text-bg"
          >
            <svg
              width={18}
              height={20}
              viewBox="0 0 18 20"
              fill="none"
              stroke="currentColor"
              strokeWidth={2.4}
              aria-hidden="true"
            >
              <path d="M9 1v12M3 8l6 6 6-6M1 19h16" />
            </svg>
            Unduh CV
          </a>
          <a
            href="#kontak"
            className="flex min-h-11 items-center gap-2.5 border-b-2 border-accent font-semibold uppercase transition-colors hover:text-accent"
          >
            Hubungi saya
            <svg
              width={22}
              height={14}
              viewBox="0 0 22 14"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              aria-hidden="true"
            >
              <path d="M0 7h20M14 1l6 6-6 6" />
            </svg>
          </a>
        </div>
      </div>
    </header>
  );
}
