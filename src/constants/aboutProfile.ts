export interface ProfileFact {
  label: string;
  value: string;
}

export interface ProfileFocus {
  title: string;
  description: string;
}

export interface AboutProfile {
  fullName: string;
  role: string;
  status: string;
  headline: string;
  tagline: string;
  paragraphs: string[];
  facts: ProfileFact[];
  focusAreas: ProfileFocus[];
  tools: string[];
}

export const aboutProfile: AboutProfile = {
  fullName: "Widy Saputra",
  role: "Illustrator & Front-End Developer",
  status: "Terbuka untuk kolaborasi",
  headline:
    "Menghubungkan rasa visual ilustrasi dengan presisi kode front-end.",
  tagline: "Profil Singkat",
  paragraphs: [
    "Saya fokus merancang ilustrasi karakter bergaya tegas sekaligus membangun antarmuka web modern yang ringan, responsif, dan nyaman dipakai di berbagai ukuran layar.",
    "Berangkat dari ketertarikan pada komposisi visual, tipografi, dan struktur kode yang rapi, saya terbiasa mengelola alur kerja mulai dari sketsa konsep hingga implementasi komponen interaktif dengan Vue 3 dan TypeScript.",
    "",
  ],
  facts: [
    { label: "Peran", value: "Illustrator & Front-End" },
    { label: "Basis", value: "Madiun, Indonesia" },
    { label: "Fokus Utama", value: "UI Web & Ilustrasi Karakter" },
    { label: "Status", value: "Available • 2027 / 2028" },
  ],
  focusAreas: [
    {
      title: "Ilustrasi & Visual",
      description:
        "Fokus pada siluet kuat, permainan cahaya, dan detail garis untuk karya karakter maupun otomotif.",
    },
    {
      title: "Pengembangan Antarmuka",
      description:
        "Menyusun komponen Vue 3 yang modular, type-safe, mudah dirawat, dan konsisten dengan design system.",
    },
  ],
  tools: ["Vue 3", "TypeScript", "Tailwind CSS", "Laravel", "VectorCraft"],
};
