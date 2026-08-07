import type { IconName } from '../types'

interface IconProps {
  name: IconName
  className?: string
  title?: string
}

const stroke = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.6,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
}

const paths: Record<IconName, React.ReactNode> = {
  phone: <path {...stroke} d="M6.5 3h3l1.5 3.6-2 1.4a11.5 11.5 0 0 0 5 5l1.4-2L19 12.5v3a1.5 1.5 0 0 1-1.6 1.5A14 14 0 0 1 5 4.6 1.5 1.5 0 0 1 6.5 3Z" />,
  mail: (
    <>
      <rect {...stroke} x="3" y="5" width="18" height="14" rx="2" />
      <path {...stroke} d="m3.5 6.5 8.5 6 8.5-6" />
    </>
  ),
  pin: (
    <>
      <path {...stroke} d="M12 21s7-5.4 7-11a7 7 0 1 0-14 0c0 5.6 7 11 7 11Z" />
      <circle {...stroke} cx="12" cy="10" r="2.6" />
    </>
  ),
  linkedin: (
    <>
      <path fill="currentColor" d="M4.5 8.6h2.8V20H4.5zM5.9 3.4a1.7 1.7 0 1 1 0 3.4 1.7 1.7 0 0 1 0-3.4Z" />
      <path fill="currentColor" d="M9.6 8.6h2.7v1.6h.1a3 3 0 0 1 2.7-1.5c2.9 0 3.4 1.9 3.4 4.4V20h-2.8v-5.4c0-1.3 0-3-1.8-3s-2 1.4-2 2.9V20H9.6Z" />
    </>
  ),
  github: (
    <path
      fill="currentColor"
      d="M12 2.2a9.8 9.8 0 0 0-3.1 19.1c.5.1.7-.2.7-.5v-1.9c-2.7.6-3.3-1.2-3.3-1.2-.5-1.1-1.1-1.4-1.1-1.4-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.5 2.3 1.1 2.9.8.1-.6.3-1.1.6-1.4-2.2-.2-4.5-1.1-4.5-4.8 0-1.1.4-2 1-2.7-.1-.3-.4-1.3.1-2.6 0 0 .8-.3 2.7 1a9.4 9.4 0 0 1 5 0c1.9-1.3 2.7-1 2.7-1 .5 1.3.2 2.3.1 2.6.6.7 1 1.6 1 2.7 0 3.7-2.3 4.6-4.5 4.8.3.3.7 1 .7 2v2.9c0 .3.2.6.7.5A9.8 9.8 0 0 0 12 2.2Z"
    />
  ),
  graduation: (
    <>
      <path {...stroke} d="m12 4 9 4.5-9 4.5-9-4.5L12 4Z" />
      <path {...stroke} d="M6.5 10.6V15c0 1.4 2.5 2.6 5.5 2.6s5.5-1.2 5.5-2.6v-4.4" />
    </>
  ),
  globe: (
    <>
      <circle {...stroke} cx="12" cy="12" r="8.5" />
      <path {...stroke} d="M3.5 12h17M12 3.5c2.2 2.4 3.3 5.3 3.3 8.5S14.2 18.1 12 20.5c-2.2-2.4-3.3-5.3-3.3-8.5S9.8 5.9 12 3.5Z" />
    </>
  ),
  code: <path {...stroke} strokeWidth={2} d="m8.5 7.5-5 4.5 5 4.5M15.5 7.5l5 4.5-5 4.5" />,
  layers: (
    <>
      <path {...stroke} d="m12 3 8.5 4.3L12 11.6 3.5 7.3 12 3Z" />
      <path {...stroke} d="m3.5 12 8.5 4.3 8.5-4.3M3.5 16.4l8.5 4.3 8.5-4.3" />
    </>
  ),
  shield: (
    <>
      <path {...stroke} d="M12 3.2 19 6v5.4c0 4.2-2.9 7.6-7 9.4-4.1-1.8-7-5.2-7-9.4V6l7-2.8Z" />
      <path {...stroke} d="m9 12 2.2 2.2L15.2 10" />
    </>
  ),
  users: (
    <>
      <circle {...stroke} cx="12" cy="8" r="2.4" />
      <circle {...stroke} cx="6.2" cy="10.4" r="1.8" />
      <circle {...stroke} cx="17.8" cy="10.4" r="1.8" />
      <path {...stroke} d="M7.4 17.2a4.9 4.9 0 0 1 9.2 0M3 15.6a3.6 3.6 0 0 1 3.6-2M21 15.6a3.6 3.6 0 0 0-3.6-2" />
    </>
  ),
  star: <path {...stroke} d="m12 3.6 2.6 5.3 5.9.9-4.3 4.1 1 5.8-5.2-2.7-5.2 2.7 1-5.8L3.5 9.8l5.9-.9L12 3.6Z" />,
  briefcase: (
    <>
      <rect {...stroke} x="3" y="7" width="18" height="13" rx="2.2" />
      <path {...stroke} d="M9 7V5.4A1.4 1.4 0 0 1 10.4 4h3.2A1.4 1.4 0 0 1 15 5.4V7" />
    </>
  ),
  check: (
    <>
      <circle cx="12" cy="12" r="9" fill="currentColor" />
      <path d="m8.2 12.2 2.6 2.6 5-5.3" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
  certificate: (
    <>
      <circle {...stroke} cx="12" cy="9.5" r="5.5" />
      <path {...stroke} d="m8.6 14.4-1.1 6 4.5-2.3 4.5 2.3-1.1-6" />
    </>
  ),
  award: (
    <>
      <circle {...stroke} cx="12" cy="10" r="6" />
      <path {...stroke} d="m9.4 9.9 1.9 1.9 3.4-3.6" />
      <path {...stroke} d="m8.8 15.6-.8 5 4-2 4 2-.8-5" />
    </>
  ),
  badge: (
    <>
      <path {...stroke} d="M12 3.2 19 6v5.4c0 4.2-2.9 7.6-7 9.4-4.1-1.8-7-5.2-7-9.4V6l7-2.8Z" />
      <circle {...stroke} cx="12" cy="11" r="2.6" />
    </>
  ),
  aem: (
    <>
      <rect x="2.5" y="3.5" width="19" height="17" rx="3" fill="#EB1000" />
      <path fill="#fff" d="M12 7.2 16.4 17h-2.9l-1.3-3.1h-2.2L12 11.4l-2.6 5.6H6.6L12 7.2Z" />
    </>
  ),
  veeva: <path fill="#F5A623" d="M3.2 4.5h3.4L12 16.1l5.4-11.6h3.4L13.7 19.5h-3.4L3.2 4.5Z" />,
  react: (
    <>
      <circle cx="12" cy="12" r="2" fill="#38BDF8" />
      <g fill="none" stroke="#38BDF8" strokeWidth="1.2">
        <ellipse cx="12" cy="12" rx="9.3" ry="3.6" />
        <ellipse cx="12" cy="12" rx="9.3" ry="3.6" transform="rotate(60 12 12)" />
        <ellipse cx="12" cy="12" rx="9.3" ry="3.6" transform="rotate(120 12 12)" />
      </g>
    </>
  ),
  node: (
    <>
      <path fill="#3C873A" d="m12 2.4 8.3 4.8v9.6L12 21.6l-8.3-4.8V7.2L12 2.4Z" />
      <path fill="#fff" d="M9.4 8.5h1.8l3.1 4.7V8.5h1.6v7h-1.8l-3.1-4.7v4.7H9.4v-7Z" />
    </>
  ),
  typescript: (
    <>
      <rect x="2.5" y="2.5" width="19" height="19" rx="3" fill="#3178C6" />
      <path fill="#fff" d="M7 9.6h6.2v1.7h-2.1v6.1H9.1v-6.1H7V9.6Zm11.4 7.9c-1.7 0-2.7-.7-3.2-1.6l1.5-.9c.3.6.8.9 1.6.9.7 0 1.1-.3 1.1-.7 0-.5-.4-.7-1.4-1.1l-.5-.2c-1.4-.6-2.2-1.3-2.2-2.7 0-1.4 1-2.4 2.7-2.4 1.2 0 2 .4 2.6 1.4l-1.4.9c-.3-.5-.6-.7-1.2-.7-.5 0-.9.3-.9.7 0 .5.3.7 1.2 1.1l.5.2c1.6.7 2.4 1.4 2.4 2.8 0 1.6-1.3 2.5-3 2.5Z" />
    </>
  ),
  postman: (
    <>
      <circle cx="12" cy="12" r="9.2" fill="#FF6C37" />
      <path fill="#fff" d="m17 7-9.6 3.9 3.1 1.3 1.3 3.1L17 7Zm-4.8 5.6-1.2 3.4-1.1-2.3 2.3-1.1Z" />
    </>
  ),
  jira: (
    <>
      <path fill="#2684FF" d="M12 2.4 21 11.4h-4.6a4.4 4.4 0 0 1-4.4-4.4V2.4Z" />
      <path fill="#1868DB" d="M7.6 6.9 16.6 16H12a4.4 4.4 0 0 1-4.4-4.4V6.9Z" />
      <path fill="#0052CC" d="M3.2 11.4 12.2 20.4H7.6a4.4 4.4 0 0 1-4.4-4.4v-4.6Z" />
    </>
  ),
  git: (
    <>
      <path fill="#F1502F" d="M12 2.1 21.9 12 12 21.9 2.1 12 12 2.1Z" />
      <path fill="#fff" d="M12 6.4 15.5 10l-1.3 1.3-1.4-1.4v5.7h-1.8v-6.4l-1.6 1.6L8 9.4l4-3Z" />
    </>
  ),
  charles: (
    <>
      <path {...stroke} d="M6 8h9v5a4.5 4.5 0 0 1-9 0V8Z" />
      <path {...stroke} d="M15 9.4h1.6a2 2 0 1 1 0 4H15M5 20h11" />
    </>
  ),
  selenium: (
    <>
      <rect x="2.5" y="2.5" width="19" height="19" rx="3" fill="#43B02A" />
      <path fill="#fff" d="M14.7 9.2c-.4-.6-1-.9-1.9-.9-1 0-1.6.4-1.6 1 0 .6.5.9 1.7 1.3 1.9.6 2.8 1.3 2.8 2.9 0 1.8-1.4 2.9-3.4 2.9-1.7 0-2.9-.7-3.6-1.9l1.5-1c.4.7 1.1 1.1 2.1 1.1.9 0 1.5-.4 1.5-1s-.4-.9-1.7-1.3c-1.8-.6-2.8-1.4-2.8-3 0-1.7 1.4-2.8 3.4-2.8 1.5 0 2.6.6 3.3 1.7l-1.3 1Z" />
    </>
  ),
  alm: (
    <>
      <circle cx="12" cy="12" r="9.2" fill="#0F62FE" />
      <path fill="#fff" d="M12 6.2 16.4 17.4h-2.1l-.9-2.4H9.2l1-2h2.4L12 11l-2.5 6.4H7.4L12 6.2Z" />
    </>
  ),
  nextjs: (
    <>
      <circle cx="12" cy="12" r="9.2" fill="#111827" />
      <path fill="#fff" d="M8.9 8h1.5l5.2 7.4-1.2.9-3.9-5.6V16H8.9V8Zm5.4 0h1.4v5.1l-1.4-2V8Z" />
    </>
  ),
  guitar: (
    <>
      <path {...stroke} d="M14.4 9.6 19.7 4.3M17.4 4.9l1.7 1.7" />
      <path {...stroke} d="M13.1 10.9c1.5 1.5 1.3 3.1.2 4.6-1.4 1.9-3.5 3.4-5.4 3.4a3.8 3.8 0 0 1-3.8-3.8c0-1.9 1.5-4 3.4-5.4 1.5-1.1 3.1-1.3 4.6.2l1 1Z" />
      <circle {...stroke} cx="9.4" cy="14.6" r="1.7" />
    </>
  ),
  music: (
    <>
      <path {...stroke} d="M9 17.4V5.6l10-1.8v11.7" />
      <circle {...stroke} cx="6.6" cy="17.6" r="2.4" />
      <circle {...stroke} cx="16.6" cy="15.6" r="2.4" />
    </>
  ),
  japanese: (
    <>
      <circle {...stroke} cx="12" cy="12" r="9" />
      <path {...stroke} d="M8 9h8M12 9v7M9.4 16h5.2" />
    </>
  ),
  chip: (
    <>
      <rect {...stroke} x="6.5" y="6.5" width="11" height="11" rx="2" />
      <rect {...stroke} x="10" y="10" width="4" height="4" rx="1" />
      <path {...stroke} d="M9.5 3.5v3M14.5 3.5v3M9.5 17.5v3M14.5 17.5v3M3.5 9.5h3M3.5 14.5h3M17.5 9.5h3M17.5 14.5h3" />
    </>
  ),
  robot: (
    <>
      <rect {...stroke} x="4.5" y="7.5" width="15" height="11" rx="3" />
      <circle {...stroke} cx="9.2" cy="12.6" r="1.4" />
      <circle {...stroke} cx="14.8" cy="12.6" r="1.4" />
      <path {...stroke} d="M12 4v3.5M2.5 12h2M19.5 12h2" />
    </>
  ),
  travel: (
    <>
      <path {...stroke} d="M4 20 20 4M4 4l6.5 3.5M20 20l-3.5-6.5" />
      <circle {...stroke} cx="6.2" cy="17.8" r="2" />
      <circle {...stroke} cx="17.8" cy="6.2" r="2" />
    </>
  ),
  download: <path {...stroke} strokeWidth={1.8} d="M12 3.8v10.4M7.8 10.6 12 14.8l4.2-4.2M4.5 18.2h15" />,
  'arrow-right': <path {...stroke} strokeWidth={1.8} d="M4.5 12h14M13.2 6.4 18.8 12l-5.6 5.6" />,
  menu: <path {...stroke} strokeWidth={1.8} d="M4 7h16M4 12h16M4 17h16" />,
  close: <path {...stroke} strokeWidth={1.8} d="m6 6 12 12M18 6 6 18" />,
  sun: (
    <>
      <circle {...stroke} cx="12" cy="12" r="4" />
      <path {...stroke} d="M12 2.6v2.2M12 19.2v2.2M2.6 12h2.2M19.2 12h2.2M5.4 5.4l1.6 1.6M17 17l1.6 1.6M18.6 5.4 17 7M7 17l-1.6 1.6" />
    </>
  ),
  moon: <path {...stroke} d="M20 14.4A8.4 8.4 0 0 1 9.6 4 8.4 8.4 0 1 0 20 14.4Z" />,
  search: (
    <>
      <circle {...stroke} cx="11" cy="11" r="6.4" />
      <path {...stroke} strokeWidth={1.8} d="m15.8 15.8 4 4" />
    </>
  ),
  document: (
    <>
      <path {...stroke} d="M6 3.5h7.2L18 8.3V20a.5.5 0 0 1-.5.5h-11A.5.5 0 0 1 6 20V4a.5.5 0 0 1 .5-.5Z" />
      <path {...stroke} d="M13 3.6V8.5h4.8M9 12.5h6M9 15.8h4.4" />
    </>
  ),
  clipboard: (
    <>
      <rect {...stroke} x="5" y="4.5" width="14" height="16" rx="2" />
      <path {...stroke} d="M9 4.5V3.4h6v1.1M9.4 12.4l1.9 1.9 3.4-3.6" />
    </>
  ),
  cloud: (
    <>
      <path {...stroke} d="M7.4 18.5a3.9 3.9 0 0 1-.5-7.8 5.1 5.1 0 0 1 9.8-1 3.9 3.9 0 0 1 .3 7.7" />
      <path {...stroke} d="M12 20.5V11.8M9.4 14.2 12 11.6l2.6 2.6" />
    </>
  ),
  gauge: (
    <>
      <path fill="currentColor" d="M4.6 14.2h3v6.2h-3zM10.5 8.4h3v12h-3zM16.4 11.6h3v8.8h-3z" />
    </>
  ),
  settings: (
    <>
      <circle {...stroke} cx="12" cy="12" r="3" />
      <path
        {...stroke}
        d="M12 2.8v2.4M12 18.8v2.4M4.5 12H2.1M21.9 12h-2.4M6.3 6.3 4.6 4.6M19.4 19.4l-1.7-1.7M17.7 6.3l1.7-1.7M4.6 19.4l1.7-1.7"
      />
    </>
  ),
  target: (
    <>
      <circle {...stroke} cx="12" cy="12" r="8" />
      <circle {...stroke} cx="12" cy="12" r="4" />
      <circle cx="12" cy="12" r="1.4" fill="currentColor" />
    </>
  ),
}

export function Icon({ name, className, title }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      role={title ? 'img' : 'presentation'}
      aria-hidden={title ? undefined : true}
      aria-label={title}
      focusable="false"
    >
      {title ? <title>{title}</title> : null}
      {paths[name]}
    </svg>
  )
}
