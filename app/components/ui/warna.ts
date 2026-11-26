import type { WarnaToken } from "@/content/profile";

/** Pemetaan WarnaToken (content/profile.ts) → utility Tailwind.
 *  Semua kartu berwarna memakai teks gelap (design-system.md §1.1 —
 *  teks di atas token terang selalu #0B0B0A). Dipakai lintas seksi. */

export const warnaKartu: Record<WarnaToken, string> = {
  cream: "bg-cream text-bg",
  accent: "bg-accent text-bg",
  teal: "bg-teal text-bg",
  orange: "bg-orange text-bg",
  red: "bg-red text-bg",
  lime: "bg-lime text-bg",
};
