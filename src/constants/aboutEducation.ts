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
    level: "Sarjana",
    institution: "UNIVERSITAS PGRI MADIUN",
    major: "Teknik Informatika",
    location: "Indonesia, Jawa Timur",
    description:
      "Mendalami pemrograman web, rekayasa perangkat lunak, struktur data, dan interaksi manusia-komputer serta aktif membangun proyek portofolio mandiri.",
    highlights: ["Pemrograman Web", "UI/UX Design", "Basis Data"],
    isCurrent: true,
  },
  {
    period: "2020 — 2026",
    level: "SMK",
    institution: "SMKN 1 GEGER",
    major: "TEKNIK KOMPUTEN DAN JARINGAN",
    location: "Indonesia, Jawa Timur",
    description: "Mengenalkan saya kedunia teknologi website dan jaringan",
    highlights: ["Komputer", "Fiber Optic"],
  },
];
