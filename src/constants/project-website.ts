export interface Project {
  title: string;
  description: string;
  technologies: string[];
  screenshots: string[];
  demoUrl: string;
  repoUrl: string;
}

interface MockupOptions {
  domain: string;
  heading: string;
  bg: string;
  surface: string;
  line: string;
  accent: string;
  ink: string;
  variant: "editorial" | "board" | "split";
}

// Helper pembuat screenshot dummy (SVG Data URL) agar langsung tampil tanpa error jaringan.
// Saat produksi, ganti isi array `screenshots` dengan URL gambar atau hasil import aset lokal.
function createMockScreenshot(opts: MockupOptions): string {
  const { domain, heading, bg, surface, line, accent, ink, variant } = opts;

  const content =
    variant === "editorial"
      ? `
        <rect x="64" y="138" width="220" height="580" rx="8" fill="${surface}" stroke="${line}" stroke-width="2"/>
        <rect x="90" y="168" width="120" height="14" rx="4" fill="${ink}" opacity="0.75"/>
        <rect x="90" y="204" width="168" height="10" rx="4" fill="${ink}" opacity="0.2"/>
        <rect x="90" y="228" width="150" height="10" rx="4" fill="${ink}" opacity="0.2"/>
        <rect x="90" y="252" width="160" height="10" rx="4" fill="${ink}" opacity="0.2"/>
        <rect x="90" y="294" width="168" height="38" rx="6" fill="${accent}"/>
        <rect x="316" y="138" width="900" height="260" rx="8" fill="${surface}" stroke="${line}" stroke-width="2"/>
        <text x="356" y="218" font-family="system-ui, sans-serif" font-size="38" font-weight="700" fill="${ink}">${heading}</text>
        <rect x="356" y="246" width="420" height="12" rx="4" fill="${ink}" opacity="0.25"/>
        <rect x="356" y="274" width="320" height="12" rx="4" fill="${ink}" opacity="0.18"/>
        <rect x="356" y="320" width="138" height="40" rx="6" fill="${ink}"/>
        <rect x="316" y="426" width="282" height="292" rx="8" fill="${surface}" stroke="${line}" stroke-width="2"/>
        <rect x="342" y="454" width="230" height="140" rx="4" fill="${bg}"/>
        <rect x="342" y="614" width="160" height="12" rx="4" fill="${ink}" opacity="0.65"/>
        <rect x="342" y="640" width="205" height="10" rx="4" fill="${ink}" opacity="0.22"/>
        <rect x="625" y="426" width="282" height="292" rx="8" fill="${surface}" stroke="${line}" stroke-width="2"/>
        <rect x="651" y="454" width="230" height="140" rx="4" fill="${accent}" opacity="0.18"/>
        <rect x="651" y="614" width="175" height="12" rx="4" fill="${ink}" opacity="0.65"/>
        <rect x="651" y="640" width="190" height="10" rx="4" fill="${ink}" opacity="0.22"/>
        <rect x="934" y="426" width="282" height="292" rx="8" fill="${surface}" stroke="${line}" stroke-width="2"/>
        <rect x="960" y="454" width="230" height="140" rx="4" fill="${bg}"/>
        <rect x="960" y="614" width="150" height="12" rx="4" fill="${ink}" opacity="0.65"/>
        <rect x="960" y="640" width="210" height="10" rx="4" fill="${ink}" opacity="0.22"/>
      `
      : variant === "board"
        ? `
          <text x="64" y="176" font-family="system-ui, sans-serif" font-size="30" font-weight="700" fill="${ink}">${heading}</text>
          <rect x="64" y="210" width="360" height="516" rx="8" fill="${surface}" stroke="${line}" stroke-width="2"/>
          <rect x="90" y="238" width="110" height="14" rx="4" fill="${ink}" opacity="0.7"/>
          <rect x="90" y="274" width="308" height="110" rx="6" fill="${bg}" stroke="${line}" stroke-width="1.5"/>
          <rect x="112" y="298" width="76" height="20" rx="4" fill="${accent}"/>
          <rect x="112" y="334" width="220" height="10" rx="4" fill="${ink}" opacity="0.45"/>
          <rect x="112" y="356" width="160" height="8" rx="4" fill="${ink}" opacity="0.2"/>
          <rect x="90" y="402" width="308" height="120" rx="6" fill="${bg}" stroke="${line}" stroke-width="1.5"/>
          <rect x="112" y="428" width="200" height="10" rx="4" fill="${ink}" opacity="0.45"/>
          <rect x="112" y="452" width="240" height="8" rx="4" fill="${ink}" opacity="0.2"/>
          <rect x="460" y="210" width="360" height="516" rx="8" fill="${surface}" stroke="${line}" stroke-width="2"/>
          <rect x="486" y="238" width="130" height="14" rx="4" fill="${ink}" opacity="0.7"/>
          <rect x="486" y="274" width="308" height="140" rx="6" fill="${accent}" opacity="0.14" stroke="${accent}" stroke-width="1.5"/>
          <rect x="508" y="302" width="220" height="12" rx="4" fill="${ink}" opacity="0.65"/>
          <rect x="508" y="328" width="180" height="8" rx="4" fill="${ink}" opacity="0.28"/>
          <rect x="508" y="366" width="90" height="24" rx="4" fill="${ink}"/>
          <rect x="856" y="210" width="360" height="516" rx="8" fill="${surface}" stroke="${line}" stroke-width="2"/>
          <rect x="882" y="238" width="90" height="14" rx="4" fill="${ink}" opacity="0.7"/>
          <rect x="882" y="274" width="308" height="102" rx="6" fill="${bg}" stroke="${line}" stroke-width="1.5"/>
          <rect x="904" y="302" width="210" height="10" rx="4" fill="${ink}" opacity="0.45"/>
          <rect x="904" y="326" width="140" height="8" rx="4" fill="${ink}" opacity="0.2"/>
          <rect x="882" y="394" width="308" height="102" rx="6" fill="${bg}" stroke="${line}" stroke-width="1.5"/>
          <rect x="904" y="422" width="180" height="10" rx="4" fill="${ink}" opacity="0.45"/>
          <rect x="904" y="446" width="220" height="8" rx="4" fill="${ink}" opacity="0.2"/>
        `
        : `
          <rect x="64" y="138" width="460" height="588" rx="8" fill="${surface}" stroke="${line}" stroke-width="2"/>
          <text x="96" y="196" font-family="system-ui, sans-serif" font-size="28" font-weight="700" fill="${ink}">${heading}</text>
          <rect x="96" y="220" width="396" height="44" rx="6" fill="${bg}" stroke="${line}" stroke-width="1.5"/>
          <rect x="96" y="288" width="396" height="112" rx="6" fill="${bg}" stroke="${line}" stroke-width="1.5"/>
          <rect x="118" y="314" width="200" height="12" rx="4" fill="${ink}" opacity="0.7"/>
          <rect x="118" y="340" width="300" height="10" rx="4" fill="${ink}" opacity="0.24"/>
          <rect x="118" y="364" width="94" height="18" rx="4" fill="${accent}"/>
          <rect x="96" y="420" width="396" height="112" rx="6" fill="${bg}" stroke="${line}" stroke-width="1.5"/>
          <rect x="118" y="446" width="230" height="12" rx="4" fill="${ink}" opacity="0.7"/>
          <rect x="118" y="472" width="280" height="10" rx="4" fill="${ink}" opacity="0.24"/>
          <rect x="96" y="552" width="396" height="112" rx="6" fill="${bg}" stroke="${line}" stroke-width="1.5"/>
          <rect x="118" y="578" width="180" height="12" rx="4" fill="${ink}" opacity="0.7"/>
          <rect x="118" y="604" width="310" height="10" rx="4" fill="${ink}" opacity="0.24"/>
          <rect x="556" y="138" width="660" height="588" rx="8" fill="${surface}" stroke="${line}" stroke-width="2"/>
          <path d="M556 260 H1216 M556 390 H1216 M556 520 H1216 M556 640 H1216 M710 138 V726 M880 138 V726 M1050 138 V726" stroke="${line}" stroke-width="1.5" opacity="0.6"/>
          <path d="M620 620 C760 540, 810 340, 1020 300 S1140 240, 1180 210" fill="none" stroke="${accent}" stroke-width="6" stroke-linecap="round"/>
          <circle cx="710" cy="520" r="14" fill="${accent}"/>
          <circle cx="880" cy="390" r="14" fill="${ink}"/>
          <circle cx="1050" cy="296" r="14" fill="${accent}"/>
        `;

  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 800" width="1280" height="800">
      <rect width="1280" height="800" fill="${bg}"/>
      <rect width="1280" height="88" fill="${surface}"/>
      <line x1="0" y1="88" x2="1280" y2="88" stroke="${line}" stroke-width="2"/>
      <circle cx="48" cy="44" r="9" fill="${accent}"/>
      <circle cx="78" cy="44" r="9" fill="${line}"/>
      <circle cx="108" cy="44" r="9" fill="${line}"/>
      <rect x="310" y="24" width="660" height="40" rx="8" fill="${bg}" stroke="${line}" stroke-width="1.5"/>
      <text x="640" y="50" text-anchor="middle" font-family="ui-monospace, monospace" font-size="18" fill="${ink}" opacity="0.65">${domain}</text>
      ${content}
    </svg>
  `.trim();

  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

export const projects: Project[] = [
  {
    title: "Arsip Arsitektur Tropis",
    description:
      "Platform katalog digital untuk mendokumentasikan studi kasus bangunan tropis di Indonesia. Dilengkapi filter era, tipe material, dan tampilan perbandingan denah secara berdampingan.",
    technologies: ["Vue 3", "TypeScript", "Vite", "Pinia", "CSS Grid"],
    screenshots: [
      createMockScreenshot({
        domain: "arsiptropis.example/katalog",
        heading: "Indeks Bangunan Tropis",
        bg: "#f4f1ea",
        surface: "#ffffff",
        line: "#d7d0c2",
        accent: "#b84a27",
        ink: "#1c1b18",
        variant: "editorial",
      }),
      createMockScreenshot({
        domain: "arsiptropis.example/peta-sebaran",
        heading: "Peta Sebaran Karya",
        bg: "#f4f1ea",
        surface: "#ffffff",
        line: "#d7d0c2",
        accent: "#b84a27",
        ink: "#1c1b18",
        variant: "split",
      }),
    ],
    demoUrl: "https://example.com/arsip-tropis",
    repoUrl: "https://github.com/username/arsip-tropis",
  },
  {
    title: "MejaKerja Kanban",
    description:
      "Aplikasi manajemen tugas ringan untuk tim desain dan developer kecil. Fokus pada alur kerja keyboard-first, penyimpanan lokal otomatis, dan tampilan papan tugas bebas distraksi.",
    technologies: ["Vue 3", "TypeScript", "IndexedDB", "Vitest"],
    screenshots: [
      createMockScreenshot({
        domain: "mejakerja.example/board",
        heading: "Sprint Q1 — Studio Web",
        bg: "#edf0f3",
        surface: "#ffffff",
        line: "#cdd5de",
        accent: "#245953",
        ink: "#182026",
        variant: "board",
      }),
      createMockScreenshot({
        domain: "mejakerja.example/ringkasan",
        heading: "Ringkasan Progres",
        bg: "#edf0f3",
        surface: "#ffffff",
        line: "#cdd5de",
        accent: "#245953",
        ink: "#182026",
        variant: "editorial",
      }),
      createMockScreenshot({
        domain: "mejakerja.example/timeline",
        heading: "Linimasa Milestone",
        bg: "#edf0f3",
        surface: "#ffffff",
        line: "#cdd5de",
        accent: "#245953",
        ink: "#182026",
        variant: "split",
      }),
    ],
    demoUrl: "https://example.com/mejakerja-kanban",
    repoUrl: "https://github.com/username/mejakerja-kanban",
  },
  {
    title: "Peta Jalur Kuliner Malam",
    description:
      "Web app direktori kuliner malam berbasis rute kota yang memudahkan pengguna menyusun titik singgah beserta catatan jam operasional, estimasi harga, dan akses parkir.",
    technologies: ["Vue 3", "TypeScript", "Leaflet", "REST API"],
    screenshots: [
      createMockScreenshot({
        domain: "kulinermalam.example/eksplor",
        heading: "Rute Kuliner Kota",
        bg: "#f2efe9",
        surface: "#faf8f4",
        line: "#d4cec3",
        accent: "#8f3d2e",
        ink: "#221e1a",
        variant: "split",
      }),
      createMockScreenshot({
        domain: "kulinermalam.example/kurasi",
        heading: "Kurasi Pekan Ini",
        bg: "#f2efe9",
        surface: "#faf8f4",
        line: "#d4cec3",
        accent: "#8f3d2e",
        ink: "#221e1a",
        variant: "board",
      }),
    ],
    demoUrl: "https://example.com/kuliner-malam",
    repoUrl: "https://github.com/username/kuliner-malam",
  },
];
