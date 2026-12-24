export interface TechItem {
  name: string;
  iconSvg: string;
}

// Pastikan SVG memakai currentColor agar warnanya otomatis mengikuti tema komponen.
export const techStack: TechItem[] = [
  {
    name: "Vue.js",
    iconSvg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M2 3h4l6 10.4L18 3h4L12 20.5 2 3Zm6.1 0h2.6L12 5.3 13.3 3h2.6L12 9.8 8.1 3Z" />
    </svg>`,
  },
  {
    name: "JavaScript",
    iconSvg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="2.5" y="2.5" width="19" height="19" rx="3" stroke="currentColor" stroke-width="2" />
      <path d="M10 10.2h2v5c0 1.6-1 2.5-2.6 2.5-1 0-1.8-.4-2.3-1l1.1-1.3c.3.3.6.6 1 .6.5 0 .8-.3.8-1v-4.8Z" fill="currentColor" />
      <path d="M17.9 12.1c-.4-.3-.9-.5-1.6-.5-.7 0-1.1.3-1.1.7s.3.6 1.2.9c1.3.3 2.1.9 2.1 2.1 0 1.4-1.1 2.3-2.7 2.3-.9 0-1.8-.3-2.4-.7l.8-1.5c.5.3 1.1.6 1.7.6.7 0 1.1-.2 1.1-.7s-.3-.6-1.2-.9c-1.3-.4-2.1-.9-2.1-2.1 0-1.3 1-2.2 2.6-2.2.8 0 1.6.2 2.2.6l-.6 1.4Z" fill="currentColor" />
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
    name: "Laravel",
    iconSvg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M2.5 5.3 6.3 3.1l3.8 2.2v9l3.8 2.2v-4.4l3.8-2.2 3.8 2.2v4.4l-7.6 4.4-11.4-6.6V5.3Z" />
      <path d="M2.5 5.3 6.3 7.5l3.8-2.2" />
      <path d="M6.3 7.5v9l3.8-2.2" />
      <path d="M10.1 18.7l3.8-2.2 3.8 2.2" />
      <path d="M13.9 12.1l3.8 2.2 3.8-2.2" />
      <path d="M17.7 14.3v4.4" />
    </svg>`,
  },
  {
    name: "Tailwind CSS",
    iconSvg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35.98 1 2.11 2.15 4.59 2.15 2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C15.61 7.15 14.48 6 12 6ZM7 12c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35C8.39 16.85 9.52 18 12 18c2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C10.61 13.15 9.48 12 7 12Z" />
    </svg>`,
  },
  {
    name: "Art Craft",
    iconSvg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M12 3a9 9 0 1 0 0 18 1.8 1.8 0 0 0 1.4-2.9 1.8 1.8 0 0 1 1.4-2.9h2.2A4 4 0 0 0 21 11.2C21 6.7 17 3 12 3Z" />
      <circle cx="8" cy="10.5" r="1.2" fill="currentColor" stroke="none" />
      <circle cx="11.5" cy="7.5" r="1.2" fill="currentColor" stroke="none" />
      <circle cx="16" cy="9.5" r="1.2" fill="currentColor" stroke="none" />
      <circle cx="8.5" cy="15" r="1.2" fill="currentColor" stroke="none" />
    </svg>`,
  },
];
