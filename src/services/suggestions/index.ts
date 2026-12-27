import { createHttpAdapter } from './httpAdapter';
import { localDevAdapter } from './localDevAdapter';
import type { SuggestionsAdapter } from './types';

/**
 * Punto único de selección del destino de las sugerencias.
 * - Con `VITE_SUGGESTIONS_API_URL` definida → se envían al backend (HTTP POST).
 * - Sin ella → modo local de desarrollo (localStorage), indicado en la interfaz.
 *
 * Para Supabase/Firebase con su SDK: crea p. ej. `supabaseAdapter.ts` que implemente
 * `SuggestionsAdapter` y devuélvelo aquí.
 */
const apiUrl = import.meta.env.VITE_SUGGESTIONS_API_URL?.trim();

export const suggestionsService: SuggestionsAdapter = apiUrl ? createHttpAdapter(apiUrl) : localDevAdapter;

export type { SuggestionPayload, SuggestionStorage, SuggestionsAdapter } from './types';
