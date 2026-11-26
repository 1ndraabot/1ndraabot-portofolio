/** Strip marquee kuning — design-system.md §3 (Marquee) & §4.2.
 *  Loop mulus: track berisi DUA span identik, dianimasikan translateX(-50%);
 *  teks digandakan di dalam tiap span agar lebar span selalu > viewport.
 *  Dipakai strip 1 (teknologi) dan strip 2 (ajakan) — teks dari profile.marquee. */

export function Marquee({ teks }: { teks: string }) {
  const konten = `${teks} ${teks}`;

  return (
    <div aria-hidden="true" className="overflow-hidden bg-accent py-2.5 text-bg">
      <div className="rs-track animate-marquee font-display text-[28px] uppercase">
        <span className="pr-6">{konten}</span>
        <span className="pr-6">{konten}</span>
      </div>
    </div>
  );
}
