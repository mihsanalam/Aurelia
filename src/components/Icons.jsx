export const Diamond = ({ size = 16, ...props }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round" strokeLinecap="round" {...props}>
    <path d="M6.5 3.5h11l4 5.7L12 20.5 2.5 9.2z" />
    <path d="M2.5 9.2h19M9 3.5l1.6 5.7L12 20.5M15 3.5l-1.6 5.7L12 20.5" />
  </svg>
)

export const Search = ({ size = 19, ...props }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" {...props}>
    <circle cx="11" cy="11" r="7" />
    <path d="M20 20l-3.6-3.6" />
  </svg>
)

export const Bag = ({ size = 19, ...props }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" {...props}>
    <path d="M5 8h14l1 12.5H4z" />
    <path d="M8.5 10V6.5a3.5 3.5 0 017 0V10" strokeLinecap="round" />
  </svg>
)

export const Heart = ({ size = 17, ...props }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" {...props}>
    <path d="M12 20.5S3.5 15.6 3.5 9.4A4.6 4.6 0 0112 6.9a4.6 4.6 0 018.5 2.5c0 6.2-8.5 11.1-8.5 11.1z" />
  </svg>
)

export const ArrowRight = ({ size = 17, ...props }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M4 12h16M14 6l6 6-6 6" />
  </svg>
)

export const ArrowUpRight = ({ size = 18, ...props }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M7 17L17 7M8 7h9v9" />
  </svg>
)

export const Menu = ({ size = 20, ...props }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" {...props}>
    <path d="M4 8h16M4 16h16" />
  </svg>
)

export const Plus = ({ size = 15, ...props }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" {...props}>
    <path d="M12 5v14M5 12h14" />
  </svg>
)

export const Minus = ({ size = 15, ...props }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" {...props}>
    <path d="M5 12h14" />
  </svg>
)

export const Trash = ({ size = 16, ...props }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M4.5 7h15M9.5 7V4.5h5V7M7 7l.9 12.5h8.2L17 7M10.2 10.5v6M13.8 10.5v6" />
  </svg>
)

export const Check = ({ size = 16, ...props }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M4.5 12.5l5 5 10-11" />
  </svg>
)

export const ChevronLeft = ({ size = 16, ...props }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M14.5 5.5L8 12l6.5 6.5" />
  </svg>
)

export const Instagram = ({ size = 16, ...props }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="1.4" {...props}>
    <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
    <circle cx="12" cy="12" r="3.8" />
    <circle cx="17.2" cy="6.8" r="0.9" fill="currentColor" stroke="none" />
  </svg>
)

export const Pinterest = ({ size = 16, ...props }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <circle cx="12" cy="12" r="8.5" />
    <path d="M10.2 17.5l2-8.2M9.6 12.6c-.6-2 .8-3.9 2.8-3.9 1.7 0 2.7 1 2.7 2.6 0 1.9-1.1 3.4-2.6 3.4-1 0-1.7-.7-1.5-1.7" />
  </svg>
)

export const Youtube = ({ size = 16, ...props }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" {...props}>
    <rect x="2.8" y="5.5" width="18.4" height="13" rx="4" />
    <path d="M10.2 9.3l4.6 2.7-4.6 2.7z" fill="currentColor" stroke="none" />
  </svg>
)
