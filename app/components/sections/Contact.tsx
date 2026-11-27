import Image from "next/image";
import { profile } from "@/content/profile";

/** Kontak (#kontak) — design-system.md §2 poin 9, sumber: docs/Main.dc.html.
 *  Latar foto gelap, ghost bintang teal berputar, H2 raksasa "Ayo Kerja
 *  Bareng" berbayang, 2 foto miring di sisi, pill email/CV, dan baris kontak.
 *  Animasi reveal via data-reveal (komponen Reveal, design-system.md §4.1). */

const { kontakSeksi, kontak, linkCv } = profile;

export function Contact() {
  return (
    <section
      id="kontak"
      className="rs-sec flex flex-col items-center gap-10 px-gutter pb-24 pt-36"
    >
      {/* Latar foto gelap full-bleed */}
      <Image
        className="rs-bg object-cover"
        src="/images/latar-gelap.png"
        alt=""
        fill
        sizes="100vw"
        aria-hidden
      />

      {/* Stiker & bintang dekoratif */}
      <Image
        className="rs-bg rs-float animate-float left-[-120px] bottom-[-40px] h-auto w-[320px]"
        src="/images/stiker-melayang-3.png"
        alt=""
        width={560}
        height={560}
        sizes="320px"
        aria-hidden
      />
      <Image
        className="rs-bg rs-float animate-float-slow right-[-130px] top-10 h-auto w-[320px]"
        src="/images/stiker-melayang-2.png"
        alt=""
        width={560}
        height={560}
        sizes="320px"
        aria-hidden
      />
      <svg
        className="rs-bg rs-wide animate-spin-slow right-[16%] bottom-[150px] text-teal"
        width={90}
        height={90}
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M12 0C13 7 17 11 24 12C17 13 13 17 12 24C11 17 7 13 0 12C7 11 11 7 12 0Z" />
      </svg>

      {/* Heading raksasa diapit 2 foto miring */}
      <div className="relative flex w-full max-w-[1200px] justify-center py-6">
        <Image
          className="absolute left-[2%] top-[-24px] h-[clamp(110px,18vw,240px)] w-[clamp(96px,15vw,200px)] -rotate-14 object-cover object-left-top"
          src="/images/foto-kode.jpg"
          alt=""
          width={200}
          height={240}
          sizes="(max-width: 700px) 96px, 15vw"
          aria-hidden
          data-reveal="left"
        />
        <Image
          className="absolute bottom-[-24px] right-[2%] h-[clamp(110px,18vw,240px)] w-[clamp(96px,15vw,200px)] rotate-14 object-cover"
          src="/images/proyek/pasarpagi.jpg"
          alt=""
          width={200}
          height={240}
          sizes="(max-width: 700px) 96px, 15vw"
          aria-hidden
          data-reveal="right"
        />
        <h2
          className="relative m-0 text-center font-display text-[clamp(82px,15vw,216px)] leading-[1.06] uppercase text-shadow-kontak"
          data-reveal="zoom"
        >
          {kontakSeksi.heading1}
          <br />
          {kontakSeksi.heading2}
        </h2>
      </div>

      <p
        className="m-0 max-w-[460px] text-center text-[17px] leading-[1.6]"
        data-reveal="up"
      >
        {kontakSeksi.pendamping}
      </p>

      {/* Pill CTA */}
      <div
        className="flex flex-wrap justify-center gap-4"
        data-reveal="up"
        data-delay="120"
      >
        <a
          href={`mailto:${kontak.email}`}
          className="rs-pill flex min-h-14 items-center rounded-full bg-accent px-9 text-base font-extrabold uppercase text-bg"
        >
          Kirim email
        </a>
        <a
          href={linkCv}
          className="rs-pill flex min-h-14 items-center rounded-full border-2 border-cream bg-bg px-9 text-base font-extrabold uppercase"
        >
          Unduh CV
        </a>
      </div>

      {/* Baris kontak */}
      <div
        className="text-center text-sm text-muted"
        data-reveal="up"
        data-delay="200"
      >
        {kontak.email} · {kontak.github} · {kontak.linkedin} · {kontak.whatsapp}
      </div>
    </section>
  );
}
