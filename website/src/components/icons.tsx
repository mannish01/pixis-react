type IconProps = {
  className?: string;
};

export function LogoMark({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="currentColor"
      shapeRendering="crispEdges"
      className={`size-4 shrink-0 ${className ?? ""}`}
      aria-hidden="true"
    >
      <rect x="11" y="1" width="4" height="1" />
      <rect x="9" y="2" width="6" height="1" />
      <rect x="7" y="3" width="8" height="1" />
      <rect x="4" y="4" width="5" height="1" />
      <rect x="12" y="4" width="3" height="1" />
      <rect x="2" y="5" width="7" height="1" />
      <rect x="12" y="5" width="2" height="1" />
      <rect x="1" y="6" width="8" height="1" />
      <rect x="12" y="6" width="2" height="1" />
      <rect x="1" y="7" width="12" height="1" />
      <rect x="1" y="8" width="12" height="1" />
      <rect x="6" y="9" width="6" height="1" />
      <rect x="2" y="10" width="2" height="1" />
      <rect x="7" y="10" width="5" height="1" />
      <rect x="2" y="11" width="2" height="1" />
      <rect x="7" y="11" width="5" height="1" />
      <rect x="2" y="12" width="4" height="1" />
      <rect x="7" y="12" width="4" height="1" />
      <rect x="2" y="13" width="4" height="1" />
      <rect x="7" y="13" width="4" height="1" />
      <rect x="7" y="14" width="3" height="1" />
    </svg>
  );
}

export function StarIcon({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="m12 2.6 2.85 6.1 6.7.9-4.9 4.6 1.35 6.7L12 17.3l-5.95 3.6L7.3 14.2 2.4 9.6l6.7-.9L12 2.6Z" />
    </svg>
  );
}

export function SearchIcon({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      className={className}
      aria-hidden="true"
    >
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.5-3.5" />
    </svg>
  );
}

export function CopyIcon({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect x="8" y="8" width="12" height="12" rx="2" />
      <path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2" />
    </svg>
  );
}

export function CheckIcon({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="m4 12 5 5L20 6" />
    </svg>
  );
}

export function DownloadIcon({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M12 3v12" />
      <path d="m7 12 5 5 5-5" />
      <path d="M5 21h14" />
    </svg>
  );
}

export function CloseIcon({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M6 6l12 12M18 6 6 18" />
    </svg>
  );
}

export function MenuIcon({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M4 7h16M4 12h16M4 17h16" />
    </svg>
  );
}

export function ArrowRightIcon({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="currentColor"
      shapeRendering="crispEdges"
      className={className}
      aria-hidden="true"
    >
      <rect x="8" y="3" width="2" height="1" />
      <rect x="9" y="4" width="2" height="1" />
      <rect x="10" y="5" width="2" height="1" />
      <rect x="11" y="6" width="2" height="1" />
      <rect x="2" y="7" width="12" height="1" />
      <rect x="2" y="8" width="12" height="1" />
      <rect x="11" y="9" width="2" height="1" />
      <rect x="10" y="10" width="2" height="1" />
      <rect x="9" y="11" width="2" height="1" />
      <rect x="8" y="12" width="2" height="1" />
    </svg>
  );
}

export function ArrowUpRightIcon({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="currentColor"
      shapeRendering="crispEdges"
      className={className}
      aria-hidden="true"
    >
      <rect x="5" y="4" width="7" height="1" />
      <rect x="9" y="5" width="3" height="1" />
      <rect x="8" y="6" width="4" height="1" />
      <rect x="7" y="7" width="3" height="1" />
      <rect x="11" y="7" width="1" height="1" />
      <rect x="6" y="8" width="3" height="1" />
      <rect x="11" y="8" width="1" height="1" />
      <rect x="5" y="9" width="3" height="1" />
      <rect x="11" y="9" width="1" height="1" />
      <rect x="4" y="10" width="3" height="1" />
      <rect x="11" y="10" width="1" height="1" />
      <rect x="4" y="11" width="2" height="1" />
    </svg>
  );
}

export function TerminalIcon({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="m5 7 5 5-5 5" />
      <path d="M12 19h8" />
    </svg>
  );
}

export function BookIcon({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
      <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
    </svg>
  );
}

export function ChevronDownIcon({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}

export function PlusIcon({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M12 5v14M5 12h14" />
    </svg>
  );
}

export function SunIcon({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      className={className}
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.93 4.93l1.42 1.42M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.42-1.42M17.66 6.34l1.41-1.41" />
    </svg>
  );
}

export function MoonIcon({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M20.5 14.5A8.5 8.5 0 0 1 9.5 3.5 8.5 8.5 0 1 0 20.5 14.5Z" />
    </svg>
  );
}