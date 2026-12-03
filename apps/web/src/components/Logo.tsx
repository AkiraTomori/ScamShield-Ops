/**
 * The product mark: a shield on a rounded square, drawn here. Decorative, so the name beside it
 * carries the meaning. It borrows nothing from any bank or wallet (design-system §1).
 */
export function LogoMark({ className = "size-8" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 32 32"
      className={`shrink-0 ${className}`}
      fill="none"
    >
      <rect width="32" height="32" rx="8" className="fill-primary" />
      <path
        d="M16 6.5 8.5 9.5v5.8c0 4.6 3.1 8 7.5 9.7 4.4-1.7 7.5-5.1 7.5-9.7V9.5L16 6.5Z"
        className="fill-bg"
      />
      <path
        d="m12.8 15.8 2.2 2.2 4.4-4.6"
        className="stroke-primary"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
