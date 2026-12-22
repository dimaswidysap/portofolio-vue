export interface CertificateItem {
  title: string;
  issuer: string;
  year: string;
  category: string;
  credentialCode: string;
  credentialUrl: string;
  imageUrl: string;
  alt: string;
}

const escapeXml = (text: string): string =>
  text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");

// Helper preview sertifikat dummy (SVG Data URL).
// Saat produksi, ganti `imageUrl` dengan gambar scan sertifikat dari @/assets/images/
const createCertificatePlaceholder = (
  title: string,
  issuer: string,
  year: string,
  code: string,
): string => {
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 600" width="960" height="600">
      <rect width="960" height="600" fill="#efeeea"/>
      <rect x="28" y="28" width="904" height="544" rx="12" fill="none" stroke="#181c23" stroke-width="5"/>
      <rect x="44" y="44" width="872" height="512" rx="6" fill="none" stroke="#60a5fa" stroke-width="2" stroke-dasharray="8 8"/>
      <rect x="44" y="44" width="16" height="16" fill="#60a5fa"/>
      <rect x="900" y="44" width="16" height="16" fill="#60a5fa"/>
      <rect x="44" y="540" width="16" height="16" fill="#60a5fa"/>
      <rect x="900" y="540" width="16" height="16" fill="#60a5fa"/>
      <text x="480" y="138" text-anchor="middle" font-family="ui-monospace, monospace" font-size="18" font-weight="700" fill="#3a506b" letter-spacing="6">CERTIFICATE OF COMPLETION</text>
      <line x1="280" y1="164" x2="680" y2="164" stroke="#60a5fa" stroke-width="3"/>
      <text x="480" y="246" text-anchor="middle" font-family="system-ui, sans-serif" font-size="34" font-weight="800" fill="#181c23">${escapeXml(title)}</text>
      <text x="480" y="302" text-anchor="middle" font-family="system-ui, sans-serif" font-size="22" fill="#3a506b">Diterbitkan oleh</text>
      <text x="480" y="346" text-anchor="middle" font-family="system-ui, sans-serif" font-size="26" font-weight="700" fill="#222831">${escapeXml(issuer)}</text>
      <rect x="370" y="396" width="220" height="44" rx="8" fill="#181c23"/>
      <text x="480" y="425" text-anchor="middle" font-family="ui-monospace, monospace" font-size="18" font-weight="700" fill="#60a5fa" letter-spacing="3">TAHUN ${escapeXml(year)}</text>
      <text x="480" y="496" text-anchor="middle" font-family="ui-monospace, monospace" font-size="15" fill="#3a506b" letter-spacing="2">NO: ${escapeXml(code)}</text>
    </svg>
  `.trim();

  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
};

// Data dummy — ganti dengan daftar sertifikat aslimu.
export const aboutCertificates: CertificateItem[] = [
  {
    title: "Fundamental Front-End Web",
    issuer: "Dicoding Indonesia",
    year: "2026",
    category: "Front-End",
    credentialCode: "CERT-FE-2026-001",
    credentialUrl: "https://example.com/sertifikat-frontend",
    imageUrl: createCertificatePlaceholder(
      "Fundamental Front-End Web",
      "Dicoding Indonesia",
      "2026",
      "CERT-FE-2026-001",
    ),
    alt: "Sertifikat Fundamental Front-End Web",
  },
  {
    title: "Vue 3 & TypeScript Mastery",
    issuer: "Platform Belajar Online",
    year: "2026",
    category: "Front-End",
    credentialCode: "CERT-VUE-2026-014",
    credentialUrl: "https://example.com/sertifikat-vue",
    imageUrl: createCertificatePlaceholder(
      "Vue 3 & TypeScript Mastery",
      "Platform Belajar Online",
      "2026",
      "CERT-VUE-2026-014",
    ),
    alt: "Sertifikat Vue 3 dan TypeScript Mastery",
  },
  {
    title: "Digital Vector Illustration",
    issuer: "Akademi Desain Kreatif",
    year: "2025",
    category: "Ilustrasi",
    credentialCode: "CERT-ILL-2025-008",
    credentialUrl: "https://example.com/sertifikat-ilustrasi",
    imageUrl: createCertificatePlaceholder(
      "Digital Vector Illustration",
      "Akademi Desain Kreatif",
      "2025",
      "CERT-ILL-2025-008",
    ),
    alt: "Sertifikat Digital Vector Illustration",
  },
  {
    title: "UI Design & Prototyping",
    issuer: "Komunitas Desain UI",
    year: "2025",
    category: "Desain",
    credentialCode: "CERT-UI-2025-021",
    credentialUrl: "https://example.com/sertifikat-ui",
    imageUrl: createCertificatePlaceholder(
      "UI Design & Prototyping",
      "Komunitas Desain UI",
      "2025",
      "CERT-UI-2025-021",
    ),
    alt: "Sertifikat UI Design dan Prototyping",
  },
];
