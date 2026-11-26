import { Nav } from "@/app/components/sections/Nav";
import { Hero } from "@/app/components/sections/Hero";
import { Footer } from "@/app/components/sections/Footer";

// Urutan render sesuai design-system.md §2. Seksi berikutnya menyusul
// per fase di docs/PRD.md §7 (Fase 2: panel keahlian + marquee).
export default function Home() {
  return (
    <>
      <Nav />
      <main className="flex flex-1 flex-col">
        <Hero />
      </main>
      <Footer />
    </>
  );
}
