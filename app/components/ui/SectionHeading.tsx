import type { ReactNode } from "react";

/** Heading H2 seksi — Anton uppercase + bintang kuning dekoratif.
 *  Dipakai Tentang, Pengalaman, Proyek, Keahlian (bintang kiri/kanan sesuai
 *  desain). Posisi h2 dalam baris seksi diatur oleh seksi pemakainya.
 *  Sumber: docs/Main.dc.html (design-system.md §2). */

export function SectionHeading({
  children,
  posisiBintang = "kiri",
}: {
  children: ReactNode;
  posisiBintang?: "kiri" | "kanan";
}) {
  return (
    <h2 className="relative m-0 font-display text-section font-normal uppercase">
      <svg
        className={`absolute top-[-14px] text-accent ${
          posisiBintang === "kiri" ? "left-[-16px]" : "right-[-16px]"
        }`}
        width={26}
        height={26}
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M12 0C13 7 17 11 24 12C17 13 13 17 12 24C11 17 7 13 0 12C7 11 11 7 12 0Z" />
      </svg>
      {children}
    </h2>
  );
}
