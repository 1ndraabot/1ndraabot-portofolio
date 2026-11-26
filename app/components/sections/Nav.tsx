import { SiteLinks } from "@/app/components/ui/SiteLinks";

/** Nav utama — design-system.md §2 poin 1. */
export function Nav() {
  return (
    <nav
      aria-label="Navigasi utama"
      className="relative z-[5] flex flex-wrap items-center justify-between gap-x-5 gap-y-1 px-gutter py-4 text-sm font-medium uppercase"
    >
      <SiteLinks />
    </nav>
  );
}
