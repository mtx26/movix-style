import EmblaCarousel from '@/components/EmblaCarousel';
import { H, Pic } from '../../page/morceaux';

export const Pages = () => (
  <>
    <H id="pages" t="Pages">
      Captures du site actuel, avant correction, lancé en local avec un catalogue inventé. Code du 28 décembre 2026, hors thème de Noël.
    </H>
    <div className="mt-8 grid gap-x-6 gap-y-10 md:grid-cols-2">
      <Pic n="pc-films" alt="Films : barre du haut, bandeau, genres (Header.tsx, HeroSlider.tsx)" />
      <Pic n="pc-survol" alt="Accueil : carte survolée et classement (EmblaCarousel.tsx)" />
      <Pic n="pc-fiche" alt="Fiche d’un film (components/details/)" />
      <Pic n="pc-recherche" alt="Recherche (pages/Search.tsx, SearchCard.tsx)" />
    </div>
    <div className="mt-12 grid grid-cols-2 gap-6 md:grid-cols-4">
      <Pic tel n="tel-films" alt="Films, téléphone" />
      <Pic tel n="tel-menu" alt="Menu ouvert (header/liquidMenu.tsx)" />
      <Pic tel n="tel-fiche" alt="Fiche, téléphone" />
      <Pic tel n="tel-recherche" alt="Recherche, téléphone" />
    </div>
    <div className="mt-10 max-w-2xl space-y-2 text-sm leading-relaxed text-white/65">
      <p>Barre du haut : 64 px, fixe, dégradé noir. Lien actif : bg-white/10. Menu complet dès 1 024 px, bouton menu en dessous.</p>
      <p>
        Bandeau : 55 % de la hauteur, entre 340 et 620 px, arrondi 24 px (16 px sur téléphone), textes à gauche, repères en bas au centre.
      </p>
    </div>
  </>
);
