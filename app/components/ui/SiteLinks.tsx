import { profile } from "@/content/profile";

/**
 * Baris tautan situs: Tentang · Pengalaman · Logo · Proyek · Kontak.
 * Dipakai Nav dan Footer (identik di mockup, design-system.md §2 poin 1 & 11).
 * Logo diletakkan di tengah, di antara 2 tautan pertama dan 2 tautan terakhir.
 */

const tautanClass =
  "flex items-center min-h-11 text-sm font-medium uppercase text-cream transition-colors hover:text-accent";

export function SiteLinks() {
  const awal = profile.navigasi.slice(0, 2);
  const akhir = profile.navigasi.slice(2);

  return (
    <>
      {awal.map((tautan) => (
        <a key={tautan.href} href={tautan.href} className={tautanClass}>
          {tautan.label}
        </a>
      ))}
      <a
        href="#atas"
        className="rs-logo font-display text-logo font-normal text-cream transition-colors hover:text-accent"
      >
        {profile.nama}
      </a>
      {akhir.map((tautan) => (
        <a key={tautan.href} href={tautan.href} className={tautanClass}>
          {tautan.label}
        </a>
      ))}
    </>
  );
}
