// Doublure : donne l'affiche inventée (contenu/films.ts) au lieu d'une adresse TMDB.
export type ImageQuality = string;
import { POSTERS, index } from '../../contenu/films';

export const getTmdbImageProps = (source?: string | null, options?: { fallback?: string; [option: string]: unknown }) => {
  const i = index(source);
  return { src: i < 0 ? (source ?? options?.fallback ?? '') : POSTERS[i] };
};
export const withTmdbImageSize = (url: string, ..._: unknown[]) => url;
