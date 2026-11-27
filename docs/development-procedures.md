# Prosedur Pengembangan — Menjaga Konsistensi

> Dokumen ini mengatur **cara** membangun agar hasil tetap konsisten dari waktu
> ke waktu — termasuk saat dikerjakan oleh orang atau AI agent yang berbeda.
> Pasangan dokumen: `design-system.md` (apa yang dibangun secara visual) dan
> `PRD.md` (apa yang dibangun secara fungsional).

---

## 1. Tiga Aturan Emas

1. **Tidak ada nilai visual hardcode.** Warna, font, dan spacing hanya boleh
   lewat token yang terdaftar di `design-system.md` §1. Jika butuh nilai baru,
   tambahkan dulu ke tabel token di sana, baru dipakai.
2. **Tidak ada konten profil hardcode.** Nama, kontak, pengalaman, proyek —
   semuanya hidup di satu file data (`content/profile.ts`), bukan tersebar di
   komponen. Komponen hanya membaca data.
3. **Desain adalah hukum.** Jika kode dan mockup `docs/Main.dc.html` berbeda,
   kode yang salah. Keraguan → cek design-system.md, lalu mockup aslinya.

## 2. Stack & Versi

- Next.js (App Router) — versi yang terpasang di repo ini. **Penting:** baca
  panduan resmi yang dibundel di `node_modules/next/dist/docs/` sebelum
  menulis kode; API bisa berbeda dari pengetahuan umum. Hormati blok
  `nextjs-agent-rules` di `AGENTS.md`.
- Tailwind CSS + font via `next/font/google` (Anton, Inter).
- TypeScript ketat; lulus `npm run lint` dan `npm run build`.

## 3. Struktur Folder

```
content/
  profile.ts          # SEMUA data diri, pengalaman, proyek, keahlian (tabel PRD §3)
app/
  layout.tsx          # font, metadata SEO (title & description dari PRD)
  page.tsx            # merangkai seksi sesuai urutan design-system.md §2
  globals.css         # token CSS variable + utility khusus (marquee, ghost, dsb.)
  components/
    tokens.ts         # (opsional) mapping token → class Tailwind
    ui/               # Pill, Badge, SectionHeading, GhostText, Marquee, StickerFloat
    sections/         # Nav, Hero, SkillsPanel, About, Experience, Projects, Skills, Contact, Footer
    Reveal.tsx        # pembungkus animasi data-reveal (1 komponen dipakai semua seksi)
docs/                 # dokumen ini — jangan diubah kecuali desain berubah
```

Aturan: **satu seksi = satu file komponen** di `sections/`; komponen kecil
yang dipakai ≥ 2 seksi masuk `ui/`. Jangan membuat folder komponen di luar
pola ini.

## 4. Konvensi Penamaan

| Objek | Konvensi | Contoh |
| ----- | -------- | ------ |
| File komponen | `PascalCase.tsx` | `SkillsPanel.tsx` |
| File data/tipe/util | `camelCase.ts` | `profile.ts` |
| Properti data | `camelCase` | `linkCv`, `domisili`, `pengalamanKerja` |
| Class CSS custom | prefix `rs-` (mengikuti mockup) | `rs-marquee`, `rs-ghost` |
| Token warna Tailwind | nama token design-system | `bg-bg`, `text-cream`, `bg-accent`, `text-muted` |
| Anchor id | **tetap seperti desain** | `#atas`, `#tentang`, `#pengalaman`, `#proyek`, `#keahlian`, `#kontak` |
| Teks UI | Bahasa Indonesia, ejaan baku | "Unduh CV", "Hubungi saya" |

## 5. Aturan Styling

- Layout & posisi: utility Tailwind. Efek khusus (marquee, ghost stroke, float,
  reveal, grid-garis panel) → class `rs-*` di `globals.css`, ditulis dengan
  nilai dari design-system.md §4 — **jangan** mengarang durasi/easing baru.
- Semua warna teks di latar gelap = `cream`; di atas token terang = warna latar
  `#0B0B0A` (token `bg`). Jangan pakai hitam/putih murni.
- Tipografi display = `font-display` (Anton) + uppercase + `font-normal`;
  body = `font-sans` (Inter). Jangan membalik peran keduanya.
- Gambar selalu `next/image` + `alt` deskriptif Indonesia (stiker dekoratif:
  `alt=""` + `aria-hidden`).
- Target interaktif ≥ 44px; radius & padding mengikuti token §1.3.

## 6. Aturan Konten (Single Source of Truth)

- `content/profile.ts` mengeksport objek bertipe yang isinya **persis** tabel
  Profil di `PRD.md` §3 (+ §3.1–3.3). Kolom placeholder ditulis apa adanya,
  mis. `kota: "[Kota]"`, agar mudah dicari.
- Mengganti identitas/data = edit file itu + (bila perlu) tabel di PRD.
  **Larangan:** mengedit teks profil langsung di dalam komponen seksi.
- Placeholder ditandai kurung siku `[...]` — rilis v1 harus bebas pola `[` di
  file data (lihat QA §8).

## 7. Alur Kerja Git

- **1 fase PRD (§7) = 1 commit**, pesan memakai [Conventional Commits]:
  - `feat: seksi hero dengan stiker dan CTA`
  - `feat: token desain dan font Anton/Inter`
  - `fix: marquee melompat saat loop`
  - `docs: perbarui tabel profil di PRD`
  - `style/` `refactor/` `chore/` sesuai kebutuhan.
- Pesan commit berbahasa Indonesia, subjek ≤ 72 karakter.
- Jangan commit aset mentah besar ke `docs/assets/` — aset aplikasi hidup di
  `public/` (atau `app/` sesuai konvensi Next.js versi ini).
- Sebelum commit: `npm run lint` + `npm run build` hijau.

## 8. Checklist QA (wajib sebelum menganggap selesai)

**Definition of Done per seksi:**
- [ ] Visual cocok dengan mockup (bandingkan di 1440px **dan** 390px)
- [ ] Hanya memakai token terdaftar; tanpa hex/px liar di komponen
- [ ] Data diambil dari `content/profile.ts`, bukan hardcode
- [ ] Anchor & aria-label benar; target sentuh ≥ 44px
- [ ] Animasi reveal berjalan sekali; mati saat `prefers-reduced-motion`
- [ ] Responsif mengikuti aturan breakpoint 1100px/700px (design-system.md §5)
- [ ] `npm run lint` + `npm run build` lulus

**Definition of Done rilis v1:**
- [ ] Semua seksi 1–8 fase PRD selesai
- [ ] Pencarian pola `[` di `content/profile.ts` tidak menemukan placeholder tersisa
- [ ] Tidak ada link `example.com` tersisa; semua demo/kode/kontak valid
- [ ] Lighthouse mobile: Performance & SEO ≥ 90; CLS < 0.1
- [ ] Metadata: `<title>` + description sesuai PRD §4.1 F7

**Troubleshooting: CSS terasa "tidak berubah" setelah edit `globals.css`**
Cache loader Tailwind/Turbopack kadang tidak ter-invalidasi sehingga output
`.next/static/chunks/*.css` tertinggal versi lama. Bila kelas baru tidak ada di
CSS hasil build, hapus `.next` lalu build ulang:

```powershell
Remove-Item ".next" -Recurse -Force
npm run build
```

Selalu verifikasi kelas CSS baru benar-benar ter-emit (cari namanya di file CSS
hasil build), jangan hanya mengandalkan build "Compiled successfully".

## 9. Mengubah Desain/Konten di Masa Depan

1. Perubahan visual (warna, ukuran, layout) → perbarui `design-system.md`
   **dulu**, baru kode. Commit terpisah: `docs:` lalu `feat:`/`style:`.
2. Perubahan kebutuhan → perbarui `PRD.md` (tabel/kriteria terkait), baru kode.
3. Perubahan data diri → cukup `content/profile.ts` (+ sinkronkan tabel PRD
   bila kolom berubah). Tidak menyentuh komponen.
4. Setiap perubahan harus tetap lulus checklist QA §8 yang relevan.

## 10. Etniset AI Agent / Kontributor Baru

Baca berurutan: `AGENTS.md` → `docs/design-system.md` → `docs/PRD.md` →
dokumen ini → panduan Next.js di `node_modules/next/dist/docs/` untuk API yang
akan dipakai. Jangan berasumsi API Next.js dari pengetahuan lama.
