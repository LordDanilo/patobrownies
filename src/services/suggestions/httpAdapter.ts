import type { SuggestionPayload, SuggestionsAdapter } from './types';

/**
 * Envía la sugerencia como JSON (POST) a un endpoint propio.
 * Sirve para una API propia, una función serverless o un endpoint REST
 * (por ejemplo, una Edge Function de Supabase o una Cloud Function de Firebase).
 */
export function createHttpAdapter(endpoint: string): SuggestionsAdapter {
  return {
    storage: 'remote',
    async submit(payload: SuggestionPayload) {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      if (!response.ok) {
        throw new Error(`El servidor respondió con un error (${response.status}).`);
      }
    },
  };
}
