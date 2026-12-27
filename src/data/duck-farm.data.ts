import type { Duck, DuckRole } from '../types';

/** Capacidad máxima de la granja. Si hay más patitos en la lista, solo se muestran los primeros 20. */
export const DUCK_FARM_LIMIT = 20;

/** Textos de cada rol: nombre, acción especial y mensajes que muestra el patito. */
export const DUCK_ROLES: Record<DuckRole, { label: string; emoji: string; action: string; doing: string; done: string }> = {
  dev: { label: 'DEV', emoji: '💻', action: 'Programar', doing: 'Programando…', done: '¡Deploy! 🚀' },
  qa: { label: 'QA', emoji: '🔍', action: 'Buscar bugs', doing: 'Buscando bugs…', done: '¡Bug encontrado! 🐞' },
  sec: {
    label: 'Ciberseguridad y Forense',
    emoji: '🛡️',
    action: 'Analizar huellas',
    doing: 'Analizando huellas…',
    done: '¡Sistema seguro! 🔒',
  },
};

/**
 * Granja de patitos: cada patito representa una especialidad del evento.
 *
 * ⚠️ NOMBRES FICTICIOS, SIEMPRE. No pongas aquí nombres, correos ni datos de inscritos reales:
 * este archivo es público.
 *
 * Nota: los códigos viven en el código del navegador, así que no son secretos.
 * Sirven para la diversión, no como seguridad. Además, cada visitante mueve su
 * patito solo en su propia pantalla: no hay estado compartido sin backend.
 *
 * Código: PATO-NN, en el orden de la lista. Al agregar patitos, sigue la numeración.
 *
 * Roles: 'dev' | 'qa' | 'sec' (Ciberseguridad y Forense).
 */
export const duckFarm: { ducks: Duck[] } = {
  ducks: [
    { id: 'd01', name: 'Patolomeo', code: 'PATO-01', role: 'sec' },
    { id: 'd02', name: 'Quackson', code: 'PATO-02', role: 'dev' },
    { id: 'd03', name: 'Plumita', code: 'PATO-03', role: 'dev' },
    { id: 'd04', name: 'Cuacarena', code: 'PATO-04', role: 'dev' },
    { id: 'd05', name: 'Patricuac', code: 'PATO-05', role: 'sec' },
    { id: 'd06', name: 'Donpato', code: 'PATO-06', role: 'sec' },
    { id: 'd07', name: 'Picoteo', code: 'PATO-07', role: 'sec' },
    { id: 'd08', name: 'Patosaurio', code: 'PATO-08', role: 'sec' },
    { id: 'd09', name: 'Lupita Cuac', code: 'PATO-09', role: 'qa' },
    { id: 'd10', name: 'Alita', code: 'PATO-10', role: 'sec' },
    { id: 'd11', name: 'Bitpato', code: 'PATO-11', role: 'dev' },
    { id: 'd12', name: 'Bugsy', code: 'PATO-12', role: 'qa' },
    { id: 'd13', name: 'Patonela', code: 'PATO-13', role: 'sec' },
    { id: 'd14', name: 'Kernel', code: 'PATO-14', role: 'dev' },
    { id: 'd15', name: 'Patoscript', code: 'PATO-15', role: 'dev' },
    { id: 'd16', name: 'Firewally', code: 'PATO-16', role: 'sec' },
    { id: 'd17', name: 'Pixelina', code: 'PATO-17', role: 'dev' },
  ],
};
