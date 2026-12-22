export interface EducationItem {
  period: string;
  level: string;
  institution: string;
  major: string;
  location: string;
  description: string;
  highlights: string[];
  isCurrent?: boolean;
}

// Data dummy — sesuaikan dengan riwayat pendidikan aslimu.
export const aboutEducation: EducationItem[] = [
  {
    period: "2023 — Sekarang",
    level: "Sarjana / Diploma",
    institution: "[Nama Universitas / Politeknik]",
    major: "Teknik Informatika / Sistem Informasi",
    location: "Indonesia",
    description:
      "Mendalami pemrograman web, rekayasa perangkat lunak, struktur data, dan interaksi manusia-komputer serta aktif membangun proyek portofolio mandiri.",
    highlights: ["Pemrograman Web", "UI/UX Design", "Basis Data"],
    isCurrent: true,
  },
  {
    period: "2020 — 2023",
    level: "SMA / SMK",
    institution: "[Nama Sekolah Menengah]",
    major: "Rekayasa Perangkat Lunak / Multimedia / IPA",
    location: "Indonesia",
    description:
      "Mulai mempelajari dasar-dasar desain grafis, ilustrasi vektor, serta HTML, CSS, dan JavaScript melalui tugas proyek dan kegiatan ekstrakurikuler.",
    highlights: ["Desain Grafis", "Dasar HTML & CSS", "Ilustrasi Vektor"],
  },
  {
    period: "2024 — 2026",
    level: "Pelatihan Mandiri",
    institution: "Kursus Online & Dokumentasi Resmi",
    major: "Front-End Development & Digital Illustration",
    location: "Daring",
    description:
      "Mengasah praktik terbaik Vue 3 Composition API, TypeScript, Tailwind CSS v4, serta teknik shading dan komposisi karakter secara berkelanjutan.",
    highlights: ["Vue 3", "TypeScript", "Character Study"],
  },
];
