import Image from "next/image";
import { profile } from "@/content/profile";
import { SectionHeading } from "@/app/components/ui/SectionHeading";
import { SertifikatSlider } from "@/app/components/ui/SertifikatSlider";
import { warnaKartu } from "@/app/components/ui/warna";

/** Pengalaman (#pengalaman) — design-system.md §2 poin 6, sumber: docs/Main.dc.html.
 *  Latar foto gelap full-bleed, ghost "Perjalanan Karier", kolom "Kerja"
 *  (kartu gelap, badge periode warna bergantian), kolom "Pendidikan" (kartu
 *  terang), lalu blok Sertifikat full-width berupa slider horizontal.
 *  Animasi reveal via data-reveal (komponen Reveal, design-system.md §4.1). */

const { pengalaman, riwayatKerja, pendidikan, sertifikat } = profile;

export function Experience() {
  return (
    <section id="pengalaman" className="rs-sec px-gutter pb-8 pt-32">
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
      <div className="rs-bg rs-ghost left-[10%] top-2">Perjalanan Karier</div>
      <Image
        className="rs-bg rs-float animate-float left-[-190px] top-[300px] h-auto w-[340px]"
        src="/images/stiker-melayang-3.png"
        alt=""
        width={560}
        height={560}
        sizes="340px"
        aria-hidden
      />
      <Image
        className="rs-bg rs-float animate-float-slow right-[-140px] bottom-[-60px] h-auto w-[300px]"
        src="/images/stiker-melayang-2.png"
        alt=""
        width={560}
        height={560}
        sizes="300px"
        aria-hidden
      />
      <div
        className="rs-bg rs-float rs-wide animate-float-slow left-1/2 top-[108px] rotate-10 font-display text-[100px] leading-none text-red"
        aria-hidden
      >
        {"</>"}
      </div>

      {/* Pendamping + heading (heading di atas saat wrap) */}
      <div
        className="mb-10 flex flex-wrap-reverse items-end justify-between gap-6 gap-x-12"
        data-reveal="up"
      >
        <p className="m-0 max-w-[420px] text-[17px] leading-[1.6]">
          {pengalaman.pendamping}
        </p>
        <div className="ml-auto">
          <SectionHeading posisiBintang="kanan">
            {pengalaman.heading}
          </SectionHeading>
        </div>
      </div>

      {/* Dua kolom: kerja (lebar) + pendidikan (sempit) */}
      <div className="flex flex-wrap items-start gap-12">
        <div className="flex min-w-0 flex-[999_1_520px] flex-col gap-4">
          <h3 className="m-0 font-display text-[32px] uppercase text-accent">
            Kerja
          </h3>
          {riwayatKerja.map((kerja, index) => (
            <article
              key={kerja.jabatan}
              className="flex flex-wrap gap-3 gap-x-7 rounded-card border border-border-dark bg-surface-dark p-[26px]"
              data-reveal="left"
              data-delay={index * 120}
            >
              <div className="flex-[0_0_150px]">
                <span
                  className={`inline-block rounded-full px-3.5 py-1.5 text-[13px] font-extrabold ${warnaKartu[kerja.warna]}`}
                >
                  {kerja.periode}
                </span>
              </div>
              <div className="flex-[1_1_280px]">
                <h4 className="m-0 font-display text-[28px] uppercase">
                  {kerja.jabatan}
                </h4>
                <div className="mt-1 text-sm text-muted">{kerja.tempat}</div>
                {kerja.poin.length > 0 && (
                  <ul className="mt-3.5 list-disc pl-[18px] text-[15px] leading-[1.65]">
                    {kerja.poin.map((poin) => (
                      <li key={poin}>{poin}</li>
                    ))}
                  </ul>
                )}
              </div>
            </article>
          ))}
        </div>

        <div className="flex flex-[1_1_320px] flex-col gap-4">
          <h3 className="m-0 font-display text-[32px] uppercase text-accent">
            Pendidikan
          </h3>
          {pendidikan.map((item, index) => (
            <article
              key={item.nama}
              className={`rounded-card p-[26px] ${warnaKartu[item.warna]}`}
              data-reveal="right"
              data-delay={index * 120}
            >
              <div className="text-[13px] font-extrabold">{item.periode}</div>
              <h4 className="mb-1 mt-2 font-display text-[28px] uppercase">
                {item.nama}
              </h4>
              <div className="text-[15px] leading-[1.6]">{item.detail}</div>
            </article>
          ))}
        </div>
      </div>

      {/* Sertifikat — slider horizontal full-width */}
      <div className="mt-14" data-reveal="up">
        <div className="mb-5 flex flex-wrap items-end justify-between gap-4">
          <h3 className="m-0 font-display text-[32px] uppercase text-accent">
            Sertifikat
          </h3>
          <p className="m-0 text-sm text-muted">
            {sertifikat.length} sertifikat · geser untuk melihat semua
          </p>
        </div>
        <SertifikatSlider sertifikat={sertifikat} />
      </div>
    </section>
  );
}
