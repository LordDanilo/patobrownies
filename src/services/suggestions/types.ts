/** Datos que envía el formulario del buzón de sugerencias. */
export interface SuggestionPayload {
  name: string | null;
  email: string | null;
  requestType: string;
  area: string;
  topic: string;
  comment: string | null;
  /** Fecha ISO de creación en el navegador. */
  createdAt: string;
  /** Origen de la sugerencia (útil si luego hay varios formularios). */
  source: 'patobrownies-landing';
}

/**
 * Dónde quedó guardada la sugerencia:
 * - 'remote': se envió a un backend real (API, Supabase, Firebase…).
 * - 'local':  modo de desarrollo, solo se guardó en este navegador.
 */
export type SuggestionStorage = 'remote' | 'local';

/**
 * Contrato que debe cumplir cualquier destino de las sugerencias.
 * Para conectar Supabase, Firebase o una API propia, crea un adaptador
 * que implemente esta interfaz y selecciónalo en `index.ts`.
 */
export interface SuggestionsAdapter {
  readonly storage: SuggestionStorage;
  submit(payload: SuggestionPayload): Promise<void>;
}
