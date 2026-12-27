import type { CSSProperties } from 'react';

/** Retardo escalonado para las animaciones de entrada (`data-reveal`). */
export function revealDelay(ms: number): CSSProperties {
  return { '--delay': `${ms}ms` } as CSSProperties;
}
