// Original line-icon set (no third-party brand logos) for a consistent, premium look.
const paths = {
  megaphone: <><path d="M3 11v2a1 1 0 0 0 1 1h2l8 4V6L6 10H4a1 1 0 0 0-1 1Z" /><path d="M18 9a4 4 0 0 1 0 6" /><path d="M7 14l1.5 6h2.5l-1.2-5" /></>,
  search: <><circle cx="11" cy="11" r="6.5" /><path d="m20 20-4.2-4.2" /><path d="M8.5 11h5M11 8.5v5" opacity=".5" /></>,
  share: <><circle cx="6" cy="12" r="2.5" /><circle cx="18" cy="6" r="2.5" /><circle cx="18" cy="18" r="2.5" /><path d="m8.2 10.8 7.6-3.6M8.2 13.2l7.6 3.6" /></>,
  target: <><circle cx="12" cy="12" r="8" /><circle cx="12" cy="12" r="4.5" /><circle cx="12" cy="12" r="1" fill="currentColor" /></>,
  film: <><rect x="3" y="5" width="18" height="14" rx="2.5" /><path d="M8 5v14M16 5v14M3 10h5M3 14h5M16 10h5M16 14h5" /></>,
  bolt: <><path d="M13 2 4.5 13.5H11L10 22l8.5-11.5H12L13 2Z" /></>,
  sparkles: <><path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3Z" /><path d="M19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8L19 16Z" /></>,
  shield: <><path d="M12 3 5 6v5.5c0 4.3 2.9 7.7 7 9.5 4.1-1.8 7-5.2 7-9.5V6l-7-3Z" /><path d="m9 12 2.2 2.2L15 10.5" /></>,
  chip: <><rect x="6" y="6" width="12" height="12" rx="2" /><rect x="9.5" y="9.5" width="5" height="5" rx="1" /><path d="M9 3v3M15 3v3M9 18v3M15 18v3M3 9h3M3 15h3M18 9h3M18 15h3" /></>,
  flow: <><rect x="3" y="4" width="7" height="5" rx="1.5" /><rect x="14" y="15" width="7" height="5" rx="1.5" /><path d="M10 6.5h4a3 3 0 0 1 3 3V15" /></>,
  rocket: <><path d="M14 4c3.5.2 6 2.7 6 6-2.5 4-5.5 6.5-8 8l-5-5c1.5-2.500 4-5.500 7-9Z" /><circle cx="14.5" cy="9.5" r="1.5" /><path d="M7 14c-2 .5-3 2-3.500 5 3-.5 4.500-1.500 5-3.500M10.500 17.500 12 21" /></>,
  google: <><path d="M4 18 11 5l3.500 2L7.500 20Z" /><circle cx="17.500" cy="17" r="3" /></>,
  users: <><circle cx="9" cy="8.500" r="3" /><path d="M3.500 19c.5-3 2.800-4.500 5.500-4.500s5 1.500 5.500 4.500" /><circle cx="17" cy="9.500" r="2.200" /><path d="M16 14.500c2.500-.2 4.300 1 4.800 3.500" /></>,
  calendar: <><rect x="4" y="5" width="16" height="15" rx="2.500" /><path d="M4 10h16M9 3v4M15 3v4" /><path d="M8.500 14h2M13.500 14h2M8.500 17h2" opacity=".6" /></>,
  image: <><rect x="3.500" y="4.500" width="17" height="15" rx="2.500" /><circle cx="9" cy="10" r="1.800" /><path d="m4 17 5-4.500 3.500 3 3-2.500L20 16" /></>,
  hash: <><path d="M9 4 7 20M17 4l-2 16M4.500 9h15M4 15h15" /></>,
  chart: <><path d="M4 20V4M4 20h16" /><path d="M8 16v-4M12 16V8M16 16v-6" /></>,
  palette: <><path d="M12 3a9 9 0 1 0 0 18c1.500 0 2-1 1.500-2.200-.5-1.200.2-2.300 1.500-2.300H17a4 4 0 0 0 4-4c0-5-4-9.500-9-9.500Z" /><circle cx="7.500" cy="11" r="1" /><circle cx="10.500" cy="7" r="1" /><circle cx="15.500" cy="7.500" r="1" /></>,
  chat: <><path d="M4 5h16v11H9l-5 4V5Z" /><path d="M8 9.500h8M8 12.500h5" /></>,
  brain: <><path d="M9 4a3 3 0 0 0-3 3 3 3 0 0 0-2 5 3 3 0 0 0 2 5 3 3 0 0 0 5 1.500V4.500A2.500 2.500 0 0 0 9 4Z" /><path d="M15 4a3 3 0 0 1 3 3 3 3 0 0 1 2 5 3 3 0 0 1-2 5 3 3 0 0 1-5 1.500V4.500A2.500 2.500 0 0 1 15 4Z" /></>,
  meta: <><path d="M3 15c0-4 2.500-8 5-8 3 0 5 10 8 10 2.500 0 5-3 5-5s-2-5-4-5c-3 0-5 8-9 8-1.500 0-5-.5-5-3.500Z" transform="translate(0 -1)" /></>,
  compass: <><circle cx="12" cy="12" r="9" /><path d="m15.500 8.500-2 5-5 2 2-5 5-2Z" /></>,
  mail: <><rect x="3" y="5" width="18" height="14" rx="2.500" /><path d="m4 7 8 6 8-6" /></>,
  pin: <><path d="M12 21s7-6 7-11a7 7 0 0 0-14 0c0 5 7 11 7 11Z" /><circle cx="12" cy="10" r="2.500" /></>,
  play: <path d="M8 5.500v13l11-6.500-11-6.500Z" fill="currentColor" stroke="none" />,
  arrow: <><path d="M5 12h14M13 6l6 6-6 6" /></>,
  arrowUp: <><path d="M12 19V5M6 11l6-6 6 6" /></>,
  external: <><path d="M14 4h6v6M20 4l-9 9" /><path d="M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" /></>,
  close: <><path d="M6 6l12 12M18 6 6 18" /></>,
  menu: <><path d="M4 7h16M4 12h16M4 17h16" /></>,
  check: <><path d="m5 12.500 4.500 4.500L19 7" /></>,
  whatsapp: <><path d="M4 20l1.200-4A8 8 0 1 1 8.200 19L4 20Z" /><path d="M9 9c.2 2.500 2.500 5 5.500 5.500l1.200-1.300-2-1-1 .8c-1-.5-1.800-1.300-2.300-2.300l.8-1-1-2L9 9Z" /></>,
  linkedin: <><rect x="3.500" y="3.500" width="17" height="17" rx="3" /><path d="M8 10.500V16M8 8v.1M11.500 16v-5.500M11.500 13c0-1.500 1-2.500 2.300-2.500S16 11.400 16 13v3" /></>,
  instagram: <><rect x="3.500" y="3.500" width="17" height="17" rx="5" /><circle cx="12" cy="12" r="3.800" /><circle cx="17" cy="7" r=".8" fill="currentColor" /></>,
  github: <><path d="M9 19c-4 1.200-4-2-6-2.500M15 21v-3.200c0-1 .1-1.400-.5-2 2.800-.3 5.500-1.400 5.500-6a4.700 4.700 0 0 0-1.300-3.300 4.400 4.400 0 0 0-.1-3.200s-1-.3-3.400 1.300a11.600 11.600 0 0 0-6.200 0C6.600 3.100 5.600 3.400 5.600 3.400a4.400 4.400 0 0 0-.1 3.200A4.700 4.700 0 0 0 4.200 10c0 4.600 2.700 5.700 5.500 6-.6.600-.6 1.200-.5 2V21" /></>,
}

export default function Icon({ name, className = 'h-5 w-5', strokeWidth = 1.6 }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {paths[name] || paths.sparkles}
    </svg>
  )
}
