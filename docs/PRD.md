# PRD — Portofolio Web "Website Developer"

> Dokumen kebutuhan produk (Product Requirements Document). Implementasi harus
> mengikuti dokumen ini + `design-system.md`. Prosedur pengembangan ada di
> `development-procedures.md`.

---

## 1. Ringkasan

Website portofolio **satu halaman** (one-page scroll) milik **Adhitya Raynar
Indrasta**, website developer, berbahasa **Indonesia**. Tujuannya memperkenalkan
diri, pengalaman, proyek, dan keahlian kepada rekruter dan calon klien, serta
menyediakan jalur kontak yang jelas.

- **Nama produk:** Portofolio Adhitya Raynar Indrasta
- **Tagline/H1:** "Website Developer"
- **Bahasa antarmuka:** Indonesia (`lang="id"`)
- **Platform:** Web responsif (desktop, tablet, ponsel)
- **Referensi visual:** `docs/Main.dc.html` + `docs/Mobile.dc.html` (fidelitas tinggi)

> ⚠️ **Catatan identitas:** nama "Raka Senja" pada mockup hanya contoh desain.
> Sumber kebenaran data diri adalah tabel Profil di §3; ubah **hanya** tabel itu
> (dan `content/profile.ts`), lalu ikuti prosedur "Mengubah Konten" di
> `development-procedures.md`.

## 2. Tujuan & Ukuran Keberhasilan

| # | Tujuan | Ukuran keberhasilan |
| - | ------ | ------------------- |
| T1 | Rekruter memahami profil & keahlian dalam < 30 detik | Hero memuat nama, peran, dan 2 kalimat intro tanpa perlu scroll |
| T2 | Pengunjung dapat menilai kualitas lewat karya | Seksi Proyek menampilkan **3 proyek utama** (BinaEdu, FieldGo, Nessup) dengan deskripsi, teknologi, dan tautan yang tersedia |
| T3 | Pengunjung mudah menghubungi | Tombol kontak selalu terjangkau (nav + hero + seksi kontak + footer) |
| T4 | Kesan profesional & modern | Fidelitas visual sesuai mockup; animasi halus; tanpa layout rusak di 390–1440px |
| T5 | Performa & SEO baik | Lighthouse Performance & SEO ≥ 90 (mobile), Core Web Vitals hijau |

## 3. Profil Pemilik — *Single Source of Truth* 📇

> **Semua** data diri di seluruh halaman WAJIB diambil dari tabel ini
> (diimplementasikan sebagai satu file data, lihat `development-procedures.md` §6).
> Sel berisi `[...]` adalah placeholder — ganti saat data sudah ada.

| Kolom | Nilai | Dipakai di |
| ----- | ----- | ---------- |
| Nama tampilan | `Adhitya Raynar Indrasta` | Logo nav/footer, H2 "Tentang Adhitya", judul dokumen |
| Peran | `Website Developer` | H1 hero, `<title>`, meta description |
| Domisili | `Semarang, Jawa Tengah, Indonesia` | Paragraf hero, kartu fakta "Domisili" |
| Ketersediaan | `Magang` | Paragraf hero, marquee kontak |
| Email | `rayindasta@gmail.com` | Pill "Kirim email" (`mailto:`), baris kontak |
| GitHub | `https://github.com/1ndraabot` | Baris kontak |
| LinkedIn | `https://www.linkedin.com/in/adhitya-raynar-indrasta` | Baris kontak |
| WhatsApp | `https://wa.me/6281215451864` | Baris kontak |
| Link CV | `[link CV]` *(placeholder — menunggu URL PDF)* | Pill "Unduh CV" (hero + kontak) |
| Pendidikan terakhir | `Sistem Informasi`, `Universitas Negeri Semarang`, `2024 – Sekarang`, IPK `3,81` | Kartu fakta, kartu pendidikan |
| Bahasa | `Inggris, Indonesia` | Kartu fakta "Bahasa" |
| Foto diri | `[Foto Anda, PNG tanpa latar]` | Panel keahlian, panel Tentang |
| Deskripsi diri | Dua paragraf (lihat §3.4) | Panel Tentang (menggantikan video perkenalan) |
| Tagline kontak | "Learn, Practice, Implement!" | Seksi Kontak |

### 3.1 Pengalaman Kerja (2 entri)

| Periode (badge warna) | Jabatan | Tempat | Poin isi |
| --------------------- | ------- | ------ | -------- |
| `Sep 2026 – Nov 2026` (kuning) | Data Entry Intern | `UPT Kearsipan UNSOED · Banyumas, Jawa Tengah` | *belum tersedia* |
| `Mei 2026 – Sep 2026` (teal) | IT Support Intern | `LPTSI UNSOED · Banyumas, Jawa Tengah` | *belum tersedia* |

> Daftar bullet sengaja kosong sampai materinya tersedia. Komponen **tidak**
> merender `<ul>` bila `poin` kosong. Materi yang masih dibutuhkan dicatat di
> `docs/need-content.md`.

### 3.2 Proyek Utama (3 kartu besar)

| Proyek | Tipe | Teknologi | Link |
| ------ | ---- | --------- | ---- |
| BinaEdu | Agregator peluang akademik | Next.js, TypeScript, Tailwind CSS, Supabase | Kode: `https://github.com/1ndraabot/binaedu` |
| FieldGo | Pemesanan lapangan | Next.js, TypeScript, Supabase | Kode: `https://github.com/1ndraabot/fieldgo` |
| Nessup | Event & tiket | Next.js, TypeScript, Supabase | *belum tersedia* |

> Setiap kartu menampilkan gambar (sementara memakai aset placeholder), judul,
> tipe, deskripsi satu kalimat, chip teknologi, dan tautan Demo/Kode **hanya
> bila datanya tersedia**. Gambar asli dan tautan yang belum ada dicatat di
> `docs/need-content.md`.

### 3.3 Sertifikat (4 entri — ditampilkan sebagai slider)

| Nama | Penerbit | Periode | Link kredensial |
| ---- | -------- | ------- | --------------- |
| CCNA: Switching, Routing, and Wireless Essentials | Cisco Networking Academy | Okt 2022 | *belum tersedia* |
| Junior Cybersecurity Analyst Career Path | Cisco Networking Academy | Jun 2026 | *belum tersedia* |
| Cybersecurity Fundamentals | IBM SkillsBuild | Okt 2026 | *belum tersedia* |
| Getting Started with Threat Intelligence and Hunting | IBM SkillsBuild | Okt 2026 | *belum tersedia* |

> Sertifikat dipisahkan dari pendidikan dan dirender sebagai slider horizontal
> (geser, panah, keyboard). Bila `linkKredensial` kosong, kartu tidak menjadi
> tautan.

### 3.4 Deskripsi Diri (menggantikan video perkenalan)

Dua paragraf, disimpan di `tentang.deskripsiDiri`:

1. "Mahasiswa Sistem Informasi UNNES semester 5 dengan pengalaman satu tahun di web development, berfokus pada front-end. Terampil menggunakan React, Next.js, TypeScript, dan Tailwind CSS untuk membangun antarmuka responsif, serta PostgreSQL dan Supabase untuk sisi data."
2. "Telah membangun tiga proyek web full-stack, yaitu BinaEdu (agregator peluang akademik), FieldGo (sistem pemesanan lapangan), serta Nessup (platform event dan tiket). Terbiasa menerapkan praktik keamanan dasar seperti autentikasi aman, validasi input, dan pembatasan akses data."

### 3.5 Keahlian (isi kartu)

- **Frontend** (teal): HTML, CSS, JavaScript, React, Next.js, TypeScript, Tailwind CSS
- **Backend** (oranye): Node.js, PostgreSQL, Supabase, REST API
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
- [F7] Metadata SEO: `<title>` "Portofolio Adhitya Raynar Indrasta, website developer", meta description, Open Graph dasar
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
| 5 | Proyek (#proyek) — 3 kartu proyek besar | |
| 6 | Keahlian (#keahlian) | |
| 7 | Kontak (#kontak) + Marquee 2 | Halaman utuh |
| 8 | Animasi reveal, polish responsif, QA, SEO metadata | Rilis v1 |
| 9 | Revisi konten: deskripsi diri, 3 proyek utama, slider sertifikat | Konten final |

Satu fase ≈ satu commit (lihat prosedur Git).

## 8. Risiko & Ketergantungan

| Risiko | Mitigasi |
| ------ | -------- |
| Font Anton/Inter gagal dimuat | `next/font/google` dengan fallback `Impact, sans-serif` / `system-ui` |
| Foto/deskripsi placeholder tertinggal sampai rilis | Checklist QA item "placeholder" wajib centang; daftar di `docs/need-content.md` |
| Animasi berat di ponsel low-end | `prefers-reduced-motion` + batasi animasi ke transform/opacity |
| Angka/konten riwayat kerja belum ada | Struktur kartu tetap dibangun; bullet tidak dirender sampai data diisi (lihat §3.1) |
| Gambar proyek masih placeholder | Ganti dengan screenshot asli lewat `proyekUtama[].gambar` tanpa mengubah komponen |
