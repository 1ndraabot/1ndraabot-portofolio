/**
 * SINGLE SOURCE OF TRUTH data konten — cermin dari tabel Profil di docs/PRD.md §3.
 *
 * Aturan (docs/development-procedures.md §6):
 * - Semua komponen membaca data dari file ini; dilarang menulis teks profil
 *   langsung di dalam komponen seksi.
 * - Nilai placeholder ditulis dengan kurung siku `[...]` agar mudah dicari —
 *   daftar materi yang masih perlu dilengkapi ada di docs/need-content.md.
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
  /** Boleh kosong; daftar bullet tidak dirender sampai isinya tersedia. */
  poin: string[];
};

export type Pendidikan = {
  periode: string;
  nama: string;
  detail: string;
  warna: WarnaToken;
};

export type Sertifikat = {
  nama: string;
  penerbit: string;
  periode: string;
  warna: WarnaToken;
  /** Link kredensial opsional — belum tersedia, tambahkan saat sudah ada. */
  linkKredensial?: string;
};

export type ProyekUtama = {
  nama: string;
  tipe: string;
  deskripsi: string;
  teknologi: string[];
  /** Jalur gambar di folder public/ — sementara memakai aset placeholder. */
  gambar: string;
  alt: string;
  linkDemo?: string;
  linkKode?: string;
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
  nama: "Adhitya Raynar Indrasta",
  peran: "Website Developer", // H1 hero = peran dipecah per kata
  domisili: "Semarang, Jawa Tengah, Indonesia",
  ketersediaan: "Magang",

  kontak: {
    email: "rayindasta@gmail.com",
    github: "https://github.com/1ndraabot",
    linkedin: "https://www.linkedin.com/in/adhitya-raynar-indrasta",
    whatsapp: "https://wa.me/6281215451864",
  },

  linkCv: "[link CV]",

  // ── Teks seksi ────────────────────────────────────────────────────────
  intro: {
    utama:
      "Saya Adhitya Raynar Indrasta, website developer dari Semarang. Saya membangun website yang rapi, cepat, dan nyaman dipakai.",
    ketersediaan:
      "Terbuka untuk posisi magang. Pengalaman dan proyek saya ada di bawah.",
  },
  tagHero: "HTML + CSS + JavaScript",
  tentang: {
    heading: "Tentang Adhitya",
    pendamping:
      "Saya senang mengubah kebutuhan yang rumit menjadi halaman yang mudah dipahami, dari rancangan, kode, sampai website tayang.",
    /** Menggantikan video perkenalan (docs/revisi.md poin 2). */
    deskripsiDiri: [
      "Mahasiswa Sistem Informasi UNNES semester 5 dengan pengalaman satu tahun di web development, berfokus pada front-end. Terampil menggunakan React, Next.js, TypeScript, dan Tailwind CSS untuk membangun antarmuka responsif, serta PostgreSQL dan Supabase untuk sisi data.",
      "Telah membangun tiga proyek web full-stack, yaitu BinaEdu (agregator peluang akademik), FieldGo (sistem pemesanan lapangan), serta Nessup (platform event dan tiket). Terbiasa menerapkan praktik keamanan dasar seperti autentikasi aman, validasi input, dan pembatasan akses data.",
    ],
  },
  pengalaman: {
    heading: "Pengalaman",
    pendamping:
      "Ringkasan tempat saya bekerja, belajar, dan hasil yang saya capai di sana.",
  },
  proyek: {
    heading: "Proyek Web",
    pendamping:
      "Tiga proyek pilihan beserta teknologi yang dipakai dan tautan untuk melihatnya.",
  },
  keahlian: {
    heading: "Keahlian",
    pendamping: "Teknologi dan kebiasaan kerja yang saya pakai sehari-hari.",
  },
  kontakSeksi: {
    heading1: "Ayo Kerja",
    heading2: "Bareng",
    pendamping: "Learn, Practice, Implement!",
  },

  // ── Marquee (2 strip) ────────────────────────────────────────────────
  marquee: {
    teknologi:
      "HTML + CSS + JavaScript + React + Next.js + TypeScript + Tailwind CSS + Supabase +",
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
    { label: "Domisili", nilai: "Semarang", warna: "cream" },
    { label: "Pendidikan terakhir", nilai: "Sistem Informasi", warna: "accent" },
    { label: "Bahasa", nilai: "Inggris, Indonesia", warna: "teal" },
  ] satisfies Fakta[],

  // ── Media pribadi (aset diisi nanti di public/) ──────────────────────
  media: {
    fotoDiri: {
      src: "/images/foto-diri.png",
      keterangan: "[Foto Anda, PNG tanpa latar]",
    },
  },

  // ── Pengalaman (PRD §3.1) ────────────────────────────────────────────
  riwayatKerja: [
    {
      periode: "Sep 2026 – Nov 2026",
      warna: "accent",
      jabatan: "Data Entry Intern",
      tempat: "UPT Kearsipan UNSOED · Banyumas, Jawa Tengah",
      poin: [],
    },
    {
      periode: "Mei 2026 – Sep 2026",
      warna: "teal",
      jabatan: "IT Support Intern",
      tempat: "LPTSI UNSOED · Banyumas, Jawa Tengah",
      poin: [],
    },
  ] satisfies Pengalaman[],

  // ── Pendidikan (PRD §3) ──────────────────────────────────────────────
  pendidikan: [
    {
      periode: "2024 – Sekarang",
      nama: "Universitas Negeri Semarang",
      detail: "S1 Sistem Informasi · IPK 3,81",
      warna: "cream",
    },
  ] satisfies Pendidikan[],

  // ── Sertifikat (PRD §3.3) — ditampilkan sebagai slider ───────────────
  sertifikat: [
    {
      nama: "CCNA: Switching, Routing, and Wireless Essentials",
      penerbit: "Cisco Networking Academy",
      periode: "Okt 2022",
      warna: "teal",
    },
    {
      nama: "Junior Cybersecurity Analyst Career Path",
      penerbit: "Cisco Networking Academy",
      periode: "Jun 2026",
      warna: "accent",
    },
    {
      nama: "Cybersecurity Fundamentals",
      penerbit: "IBM SkillsBuild",
      periode: "Okt 2026",
      warna: "lime",
    },
    {
      nama: "Getting Started with Threat Intelligence and Hunting",
      penerbit: "IBM SkillsBuild",
      periode: "Okt 2026",
      warna: "orange",
    },
  ] satisfies Sertifikat[],

  // ── Proyek utama (PRD §3.2) — tiga kartu besar ───────────────────────
  proyekUtama: [
    {
      nama: "BinaEdu",
      tipe: "Agregator peluang akademik",
      deskripsi:
        "Agregator peluang akademik yang membantu mahasiswa menemukan beasiswa, lomba, dan kegiatan belajar.",
      teknologi: ["Next.js", "TypeScript", "Tailwind CSS", "Supabase"],
      gambar: "/images/proyek/pasarpagi.jpg",
      alt: "Pratinjau proyek BinaEdu (gambar sementara)",
      linkKode: "https://github.com/1ndraabot/binaedu",
    },
    {
      nama: "FieldGo",
      tipe: "Pemesanan lapangan",
      deskripsi:
        "Sistem pemesanan lapangan dengan jadwal, ketersediaan, dan proses booking yang jelas.",
      teknologi: ["Next.js", "TypeScript", "Supabase"],
      gambar: "/images/proyek/jadwalin.jpg",
      alt: "Pratinjau proyek FieldGo (gambar sementara)",
      linkKode: "https://github.com/1ndraabot/fieldgo",
    },
    {
      nama: "Nessup",
      tipe: "Event & tiket",
      deskripsi:
        "Platform event dan tiket untuk menampilkan acara serta mengelola pemesanan tiket.",
      teknologi: ["Next.js", "TypeScript", "Supabase"],
      gambar: "/images/proyek/kelas-rupa.jpg",
      alt: "Pratinjau proyek Nessup (gambar sementara)",
    },
  ] satisfies ProyekUtama[],

  // ── Keahlian (PRD §3.5) ──────────────────────────────────────────────
  kartuKeahlian: [
    {
      judul: "Frontend",
      warna: "teal",
      items: [
        "HTML",
        "CSS",
        "JavaScript",
        "React",
        "Next.js",
        "TypeScript",
        "Tailwind CSS",
      ],
    },
    {
      judul: "Backend",
      warna: "orange",
      items: ["Node.js", "PostgreSQL", "Supabase", "REST API"],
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
