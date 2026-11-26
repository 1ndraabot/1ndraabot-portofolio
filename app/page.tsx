import { profile } from "@/content/profile";

// Placeholder Fase 0 — memvalidasi token (warna, font, radius) & data profil.
// Digantikan Nav + Hero pada Fase 1 (lihat docs/PRD.md §7).
export default function Home() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-6 bg-bg px-6 text-center">
      <h1 className="font-display text-5xl uppercase leading-tight text-cream sm:text-7xl">
        {profile.peran}
      </h1>
      <p className="max-w-md text-base leading-relaxed text-muted">
        Fase 0 selesai — token desain &amp; data konten siap. Struktur halaman
        dibangun mulai Fase 1.
      </p>
      <span className="rounded-full bg-accent px-5 py-2 text-sm font-extrabold uppercase text-bg">
        {profile.nama}
      </span>
    </main>
  );
}
