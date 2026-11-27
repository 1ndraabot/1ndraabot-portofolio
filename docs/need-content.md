# Materi yang Masih Perlu Ditambahkan

> Daftar ini merangkum konten/aset yang **belum tersedia** dan sengaja memakai
> placeholder agar halaman tetap bisa dibangun dan diuji. Setelah materi
> terkumpul, perbarui `content/profile.ts` (bukan komponen) dan ganti aset di
> `public/images/`. Status akhir: `content/profile.ts` harus bebas pola `[`.

Terakhir diperbarui: revisi konten (deskripsi diri, 3 proyek, slider sertifikat).

---

## 1. Prioritas rilis (wajib sebelum publikasi)

| # | Materi | Lokasi data / aset | Kondisi sekarang | Catatan |
| - | ------ | ------------------ | ---------------- | ------- |
| 1 | **Link CV (PDF)** | `profile.linkCv` | `[link CV]` | Dipakai pill "Unduh CV" di hero & kontak. Unggah PDF (mis. ke Google Drive/OneDrive publik atau `public/`) lalu isi URL langsung. |
| 2 | **Foto diri tanpa latar** | `public/images/foto-diri.png` + `profile.media.fotoDiri.keterangan` | File placeholder; keterangan `[Foto Anda, PNG tanpa latar]` | Dipakai panel keahlian dan panel Tentang. Format PNG transparan, resolusi ≥ 1000px sisi terpanjang. Ganti keterangan dengan teks final (atau kosongkan). |
| 3 | **Screenshot proyek BinaEdu** | `profile.proyekUtama[0].gambar` | `/images/proyek/pasarpagi.jpg` (placeholder) | Ganti dengan tangkapan layar asli; perbarui `alt`. Rasio lanskap ±16:10. |
| 4 | **Screenshot proyek FieldGo** | `profile.proyekUtama[1].gambar` | `/images/proyek/jadwalin.jpg` (placeholder) | Sama seperti di atas. |
| 5 | **Screenshot proyek Nessup** | `profile.proyekUtama[2].gambar` | `/images/proyek/kelas-rupa.jpg` (placeholder) | Sama seperti di atas. |

---

## 2. Data yang perlu dilengkapi

### 2.1 Pengalaman kerja — poin pencapaian

`profile.riwayatKerja[].poin` masih `[]` untuk kedua entri. Selama kosong,
komponen tidak merender daftar bullet (aman, tidak ada ruang kosong aneh).
Isi 2–4 bullet per entri, misalnya:

- **Data Entry Intern — UPT Kearsipan UNSOED (Sep–Nov 2026):** volume data yang
  diproses, jenis dokumen, alat yang dipakai, hasil/akurasi.
- **IT Support Intern — LPTSI UNSOED (Mei–Sep 2026):** perangkat/sistem yang
  ditangani, jenis gangguan yang diselesaikan, dampak bagi pengguna.

### 2.2 Sertifikat — link kredensial

`profile.sertifikat[].linkKredensial` belum ada untuk keempat sertifikat. Bila
tersedia, kartu akan otomatis menjadi tautan (target baru). Jika tidak ada link
publik, biarkan kosong.

| Sertifikat | Penerbit | Periode | Link kredensial |
| ---------- | -------- | ------- | --------------- |
| CCNA: Switching, Routing, and Wireless Essentials | Cisco Networking Academy | Okt 2022 | *belum ada* |
| Junior Cybersecurity Analyst Career Path | Cisco Networking Academy | Jun 2026 | *belum ada* |
| Cybersecurity Fundamentals | IBM SkillsBuild | Okt 2026 | *belum ada* |
| Getting Started with Threat Intelligence and Hunting | IBM SkillsBuild | Okt 2026 | *belum ada* |

### 2.3 Proyek — tautan demo/kode

| Proyek | `linkDemo` | `linkKode` | Catatan |
| ------ | ---------- | ---------- | ------- |
| BinaEdu | *belum ada* | `https://github.com/1ndraabot/binaedu` | Pastikan repo publik & URL benar. |
| FieldGo | *belum ada* | `https://github.com/1ndraabot/fieldgo` | Pastikan repo publik & URL benar. |
| Nessup | *belum ada* | *belum ada* | Lengkapi minimal salah satu; kartu menyembunyikan tautan yang kosong. |

### 2.4 Verifikasi kontak

Nilai berikut sudah terisi di `content/profile.ts`, tetapi perlu dikonfirmasi
sebelum rilis:

- Email: `rayindasta@gmail.com`
- GitHub: `https://github.com/1ndraabot`
- LinkedIn: `https://www.linkedin.com/in/adhitya-raynar-indrasta`
- WhatsApp: `https://wa.me/6281215451864`

---

## 3. Aset opsional / penyempurnaan

| Materi | Lokasi | Kondisi | Catatan |
| ------ | ------ | ------- | ------- |
| Foto polaroid kontak kiri | `app/components/sections/Contact.tsx` → `/images/foto-kode.jpg` | Foto contoh | Boleh diganti foto kegiatan/kode milik sendiri. |
| Foto polaroid kontak kanan | `app/components/sections/Contact.tsx` → `/images/proyek/pasarpagi.jpg` | Screenshot placeholder | Ganti dengan foto/visual karya sendiri. |
| Gambar Open Graph | `app/layout.tsx` → `openGraph.images` | Belum ada | Buat gambar 1200×630 (nama + peran + aksen kuning) agar tautan media sosial tampil rapi. |
| Favicon / ikon situs | `app/icon.png` atau `app/favicon.ico` | Belum ada | Opsional; Next.js mendeteksi otomatis bila file ditambahkan. |
| Foto proyek tambahan | `public/images/proyek/` | 8 gambar contoh | Sisa aset lama (`lintas-karya`, `jelajah-pulau`, `dapur-teduh`, `klinik-pelita`, `kebun-kota`) tidak dipakai; boleh dihapus setelah yakin. |

---

## 4. Keputusan konten yang masih terbuka

- **CV:** masih mencari format/ide (PDF statis, halaman `/cv`, atau tautan
  LinkedIn). Sampai diputuskan, `linkCv` tetap placeholder.
- **Nessup:** perlu deskripsi teknologi final bila berbeda dari dugaan
  Next.js/TypeScript/Supabase, serta tautan demo/kode.
- **FieldGo & BinaEdu:** perlu tautan demo bila aplikasi sudah tayang.
- **Poin pengalaman:** menunggu materi dari pemilik.

---

## 5. Checklist setelah materi lengkap

- [ ] Tidak ada lagi pola `[` di `content/profile.ts`.
- [ ] Semua gambar proyek & foto diri memakai aset asli.
- [ ] Semua tautan (CV, demo, kode, kredensial) dapat dibuka dan tidak 404.
- [ ] `alt` gambar diperbarui sesuai isi tangkapan layar.
- [ ] `npm run lint` dan `npm run build` lulus.
- [ ] Uji ulang 390px & 1440px, slider sertifikat, serta reveal.
