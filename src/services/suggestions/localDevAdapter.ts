import type { SuggestionPayload, SuggestionsAdapter } from './types';

/**
 * ⚠️ SOLO PARA DESARROLLO.
 * Guarda las sugerencias en el localStorage del navegador de quien las envía.
 * Nadie más puede verlas: no es un envío real a un servidor.
 * Se usa automáticamente cuando no hay `VITE_SUGGESTIONS_API_URL` configurada.
 *
 * Para revisarlas en el navegador (consola de DevTools):
 *   JSON.parse(localStorage.getItem('patobrownies:suggestions:dev'))
 */
export const LOCAL_STORAGE_KEY = 'patobrownies:suggestions:dev';

export const localDevAdapter: SuggestionsAdapter = {
  storage: 'local',
  async submit(payload: SuggestionPayload) {
    let current: SuggestionPayload[] = [];
    try {
      current = JSON.parse(localStorage.getItem(LOCAL_STORAGE_KEY) ?? '[]');
      if (!Array.isArray(current)) current = [];
    } catch {
      current = [];
    }
    try {
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify([...current, payload]));
    } catch {
      throw new Error('No se pudo guardar la sugerencia en este navegador.');
    }
  },
};
