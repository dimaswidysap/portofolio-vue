export interface TechItem {
  name: string;
  iconSvg: string;
}

// Data dummy — ganti atau tambah item sesuai teknologi yang kamu gunakan.
// Pastikan SVG memakai currentColor agar warnanya otomatis mengikuti tema komponen.
export const techStack: TechItem[] = [
  {
    name: "Vue.js",
    iconSvg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M2 3h4l6 10.4L18 3h4L12 20.5 2 3Zm6.1 0h2.6L12 5.3 13.3 3h2.6L12 9.8 8.1 3Z" />
    </svg>`,
  },
  {
    name: "TypeScript",
    iconSvg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="2.5" y="2.5" width="19" height="19" rx="3" stroke="currentColor" stroke-width="2" />
      <path d="M5.6 10.5h6.2v2H9.7V18H7.7v-5.5H5.6v-2Z" fill="currentColor" />
      <path d="M17.9 12.1c-.4-.3-.9-.5-1.6-.5-.7 0-1.1.3-1.1.7s.3.6 1.2.9c1.3.3 2.1.9 2.1 2.1 0 1.4-1.1 2.3-2.7 2.3-.9 0-1.8-.3-2.4-.7l.8-1.5c.5.3 1.1.6 1.7.6.7 0 1.1-.2 1.1-.7s-.3-.6-1.2-.9c-1.3-.4-2.1-.9-2.1-2.1 0-1.3 1-2.2 2.6-2.2.8 0 1.6.2 2.2.6l-.6 1.4Z" fill="currentColor" />
    </svg>`,
  },
  {
    name: "Tailwind CSS",
    iconSvg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35.98 1 2.11 2.15 4.59 2.15 2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C15.61 7.15 14.48 6 12 6ZM7 12c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35C8.39 16.85 9.52 18 12 18c2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C10.61 13.15 9.48 12 7 12Z" />
    </svg>`,
  },
  {
    name: "Vite",
    iconSvg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M12.5 21 3 4.5l7.2 1.4" />
      <path d="M12.5 21 21 4.5l-4.5.9" />
      <path d="M15.8 3 9.8 4.2l-1 6.2 3-.7-.7 4.8 4.9-7-2.8.6L15.8 3Z" fill="currentColor" stroke="none" />
    </svg>`,
  },
  {
    name: "Figma",
    iconSvg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M9 3h3v6H9a3 3 0 0 1 0-6Z" />
      <path d="M12 3h3a3 3 0 0 1 0 6h-3V3Z" />
      <path d="M9 9h3v6H9a3 3 0 0 1 0-6Z" />
      <circle cx="15" cy="12" r="3" />
      <path d="M9 15h3v3a3 3 0 1 1-3-3Z" />
    </svg>`,
  },
  {
    name: "Illustrator",
    iconSvg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M15.707 21.293a1 1 0 0 1-1.414 0l-1.586-1.586a1 1 0 0 1 0-1.414l5.586-5.586a1 1 0 0 1 1.414 0l1.586 1.586a1 1 0 0 1 0 1.414z" />
      <path d="m18 13-1.375-6.874a1 1 0 0 0-.746-.776L3.235 2.028a1 1 0 0 0-1.207 1.207L5.35 15.879a1 1 0 0 0 .776.746L13 18" />
      <path d="m2.3 2.3 7.286 7.286" />
      <circle cx="11" cy="11" r="2" />
    </svg>`,
  },
];
