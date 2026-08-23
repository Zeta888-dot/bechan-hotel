interface IconProps {
  className?: string;
}

const base = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  viewBox: "0 0 24 24",
  "aria-hidden": true as const,
};

export const IconPeak = ({ className = "w-5 h-5" }: IconProps) => (
  <svg {...base} className={className}>
    <path d="M2.5 19.5 9 6.5l3.6 6.6 2.2-3.4 6.7 9.8Z" />
    <path d="M7.4 9.7 9 6.5l1.6 3.2L9 11.8Z" fill="currentColor" stroke="none" />
  </svg>
);

export const IconHouse = ({ className = "w-5 h-5" }: IconProps) => (
  <svg {...base} className={className}>
    <path d="M3 20V10l9-6.5L21 10v10" />
    <path d="M3 20h18M7 20v-5.5h4V20M15 14.5h2.5M7 10.5h10" />
  </svg>
);

export const IconMallet = ({ className = "w-5 h-5" }: IconProps) => (
  <svg {...base} className={className}>
    <path d="M4 20 15.5 8.5" />
    <rect x="14.5" y="3.5" width="7" height="4.5" rx="1" transform="rotate(45 18 5.75)" />
    <path d="M3 21c2.5-1 4.5-1 6 0" />
  </svg>
);

export const IconHorn = ({ className = "w-5 h-5" }: IconProps) => (
  <svg {...base} className={className}>
    <path d="M19 4c-6 0-11 4-11 10 0 3.3 2.7 6 6 6s6-2.7 6-6-2.7-5-5.5-5-4.5 1.8-4.5 4 1.6 3.3 3.4 3.3" />
    <path d="M12 21v.01" />
  </svg>
);

export const IconTeapot = ({ className = "w-5 h-5" }: IconProps) => (
  <svg {...base} className={className}>
    <path d="M8 10a5 5 0 0 1 9.3 2.5c0 3-2 6-4.8 6S7.5 16 7.5 12.5" />
    <path d="M8 10 4.5 8.5 6 13M17.3 12.5c1.8 0 3 .9 3 2.2 0 1.5-1.4 2.3-3 2.1M10 6.5c0-1.4 1-2.5 2.5-2.5s2.5 1.1 2.5 2.5" />
  </svg>
);

export const IconCup = ({ className = "w-5 h-5" }: IconProps) => (
  <svg {...base} className={className}>
    <path d="M5 10h11v4.5A4.5 4.5 0 0 1 11.5 19h-2A4.5 4.5 0 0 1 5 14.5Z" />
    <path d="M16 11h1.5a2.5 2.5 0 0 1 0 5H15.6M8 7c0-1.2 1-1.4 1-2.4M11.5 7c0-1.2 1-1.4 1-2.4" />
  </svg>
);

export const IconBread = ({ className = "w-5 h-5" }: IconProps) => (
  <svg {...base} className={className}>
    <ellipse cx="12" cy="13.5" rx="8.5" ry="5.5" />
    <path d="M8 12.5c.5-1 1.3-1 1.8 0M11.2 11.8c.5-1 1.3-1 1.8 0M14.4 12.5c.5-1 1.3-1 1.8 0" />
  </svg>
);

export const IconTrout = ({ className = "w-5 h-5" }: IconProps) => (
  <svg {...base} className={className}>
    <path d="M3 12c3-4 7.5-6 11.5-6 3.4 0 5.6 2.6 6.5 6-.9 3.4-3.1 6-6.5 6C10.5 18 6 16 3 12Z" />
    <path d="M3 12 6.5 8.5M3 12l3.5 3.5M16.8 11.8h.01M12 7.5c1.5 1 2 2.5 1.6 4.5" />
  </svg>
);

export const IconStar = ({ className = "w-4 h-4" }: IconProps) => (
  <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
    <path d="M12 2.8 14.8 9l6.4.6-4.9 4.3 1.5 6.3L12 16.9l-5.8 3.3 1.5-6.3L2.8 9.6 9.2 9Z" />
  </svg>
);

export const IconArrow = ({ className = "w-4 h-4" }: IconProps) => (
  <svg {...base} className={className}>
    <path d="M4 12h15M13 6l6 6-6 6" />
  </svg>
);

export const IconArrowDown = ({ className = "w-4 h-4" }: IconProps) => (
  <svg {...base} className={className}>
    <path d="M12 4v15M6 13l6 6 6-6" />
  </svg>
);

export const IconPhone = ({ className = "w-4 h-4" }: IconProps) => (
  <svg {...base} className={className}>
    <path d="M5 4h4l1.5 4.5L8 10a12 12 0 0 0 6 6l1.5-2.5L20 15v4a1.5 1.5 0 0 1-1.7 1.5C10.5 19.6 4.4 13.5 3.5 5.7A1.5 1.5 0 0 1 5 4Z" />
  </svg>
);

export const IconMail = ({ className = "w-4 h-4" }: IconProps) => (
  <svg {...base} className={className}>
    <rect x="3" y="5.5" width="18" height="13" rx="2" />
    <path d="m4 7.5 8 6 8-6" />
  </svg>
);

export const IconPin = ({ className = "w-4 h-4" }: IconProps) => (
  <svg {...base} className={className}>
    <path d="M12 21s-7-6.1-7-11a7 7 0 0 1 14 0c0 4.9-7 11-7 11Z" />
    <circle cx="12" cy="10" r="2.6" />
  </svg>
);

export const IconSnow = ({ className = "w-5 h-5" }: IconProps) => (
  <svg {...base} className={className}>
    <path d="M12 3v18M4.2 7.5l15.6 9M4.2 16.5l15.6-9M12 3l-2 2.2M12 3l2 2.2M12 21l-2-2.2M12 21l2-2.2" />
  </svg>
);

export const IconBlossom = ({ className = "w-5 h-5" }: IconProps) => (
  <svg {...base} className={className}>
    <circle cx="12" cy="12" r="2" />
    <path d="M12 10V4.8M12 14v5.2M10.3 11 5.7 8.4M13.7 13l4.6 2.6M13.7 11l4.6-2.6M10.3 13l-4.6 2.6" />
  </svg>
);

export const IconSun = ({ className = "w-5 h-5" }: IconProps) => (
  <svg {...base} className={className}>
    <circle cx="12" cy="12" r="4" />
    <path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6 7 7M17 17l1.4 1.4M18.4 5.6 17 7M7 17l-1.4 1.4" />
  </svg>
);

export const IconLeaf = ({ className = "w-5 h-5" }: IconProps) => (
  <svg {...base} className={className}>
    <path d="M5 19C5 9 12 5 20 4c-1 8-5 15-15 15Z" />
    <path d="M5 19c3-5 7-9 11-11" />
  </svg>
);

export const IconStove = ({ className = "w-5 h-5" }: IconProps) => (
  <svg {...base} className={className}>
    <path d="M6 9h12v9a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2Z" />
    <path d="M6 9c0-2.5 2-3 2-5 1.5 1.2 4 1.5 4 4M14.5 9c0-1.8 1-2.2 1-3.6M4 13.5h16" />
  </svg>
);

export const IconVan = ({ className = "w-5 h-5" }: IconProps) => (
  <svg {...base} className={className}>
    <path d="M2 15V8a1 1 0 0 1 1-1h11v8M14 10h4.5L21 13.5V15h-1.5" />
    <circle cx="7" cy="16.5" r="1.8" />
    <circle cx="16.5" cy="16.5" r="1.8" />
    <path d="M8.8 16.5h5.9M2 15h2.2" />
  </svg>
);

export const IconMenu = ({ className = "w-6 h-6" }: IconProps) => (
  <svg {...base} className={className}>
    <path d="M4 7h16M4 12h16M10 17h10" />
  </svg>
);

export const IconX = ({ className = "w-6 h-6" }: IconProps) => (
  <svg {...base} className={className}>
    <path d="m6 6 12 12M18 6 6 18" />
  </svg>
);

export const IconCheck = ({ className = "w-5 h-5" }: IconProps) => (
  <svg {...base} className={className}>
    <path d="m4.5 12.5 5 5L19.5 7" />
  </svg>
);

export const IconMoon = ({ className = "w-5 h-5" }: IconProps) => (
  <svg {...base} className={className}>
    <path d="M20 14.5A8.5 8.5 0 0 1 9.5 4 8.5 8.5 0 1 0 20 14.5Z" />
  </svg>
);
