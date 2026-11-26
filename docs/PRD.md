# PRD — Portofolio Web "Website Developer"

> Dokumen kebutuhan produk (Product Requirements Document). Implementasi harus
> mengikuti dokumen ini + `design-system.md`. Prosedur pengembangan ada di
> `development-procedures.md`.

---

## 1. Ringkasan

Website portofolio **satu halaman** (one-page scroll) milik **Raka Senja**,
website developer, berbahasa **Indonesia**. Tujuannya memperkenalkan diri,
pengalaman, proyek, dan keahlian kepada rekruter dan calon klien, serta
menyediakan jalur kontak yang jelas.

- **Nama produk:** Portofolio Raka Senja
- **Tagline/H1:** "Website Developer"
- **Bahasa antarmuka:** Indonesia (`lang="id"`)
- **Platform:** Web responsif (desktop, tablet, ponsel)
- **Referensi visual:** `docs/Main.dc.html` + `docs/Mobile.dc.html` (fidelitas tinggi)

> ⚠️ **Catatan identitas:** nama "Raka Senja" berasal dari mockup desain.
> Jika ingin diganti, ubah **hanya** tabel Profil di §3, lalu ikuti prosedur
> "Mengubah Konten" di `development-procedures.md`.

## 2. Tujuan & Ukuran Keberhasilan

| # | Tujuan | Ukuran keberhasilan |
| - | ------ | ------------------- |
| T1 | Rekruter memahami profil & keahlian dalam < 30 detik | Hero memuat nama, peran, dan 2 kalimat intro tanpa perlu scroll |
| T2 | Pengunjung dapat menilai kualitas lewat karya | Seksi Proyek menampilkan ≥ 7 proyek dengan link demo/kode |
| T3 | Pengunjung mudah menghubungi | Tombol kontak selalu terjangkau (nav + hero + seksi kontak + footer) |
| T4 | Kesan profesional & modern | Fidelitas visual sesuai mockup; animasi halus; tanpa layout rusak di 390–1440px |
| T5 | Performa & SEO baik | Lighthouse Performance & SEO ≥ 90 (mobile), Core Web Vitals hijau |

## 3. Profil Pemilik — *Single Source of Truth* 📇

> **Semua** data diri di seluruh halaman WAJIB diambil dari tabel ini
> (diimplementasikan sebagai satu file data, lihat `development-procedures.md` §6).
> Sel berisi `[...]` adalah placeholder — ganti saat data sudah ada.

| Kolom | Nilai (placeholder) | Dipakai di |
| ----- | ------------------- | ---------- |
| Nama tampilan | `Raka Senja` *(dari desain — dapat diganti)* | Logo nav/footer, H2 "Tentang Raka", judul dokumen, nama file CV |
| Peran | `Website Developer` | H1 hero, `<title>`, meta description |
| Domisili | `[Kota]` | Paragraf hero, kartu fakta "Domisili" |
| Ketersediaan | `[penuh waktu / magang / lepas]` | Paragraf hero, marquee kontak |
| Email | `[email Anda]` | Pill "Kirim email" (`mailto:`), baris kontak |
| GitHub | `[GitHub]` | Baris kontak |
| LinkedIn | `[LinkedIn]` | Baris kontak |
| WhatsApp | `[WhatsApp]` | Baris kontak |
| Link CV | `[https://example.com/cv-raka-senja.pdf]` | Pill "Unduh CV" (hero + kontak) |
| Pendidikan terakhir | `[Jurusan]`, `[Nama kampus/sekolah]`, `[Tahun–Tahun]`, `[IPK/prestasi]` | Kartu fakta, kartu pendidikan |
| Sertifikat | `[Nama sertifikat]`, `[Lembaga penerbit]`, `[Tahun]` | Kartu sertifikat |
| Kursus/bootcamp | `[Bootcamp/kursus]`, `[Materi utama]`, `[Tahun]` | Kartu kursus |
| Bahasa | `[Bahasa dikuasai]` | Kartu fakta "Bahasa" |
| Foto diri | `[Foto Anda, PNG tanpa latar]` | Panel keahlian, video perkenalan |
| Video perkenalan | `[Video perkenalan Anda]` | Seksi Tentang |
| Tagline kontak | "Sedang mencari website developer untuk tim Anda? Saya senang bisa berdiskusi." | Seksi Kontak |

### 3.1 Pengalaman Kerja (3 entri, contoh struktur)

| Periode (badge warna) | Jabatan | Tempat | Poin isi |
| --------------------- | ------- | ------ | -------- |
| `[Tahun] – kini` (kuning) | Website Developer | `[Nama perusahaan] · [Kota]` | `[Website/fitur yang dibangun]`, `[hasil dengan angka]` |
| `[Tahun – Tahun]` (teal) | Developer Lepas | `[Klien/platform]` | `[jenis website]`, `[tanggung jawab awal–tayang]` |
| `[Bulan – Bulan]` (merah) | Magang Web | `[Nama instansi] · [Kota]` | `[tugas utama & alat]` |

### 3.2 Proyek (contoh dari desain — diganti bertahap dengan proyek nyata)

Struktur bento: **1 tile utama (2×2) + 4 tile kecil + 3 kartu rinci**.

| Proyek | Tipe | Posisi | Teknologi (contoh) | Link |
| ------ | ---- | ------ | ------------------ | ---- |
| PasarPagi | Toko online | Tile utama 2×2 | Next.js | `[demo]` |
| Lintas Karya | Profil usaha | Tile kecil | — | `[demo]` |
| Jadwalin | Reservasi | Tile kecil | — | `[demo]` |
| Jelajah Pulau | Wisata | Tile kecil (overlay "Lihat demo") | — | `[demo]` |
| Dapur Teduh | Restoran | Tile kecil | — | `[demo]` |
| Kelas Rupa | Kursus | Kartu rinci 1 | React | `[demo] [kode]` |
| Klinik Pelita | Pendaftaran pasien | Kartu rinci 2 | WordPress | `[demo] [kode]` |
| Kebun Kota | Komunitas | Kartu rinci 3 | Tailwind CSS | `[demo] [kode]` |

> Setiap proyek rinci mencantumkan: deskripsi 1 kalimat, `Peran: [peran Anda] · Teknologi`, link Demo & Kode. Nama proyek contoh **boleh dipakai sampai** data nyata tersedia; penggantinya lewat file data, bukan edit komponen.

### 3.3 Keahlian (isi kartu, sesuai desain)

- **Frontend** (teal): HTML, CSS, JavaScript, React, Next.js, Tailwind CSS
- **Backend** (oranye): Node.js, PHP, WordPress, MySQL, REST API
- **Alat Kerja** (kuning): Git, GitHub, Figma, VS Code, Vercel
- **Cara Kerja** (lime): Komunikasi, Kerja tim, Pemecahan masalah, Dokumentasi

## 4. Ruang Lingkup

### 4.1 Dalam cakupan (v1)

- [F1] Halaman tunggal dengan 6 seksi + nav/footer (struktur §Struktur di design-system.md)
- [F2] Anchor navigation halus (`#atas`, `#tentang`, `#pengalaman`, `#proyek`, `#keahlian`, `#kontak`)
- [F3] Scroll-reveal animasi menghormati `prefers-reduced-motion`
- [F4] Marquee loop tak berujung (2 strip)
- [F5] Responsif penuh dengan breakpoint 1100px & 700px (terverifikasi di 390px)
- [F6] Semua link eksternal & kontak berfungsi (mailto, CV PDF, demo/kode)
- [F7] Metadata SEO: `<title>` "Portofolio Raka Senja, website developer", meta description, Open Graph dasar
- [F8] Data diri & proyek terpusat di satu file data (bukan hardcode di komponen)

### 4.2 Di luar cakupan (untuk saat ini)

- CMS / dashboard admin
- Backend, database, form pengiriman email dinamis
- Multi-halaman (blog, halaman proyek per-item)
- Multi-bahasa (i18n)
- Mode terang/gelap (desain memang dark-first)

## 5. Persyaratan Non-Fungsional

| Aspek | Persyaratan |
| ----- | ----------- |
| Stack | Next.js (App Router) + Tailwind CSS; font via `next/font/google` (Anton, Inter) |
| Gambar | Format modern, ukuran terkompresi, pakai `next/image` |
| Performa | LCP < 2.5s, CLS < 0.1, Lighthouse mobile ≥ 90 |
| Aksesibilitas | WCAG AA untuk kontras teks; target sentuh ≥ 44px; `aria-label` sesuai desain; konten terbaca tanpa JS |
| Browser | 2 versi terakhir Chrome, Edge, Firefox, Safari (desktop + mobile) |
| Deploy | Siap deploy statis/serverless (Vercel) |

## 6. Kriteria Penerimaan (Acceptance Criteria)

1. Visual sekilas **tidak bisa dibedakan** dari mockup pada 1440px dan 390px (posisi, warna, ukuran, rotasi stiker).
2. Semua warna/font/spacing berasal dari token `design-system.md` — audit tidak menemukan nilai hex/px hardcode di luar file token.
3. Anchor nav & footer melompat ke seksi yang benar.
4. Animasi reveal berjalan sekali per elemen dan **tidak berjalan** saat `prefers-reduced-motion: reduce`.
5. Marquee berjalan mulus tanpa "lompatan" (2 span identik).
6. Tidak ada placeholder `[...]` yang tertinggal saat rilis — dicek dengan pencarian teks `[` di file data.
7. Semua link demo/kode/kontak valid (tidak ada `example.com` tersisa).
8. Lulus `npm run lint` dan `npm run build` tanpa error.
9. Checklist QA di `development-procedures.md` §8 terpenuhi semua.

## 7. Rencana Implementasi (Fase)

| Fase | Isi | Hasil |
| ---- | --- | ----- |
| 0 | Setup token (warna, font, spacing) di Tailwind config + file data konten | Fondasi siap |
| 1 | Nav + Footer + Hero (#atas) | Kerangka terlihat |
| 2 | Panel keahlian + Marquee 1 | Identitas visual kuat |
| 3 | Tentang (#tentang) + fakta | |
| 4 | Pengalaman (#pengalaman) | |
| 5 | Proyek (#proyek) — bento grid + kartu rinci | |
| 6 | Keahlian (#keahlian) | |
| 7 | Kontak (#kontak) + Marquee 2 | Halaman utuh |
| 8 | Animasi reveal, polish responsif, QA, SEO metadata | Rilis v1 |

Satu fase ≈ satu commit (lihat prosedur Git).

## 8. Risiko & Ketergantungan

| Risiko | Mitigasi |
| ------ | -------- |
| Font Anton/Inter gagal dimuat | `next/font/google` dengan fallback `Impact, sans-serif` / `system-ui` |
| Foto/video placeholder tertinggal sampai rilis | Checklist QA item "placeholder" wajib centang |
| Animasi berat di ponsel low-end | `prefers-reduced-motion` + batasi animasi ke transform/opacity |
| Angka/konten riwayat kerja belum ada | Struktur kartu tetap dibangun; isi mengikuti data dari tabel §3 |
