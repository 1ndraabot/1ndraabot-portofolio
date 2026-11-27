import { Nav } from "@/app/components/sections/Nav";
import { Hero } from "@/app/components/sections/Hero";
import { SkillsPanel } from "@/app/components/sections/SkillsPanel";
import { About } from "@/app/components/sections/About";
import { Experience } from "@/app/components/sections/Experience";
import { Projects } from "@/app/components/sections/Projects";
import { Skills } from "@/app/components/sections/Skills";
import { Footer } from "@/app/components/sections/Footer";
import { Marquee } from "@/app/components/ui/Marquee";
import { profile } from "@/content/profile";

// Urutan render sesuai design-system.md §2. Seksi berikutnya menyusul
// per fase di docs/PRD.md §7 (Fase 7: Kontak).
export default function Home() {
  return (
    <>
      <Nav />
      <main className="flex flex-1 flex-col">
        <Hero />
        <SkillsPanel />
        <div className="mt-18">
          <Marquee teks={profile.marquee.teknologi} />
        </div>
        <About />
        <Experience />
        <Projects />
        <Skills />
      </main>
      <Footer />
    </>
  );
}
