interface MonogramProps {
  className?: string;
}

export function Monogram({ className = 'h-9 w-9' }: MonogramProps) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect
        x="1.5"
        y="1.5"
        width="37"
        height="37"
        rx="9"
        className="fill-emerald-500/10 stroke-emerald-500/40"
        strokeWidth="1.5"
      />
      {/* Stylized D */}
      <path
        d="M11 12H16.5C19.5376 12 22 14.4624 22 17.5V22.5C22 25.5376 19.5376 28 16.5 28H11V12Z"
        className="stroke-emerald-500"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Stylized P */}
      <path
        d="M25 28V12H29C31.2091 12 33 13.7909 33 16C33 18.2091 31.2091 20 29 20H25"
        className="stroke-[var(--text-primary)]"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
