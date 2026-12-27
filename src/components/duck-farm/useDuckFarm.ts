import { useCallback, useEffect, useRef, useState } from 'react';

/**
 * - quack:   dice "¡Cuac!"
 * - jump:    salta
 * - special: acción especial de su rol (programar, buscar bugs, analizar huellas)
 * - done:    muestra el resultado de la acción especial
 */
export type DuckAction = 'quack' | 'jump' | 'special' | 'done' | null;

export interface DuckState {
  /** Posición de las patas en % del ancho/alto de la granja. */
  x: number;
  y: number;
  facing: 1 | -1;
  walking: boolean;
  /** Duración del desplazamiento actual (ms). */
  dur: number;
  action: DuckAction;
}

export interface SpecialOptions {
  /** Duración de la acción especial (ms). */
  duration: number;
  /** Pasitos de búsqueda durante la acción (p. ej. QA caminando con la lupa). */
  searchSteps: number;
}

/** Zona por la que pueden caminar los patitos (en %). Arriba queda la cerca. */
const BOUNDS = { minX: 6, maxX: 94, minY: 30, maxY: 90 };
const WANDER_EVERY_MS = 1700;
const WANDER_CHANCE = 0.3;
const CURIOUS_CHANCE = 0.18;
const SPONTANEOUS_CHANCE = 0.22;
const DONE_MS = 1500;

const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v));
const clampX = (x: number) => clamp(x, BOUNDS.minX, BOUNDS.maxX);
const clampY = (y: number) => clamp(y, BOUNDS.minY, BOUNDS.maxY);
const isBusy = (d: DuckState) => d.action === 'special' || d.action === 'done';

/** Reparto inicial uniforme (secuencia de baja discrepancia) para que no se amontonen. */
function initialStates(ids: string[]): Record<string, DuckState> {
  const states: Record<string, DuckState> = {};
  ids.forEach((id, i) => {
    const fx = (i * 0.618034 + 0.13) % 1;
    const fy = (i * 0.414214 + 0.27) % 1;
    states[id] = {
      x: BOUNDS.minX + fx * (BOUNDS.maxX - BOUNDS.minX),
      y: BOUNDS.minY + fy * (BOUNDS.maxY - BOUNDS.minY),
      facing: i % 2 === 0 ? 1 : -1,
      walking: false,
      dur: 0,
      action: null,
    };
  });
  return states;
}

function prefersReducedMotion() {
  return typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
}

/**
 * Estado y comportamiento de la granja:
 * - Los patitos que nadie controla pasean solos, a veces hacen su acción especial
 *   y, curiosos, se acercan al patito controlado.
 * - El patito controlado se mueve con `moveTo` / `moveBy`.
 */
export function useDuckFarm(
  ids: string[],
  controlledId: string | null,
  getSpecial: (id: string) => SpecialOptions,
) {
  const [states, setStates] = useState(() => initialStates(ids));
  const statesRef = useRef(states);
  statesRef.current = states;
  const controlledRef = useRef(controlledId);
  controlledRef.current = controlledId;
  const getSpecialRef = useRef(getSpecial);
  getSpecialRef.current = getSpecial;
  const timers = useRef<Record<string, number[]>>({});

  const clearTimers = (id: string) => {
    (timers.current[id] ?? []).forEach((t) => window.clearTimeout(t));
    timers.current[id] = [];
  };
  const later = (id: string, ms: number, fn: () => void) => {
    (timers.current[id] ??= []).push(window.setTimeout(fn, ms));
  };

  const applyMove = useCallback(
    (prev: Record<string, DuckState>, id: string, x: number, y: number, fast: boolean) => {
      const d = prev[id];
      if (!d) return prev;
      const nx = clampX(x);
      const ny = clampY(y);
      const dist = Math.hypot(nx - d.x, ny - d.y);
      if (dist < 0.4) return prev;
      const dur = fast ? Math.min(900, 140 + dist * 22) : 500 + dist * 85;
      const facing: 1 | -1 = Math.abs(nx - d.x) < 0.3 ? d.facing : nx > d.x ? 1 : -1;
      return { ...prev, [id]: { ...d, x: nx, y: ny, facing, walking: true, dur } };
    },
    [],
  );

  const setAction = useCallback(
    (id: string, action: DuckAction) =>
      setStates((prev) => (prev[id] ? { ...prev, [id]: { ...prev[id], action } } : prev)),
    [],
  );

  const moveTo = useCallback(
    (id: string, x: number, y: number) => setStates((prev) => applyMove(prev, id, x, y, true)),
    [applyMove],
  );

  const moveBy = useCallback(
    (id: string, dx: number, dy: number) =>
      setStates((prev) => (prev[id] ? applyMove(prev, id, prev[id].x + dx, prev[id].y + dy, true) : prev)),
    [applyMove],
  );

  const arrive = useCallback(
    (id: string) => setStates((prev) => (prev[id]?.walking ? { ...prev, [id]: { ...prev[id], walking: false } } : prev)),
    [],
  );

  /** Acciones cortas: "¡Cuac!" o salto. */
  const trigger = useCallback(
    (id: string, action: 'quack' | 'jump') => {
      clearTimers(id);
      setAction(id, action);
      later(id, action === 'quack' ? 1300 : 650, () => setAction(id, null));
    },
    [setAction],
  );

  /** Acción especial del rol; con `searchSteps` el patito camina mientras la hace. */
  const startSpecial = useCallback(
    (id: string) => {
      const { duration, searchSteps } = getSpecialRef.current(id);
      clearTimers(id);
      setAction(id, 'special');
      for (let s = 1; s <= searchSteps; s++) {
        later(id, (duration / (searchSteps + 1)) * s, () =>
          setStates((prev) =>
            prev[id]
              ? applyMove(prev, id, prev[id].x + (Math.random() * 16 - 8), prev[id].y + (Math.random() * 10 - 5), false)
              : prev,
          ),
        );
      }
      later(id, duration, () => setAction(id, 'done'));
      later(id, duration + DONE_MS, () => setAction(id, null));
    },
    [applyMove, setAction],
  );

  // Vida autónoma de los patitos que nadie controla.
  useEffect(() => {
    if (prefersReducedMotion()) return;
    const interval = window.setInterval(() => {
      if (document.hidden) return;
      const current = statesRef.current;
      const mine = controlledRef.current ? current[controlledRef.current] : null;
      const moves: { id: string; x: number; y: number }[] = [];

      for (const id of ids) {
        const d = current[id];
        if (!d || d.walking || isBusy(d) || id === controlledRef.current) continue;
        if (Math.random() > WANDER_CHANCE) continue;
        if (mine && Math.random() < CURIOUS_CHANCE) {
          moves.push({ id, x: mine.x + (Math.random() * 16 - 8), y: mine.y + (Math.random() * 12 - 6) });
        } else {
          moves.push({ id, x: d.x + (Math.random() * 30 - 15), y: d.y + (Math.random() * 20 - 10) });
        }
      }

      if (moves.length) {
        setStates((prev) => moves.reduce((acc, m) => applyMove(acc, m.id, m.x, m.y, false), prev));
      }

      if (Math.random() < SPONTANEOUS_CHANCE) {
        const idle = ids.filter((id) => id !== controlledRef.current && current[id] && !isBusy(current[id]));
        const lucky = idle[Math.floor(Math.random() * idle.length)];
        if (lucky) {
          if (Math.random() < 0.65) startSpecial(lucky);
          else trigger(lucky, 'quack');
        }
      }
    }, WANDER_EVERY_MS);

    return () => window.clearInterval(interval);
  }, [ids, applyMove, trigger, startSpecial]);

  useEffect(() => {
    const all = timers.current;
    return () => Object.values(all).forEach((list) => list.forEach((t) => window.clearTimeout(t)));
  }, []);

  return { states, moveTo, moveBy, arrive, trigger, startSpecial };
}
