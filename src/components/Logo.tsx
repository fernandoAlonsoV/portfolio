interface LogoProps {
  className?: string
}

export function Logo({ className }: LogoProps) {
  return (
    <svg viewBox="0 0 40 40" className={className} role="img" aria-label="LF monogram">
      <rect width="40" height="40" rx="10" className="fill-accent" />
      <path
        fill="#fff"
        d="M9.6 10.8h3.6v13.4h6.6v3.2H9.6V10.8Zm12.4 0h9v3.2h-5.4v3.6h4.9v3.2h-4.9v6.6H22V10.8Z"
      />
    </svg>
  )
}
