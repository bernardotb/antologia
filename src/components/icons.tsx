import type { SVGProps } from "react";

type P = SVGProps<SVGSVGElement>;

function S(p: P) {
  return {
    xmlns: "http://www.w3.org/2000/svg",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
    ...p,
  };
}

export const IconMenu = (p: P) => (
  <svg {...S(p)}><path d="M4 7h16M4 12h16M4 17h16" /></svg>
);
export const IconX = (p: P) => (
  <svg {...S(p)}><path d="M6 6l12 12M18 6L6 18" /></svg>
);
export const IconSun = (p: P) => (
  <svg {...S(p)}>
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2v2m0 16v2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M2 12h2m16 0h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
  </svg>
);
export const IconMoon = (p: P) => (
  <svg {...S(p)}><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z" /></svg>
);
export const IconTimeline = (p: P) => (
  <svg {...S(p)}>
    <path d="M8 6h13M8 12h13M8 18h13" />
    <circle cx="3.5" cy="6" r="1.4" /><circle cx="3.5" cy="12" r="1.4" /><circle cx="3.5" cy="18" r="1.4" />
  </svg>
);
export const IconGrid = (p: P) => (
  <svg {...S(p)}>
    <rect x="3.5" y="3.5" width="7" height="7" rx="1.5" />
    <rect x="13.5" y="3.5" width="7" height="7" rx="1.5" />
    <rect x="3.5" y="13.5" width="7" height="7" rx="1.5" />
    <rect x="13.5" y="13.5" width="7" height="7" rx="1.5" />
  </svg>
);
export const IconColumns = (p: P) => (
  <svg {...S(p)}>
    <rect x="3.5" y="4" width="7" height="16" rx="1.5" />
    <rect x="13.5" y="4" width="7" height="16" rx="1.5" />
    <path d="M12 4v16" strokeDasharray="2 3" />
  </svg>
);
export const IconHome = (p: P) => (
  <svg {...S(p)}><path d="M4 11l8-7 8 7v9a1 1 0 0 1-1 1h-4v-6h-6v6H5a1 1 0 0 1-1-1z" /></svg>
);
export const IconPen = (p: P) => (
  <svg {...S(p)}><path d="M12 20h9" /><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z" /></svg>
);
export const IconBookmark = (p: P) => (
  <svg {...S(p)}><path d="M6 4h12v17l-6-4.2L6 21Z" /></svg>
);
export const IconBookmarkFilled = (p: P) => (
  <svg {...S(p)} fill="currentColor" stroke="none"><path d="M6 3.5h12a.5.5 0 0 1 .5.5v17.2a.5.5 0 0 1-.78.42L12 17.6l-5.72 4.02a.5.5 0 0 1-.78-.41V4a.5.5 0 0 1 .5-.5Z" /></svg>
);
export const IconCheck = (p: P) => (
  <svg {...S(p)}><path d="M5 13l4 4L19 7" /></svg>
);
export const IconCheckCircle = (p: P) => (
  <svg {...S(p)}><circle cx="12" cy="12" r="9" /><path d="M8.5 12.5l2.5 2.5 4.5-5" /></svg>
);
export const IconLightbulb = (p: P) => (
  <svg {...S(p)}><path d="M9 18h6M10 21h4" /><path d="M12 3a6 6 0 0 0-4 10.5c.7.6 1 1.5 1 2.5h6c0-1 .3-1.9 1-2.5A6 6 0 0 0 12 3Z" /></svg>
);
export const IconChevronLeft = (p: P) => (
  <svg {...S(p)}><path d="M15 6l-6 6 6 6" /></svg>
);
export const IconChevronRight = (p: P) => (
  <svg {...S(p)}><path d="M9 6l6 6-6 6" /></svg>
);
export const IconPlus = (p: P) => (
  <svg {...S(p)}><path d="M12 5v14M5 12h14" /></svg>
);
export const IconTrash = (p: P) => (
  <svg {...S(p)}><path d="M4 7h16M9 7V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2M6 7l1 13a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1l1-13M10 11v6M14 11v6" /></svg>
);
export const IconPencil = (p: P) => (
  <svg {...S(p)}><path d="M4 20l4-1L19.5 7.5a2.12 2.12 0 0 0-3-3L5 16Z" /></svg>
);
export const IconSearch = (p: P) => (
  <svg {...S(p)}><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
);
export const IconLogout = (p: P) => (
  <svg {...S(p)}><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9" /></svg>
);
export const IconUser = (p: P) => (
  <svg {...S(p)}><circle cx="12" cy="8" r="4" /><path d="M5 21c.8-3.5 3.6-5.5 7-5.5s6.2 2 7 5.5" /></svg>
);
export const IconArrowRight = (p: P) => (
  <svg {...S(p)}><path d="M5 12h14M13 6l6 6-6 6" /></svg>
);
export const IconSparkles = (p: P) => (
  <svg {...S(p)}><path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9Z" /><path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8Z" /></svg>
);
export const IconAlert = (p: P) => (
  <svg {...S(p)}><path d="M12 3 2.5 20h19L12 3Z" /><path d="M12 10v4M12 17.2h.01" /></svg>
);
export const IconBookOpen = (p: P) => (
  <svg {...S(p)}><path d="M12 6c-1.6-1.3-3.7-2-6-2v14c2.3 0 4.4.7 6 2 1.6-1.3 3.7-2 6-2V4c-2.3 0-4.4.7-6 2Z" /><path d="M12 6v14" /></svg>
);
export const IconQuote = (p: P) => (
  <svg {...S(p)} fill="currentColor" stroke="none">
    <path d="M9.6 6.5C6.7 7.6 5 10 5 13.2V18h5.6v-5.6H8.1c.1-2 1-3.1 2.7-3.8L9.6 6.5Zm9 0c-2.9 1.1-4.6 3.5-4.6 6.7V18h5.6v-5.6h-2.5c.1-2 1-3.1 2.7-3.8l-1.2-2.1Z" />
  </svg>
);
export const IconSwap = (p: P) => (
  <svg {...S(p)}><path d="M7 4 3 8l4 4M3 8h13a4 4 0 0 1 0 8h-1M17 20l4-4-4-4" /></svg>
);
export const IconGlossary = (p: P) => (
  <svg {...S(p)}><path d="M4 19.5V6a2 2 0 0 1 2-2h13v16H6.5A2.5 2.5 0 0 0 4 22.5" /><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H19" /><path d="M9 8h7" /></svg>
);
