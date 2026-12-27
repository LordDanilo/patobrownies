import { useCallback, useEffect, useMemo, useRef, useState, type CSSProperties, type FormEvent, type KeyboardEvent, type MouseEvent } from 'react';
import { DUCK_FARM_LIMIT, DUCK_ROLES, duckFarm } from '../../data/duck-farm.data';
import { images } from '../../data/media.data';
import type { Duck, DuckRole } from '../../types';
import { Icon } from '../ui/Icon';
import { DuckSprite } from './DuckSprite';
import { useDuckFarm, type DuckState, type SpecialOptions } from './useDuckFarm';
import './DuckFarm.css';

const STORAGE_KEY = 'patobrownies:duck-code';
const STEP = 6;
const ROLE_ORDER: DuckRole[] = ['dev', 'qa', 'sec'];

/** Duración de la acción especial de cada rol; QA camina con la lupa mientras busca. */
const SPECIAL_BY_ROLE: Record<DuckRole, SpecialOptions> = {
  dev: { duration: 3200, searchSteps: 0 },
  qa: { duration: 4600, searchSteps: 3 },
  sec: { duration: 3400, searchSteps: 0 },
};

const ducks: Duck[] = duckFarm.ducks.slice(0, DUCK_FARM_LIMIT);
const roleById = new Map(ducks.map((d) => [d.id, d.role]));

/** Ignora mayúsculas, espacios, guiones, el prefijo y ceros a la izquierda: "pato 1" = "01" = "PATO-01". */
const normalize = (code: string) =>
  code
    .toUpperCase()
    .replace(/[^A-Z0-9]/g, '')
    .replace(/^PATO/, '')
    .replace(/^0+(?=\d)/, '');

function readSavedCode() {
  try {
    return localStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
}

function saveCode(code: string | null) {
  try {
    if (code) localStorage.setItem(STORAGE_KEY, code);
    else localStorage.removeItem(STORAGE_KEY);
  } catch {
    /* sin almacenamiento: simplemente no se recuerda */
  }
}

function findDuck(code: string) {
  return ducks.find((d) => normalize(d.code) === normalize(code)) ?? null;
}

function bubbleText(duck: Duck, state: DuckState) {
  if (state.action === 'quack') return '¡Cuac!';
  if (state.action === 'special') return DUCK_ROLES[duck.role].doing;
  if (state.action === 'done') return DUCK_ROLES[duck.role].done;
  return null;
}

interface DuckButtonProps {
  duck: Duck;
  state: DuckState;
  isMine: boolean;
  onPoke: (duck: Duck) => void;
  onArrive: (id: string) => void;
}

function DuckButton({ duck, state, isMine, onPoke, onArrive }: DuckButtonProps) {
  const special = state.action === 'special';
  const bubble = bubbleText(duck, state);
  const classes = [
    'duck',
    `duck--${duck.role}`,
    isMine && 'duck--mine',
    state.walking && 'is-walking',
    state.action && `is-${state.action}`,
  ]
    .filter(Boolean)
    .join(' ');

  const style = {
    left: `${state.x}%`,
    top: `${state.y}%`,
    zIndex: Math.round(state.y) + (isMine ? 100 : 0) + (bubble ? 60 : 0),
    '--dur': `${state.dur}ms`,
  } as CSSProperties;

  const role = DUCK_ROLES[duck.role];

  return (
    <button
      type="button"
      className={classes}
      style={style}
      aria-label={
        isMine
          ? `Tu patito, ${duck.name} (${role.label}). Toca para saltar`
          : `Patito de ${duck.name} (${role.label}). Toca para que haga: ${role.action}`
      }
      onClick={(e) => {
        e.stopPropagation();
        onPoke(duck);
      }}
      onTransitionEnd={(e) => {
        if (e.target === e.currentTarget && (e.propertyName === 'left' || e.propertyName === 'top')) onArrive(duck.id);
      }}
    >
      {bubble && (
        <span className={`duck__bubble ${state.action === 'done' ? 'duck__bubble--done' : ''}`} aria-hidden="true">
          {bubble}
        </span>
      )}

      {/* Efectos de la acción especial */}
      {special && duck.role === 'dev' && (
        <span className="duck__fx duck__fx--code" aria-hidden="true">
          <i>{'</>'}</i>
          <i>{'{ }'}</i>
          <i>;</i>
        </span>
      )}
      {special && duck.role === 'sec' && (
        <span className="duck__fx duck__fx--scan" aria-hidden="true">
          <i />
          <i />
        </span>
      )}

      <span className="duck__sprite" style={{ '--facing': state.facing } as CSSProperties}>
        <span className="duck__bob">
          <DuckSprite role={duck.role} special={special} />
        </span>
      </span>
      <span className="duck__name">{isMine ? `${duck.name} (tú)` : duck.name}</span>
    </button>
  );
}

export function DuckFarm() {
  const [myDuck, setMyDuck] = useState<Duck | null>(() => {
    const saved = readSavedCode();
    return saved ? findDuck(saved) : null;
  });
  const [code, setCode] = useState('');
  const [error, setError] = useState('');
  const farmRef = useRef<HTMLDivElement>(null);

  const ids = useMemo(() => ducks.map((d) => d.id), []);
  const getSpecial = useCallback((id: string) => SPECIAL_BY_ROLE[roleById.get(id) ?? 'dev'], []);
  const { states, moveTo, moveBy, arrive, trigger, startSpecial } = useDuckFarm(ids, myDuck?.id ?? null, getSpecial);

  const roleCounts = useMemo(() => {
    const counts: Record<DuckRole, number> = { dev: 0, qa: 0, sec: 0 };
    ducks.forEach((d) => counts[d.role]++);
    return counts;
  }, []);

  useEffect(() => saveCode(myDuck?.code ?? null), [myDuck]);

  const claim = (e: FormEvent) => {
    e.preventDefault();
    if (!code.trim()) {
      setError('Escribe el código de tu patito.');
      return;
    }
    const found = findDuck(code);
    if (!found) {
      setError('Ese código no corresponde a ningún patito de la granja. Revísalo e inténtalo de nuevo.');
      return;
    }
    setError('');
    setCode('');
    setMyDuck(found);
    trigger(found.id, 'jump');
    requestAnimationFrame(() => farmRef.current?.focus({ preventScroll: true }));
  };

  const release = () => setMyDuck(null);

  const poke = (duck: Duck) => {
    if (duck.id === myDuck?.id) trigger(duck.id, 'jump');
    else startSpecial(duck.id);
  };

  const handleFarmClick = (e: MouseEvent<HTMLDivElement>) => {
    if (!myDuck || !farmRef.current) return;
    const rect = farmRef.current.getBoundingClientRect();
    moveTo(myDuck.id, ((e.clientX - rect.left) / rect.width) * 100, ((e.clientY - rect.top) / rect.height) * 100);
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (!myDuck) return;
    const key = e.key.toLowerCase();
    const moves: Record<string, [number, number]> = {
      arrowup: [0, -STEP],
      w: [0, -STEP],
      arrowdown: [0, STEP],
      s: [0, STEP],
      arrowleft: [-STEP, 0],
      a: [-STEP, 0],
      arrowright: [STEP, 0],
      d: [STEP, 0],
    };
    if (moves[key]) {
      e.preventDefault();
      moveBy(myDuck.id, ...moves[key]);
    } else if (key === ' ') {
      e.preventDefault();
      trigger(myDuck.id, 'jump');
    } else if (key === 'c' || key === 'q') {
      trigger(myDuck.id, 'quack');
    } else if (key === 'e') {
      startSpecial(myDuck.id);
    }
  };

  const myRole = myDuck ? DUCK_ROLES[myDuck.role] : null;

  return (
    <div className="farm-wrap">
      <div className="farm-head">
        <img
          className="farm-head__mascot"
          src={images.stickerPato}
          alt=""
          width={512}
          height={470}
          loading="lazy"
          decoding="async"
        />
        <div className="farm-head__text">
          <h3>Granja de patitos</h3>
          <p>Cada patito tiene su especialidad. Toca uno para verlo en acción o elige un código y toma el control.</p>
          <ul className="farm-legend" aria-label="Especialidades en la granja">
            {ROLE_ORDER.map((role) => (
              <li key={role} className={`farm-legend__item farm-legend__item--${role}`}>
                <span aria-hidden="true">{DUCK_ROLES[role].emoji}</span> {DUCK_ROLES[role].label}
                <strong>{roleCounts[role]}</strong>
              </li>
            ))}
          </ul>
        </div>
        <div className="farm-head__badges">
          <span className="farm-badge" aria-label={`${ducks.length} de ${DUCK_FARM_LIMIT} patitos en la granja`}>
            🦆 {ducks.length}/{DUCK_FARM_LIMIT}
          </span>
          <span className="farm-badge farm-badge--sample">Nombres ficticios</span>
        </div>
      </div>

      <div className="farm-layout">
        <div
          ref={farmRef}
          className={`farm ${myDuck ? 'farm--controlling' : ''}`}
          role="group"
          aria-label={
            myDuck
              ? 'Granja de patitos. Usa las flechas o WASD para mover tu patito, E para su acción especial, espacio para saltar y C para hacer cuac.'
              : 'Granja de patitos'
          }
          tabIndex={myDuck ? 0 : -1}
          onClick={handleFarmClick}
          onKeyDown={handleKeyDown}
        >
          <div className="farm__scene" aria-hidden="true">
            <div className="farm__fence" />
            <div className="farm__sign">Granja PatoBrownies</div>
            <div className="farm__pond" />
            <span className="farm__flower farm__flower--1" />
            <span className="farm__flower farm__flower--2" />
            <span className="farm__flower farm__flower--3" />
            <span className="farm__flower farm__flower--4" />
            <span className="farm__bush farm__bush--1" />
            <span className="farm__bush farm__bush--2" />
          </div>

          {ducks.map((duck) => (
            <DuckButton
              key={duck.id}
              duck={duck}
              state={states[duck.id]}
              isMine={duck.id === myDuck?.id}
              onPoke={poke}
              onArrive={arrive}
            />
          ))}
        </div>

        <aside className="farm-panel" aria-live="polite">
          {myDuck && myRole ? (
            <>
              <p className="farm-panel__hello">
                ¡Hola, <strong>{myDuck.name}</strong>! Tu patito es {myRole.emoji} <strong>{myRole.label}</strong>.
              </p>
              <p className="farm-panel__hint">
                Muévelo con las flechas, con <kbd>W</kbd>
                <kbd>A</kbd>
                <kbd>S</kbd>
                <kbd>D</kbd>, con estos botones o tocando la granja. <kbd>E</kbd> activa su acción especial.
              </p>

              <div className="dpad" role="group" aria-label="Mover mi patito">
                <button type="button" className="dpad__btn dpad__up" aria-label="Arriba" onClick={() => moveBy(myDuck.id, 0, -STEP)}>
                  <Icon name="arrowRight" size={20} />
                </button>
                <button type="button" className="dpad__btn dpad__left" aria-label="Izquierda" onClick={() => moveBy(myDuck.id, -STEP, 0)}>
                  <Icon name="arrowRight" size={20} />
                </button>
                <button type="button" className="dpad__btn dpad__right" aria-label="Derecha" onClick={() => moveBy(myDuck.id, STEP, 0)}>
                  <Icon name="arrowRight" size={20} />
                </button>
                <button type="button" className="dpad__btn dpad__down" aria-label="Abajo" onClick={() => moveBy(myDuck.id, 0, STEP)}>
                  <Icon name="arrowRight" size={20} />
                </button>
              </div>

              <button type="button" className="btn btn--primary farm-panel__special" onClick={() => startSpecial(myDuck.id)}>
                <span aria-hidden="true">{myRole.emoji}</span> {myRole.action}
              </button>
              <div className="farm-panel__actions">
                <button type="button" className="btn btn--ghost" onClick={() => trigger(myDuck.id, 'quack')}>
                  ¡Cuac!
                </button>
                <button type="button" className="btn btn--ghost" onClick={() => trigger(myDuck.id, 'jump')}>
                  Saltar
                </button>
              </div>
              <button type="button" className="farm-panel__release" onClick={release}>
                Soltar mi patito
              </button>
            </>
          ) : (
            <form className="farm-claim" onSubmit={claim} noValidate>
              <label htmlFor="duck-code">Elige un patito: PATO-01 a PATO-{ducks.length}</label>
              <div className="farm-claim__row">
                <input
                  id="duck-code"
                  type="text"
                  autoComplete="off"
                  autoCapitalize="characters"
                  spellCheck={false}
                  placeholder="PATO-01"
                  value={code}
                  onChange={(e) => {
                    setCode(e.target.value);
                    if (error) setError('');
                  }}
                  aria-invalid={!!error}
                  aria-describedby={error ? 'duck-code-error' : undefined}
                />
                <button type="submit" className="btn btn--primary">
                  Tomar el control
                </button>
              </div>
              {error && (
                <p id="duck-code-error" className="field__error">
                  <Icon name="alert" size={16} />
                  {error}
                </p>
              )}
              <ul className="farm-panel__roles">
                {ROLE_ORDER.map((role) => (
                  <li key={role}>
                    <span aria-hidden="true">{DUCK_ROLES[role].emoji}</span>
                    <span>
                      <strong>{role === 'sec' ? 'Ciber y Forense' : DUCK_ROLES[role].label}</strong> · {DUCK_ROLES[role].action.toLowerCase()}
                    </span>
                  </li>
                ))}
              </ul>
            </form>
          )}
        </aside>
      </div>
    </div>
  );
}
