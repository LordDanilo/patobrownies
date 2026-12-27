import { useId } from 'react';

/**
 * Logo provisional de Unicornio Recursivo (cuerno + espiral recursiva).
 * Cuando exista el logo oficial, colócalo en /public (p. ej. /logo.svg)
 * y reemplaza el <svg> por un <img src="/logo.svg" ... />.
 */
export function LogoMark({ size = 40 }: { size?: number }) {
  const gradientId = useId();
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={gradientId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ff5cc8" />
          <stop offset=".55" stopColor="#8b5cf6" />
          <stop offset="1" stopColor="#22d3ee" />
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="16" fill={`url(#${gradientId})`} />
      <path d="M32 7 37 24H27Z" fill="#fff" />
      <path
        d="M32 50a14 14 0 1 1 14-14 9 9 0 0 1-9 9 5.5 5.5 0 0 1-5.5-5.5A3.5 3.5 0 0 1 35 36"
        fill="none"
        stroke="#fff"
        strokeWidth="4.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function Logo({ size = 40 }: { size?: number }) {
  return (
    <span className="logo">
      <LogoMark size={size} />
      <span className="logo__text">
        Unicornio <strong>Recursivo</strong>
      </span>
    </span>
  );
}
