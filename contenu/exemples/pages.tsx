import { H, Pic, Regles } from '../../page/morceaux';

export const Pages = () => (
  <>
    <H id="pages" t="Pages">
      Captures du site avec les changements déjà proposés au projet officiel, version du 31 décembre 2026, sans compte et hors thème de Noël. Affiches et textes : TMDB (Movix n’est ni approuvé ni certifié par TMDB).
    </H>
    <Regles
      liste={[
        ['Barre du haut', '64 px, fixe, dégradé noir. Lien actif : rouge plein. Menu complet dès 1 024 px, bouton menu en dessous.'],
        ['Bandeau', '55 % de la hauteur, entre 340 et 620 px, arrondi 24 px (16 px sur téléphone), textes à gauche, repères en bas au centre.'],
      ]}
    />
    <div className="mt-8 grid gap-x-6 gap-y-10 md:grid-cols-2">
      <Pic n="pc-films" alt="Films : barre du haut, bandeau, genres (Header.tsx, HeroSlider.tsx)" />
      <Pic n="pc-survol" alt="Accueil : carte survolée (EmblaCarousel.tsx)" />
      <Pic n="pc-fiche" alt="Fiche d’un film (components/details/)" />
      <Pic n="pc-recherche" alt="Recherche : sagas trouvées, puis les titres (pages/Search.tsx)" />
    </div>
    <div className="mt-12 grid grid-cols-2 gap-6 md:grid-cols-4">
      <Pic tel n="tel-films" alt="Films, téléphone" />
      <Pic tel n="tel-menu" alt="Menu ouvert (header/liquidMenu.tsx)" />
      <Pic tel n="tel-fiche" alt="Fiche, téléphone" />
      <Pic tel n="tel-recherche" alt="Recherche, téléphone" />
    </div>
  </>
);
