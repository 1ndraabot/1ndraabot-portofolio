# Design System — Portofolio "Website Developer"

> Sumber kebenaran visual proyek ini. Diekstrak dari mockup desain
> `docs/Main.dc.html` (desktop 1440px, tinggi ±6520px) dan `docs/Mobile.dc.html`
> (ponsel 390px). **Setiap nilai visual yang dipakai di kode wajib berasal dari
> dokumen ini** — lihat `development-procedures.md` untuk aturannya.
>
> Konsep gaya: *playful brutalist* — latar hampir hitam, stiker melayang,
> tipografi display raksasa, aksen warna cerah, dan animasi scroll-reveal.
> Bahasa konten: **Indonesia**.

---

## 1. Design Tokens

### 1.1 Warna

| Token yang disarankan    | Nilai                | Peran di desain |
| ------------------------ | -------------------- | --------------- |
| `bg`                     | `#0B0B0A`            | Latar halaman, kartu figcaption tile, latar marquee teks |
| `cream`                  | `#EDE6DF`            | Teks utama di latar gelap; latar panel keahlian, kartu pendidikan, kartu fakta, stiker polaroid border |
| `accent`                 | `#FFB800`            | Warna aksen utama: pill CTA, badge tahun, marquee, bintang SVG, garis bawah link, blok kuning |
| `teal`                   | `#6FD0C6`            | Stiker lingkaran "Desain Responsif", kartu fakta Bahasa, kartu keahlian Frontend, karakter `{ }` |
| `orange`                 | `#FF7A00`            | Badge "JavaScript", kartu keahlian Backend |
| `red`                    | `#FF4D6D`            | Badge "Performa & SEO", badge tahun magang, karakter `</>`, kartu keahlian — |
| `lime`                   | `#A6E070`            | Lingkaran "Kode Rapi", kartu keahlian Cara Kerja, kartu sertifikat |
| `surface-dark`           | `#171614`            | Latar kartu artikel gelap (pengalaman, kartu proyek) |
| `border-dark`            | `#35322D`            | Border kartu gelap (1px) |
| `muted`                  | `#BDB6AE`            | Teks sekunder di latar gelap (subjudul kartu, teks kontak footer) |
| `grid-line`              | `#B9B1A8`            | Garis grid 1px pada panel keahlian (pola 72×72px) |
| `ghost-stroke`           | `rgba(237,230,223,.13)` | Outline teks ghost (`-webkit-text-stroke: 1.5px`) |
| `overlay-dark`           | `rgba(11,11,10,.45)` | Overlay tile "Lihat demo" |
| `tape`                   | `rgba(237,230,223,.7)` | "Selotip" di atas foto perkenalan |

**Palet semantik:** semua warna teks di atas `#0B0B0A` memakai `cream`;
semua warna teks di atas warna terang (`cream`/`accent`/`teal`/`orange`/`red`/`lime`)
memakai `#0B0B0A`. Jangan memperkenalkan warna baru — turunkan dari token bila perlu.

### 1.2 Tipografi

| Token           | Nilai |
| --------------- | ----- |
| Font display    | **Anton**, fallback `Impact, sans-serif` — selalu `font-weight: 400`, `text-transform: uppercase` |
| Font body       | **Inter**, fallback `system-ui, sans-serif` — bobot yang dipakai: 400, 500, 600, 800 |

Skala display (Anton, uppercase):

| Penggunaan            | Ukuran |
| --------------------- | ------ |
| H1 hero               | `clamp(76px, 12.2vw, 204px)`, line-height `1.04` |
| H2 seksi              | `clamp(56px, 8vw, 120px)`, line-height `1.04` |
| H2 kontak             | `clamp(82px, 15vw, 216px)`, line-height `1.06` + `text-shadow: 0 8px 28px rgba(11,11,10,.6)` |
| Teks ghost latar      | `clamp(120px, 19vw, 290px)`, line-height `1`, stroke 1.5px |
| Logo nav/footer       | `34px` / line-height `44px` |
| H3 seksi pengalaman   | `32px` |
| H3 kartu keahlian     | `36px` |
| H3 kartu proyek       | `30px` |
| H4 kartu artikel      | `28px` |
| Marquee               | `28px` |
| Tag hero              | `clamp(16px, 1.6vw, 22px)` |
| Karakter dekoratif (`{ }`, `</>`) | `110px` / `100px` |

Skala body (Inter):

| Penggunaan                     | Ukuran & bobot |
| ------------------------------ | -------------- |
| Nav & footer link              | `14px` / 500, uppercase |
| Paragraf body                  | `16–17px` / 400, line-height `1.6` |
| Paragraf pembuka seksi         | `17px` / 400 |
| Label kecil uppercase          | `13px` / 600, line-height `1.35` |
| Badge pill tahun / stiker kecil| `13px` / 800 |
| Link Demo/Kode                 | `14px` / 800, uppercase |
| Teks kontak bawah              | `14px` / 400, warna `muted` |

### 1.3 Spasi & Radius

| Token                | Nilai |
| -------------------- | ----- |
| Padding horizontal seksi | `clamp(20px, 5vw, 72px)` |
| Padding atas seksi   | `128px` (kontak `144px`) |
| Padding bawah seksi  | `32px` (kontak `96px`) |
| Gap umum             | `16–48px` (grid kartu `20px`) |
| Menjorok panel keahlian (margin kanan) | `clamp(16px, 5vw, 72px)` |
| Padding kanan dalam panel keahlian | `clamp(20px, 6vw, 96px)` |
| Radius kartu         | `12px` |
| Radius pill          | `999px` (min-height `44–56px`) |
| Radius badge         | `10px` |
| Radius figcaption    | `6px` |
| Radius panel keahlian| `0 clamp(48px, 21vw, 300px) clamp(48px, 21vw, 300px) 0` (membulat di sisi kanan) |

### 1.4 Rotasi Stiker (khas gaya ini)

Stiker dibiarkan sedikit miring agar terasa "ditempel":

| Elemen | Rotasi |
| ------ | ------ |
| Polaroid kode (hero) | `-9deg` |
| Polaroid restoran (hero) | `7deg` |
| Tag "HTML + CSS + JavaScript" | `3deg` |
| Lingkaran "Desain Responsif" | `-6deg` |
| Badge "React & Next.js" | `-7deg` |
| Badge "JavaScript" | `10deg` |
| Badge "Performa & SEO" | `8deg` |
| Foto kontak kiri / kanan | `-14deg` / `14deg` |

---

## 2. Struktur Halaman (Urutan Render)

1. **Nav** — 5 link flex: Tentang · Pengalaman · **Logo "Adhitya Raynar Indrasta" (Anton 34px)** · Proyek · Kontak; uppercase 14px; target sentuh min-height 44px. Anchor ke `#tentang`, `#pengalaman`, `#atas`, `#proyek`, `#kontak`.
2. **Hero (`#atas`)** — latar foto gelap full-bleed + 2 stiker PNG melayang; polaroid & tag miring; H1 dua kata "Website / Developer" (justify space-between); 2 paragraf intro (max-width 400/380px); CTA: pill kuning "Unduh CV" + link "Hubungi saya" bergaris bawah kuning.
3. **Panel Keahlian** — panel krem `#EDE6DF` dengan grid-garis 72px, rounded kanan besar, menjorok dari margin kanan; berisi 2 kolom stiker (lingkaran teal 196px, badge Anton miring, lingkaran lime 200px dengan teks melingkar berputar `KODE RAPI • MUDAH DIRAWAT •`) dan foto diri (max-width 470px) dengan keterangan `[Foto Anda, PNG tanpa latar]`.
4. **Marquee 1** — strip kuning penuh, teks Anton 28px berulang: `HTML + CSS + JavaScript + React + Next.js + TypeScript + Tailwind CSS + Supabase +`.
5. **Tentang (`#tentang`)** — ghost text "Profil Developer"; H2 "Tentang Adhitya" + bintang kuning; paragraf pendamping; **panel deskripsi diri** (latar `surface-dark`, border `border-dark`, radius 12px, padding besar, dua paragraf 16–19px/1.75) di kiri dan **kolom foto kuning** di kanan (foto diri + selotip, disembunyikan ≤700px); 3 kartu fakta (Domisili `Semarang` cream, Pendidikan `Sistem Informasi` kuning, Bahasa `Inggris, Indonesia` teal). Tidak ada video/tombol putar.
6. **Pengalaman (`#pengalaman`)** — ghost "Perjalanan Karier"; kolom kiri (flex `999 1 520px`) H3 "Kerja" + 2 artikel gelap (badge periode accent/teal; daftar bullet hanya dirender bila `poin` tidak kosong); kolom kanan (flex `1 1 320px`) H3 "Pendidikan" + 1 kartu terang (cream). Di bawah dua kolom: blok **Sertifikat** full-width berisi slider horizontal.
7. **Proyek (`#proyek`)** — ghost "Karya Pilihan"; **3 kartu proyek besar** dalam grid 3 kolom (gap 20px), tiap kartu: gambar atas (rasio ±16:10, `object-fit: cover`, hover `scale(1.05)`), badan `surface-dark` berisi judul Anton 30px, tipe, deskripsi 1 kalimat, chip teknologi, dan tautan Demo/Kode (hanya bila tersedia). Grid menjadi 1 kolom ≤1100px.
8. **Keahlian (`#keahlian`)** — ghost "Alat & Teknologi"; grid 4 kartu warna penuh (teal/orange/kuning/lime) berisi ilustrasi SVG outline `#0B0B0A` (stroke 3), H3 Anton 36px, dan chip list `border: 2px solid #0B0B0A; border-radius: 999px; padding: 6px 12px; font: 13px/600`.
9. **Kontak (`#kontak`)** — latar foto gelap; H2 raksasa "Ayo Kerja Bareng" berbayang; 2 foto miring di sisi kiri/kanan; pill kuning "Kirim email" + pill outline cream "Unduh CV"; baris kontak `[email Anda] · [GitHub] · [LinkedIn] · [WhatsApp]` warna muted.
10. **Marquee 2** — strip kuning: `Terbuka untuk peluang baru + Mari berdiskusi +`.
11. **Footer** — identik dengan nav.

Nama seksi/anchor **tidak boleh diubah** (`#atas`, `#tentang`, `#pengalaman`, `#proyek`, `#keahlian`, `#kontak`) karena dipakai nav & footer.

---

## 3. Komponen Berulang

| Komponen | Ciri |
| -------- | ---- |
| `Pill` (tombol CTA) | `border-radius: 999px`, `font-weight: 800`, uppercase, variasi: kuning solid / outline cream di gelap; hover `translateY(-3px)` 0.2s |
| `LinkUnderline` | teks semibold/bold + `border-bottom: 2px solid #FFB800` |
| `Badge` | pill/blok Anton atau Inter-800, warna token, rotasi kecil |
| `Kartu gelap` | `#171614`, border `#35322D`, radius 12px, padding 26px |
| `Kartu warna` | token terang, teks `#0B0B0A`, radius 12px, padding 22–26px |
| `Kartu proyek besar` | gambar atas `aspect-ratio` ±16:10 + badan `#171614`; judul Anton 30px, tipe, deskripsi, chip teknologi, link Demo/Kode; hover gambar `scale(1.05)` |
| `Chip teknologi` | pill kecil `border: 1px solid #35322D`, padding `4px 10px`, font 12px/600, warna `muted` |
| `Slider sertifikat` | track horizontal `display:flex`, `overflow-x:auto`, `scroll-snap-type: x mandatory`, `overscroll-behavior-x: contain`, scrollbar disembunyikan; tiap kartu `scroll-snap-align: start`, lebar `clamp(260px, 32vw, 360px)`, radius 12px, padding 26px, warna token; tombol panah bulat + progress bar |
| `GhostText` | Anton uppercase, transparan, stroke `rgba(237,230,223,.13)`, `white-space: nowrap`, posisi absolute, `aria-hidden` |
| `StikerFloat` | PNG dekoratif absolute `z-index: -1`, `pointer-events: none`, animasi float |
| `Marquee` | strip `overflow: hidden`, track `width: max-content`, **dua span identik** berjajar (agar loop mulus `translateX(-50%)`) |
| `Sticker polaroid` | foto `object-fit: cover`, border 4–5px `#EDE6DF`, rotasi kecil |

---

## 4. Animasi & Interaksi

### 4.1 Scroll-reveal (`data-reveal`)

Dipicu `IntersectionObserver` (threshold `0.12`), sekali saja lalu `unobserve`.

| Jenis | Offset awal | Catatan |
| ----- | ----------- | ------- |
| `up` (default) | `translate: 0 56px` | |
| `left` | `translate: -64px 0` | |
| `right` | `translate: 64px 0` | |
| `zoom` | `translate: 0 32px` + `scale: 0.86 → 1` | |

Parameter: durasi `800ms`, easing `cubic-bezier(0.2, 0.7, 0.2, 1)`, `fill: both`;
delay per elemen via `data-delay` (umumnya 100–420ms, langkah ±100–140ms).

### 4.2 Loop & dekoratif

| Animasi | Nilai |
| ------- | ----- |
| Marquee | `rs-run 32s linear infinite` → `translateX(-50%)` |
| Float stiker | `rs-float 6s ease-in-out infinite alternate` → `translate: 0 -24px`; varian `.rs-slow`: `9s`, delay `-3s` |
| Spin (bintang SVG, lingkaran teks) | `rs-spin 18s linear infinite` |
| Ghost drift (jika `animation-timeline: view()` didukung) | `translate: 6% 0 → -14% 0`, timeline scroll |
| Hover pill | `translateY(-3px)`, 0.2s |
| Hover gambar tile/kartu proyek | `scale(1.05)`, 0.5s |

### 4.3 Aturan wajib

- **`prefers-reduced-motion: reduce`** → semua animasi & transisi di atas dimatikan. Implementasi reveal **harus** memeriksa media ini lebih dulu (lihat skrip di `Main.dc.html`).
- Animasi reveal tidak boleh menyembunyikan konten permanen bila JS gagal — konten harus tetap terbaca tanpa animasi.

### 4.4 Slider sertifikat

Slider horizontal tanpa library, memakai scroll native + `scroll-snap`:

| Interaksi | Perilaku |
| --------- | -------- |
| Geser touch | Scroll native (`-webkit-overflow-scrolling: touch`), snap ke kartu terdekat |
| Drag mouse/pen | Pointer Events (`pointerdown/move/up`); setelah drag > 6px, klik pada tautan dibatalkan |
| Tombol panah | Menggeser satu kartu; tombol nonaktif di ujung |
| Keyboard | `ArrowLeft`/`ArrowRight` menggeser satu kartu, `Home`/`End` ke ujung |
| Progress | Bar tipis di bawah slider mengikuti posisi scroll |
| Animasi | `scroll-behavior: smooth`; otomatis `auto` saat `prefers-reduced-motion: reduce` |
| Reveal | Hanya container slider yang memakai `data-reveal` (bukan tiap kartu) agar tidak bentrok dengan drag |

---

## 5. Breakpoints

| Lebar | Perubahan |
| ----- | --------- |
| `≤ 1100px` | Foto diri panel keahlian pindah ke atas (`order: -1`, full width); grid keahlian 4 → 2 kolom; **grid 3 proyek → 1 kolom**; elemen `.rs-wide` disembunyikan |
| `≤ 700px` | Logo nav pindah ke baris sendiri, tengah; grid baris/keahlian/fakta → 1 kolom; **kolom foto panel Tentang (`.rs-hide`) disembunyikan**; lebar kartu slider sertifikat `82vw`; elemen `.rs-hide` lain disembunyikan; stiker latar hero `opacity: .38` dan diperkecil/dipindah; `.rs-stickers` `zoom: .74`; tag hero direposisi (`right: -64px`, font 13px) |

Mobile (`Mobile.dc.html`) mempreview kanvas 390px — verifikasi tiap seksi di 390px.

---

## 6. Aksesibilitas

- `lang="id"` di `<html>`; seluruh konten berbahasa Indonesia.
- Target sentuh minimum **44px** (nav, footer, link Demo/Kode, tombol).
- `aria-label` pada nav ("Navigasi utama"), tombol panah slider ("Sertifikat sebelumnya"/"Sertifikat berikutnya"), dan link demo/kode.
- Slider sertifikat dapat dioperasikan keyboard (fokus pada track, `ArrowLeft`/`ArrowRight`/`Home`/`End`); tombol panah memiliki target sentuh ≥ 44px.
- Elemen dekoratif (stiker, ghost text, marquee, SVG ornamen) → `aria-hidden="true"` / `alt=""`.
- Gambar konten memakai `alt` deskriptif berbahasa Indonesia.
- Kontras: teks utama `#EDE6DF` di atas `#0B0B0A`; teks gelap `#0B0B0A` di atas warna token terang.
- `prefers-reduced-motion` wajib dihormati (lihat §4.3).

---

## 7. Peta Aset (`docs/assets/`)

> Mockup memakai foto contoh dari tools desain. Aset berlabel **placeholder**
> harus diganti aset milik sendiri sebelum rilis; aset **stiker/dekoratif**
> boleh dipakai ulang dari folder ini.

| File | Peran | Status |
| ---- | ----- | ------ |
| `fae15ebd…png` | Latar foto gelap (hero, pengalaman, keahlian, kontak) | dekoratif (bisa dipertahankan) |
| `a69ccccf…png` | Stiker PNG melayang #1 | dekoratif |
| `29f81f6a…png` | Stiker PNG melayang #2 (varian wide) | dekoratif |
| `f0fe7fd1…png` | Stiker PNG melayang #3 | dekoratif |
| `e540a65b…jpg` | Potongan kode (polaroid hero + kontak) | contoh → ganti milik sendiri |
| `36ad5976…jpg` | Tampilan web restoran (polaroid hero + tile proyek) | contoh → ganti |
| `880704ff…jpg` | Terminal (tag hero) | contoh → ganti |
| `8d9fd3c1…png` | **Foto diri** — placeholder `[Foto Anda, PNG tanpa latar]` | **placeholder wajib ganti** |
| `210f07b9…jpg` | Sampul video perkenalan — **tidak dipakai lagi** (video diganti deskripsi diri) | arsip |
| `dc9a658b…jpg` | Proyek "PasarPagi" — sementara dipakai sebagai placeholder gambar **BinaEdu** | **placeholder wajib ganti** |
| `5815a6ae…jpg` | Proyek "Jadwalin" — sementara dipakai sebagai placeholder gambar **FieldGo** | **placeholder wajib ganti** |
| `d0e18d2f…jpg` | Proyek "Kelas Rupa" — sementara dipakai sebagai placeholder gambar **Nessup** | **placeholder wajib ganti** |
| `9f708a5b…jpg` | Proyek "Lintas Karya" — tidak dipakai (arsip) | arsip |
| `03e0dca4…jpg` | Proyek "Jelajah Pulau" — tidak dipakai (arsip) | arsip |
| `3dae92ae…jpg` | Proyek "Klinik Pelita" — tidak dipakai (arsip) | arsip |
| `98733d34…jpg` | Proyek "Kebun Kota" — tidak dipakai (arsip) | arsip |

Font **Anton** & **Inter** dimuat dari Google Fonts di mockup — di aplikasi gunakan `next/font/google` (tanpa request runtime ke pihak ketiga).

---

## 8. Cara Melihat Mockup

```bash
cd docs
python -m http.server 8000
# buka http://localhost:8000/Mobile.dc.html (ponsel) — Main.dc.html dirender sebagai komponen di dalamnya
```
