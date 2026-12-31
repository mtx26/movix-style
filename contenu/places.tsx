import { H, Path } from '../page/morceaux';

// Relevé dans le code des applis, pas inventé. Télé : pour un écran de 1920 × 1080 ; sur Android TV, la moitié en dp.
type Section = { id: string; nom: string; fichiers?: string; lignes: [string, string][] };
const PLACES: Section[] = [
  {
    id: 'place-site',
    nom: 'Site et téléphone',
    fichiers: 'src/components/details/layout.ts, ui/reusable-modal.tsx, EmblaCarousel.tsx, src/App.tsx',
    lignes: [
      ['Page', 'Centrée, 1920 px au plus. Tout le contenu part de la même marge de gauche.'],
      ['Marge des fiches', '12 px au téléphone, puis 24, 48 et 80 px sur grand écran.'],
      ['Marge des rangées de l’accueil', '20 px au téléphone, 40 px à partir de 768 px. Le titre est aligné sur la première carte.'],
      ['Rangée au téléphone', 'Les cartes continuent jusqu’au bord droit de l’écran, pour montrer qu’il y en a d’autres.'],
      ['Fenêtre', 'Au centre. Titre à gauche, croix en haut à droite, 24 px autour du contenu.'],
      ['Boutons d’une question', 'En bas à droite, 8 px entre eux. L’action est la dernière, « Annuler » juste avant.'],
      ['Notification', 'En bas à droite.'],
      ['Message plein écran', 'Au centre, avec une icône : un cadenas pour « Contenu restreint ». À gauche à la télé.'],
      ['Message d’un salon WatchParty', 'Sur la vidéo, en haut au centre, avec ses boutons dedans. Fond noir à 80 %. À la télé, en haut à gauche et sans bouton.'],
      ['Paramètres', 'Menu à gauche, contenu à droite. Au téléphone, le menu passe en bas.'],
      ['Recherche, Top 10', 'Titre et champ au centre.'],
    ],
  },
  {
    id: 'place-tele',
    nom: 'Télé',
    fichiers: 'app-webos/src/app/ui/style.css, app-tv/…/ui/home/BrowseScreen.kt, PosterGrid.kt, ui/components/HoldMenu.kt',
    lignes: [
      ['Marges', '168 px à gauche, 96 px à droite. Titres, rangées et boutons partent tous de la marge de gauche.'],
      ['Menu', 'Collé à gauche, 120 px. Ouvert, il passe par-dessus la page et ne la déplace pas. OK entre dans la page choisie. Ses lignes sont alors en blanc cassé ; fermé, elles sont en gris #6b6b6b, sauf la page en cours.'],
      ['Titre de page', 'À gauche, à 80 px du haut. 28 px avant ce qui suit, 44 px entre des onglets et le contenu. Trop long, il finit par « … » sans changer de taille.'],
      ['Rangées de l’accueil', 'Sous le bandeau, à partir de 504 px du haut. 36 px entre les cartes, 36 px entre le titre et ses cartes, 44 px entre deux rangées.'],
      [
        'Grille d’affiches',
        '7 affiches par ligne, 44 px entre elles. 56 px entre les lignes ; 44 px quand le nom est écrit sous l’affiche.',
      ],
      [
        'Fiche',
        'Texte sur 920 px, trois lignes de résumé au plus. 52 px au-dessus d’un titre de rangée. En attendant la suite, le titre, l’image et le résumé de la carte sont déjà là.',
      ],
      ['Infos sous le titre', 'Dans cet ordre : année, âge, note, saisons, épisodes sortis, genres, statut.'],
      ['Image de fond', 'En haut à droite, 1280 × 800, fondue vers le noir du côté du texte. Le bandeau l’a sur toute la largeur et 780 px de haut, pour la bande-annonce. « Au hasard » la garde sur tout l’écran.'],
      [
        'Paramètres',
        'Onglets à gauche, 360 px. Contenu à 600 px du bord de l’écran, sur 1000 px. Sous le titre : 8 px, une phrase, puis 24 px. Le titre est le nom de l’onglet.',
      ],
      [
        'Ordre des paramètres',
        'Compte, Mode enfant, Apparence, Sous-titres, Accueil, Menu de gauche, Lecture, Clé VIP, Clé TMDB, Langue, Mise à jour, À propos. Un onglet absent d’une télé est sauté.',
      ],
      ['Réglages avec une clé', '« OK pour modifier » dans le champ. Pour la clé TMDB : « Revenir à la clé de Movix ». « Rétablir les préférences » pose d’abord la question.'],
      ['Mise à jour', 'La version installée, « Rechercher une mise à jour », et « Voir la nouvelle version » quand il y en a une. Une vérification par jour au plus. En préparation sur LG.'],
      ['Pas encore sorti', '« Pas sorti · 15 déc. 2027 » à la fin des infos de la fiche. « Regarder » pose d’abord la question « Film à venir », avec la date ; « Annuler » est choisi d’office. En préparation sur Android TV et LG.'],
      ['Choix de la source', 'La qualité est écrite quand elle est connue.'],
      ['Décalage des sous-titres', 'Par pas de 0,5 s ou 3 s, avec « Réinitialiser ».'],
      ['CinéGraph', 'Une étiquette dit le type au centre : « Film », « Série » ou « Artiste ». Sa couleur change avec le type sur le site seulement.'],
      ['Affiche absente', 'Le titre au centre de la carte, en demi-gras de 24 px, sur 5 lignes au plus.'],
      [
        'Message plein écran',
        '« Contenu restreint », erreur, réseau, page vide : toujours à gauche, jamais au centre. À 280 px de la gauche et 300 px du haut, le bouton sous le texte. S’il y a un titre ou des filtres, la phrase se place dessous, à 168 px de la gauche. À corriger sur l’Apple TV.',
      ],
      ['Question', 'Dans une boîte au centre, 1040 px, boutons sous le texte. Derrière, la page est assombrie à 80 %.'],
      [
        'Menu d’appui long',
        'Au centre, 800 px : l’image et le nom, puis des lignes de 80 px avec leur icône à gauche. Même fond assombri. Sur l’Apple TV, celui du système.',
      ],
      [
        'Code du profil',
        'Une page entière, tout au centre : titre, quatre points, puis le pavé. Effacer est à droite du 0. Le code part au quatrième chiffre.',
      ],
      ['Chargement, « Qui regarde ? »', 'Au centre de l’écran.'],
      [
        'Sélection à l’ouverture',
        'Une page à onglets s’ouvre sur son onglet choisi, comme Top 10 et le calendrier. Les autres, sur leur première carte. Sans carte en haut, le bouton principal : « Relancer » pour « Au hasard ». WatchParty s’ouvre sur le code.',
      ],
      [
        'Message court',
        'En haut au centre, 8 secondes, sans bouton : il ne prend pas la télécommande.',
      ],
      [
        'Message du lecteur',
        'En haut à gauche, dans la même colonne que les messages du salon, quelques secondes, sans arrêter la vidéo. Sur le site aussi, sous « Retour » et le titre.',
      ],
      [
        'Épisode suivant',
        'Sa carte reste visible quand les commandes s’ouvrent. Contour blanc quand elle est choisie.',
      ],
      ['Panne sous un titre', 'La phrase juste sous le titre ou les onglets, puis « Réessayer », choisi d’office. Les onglets, la liste choisie et la recherche restent. Dans le direct : « Chaînes injoignables ».'],
      ['Mon année', 'La page s’ouvre sur le choix de l’année.'],
      [
        'Bouton pressé',
        'Il se réduit à 93 %. Sur le site, à 95 %.',
      ],
      [
        'Chaîne en direct',
        'Carte de 296 × 166 px, coins de 14 px, 44 px entre les cartes. Le logo est entier, sur fond sombre.',
      ],
    ],
  },
];

export const Sections = ({ liste }: { liste: Section[] }) => (
  <>
    {liste.map(({ id, nom, fichiers, lignes }) => (
      <section key={id} id={id} className="mt-10 scroll-mt-32 lg:scroll-mt-16">
        <h3 className="text-lg font-semibold">{nom}</h3>
        <dl className="mt-2 divide-y divide-white/10">
          {lignes.map(([quoi, ou]) => (
            <div key={quoi} className="grid gap-1 py-4 md:grid-cols-[240px_minmax(0,1fr)] md:gap-8">
              <dt className="text-[15px] font-medium">{quoi}</dt>
              <dd className="text-[15px] leading-relaxed text-white/70">{ou}</dd>
            </div>
          ))}
        </dl>
        {fichiers && (
          <p className="mt-3">
            <Path p={fichiers} />
          </p>
        )}
      </section>
    ))}
  </>
);
export const Places = () => (
  <>
    <H id="places" t="Places">
      Où mettre chaque chose. Un nouvel écran suit ces places. S’il en faut une autre, elle s’ajoute ici d’abord, pour tous les écrans.
      Les mesures des télés viennent de changements en préparation : la version en ligne peut encore en être à côté.
    </H>
    <Sections liste={PLACES} />
  </>
);
