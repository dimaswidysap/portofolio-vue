export interface GalleryPhoto {
  title: string;
  caption: string;
  location: string;
  year: string;
  src: string;
  alt: string;
}

const escapeXml = (text: string): string =>
  text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");

// Helper placeholder SVG agar tampilan langsung siap diuji tanpa error gambar putus.
// Saat produksi, ganti properti `src` dengan import aset lokal, contoh:
// import foto01 from "@/assets/images/gallery-01.webp";
const createPhotoPlaceholder = (
  label: string,
  meta: string,
  accent: string,
  surface: string,
): string => {
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 780" width="1200" height="780">
      <rect width="1200" height="780" fill="${surface}"/>
      <g stroke="#3a506b" stroke-width="1.5" opacity="0.35">
        <path d="M0 130H1200M0 260H1200M0 390H1200M0 520H1200M0 650H1200"/>
        <path d="M200 0V780M400 0V780M600 0V780M800 0V780M1000 0V780"/>
      </g>
      <rect x="64" y="64" width="1072" height="652" rx="18" fill="none" stroke="${accent}" stroke-width="3" stroke-dasharray="10 10" opacity="0.65"/>
      <circle cx="600" cy="340" r="78" fill="#181c23" stroke="${accent}" stroke-width="4"/>
      <rect x="556" y="302" width="88" height="76" rx="10" fill="none" stroke="#efeeea" stroke-width="4"/>
      <circle cx="582" cy="328" r="8" fill="${accent}"/>
      <path d="m644 358-22-22-40 42" fill="none" stroke="#efeeea" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
      <text x="600" y="478" text-anchor="middle" font-family="system-ui, sans-serif" font-size="38" font-weight="800" fill="#efeeea" letter-spacing="2">${escapeXml(label)}</text>
      <text x="600" y="520" text-anchor="middle" font-family="ui-monospace, monospace" font-size="20" fill="#b6b6b6" letter-spacing="3">${escapeXml(meta)}</text>
    </svg>
  `.trim();

  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
};

export const aboutGalleryPhotos: GalleryPhoto[] = [
  {
    title: "Meja Kerja & Sketsa",
    caption: "Sesi eksplorasi sketsa karakter sebelum masuk tahap vector.",
    location: "Studio Rumah",
    year: "2026",
    src: createPhotoPlaceholder(
      "FOTO 01 — WORKSPACE",
      "GANTI DENGAN FOTO ASLI",
      "#60a5fa",
      "#222831",
    ),
    alt: "Suasana meja kerja dan sketsa ilustrasi",
  },
  {
    title: "Potret Santai",
    caption: "Dokumentasi di sela waktu mengerjakan proyek web dan ilustrasi.",
    location: "Outdoor",
    year: "2026",
    src: createPhotoPlaceholder(
      "FOTO 02 — PORTRAIT",
      "GANTI DENGAN FOTO ASLI",
      "#60a5fa",
      "#181c23",
    ),
    alt: "Foto potret Widy Saputra",
  },
  {
    title: "Proses Digital Ink",
    caption: "Detail pengerjaan garis dan pencahayaan pada ilustrasi digital.",
    location: "Studio Rumah",
    year: "2025",
    src: createPhotoPlaceholder(
      "FOTO 03 — PROCESS",
      "GANTI DENGAN FOTO ASLI",
      "#60a5fa",
      "#181c23",
    ),
    alt: "Proses menggambar ilustrasi digital",
  },
  {
    title: "Catatan & Komunitas",
    caption: "Diskusi ringan seputar pengembangan antarmuka dan visual design.",
    location: "Meetup Lokal",
    year: "2026",
    src: createPhotoPlaceholder(
      "FOTO 04 — COMMUNITY",
      "GANTI DENGAN FOTO ASLI",
      "#60a5fa",
      "#222831",
    ),
    alt: "Dokumentasi kegiatan diskusi komunitas kreatif",
  },
];
