import { SiteLinks } from "@/app/components/ui/SiteLinks";

/** Footer — identik dengan nav, design-system.md §2 poin 11. */
export function Footer() {
  return (
    <footer className="flex flex-wrap items-center justify-between gap-x-5 gap-y-1 px-gutter py-8 text-sm font-medium uppercase">
      <SiteLinks />
    </footer>
  );
}
