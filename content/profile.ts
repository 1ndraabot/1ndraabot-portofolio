/**
 * SINGLE SOURCE OF TRUTH data konten — cermin dari tabel Profil di docs/PRD.md §3.
 *
 * Aturan (docs/development-procedures.md §6):
 * - Semua komponen membaca data dari file ini; dilarang menulis teks profil
 *   langsung di dalam komponen seksi.
 * - Nilai placeholder ditulis dengan kurung siku `[...]` agar mudah dicari —
 *   rilis v1 harus bebas pola `[` di file ini.
 * - Mengganti data diri = edit file ini (+ sinkronkan tabel PRD bila kolom
 *   berubah), TIDAK mengedit komponen.
 */

/** Warna token yang sah untuk badge/kartu — sesuai design-system.md §1.1. */
export type WarnaToken = "cream" | "accent" | "teal" | "orange" | "red" | "lime";

export type Fakta = {
  label: string;
  nilai: string;
  warna: WarnaToken;
};

export type Pengalaman = {
  periode: string;
  /** Warna badge tahun — bergantian accent/teal/red sesuai desain. */
  warna: WarnaToken;
  jabatan: string;
  tempat: string;
  poin: string[];
};

export type PendidikanSertifikat = {
  periode: string;
  nama: string;
  detail: string;
  warna: WarnaToken;
};

export type ProyekTile = {
  nama: string;
  tipe: string;
  /** "besar" = tile utama 2×2, "kecil" = tile biasa. */
  ukuran: "besar" | "kecil";
  /** Tile dengan overlay tombol "Lihat demo" (Jelajah Pulau di desain). */
  overlayDemo?: boolean;
  /** Tujuan tombol overlay (wajib bila overlayDemo aktif). */
  linkDemo?: string;
  /** Jalur gambar di folder public/ (diisi saat aset siap). */
  gambar: string;
  alt: string;
};

export type ProyekRinci = {
  nama: string;
  deskripsi: string;
  peran: string;
  teknologi: string;
  gambar: string;
  alt: string;
  linkDemo: string;
  linkKode: string;
};

export type KartuKeahlian = {
  judul: string;
  warna: WarnaToken;
  items: string[];
};

export type TautanNav = {
  label: string;
  href: string;
};

export const profile = {
  // ── Identitas (PRD §3) ────────────────────────────────────────────────
  nama: "Raka Senja", // ⚠ dari desain — ganti di sini bila ingin nama lain
  peran: "Website Developer", // H1 hero = peran dipecah per kata
  domisili: "[Kota]",
  ketersediaan: "[penuh waktu / magang / lepas]",

  kontak: {
    email: "[email Anda]",
    github: "[GitHub]",
    linkedin: "[LinkedIn]",
    whatsapp: "[WhatsApp]",
  },

  linkCv: "[https://example.com/cv-raka-senja.pdf]",

  // ── Teks seksi (nilai dari mockup) ───────────────────────────────────
  intro: {
    utama:
      "Saya Raka Senja, website developer dari [Kota]. Saya membangun website yang rapi, cepat, dan nyaman dipakai.",
    ketersediaan:
      "Terbuka untuk posisi [penuh waktu / magang / lepas]. Pengalaman dan proyek saya ada di bawah.",
  },
  tagHero: "HTML + CSS + JavaScript",
  tentang: {
    heading: "Tentang Raka",
    pendamping:
      "Saya senang mengubah kebutuhan yang rumit menjadi halaman yang mudah dipahami, dari rancangan, kode, sampai website tayang.",
    keteranganVideo: "[Video perkenalan Anda]",
  },
  pengalaman: {
    heading: "Pengalaman",
    pendamping:
      "Ringkasan tempat saya bekerja, belajar, dan hasil yang saya capai di sana.",
  },
  proyek: {
    heading: "Proyek Web",
    pendamping:
      "Website pilihan beserta peran saya, teknologi yang dipakai, dan tautan untuk mencobanya.",
  },
  keahlian: {
    heading: "Keahlian",
    pendamping: "Teknologi dan kebiasaan kerja yang saya pakai sehari-hari.",
  },
  kontakSeksi: {
    heading1: "Ayo Kerja",
    heading2: "Bareng",
    pendamping:
      "Sedang mencari website developer untuk tim Anda? Saya senang bisa berdiskusi.",
  },

  // ── Marquee (2 strip) ────────────────────────────────────────────────
  marquee: {
    teknologi: "HTML + CSS + JavaScript + React + Next.js + Tailwind CSS + WordPress +",
    ajakan: "Terbuka untuk peluang baru + Mari berdiskusi +",
  },

  // ── Navigasi & footer ────────────────────────────────────────────────
  navigasi: [
    { label: "Tentang", href: "#tentang" },
    { label: "Pengalaman", href: "#pengalaman" },
    { label: "Proyek", href: "#proyek" },
    { label: "Kontak", href: "#kontak" },
  ] satisfies TautanNav[],

  // ── Panel keahlian (stiker) ──────────────────────────────────────────
  stikerKeahlian: {
    lingkaranKiri: {
      judul: ["Desain", "Responsif"] as string[],
      keterangan: ["Ponsel, tablet,", "dan laptop"] as string[],
    },
    badge1: "React &\n— Next.js",
    badge2: "Java\nScript",
    badge3: "Performa\n& SEO",
    teksMelingkar: "KODE RAPI • MUDAH DIRAWAT •",
  },

  // ── Kartu fakta (Tentang) ────────────────────────────────────────────
  fakta: [
    { label: "Domisili", nilai: "[Kota Anda]", warna: "cream" },
    { label: "Pendidikan terakhir", nilai: "[Jurusan]", warna: "accent" },
    { label: "Bahasa", nilai: "[Bahasa dikuasai]", warna: "teal" },
  ] satisfies Fakta[],

  // ── Media pribadi (aset diisi nanti di public/) ──────────────────────
  media: {
    fotoDiri: {
      src: "/images/foto-diri.png",
      keterangan: "[Foto Anda, PNG tanpa latar]",
    },
    video: {
      poster: "/images/video-cover.jpg",
      keterangan: "[Video perkenalan Anda]",
    },
  },

  // ── Pengalaman (PRD §3.1) ────────────────────────────────────────────
  riwayatKerja: [
    {
      periode: "[Tahun] – kini",
      warna: "accent",
      jabatan: "Website Developer",
      tempat: "[Nama perusahaan] · [Kota]",
      poin: [
        "[Website atau fitur yang Anda bangun]",
        "[Hasilnya, dengan angka yang bisa dibuktikan]",
      ],
    },
    {
      periode: "[Tahun – Tahun]",
      warna: "teal",
      jabatan: "Developer Lepas",
      tempat: "[Klien atau platform]",
      poin: [
        "[Jenis website yang dikerjakan]",
        "[Tanggung jawab Anda dari awal sampai tayang]",
      ],
    },
    {
      periode: "[Bulan – Bulan]",
      warna: "red",
      jabatan: "Magang Web",
      tempat: "[Nama instansi] · [Kota]",
      poin: ["[Tugas utama dan alat yang dipakai]"],
    },
  ] satisfies Pengalaman[],

  // ── Pendidikan & sertifikat (PRD §3) ─────────────────────────────────
  pendidikanSertifikat: [
    {
      periode: "[Tahun – Tahun]",
      nama: "[Nama kampus / sekolah]",
      detail: "[Jurusan] · [IPK atau prestasi]",
      warna: "cream",
    },
    {
      periode: "[Tahun]",
      nama: "[Nama sertifikat]",
      detail: "[Lembaga penerbit]",
      warna: "accent",
    },
    {
      periode: "[Tahun]",
      nama: "[Bootcamp / kursus]",
      detail: "[Materi utama yang dipelajari]",
      warna: "lime",
    },
  ] satisfies PendidikanSertifikat[],

  // ── Proyek (PRD §3.2 — contoh dari desain, diganti bertahap) ─────────
  proyekTiles: [
    {
      nama: "PasarPagi",
      tipe: "Toko online · Next.js",
      ukuran: "besar",
      gambar: "/images/proyek/pasarpagi.jpg",
      alt: "Website toko online PasarPagi",
    },
    {
      nama: "Lintas Karya",
      tipe: "Profil usaha",
      ukuran: "kecil",
      gambar: "/images/proyek/lintas-karya.jpg",
      alt: "Website profil studio Lintas Karya",
    },
    {
      nama: "Jadwalin",
      tipe: "Reservasi",
      ukuran: "kecil",
      gambar: "/images/proyek/jadwalin.jpg",
      alt: "Website pemesanan jadwal Jadwalin",
    },
    {
      nama: "Jelajah Pulau",
      tipe: "Wisata",
      ukuran: "kecil",
      overlayDemo: true,
      linkDemo: "[link demo]",
      gambar: "/images/proyek/jelajah-pulau.jpg",
      alt: "Website wisata Jelajah Pulau",
    },
    {
      nama: "Dapur Teduh",
      tipe: "Restoran",
      ukuran: "kecil",
      gambar: "/images/proyek/dapur-teduh.jpg",
      alt: "Website restoran Dapur Teduh",
    },
  ] satisfies ProyekTile[],

  proyekRinci: [
    {
      nama: "Kelas Rupa",
      deskripsi: "Website kursus dengan daftar kelas dan halaman pendaftaran.",
      peran: "[peran Anda]",
      teknologi: "React",
      gambar: "/images/proyek/kelas-rupa.jpg",
      alt: "Website kursus Kelas Rupa",
      linkDemo: "[link demo]",
      linkKode: "[link kode]",
    },
    {
      nama: "Klinik Pelita",
      deskripsi: "Pendaftaran pasien secara online agar antrean lebih teratur.",
      peran: "[peran Anda]",
      teknologi: "WordPress",
      gambar: "/images/proyek/klinik-pelita.jpg",
      alt: "Website pendaftaran Klinik Pelita",
      linkDemo: "[link demo]",
      linkKode: "[link kode]",
    },
    {
      nama: "Kebun Kota",
      deskripsi: "Situs komunitas berisi panduan menanam dan jadwal kegiatan.",
      peran: "[peran Anda]",
      teknologi: "Tailwind CSS",
      gambar: "/images/proyek/kebun-kota.jpg",
      alt: "Website komunitas Kebun Kota",
      linkDemo: "[link demo]",
      linkKode: "[link kode]",
    },
  ] satisfies ProyekRinci[],

  // ── Keahlian (PRD §3.3) ──────────────────────────────────────────────
  kartuKeahlian: [
    {
      judul: "Frontend",
      warna: "teal",
      items: ["HTML", "CSS", "JavaScript", "React", "Next.js", "Tailwind CSS"],
    },
    {
      judul: "Backend",
      warna: "orange",
      items: ["Node.js", "PHP", "WordPress", "MySQL", "REST API"],
    },
    {
      judul: "Alat Kerja",
      warna: "accent",
      items: ["Git", "GitHub", "Figma", "VS Code", "Vercel"],
    },
    {
      judul: "Cara Kerja",
      warna: "lime",
      items: ["Komunikasi", "Kerja tim", "Pemecahan masalah", "Dokumentasi"],
    },
  ] satisfies KartuKeahlian[],
} as const;
