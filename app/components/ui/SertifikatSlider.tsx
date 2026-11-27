"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { Sertifikat } from "@/content/profile";
import { warnaKartu } from "@/app/components/ui/warna";

/** Slider sertifikat — design-system.md §3 & §4.4.
 *  Scroll native + scroll-snap (touch swipe), drag mouse/pen via Pointer Events,
 *  tombol panah, keyboard (←/→/Home/End), dan progress bar. Tanpa library.
 *  Saat `prefers-reduced-motion`, perpindahan memakai `auto` (tanpa smooth). */

type Props = {
  sertifikat: readonly Sertifikat[];
};

export function SertifikatSlider({ sertifikat }: Props) {
  const trackRef = useRef<HTMLDivElement>(null);
  const dragRef = useRef({
    aktif: false,
    x: 0,
    kiri: 0,
    pindah: false,
    id: 0,
  });
  const [progress, setProgress] = useState(0);
  const [diAwal, setDiAwal] = useState(true);
  const [diAkhir, setDiAkhir] = useState(false);
  const [menyeret, setMenyeret] = useState(false);

  const perbarui = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    const posisi = max > 0 ? el.scrollLeft / max : 0;
    setProgress(Math.min(1, Math.max(0, posisi)));
    setDiAwal(el.scrollLeft <= 2);
    setDiAkhir(max <= 0 || el.scrollLeft >= max - 2);
  }, []);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    perbarui();
    el.addEventListener("scroll", perbarui, { passive: true });
    const observer =
      typeof ResizeObserver !== "undefined" ? new ResizeObserver(perbarui) : null;
    observer?.observe(el);
    return () => {
      el.removeEventListener("scroll", perbarui);
      observer?.disconnect();
    };
  }, [perbarui]);

  const geser = useCallback((arah: number) => {
    const el = trackRef.current;
    if (!el) return;
    const kartu = el.firstElementChild as HTMLElement | null;
    const gap = Number.parseFloat(getComputedStyle(el).columnGap) || 0;
    const langkah = kartu ? kartu.offsetWidth + gap : el.clientWidth * 0.8;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({
      left: arah * langkah,
      behavior: reduce ? "auto" : "smooth",
    });
  }, []);

  const keUjung = useCallback((posisi: "awal" | "akhir") => {
    const el = trackRef.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollTo({
      left: posisi === "awal" ? 0 : el.scrollWidth,
      behavior: reduce ? "auto" : "smooth",
    });
  }, []);

  function onKeyDown(event: React.KeyboardEvent<HTMLDivElement>) {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      geser(-1);
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      geser(1);
    } else if (event.key === "Home") {
      event.preventDefault();
      keUjung("awal");
    } else if (event.key === "End") {
      event.preventDefault();
      keUjung("akhir");
    }
  }

  function onPointerDown(event: React.PointerEvent<HTMLDivElement>) {
    // Touch memakai scroll native (swipe); drag manual hanya mouse/pen.
    if (event.pointerType === "touch" || event.button !== 0) return;
    const el = trackRef.current;
    if (!el) return;
    dragRef.current = {
      aktif: true,
      x: event.clientX,
      kiri: el.scrollLeft,
      pindah: false,
      id: event.pointerId,
    };
    el.setPointerCapture(event.pointerId);
    setMenyeret(true);
  }

  function onPointerMove(event: React.PointerEvent<HTMLDivElement>) {
    const el = trackRef.current;
    const drag = dragRef.current;
    if (!el || !drag.aktif) return;
    const delta = event.clientX - drag.x;
    if (Math.abs(delta) > 6) drag.pindah = true;
    el.scrollLeft = drag.kiri - delta;
  }

  function akhiriDrag() {
    const el = trackRef.current;
    const drag = dragRef.current;
    if (!el || !drag.aktif) return;
    drag.aktif = false;
    if (el.hasPointerCapture(drag.id)) el.releasePointerCapture(drag.id);
    setMenyeret(false);
  }

  function onClickCapture(event: React.MouseEvent<HTMLDivElement>) {
    // Setelah drag, jangan sampai klik membuka tautan kartu.
    if (dragRef.current.pindah) {
      event.preventDefault();
      event.stopPropagation();
      dragRef.current.pindah = false;
    }
  }

  return (
    <div>
      {/* Kontrol: tombol panah */}
      <div className="mb-4 flex justify-end gap-3">
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => geser(-1)}
            disabled={diAwal}
            aria-label="Sertifikat sebelumnya"
            className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-border-dark bg-surface-dark text-cream transition-colors hover:bg-accent hover:text-bg disabled:cursor-not-allowed disabled:opacity-40"
          >
            <svg
              width={18}
              height={18}
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2.5}
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M15 18l-6-6 6-6" />
            </svg>
          </button>
          <button
            type="button"
            onClick={() => geser(1)}
            disabled={diAkhir}
            aria-label="Sertifikat berikutnya"
            className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-border-dark bg-surface-dark text-cream transition-colors hover:bg-accent hover:text-bg disabled:cursor-not-allowed disabled:opacity-40"
          >
            <svg
              width={18}
              height={18}
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2.5}
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M9 18l6-6-6-6" />
            </svg>
          </button>
        </div>
      </div>

      {/* Track */}
      <div
        ref={trackRef}
        role="region"
        aria-label="Daftar sertifikat"
        tabIndex={0}
        onKeyDown={onKeyDown}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={akhiriDrag}
        onPointerCancel={akhiriDrag}
        onClickCapture={onClickCapture}
        className={`rs-slider rounded-card outline-none focus-visible:ring-2 focus-visible:ring-accent ${
          menyeret ? "cursor-grabbing select-none" : "cursor-grab"
        }`}
      >
        {sertifikat.map((item) => {
          const isi = (
            <div
              className={`flex h-full flex-col gap-3 rounded-card p-[26px] ${warnaKartu[item.warna]}`}
            >
              <div className="text-[13px] font-extrabold uppercase">
                {item.periode}
              </div>
              <h4 className="m-0 font-display text-[24px] uppercase leading-[1.12]">
                {item.nama}
              </h4>
              <div className="mt-auto text-[14px] font-semibold">
                {item.penerbit}
              </div>
              {item.linkKredensial && (
                <span className="text-[12px] font-extrabold uppercase">
                  Lihat kredensial ↗
                </span>
              )}
            </div>
          );

          return item.linkKredensial ? (
            <a
              key={item.nama}
              href={item.linkKredensial}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Kredensial ${item.nama}`}
              className="block h-full no-underline"
            >
              {isi}
            </a>
          ) : (
            <article key={item.nama} className="h-full">
              {isi}
            </article>
          );
        })}
      </div>

      {/* Progress */}
      <div
        className="mt-4 h-1 w-full overflow-hidden rounded-full bg-border-dark"
        aria-hidden="true"
      >
        <div
          className="h-full origin-left rounded-full bg-accent transition-transform duration-300"
          style={{ transform: `scaleX(${progress})` }}
        />
      </div>
    </div>
  );
}
