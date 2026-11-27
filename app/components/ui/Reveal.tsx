"use client";

import { useEffect } from "react";

/** Scroll-reveal global — design-system.md §4.1, sumber skrip docs/Main.dc.html.
 *  Elemen bertanda `data-reveal` (up/left/right/zoom) + `data-delay` dianimasikan
 *  Web Animations API saat masuk viewport (IntersectionObserver threshold 0.12,
 *  sekali lalu unobserve). Konten tetap terlihat bila JS gagal karena tidak ada
 *  CSS yang menyembunyikannya; `prefers-reduced-motion` diperiksa lebih dulu. */

const offset: Record<string, string> = {
  up: "0 56px",
  left: "-64px 0",
  right: "64px 0",
  zoom: "0 32px",
};

export function Reveal() {
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const scrollable =
      document.documentElement.scrollHeight > window.innerHeight * 1.5;
    if (
      reduce ||
      !scrollable ||
      !("IntersectionObserver" in window) ||
      !Element.prototype.animate
    ) {
      return;
    }

    const waiting = new Map<Element, Animation>();
    const animations: Animation[] = [];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const animation = waiting.get(entry.target);
          if (animation) animation.play();
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.12 }
    );

    document.querySelectorAll<HTMLElement>("[data-reveal]").forEach((el) => {
      const kind = el.dataset.reveal ?? "up";
      const animation = el.animate(
        [
          {
            opacity: 0,
            translate: offset[kind] ?? offset.up,
            scale: kind === "zoom" ? "0.86" : "1",
          },
          { opacity: 1, translate: "0 0", scale: "1" },
        ],
        {
          duration: 800,
          delay: Number(el.dataset.delay) || 0,
          easing: "cubic-bezier(0.2, 0.7, 0.2, 1)",
          fill: "both",
        }
      );
      animation.pause();
      // Animasi sengaja dibiarkan selesai pada frame terakhir (fill: both) agar
      // konten tetap tampil. Jangan cancel di onfinish — pada StrictMode,
      // animasi paused dari effect pertama bisa mengambil alih dan
      // menyembunyikan konten lagi.
      animations.push(animation);
      waiting.set(el, animation);
      observer.observe(el);
    });

    return () => {
      observer.disconnect();
      // Batalkan semua animasi milik effect ini (StrictMode/remount) supaya
      // tidak ada animasi paused yang tertinggal di opacity 0.
      animations.forEach((animation) => animation.cancel());
    };
  }, []);

  return null;
}
