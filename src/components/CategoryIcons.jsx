import React from 'react'

// Pictograms for the default categories, shown inside achievement medals.
// Same 24×24 stroke style as Icons.jsx; see constants/categoryIcons.js for
// which category gets which.

function Glyph({ size = 18, className = '', strokeWidth = 1.9, children }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      {children}
    </svg>
  )
}

const P = {
  dumbbell: <><path d="M6.5 6.5v11M17.5 6.5v11M3.5 9.5v5M20.5 9.5v5M6.5 12h11" /></>,
  run: <><circle cx="14.5" cy="4.5" r="2" /><path d="M7 21l3.5-5.5 3 2.5V22" /><path d="M5 11.5 8.5 8l4.5.5 2.5 3.5 3.5 1" /><path d="m10.5 15.5 2.5-7" /></>,
  footprints: <><path d="M5 15.5c-1.2-2.4-1-6.5 1.5-6.5S9 13 8 15.5z" /><path d="M5.2 18.5h2.7" /><path d="M16 11.5c-1-2.4-.8-6.5 1.6-6.5s2.5 4 1.4 6.5z" /><path d="M16.2 14.5h2.7" /></>,
  mountain: <><path d="M2.5 20 9 8l4 7 2.5-4 6 9z" /><path d="m7.2 11.4 1.8 1.6 1.6-1.4" /></>,
  bike: <><circle cx="6" cy="16" r="3.5" /><circle cx="18" cy="16" r="3.5" /><path d="M6 16 9.5 8.5h5L18 16M9.5 8.5 12 16h-1M14 6h2" /></>,
  waves: <><path d="M2.5 9c2 0 2-1.5 4-1.5s2 1.5 4 1.5 2-1.5 4-1.5 2 1.5 4 1.5 2-1.5 3-1.5" /><path d="M2.5 14c2 0 2-1.5 4-1.5s2 1.5 4 1.5 2-1.5 4-1.5 2 1.5 4 1.5 2-1.5 3-1.5" /><path d="M2.5 19c2 0 2-1.5 4-1.5s2 1.5 4 1.5 2-1.5 4-1.5 2 1.5 4 1.5 2-1.5 3-1.5" /></>,
  pullup: <><path d="M3 4h18" /><path d="M8 4v4l4 3 4-3V4" /><circle cx="12" cy="13" r="1.8" /><path d="M12 15v4M10 21l2-2 2 2" /></>,
  lotus: <><path d="M12 19c-3.5 0-7-2-8.5-5.5 3 0 6 1.5 8.5 5.5 2.5-4 5.5-5.5 8.5-5.5C19 17 15.5 19 12 19z" /><path d="M12 19c-2-2.5-2.5-6-1.5-9.5L12 7l1.5 2.5c1 3.5.5 7-1.5 9.5z" /></>,
  heartPulse: <><path d="M19.5 12.5 12 20l-7.5-7.5A4.5 4.5 0 0 1 12 6.6a4.5 4.5 0 0 1 7.5 5.9z" /><path d="M3.5 12h4l1.5-2.5 2.5 5 1.5-2.5h7.5" /></>,
  moon: <path d="M20 14.5A8.5 8.5 0 1 1 9.5 4 6.5 6.5 0 0 0 20 14.5z" />,
  noGlass: <><path d="M7 3.5h10l-1 8a4 4 0 0 1-8 0z" /><path d="M12 15.5v5M8.5 20.5h7" /><path d="M4 4l16 16" /></>,
  noSmoke: <><path d="M3 15h13v3H3zM18.5 15v3M21 15v3" /><path d="M18.5 12c0-2 2.5-2 2.5-4.5" /><path d="M4 5l16 16" /></>,
  apple: <><path d="M12 7.5c-1.5-1-5-1.5-6.5 1.5S5 17 8 19.5c1.5 1.2 2.7.5 4 .5s2.5.7 4-.5c3-2.5 4-7.5 2.5-10.5S13.5 6.5 12 7.5z" /><path d="M12 7.5c0-2 1-3.5 3-4" /></>,
  pot: <><path d="M4 10h16v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5z" /><path d="M2 10h20M9 6.5c0-1 .8-1.5 1-2.5M13.5 6.5c0-1 .8-1.5 1-2.5" /></>,
  drop: <path d="M12 3.5s6.5 7 6.5 11a6.5 6.5 0 0 1-13 0c0-4 6.5-11 6.5-11z" />,
  gradCap: <><path d="m2 9.5 10-5 10 5-10 5z" /><path d="M6 11.5v4.5c3 2.5 9 2.5 12 0v-4.5M22 9.5v5" /></>,
  book: <><path d="M4 5.5A2 2 0 0 1 6 3.5h13v15H6a2 2 0 0 0-2 2z" /><path d="M4 20.5a2 2 0 0 1 2-2h13v2H6" /><path d="M9 8h6" /></>,
  screen: <><rect x="3" y="4" width="18" height="12.5" rx="2" /><path d="M10.5 8v5l4-2.5zM8 20.5h8" /></>,
  pencil: <><path d="M15.5 4.5 19.5 8.5 8.5 19.5H4.5v-4z" /><path d="m13.5 6.5 4 4" /></>,
  speech: <><path d="M4 5h16v11H9l-5 4z" /><path d="m9 13 3-6 3 6M10 11h4" /></>,
  journal: <><rect x="5" y="3" width="14" height="18" rx="2" /><path d="M9 3v18M12 8h4M12 12h4" /></>,
  heart: <path d="M19.5 12.5 12 20l-7.5-7.5A4.5 4.5 0 0 1 12 6.6a4.5 4.5 0 0 1 7.5 5.9z" />,
  noPhone: <><rect x="7" y="3" width="10" height="18" rx="2" /><path d="M11 18h2" /><path d="M4 4l16 16" /></>,
  plane: <path d="M10.5 13.5 5 15.5l-2-1.5 6-3.5L8 4.5l2-.5 4.5 5.5 4.5-2c1.5-.5 2.5.5 2 1.5s-1.5 1.5-3 2l-4.5 2L12 19.5l-1.5.5z" />,
  pin: <><path d="M12 21s7-6.2 7-11.5a7 7 0 0 0-14 0C5 14.8 12 21 12 21z" /><circle cx="12" cy="9.5" r="2.5" /></>,
  globe: <><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c2.5 2.5 3.5 6 3.5 9s-1 6.5-3.5 9c-2.5-2.5-3.5-6-3.5-9s1-6.5 3.5-9z" /></>,
  tent: <><path d="M2.5 20 12 4l9.5 16z" /><path d="M12 4v0M9 20l3-6 3 6" /></>,
  ticket: <><path d="M3 8a2 2 0 0 0 0 4v4h18v-4a2 2 0 0 1 0-4V5H3z" transform="translate(0 1.5)" /><path d="M14 6.5v11" strokeDasharray="2 2" /></>,
  film: <><rect x="3" y="4" width="18" height="16" rx="2" /><path d="M7 4v16M17 4v16M3 9h4M3 15h4M17 9h4M17 15h4" /></>,
  mic: <><rect x="9" y="3" width="6" height="11" rx="3" /><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5v3.5M9 21h6" /></>,
  frame: <><rect x="3" y="4" width="18" height="16" rx="1.5" /><path d="m3 16 5-5 4 4 3-3 6 6" /><circle cx="15.5" cy="8.5" r="1.5" /></>,
  palette: <><path d="M12 3a9 9 0 0 0 0 18c1.5 0 2-1 2-2s-1-1.5-1-2.5 1-1.5 2-1.5h2.5A3.5 3.5 0 0 0 21 11.5C21 6.8 17 3 12 3z" /><circle cx="7.5" cy="11" r="1" /><circle cx="10" cy="7" r="1" /><circle cx="15" cy="7" r="1" /></>,
  pen: <><path d="M12 20h9" /><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z" /></>,
  note: <><path d="M9 18V5l11-2v13" /><circle cx="6" cy="18" r="3" /><circle cx="17" cy="16" r="3" /></>,
  brush: <><path d="M18.5 3 9 12.5l2.5 2.5L21 5.5a1.8 1.8 0 0 0-2.5-2.5z" /><path d="M9 12.5c-2 0-3.5 1.5-3.5 3.5 0 1.5-1 2.5-2.5 3 3 1.5 8 1 8.5-4z" /></>,
  camera: <><path d="M4 7.5h3l1.5-2.5h7L17 7.5h3a1 1 0 0 1 1 1V19a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V8.5a1 1 0 0 1 1-1z" /><circle cx="12" cy="13" r="3.5" /></>,
  briefcase: <><rect x="3" y="7" width="18" height="13" rx="2" /><path d="M8.5 7V5a1.5 1.5 0 0 1 1.5-1.5h4A1.5 1.5 0 0 1 15.5 5v2M3 12.5h18" /></>,
  award: <><circle cx="12" cy="9" r="5.5" /><path d="m8.5 13.5-1.5 7.5 5-2.5 5 2.5-1.5-7.5" /></>,
  users: <><circle cx="9" cy="8" r="3.5" /><path d="M2.5 20c0-3.5 3-6 6.5-6s6.5 2.5 6.5 6" /><path d="M16 4.7a3.5 3.5 0 0 1 0 6.6M18 14.3c2 .8 3.5 3 3.5 5.7" /></>,
  coins: <><ellipse cx="9" cy="7" rx="6" ry="3" /><path d="M3 7v4c0 1.7 2.7 3 6 3s6-1.3 6-3V7" /><path d="M9 14v3c0 1.7 2.7 3 6 3s6-1.3 6-3v-4c0-1.6-2.4-2.9-5.5-3" /></>,
  trendUp: <><path d="M3 17 9 11l4 4 8-8" /><path d="M15 7h6v6" /></>,
  piggy: <><path d="M5 11a6 5.5 0 0 1 11.5-2H19l-.5 2.5 2 1v3l-2 .5-1.5 2.5V21h-2.5v-1.5h-4V21H8v-2.5C6 17.5 5 15 5 13z" /><path d="M3 10.5c0 1 .8 1.5 2 1.5M10 6.5h3" /></>,
  receipt: <><path d="M5 3h14v18l-2.5-1.5L14 21l-2-1.5L10 21l-2.5-1.5L5 21z" /><path d="M9 8h6M9 12h6M9 16h3" /></>,
  code: <><path d="m8 7-5 5 5 5M16 7l5 5-5 5M13.5 4.5l-3 15" /></>,
  nodes: <><circle cx="6" cy="6" r="2.5" /><circle cx="18" cy="6" r="2.5" /><circle cx="12" cy="18" r="2.5" /><path d="M8.5 6h7M7.2 8.2l3.6 7.6M16.8 8.2l-3.6 7.6" /></>,
  handHeart: <><path d="M3 14h3l4 2h4a1.5 1.5 0 0 1 0 3H9.5" /><path d="M14 19h5l2-3M6 14v7H3" /><path d="M16 11.5 12.5 8a2.2 2.2 0 0 1 3.5-2.5 2.2 2.2 0 0 1 3.5 2.5z" /></>,
  gift: <><rect x="3" y="8" width="18" height="4.5" rx="1" /><path d="M5 12.5V21h14v-8.5M12 8v13M12 8C10.5 4.5 7 4 7 6s3 2 5 2zM12 8c1.5-3.5 5-4 5-2s-3 2-5 2z" /></>,
  bloodDrop: <><path d="M12 3.5s6.5 7 6.5 11a6.5 6.5 0 0 1-13 0c0-4 6.5-11 6.5-11z" /><path d="M12 11.5v6M9 14.5h6" /></>,
  home: <><path d="M3 10.5 12 3l9 7.5" /><path d="M5.5 9v11.5h13V9" /><path d="M10 20.5v-6h4v6" /></>,
  homeHeart: <><path d="M3 10.5 12 3l9 7.5" /><path d="M5.5 9v11.5h13V9" /><path d="m12 18.5-2.8-2.8a1.7 1.7 0 0 1 2.8-2 1.7 1.7 0 0 1 2.8 2z" /></>,
  sparkles: <><path d="M10 3.5 11.8 8.2 16.5 10l-4.7 1.8L10 16.5l-1.8-4.7L3.5 10l4.7-1.8z" /><path d="M18 14.5l.9 2.1 2.1.9-2.1.9-.9 2.1-.9-2.1-2.1-.9 2.1-.9z" /></>,
  paw: <><circle cx="6" cy="10" r="2" /><circle cx="9.5" cy="5.5" r="2" /><circle cx="14.5" cy="5.5" r="2" /><circle cx="18" cy="10" r="2" /><path d="M12 11.5c-3 0-6 4.5-6 7 0 1.5 1 2 2.5 2 1.3 0 2.2-.8 3.5-.8s2.2.8 3.5.8c1.5 0 2.5-.5 2.5-2 0-2.5-3-7-6-7z" /></>,
  flag: <><path d="M5 21V4" /><path d="M5 4.5c4-2 7 2 14 0v9c-7 2-10-2-14 0" /></>,
  cake: <><path d="M4 21v-8a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v8M2.5 21h19" /><path d="M4 15.5c1.3 1.3 2.7 1.3 4 0s2.7-1.3 4 0 2.7 1.3 4 0 2.7-1.3 4 0M12 11V7.5M12 5.5v0" /></>,
  shield: <><path d="M12 3 4.5 6v5.5c0 4.5 3 8 7.5 9.5 4.5-1.5 7.5-5 7.5-9.5V6z" /><path d="m12 8.5 1.1 2.2 2.4.4-1.7 1.7.4 2.4-2.2-1.1-2.2 1.1.4-2.4-1.7-1.7 2.4-.4z" /></>,
  key: <><circle cx="8" cy="15" r="4.5" /><path d="m11.2 11.8 8.8-8.8M16.5 6.5l2.5 2.5M14.5 8.5l2 2" /></>,
  rings: <><circle cx="9" cy="14" r="5.5" /><circle cx="15" cy="14" r="5.5" /><path d="m10.5 4.5 1.5-2 1.5 2-1.5 2z" /></>,
  utensils: <><path d="M6 3v7a2 2 0 0 0 2 2v9M10 3v7a2 2 0 0 1-2 2M8 3v5" /><path d="M17 21V3c-2 1-3.5 4-3.5 7.5 0 1.5.5 2.5 3.5 2.5" /></>,
  compass: <><circle cx="12" cy="12" r="9" /><path d="m15.5 8.5-2 5-5 2 2-5z" /></>,
  gamepad: <><path d="M6.5 7h11a4 4 0 0 1 4 4.5l-.7 5a2.5 2.5 0 0 1-4.3 1.3L15 16H9l-1.5 1.8a2.5 2.5 0 0 1-4.3-1.3l-.7-5A4 4 0 0 1 6.5 7z" /><path d="M7.5 10.5v3M6 12h3M15.5 11.5h0M17.5 12.5h0" /></>,
  phone: <><rect x="7" y="2.5" width="10" height="19" rx="2.2" /><path d="M11 18.5h2" /></>,
  building: <><path d="M3 21h18M5 21V9l7-5 7 5v12" /><path d="M9 21v-6h6v6M9 11h0M12 11h0M15 11h0" /></>,
  car: <><path d="M5 16.5 6.5 10a2 2 0 0 1 2-1.5h7a2 2 0 0 1 2 1.5l1.5 6.5" /><rect x="3.5" y="13.5" width="17" height="5" rx="1.5" /><path d="M6.5 18.5V21M17.5 18.5V21M7 16h0M17 16h0" /></>,
  zap: <path d="M13 2.5 4.5 13.5H12l-1 8 8.5-11H12z" />,
  clover: <><path d="M12 12C9 12 7 10.5 7 8.5a2.5 2.5 0 0 1 5-1 2.5 2.5 0 0 1 5 1c0 2-2 3.5-5 3.5z" /><path d="M12 12c-3 0-5 1.5-5 3.5a2.5 2.5 0 0 0 5 1 2.5 2.5 0 0 0 5-1c0-2-2-3.5-5-3.5z" /><path d="M12 12c4 2.5 5 6 5 9" /></>,
  oops: <><circle cx="12" cy="12" r="9" /><path d="M8 16.5c2.5-2 5.5-2 8 0M9 9.5h0M15 9.5h0" strokeWidth="2.2" /></>,
  lifebuoy: <><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="3.8" /><path d="m5.7 5.7 3.6 3.6M14.7 14.7l3.6 3.6M18.3 5.7l-3.6 3.6M9.3 14.7l-3.6 3.6" /></>,
  question: <><circle cx="12" cy="12" r="9" /><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.7.3-1 .9-1 1.7v.5M12 17h0" strokeWidth="2.1" /></>,
  crown: <><path d="M3 8l4.5 4L12 5l4.5 7L21 8l-2 11H5z" /><path d="M5 19h14" /></>,
  trophy: <><path d="M7 4h10v5a5 5 0 0 1-10 0z" /><path d="M7 6H4.5a2.5 2.5 0 0 0 2.6 3.5M17 6h2.5a2.5 2.5 0 0 1-2.6 3.5" /><path d="M12 14v4M8.5 21h7M9.5 18h5v3h-5z" /></>,
  rocket: <><path d="M12 15.5 8.5 12C9.5 7 13 3.5 20.5 3.5 20.5 11 17 14.5 12 15.5z" /><path d="M8.5 12 5 12.5 3.5 15l4 .5M12 15.5l-.5 3.5 2.5 1.5.5-4" /><circle cx="15.5" cy="8.5" r="1.5" /><path d="M5.5 18.5c-1 1-1.5 2.5-1.5 2.5s1.5-.5 2.5-1.5" /></>,
  star: <path d="m12 2.8 2.84 5.76 6.36.92-4.6 4.49 1.08 6.33L12 17.3l-5.68 3 1.08-6.33-4.6-4.49 6.36-.92z" />,
}

/** Names of the available glyphs. */
export const GLYPH_NAMES = Object.keys(P)

/** A category pictogram by name ('run', 'book', …); unknown names fall back to a star. */
export function CategoryGlyph({ name, ...props }) {
  return <Glyph {...props}>{P[name] ?? P.star}</Glyph>
}
