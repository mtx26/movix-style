// Doublure : la couleur vient de l'affiche inventée (contenu/films.ts), sans analyser d'image.
import { useMemo } from 'react';
import { createMediaPalette } from '@/utils/mediaColors';
import { FILMS, index } from '../../contenu/films';

export const useMediaColor = (_type: string, image?: string | null) =>
  useMemo(() => {
    const i = index(image);
    return i < 0 ? null : createMediaPalette(FILMS[i].c);
  }, [image]);
