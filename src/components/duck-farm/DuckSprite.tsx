import type { DuckRole } from '../../types';

const BODY = '#ffd23f';
const BODY_SHADE = '#f5b82e';
const BEAK = '#ff8a3d';

/** DEV: audífonos morados y hoodie con `</>`. Al programar aparece una laptop. */
function DevGear({ special }: { special: boolean }) {
  return (
    <g>
      <ellipse cx="29" cy="46" rx="15.5" ry="9" fill="#7c3aed" />
      <path d="M23.5 46.5 21 48.5l2.5 2M34.5 46.5l2.5 2-2.5 2M30.6 45.6l-2.2 6" stroke="#fff" strokeWidth="1.4" fill="none" strokeLinecap="round" />
      <path d="M33.5 21.5a10.5 10.5 0 0 1 19-5" stroke="#7c3aed" strokeWidth="3.2" fill="none" strokeLinecap="round" />
      <ellipse cx="36.5" cy="23" rx="3.6" ry="4.8" fill="#7c3aed" />
      <circle cx="36.5" cy="23" r="1.4" fill="#22d3ee" />
      {special && (
        <g className="duck-sprite__laptop">
          <rect x="47" y="35" width="17" height="12" rx="1.8" fill="#2e1f5e" stroke="#a78bfa" strokeWidth="1.2" />
          <path d="M52 39.5 50.5 41l1.5 1.5M59 39.5l1.5 1.5-1.5 1.5M56.4 38.6l-1.6 5" stroke="#22d3ee" strokeWidth="1.1" fill="none" strokeLinecap="round" />
          <rect x="44" y="47" width="23" height="3.2" rx="1.6" fill="#c4b5fd" />
        </g>
      )}
    </g>
  );
}

/** QA: lupa en el ala. Al buscar, la lupa baja hacia el suelo. */
function QaGear() {
  return (
    <g className="duck-sprite__lens">
      <path d="M53.5 41.5 60 49" stroke="#5b3a1e" strokeWidth="3" strokeLinecap="round" />
      <circle cx="50" cy="37.5" r="5.8" fill="rgba(126,227,243,.35)" stroke="#1b1030" strokeWidth="2.2" />
      <path d="M47.3 35.4a3 3 0 0 1 2.4-1.4" stroke="#fff" strokeWidth="1.2" strokeLinecap="round" fill="none" />
    </g>
  );
}

/** Ciberseguridad y Forense: sombrero de detective y escudo en el pecho. */
function SecGear() {
  return (
    <g>
      <path d="M33.5 13.2c1-7.5 4.5-10 9.5-10s8.5 2.5 9.5 10Z" fill="#3b2a63" />
      <rect x="34" y="9.4" width="18" height="2.6" rx="1" fill="#ff5cc8" />
      <ellipse cx="43" cy="13.4" rx="13" ry="2.6" fill="#2a1d4a" />
      <path d="M30 37.5l7 2.6v5.2c0 4.2-3 6.8-7 8.3-4-1.5-7-4.1-7-8.3v-5.2Z" fill="#2563eb" stroke="#1e3a8a" strokeWidth="1" />
      <circle cx="30" cy="44.6" r="1.8" fill="#fff" />
      <path d="M30 45.6v3" stroke="#fff" strokeWidth="1.4" strokeLinecap="round" />
    </g>
  );
}

/** Patito amarillo dibujado en SVG, mirando a la derecha, con el equipamiento de su rol. */
export function DuckSprite({ role, special = false }: { role: DuckRole; special?: boolean }) {
  return (
    <svg viewBox="0 -8 66 72" className="duck-sprite" aria-hidden="true" focusable="false">
      <ellipse cx="30" cy="61" rx="18" ry="3" fill="#000" opacity=".22" />
      <g fill={BEAK}>
        <ellipse className="duck-sprite__foot" cx="24" cy="57" rx="5" ry="2.4" />
        <ellipse className="duck-sprite__foot duck-sprite__foot--b" cx="35" cy="57" rx="5" ry="2.4" />
      </g>
      <path d="M11 38 2 30 13 46Z" fill={BODY} />
      <ellipse cx="29" cy="42" rx="20" ry="14" fill={BODY} />
      <ellipse cx="24" cy="40" rx="10" ry="6" fill={BODY_SHADE} transform="rotate(-12 24 40)" />
      <circle cx="43" cy="22" r="11.5" fill={BODY} />
      <ellipse cx="55" cy="25" rx="6.5" ry="3.2" fill={BEAK} />
      <circle cx="46" cy="19.5" r="2.1" fill="#1b1030" />
      <circle cx="46.8" cy="18.7" r=".7" fill="#fff" />
      <circle cx="42" cy="26.5" r="2.4" fill="#ff5cc8" opacity=".4" />
      {role === 'dev' && <DevGear special={special} />}
      {role === 'qa' && <QaGear />}
      {role === 'sec' && <SecGear />}
    </svg>
  );
}
