export interface ExperienceItem {
  period: string;
  employmentType: string;
  role: string;
  company: string;
  location: string;
  summary: string;
  achievements: string[];
  tools: string[];
  isCurrent?: boolean;
}

// Data dummy — sesuaikan dengan pengalaman kerja aslimu (tanpa atribut id).
export const aboutExperience: ExperienceItem[] = [
  {
    period: "2025 — Sekarang",
    employmentType: "Freelance",
    role: "Illustrator & Front-End Developer",
    company: "Klien Langsung",
    location: "Remote • Indonesia",
    summary:
      "Menangani pengerjaan ilustrasi karakter digital dan pengembangan antarmuka web responsif secara mandiri dari tahap konsep hingga serah terima.",
    achievements: [
      "Membangun website portofolio dan landing page interaktif menggunakan Vue 3, TypeScript, dan Tailwind CSS.",
      "Menyusun ilustrasi karakter dan aset visual bertema otomotif serta figuran dengan gaya garis tegas dan pencahayaan kontras.",
      "Mengelola revisi, dokumentasi aset, dan optimasi performa tampilan lintas layar desktop maupun mobile.",
    ],
    tools: ["Vue 3", "TypeScript", "Tailwind CSS", "VectorCraft"],
    isCurrent: true,
  },
  {
    period: "2023 — 2024",
    employmentType: "Kontrak",
    role: "Teknisi Instalasi Jaringan WI-FI",
    company: "PT MENAKSOPAL LINK NUSANTARA KABUPATEN MADIUN",
    location: "Madiun, Indonesia",
    summary: "",
    achievements: [
      "Mampu menyambung kabel fiber optik dengan splicer",
      "Mampu melakukan pemasangan WI-FI dari ODP maupun secara parallel",
    ],
    tools: [],
  },
];
