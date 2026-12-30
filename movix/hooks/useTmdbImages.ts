// Doublure : pas d'accès réseau sur cette page.
export const useTmdbImages = (..._: unknown[]): { logoUrl: string | null; posterUrl: string | null } => ({ logoUrl: null, posterUrl: null });
export const useTmdbLogo = (..._: unknown[]): string | null => null;
