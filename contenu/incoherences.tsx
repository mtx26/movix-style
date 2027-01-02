import React from 'react';
import { Star } from 'lucide-react';
import { H, Code, Etiquettes, Phrases, Side, type Pour } from '../page/morceaux';

// La page décrit Movix comme si les PR ouvertes et prêtes du dépôt officiel étaient fusionnées : une ligne qu'elles corrigent est retirée.
// prepare: true : la correction est écrite, mais pas encore proposée au dépôt officiel.
// Un écart gardé exprès n'est pas ici : il va dans ecarts-voulus.tsx, avec sa raison.
// Les couleurs d'aujourd'hui sont écrites en dur : les composants de cette page sont déjà corrigés.
type Incoherence = {
  titre: string;
  pour: Pour[];
  texte: string;
  aujourdhui?: React.ReactNode;
  but: React.ReactNode;
  fichiers?: string;
  prepare?: boolean;
};
export const INCOHERENCES: [string, string, Incoherence[]][] = [
  [
    'site',
    'Site',
    [
      {
        titre: 'Couleurs en trop',
        pour: ['Site'],
        prepare: true,
        texte: 'L’icône de VLC est orange. Sur France TV, chaque chaîne et chaque âge a sa couleur. Dans « Mon année », l’année choisie est en bleu clair. Dans CinéGraph, l’étiquette du type change de couleur.',
        but: 'Icône blanche, étiquettes grises, année choisie en rouge plein.',
      },
      {
        titre: 'Étoile de la note Movix',
        pour: ['Site'],
        prepare: true,
        texte: 'Sur une fiche, l’étoile de la note Movix est rouge. Celle de TMDB est jaune, et les télés passent les deux en jaune.',
        aujourdhui: <Star className="h-5 w-5 text-red-400" fill="currentColor" />,
        but: <Star className="h-5 w-5 text-yellow-400" fill="currentColor" />,
        fichiers: 'src/pages/MovieDetails.tsx, TVDetails.tsx',
      },
      {
        titre: 'Genres du bandeau',
        pour: ['Site'],
        prepare: true,
        texte: 'Pour un film, le bandeau de l’accueil montre deux genres. Sa fiche et les télés en montrent trois.',
        but: 'Trois pour un film, deux pour une série, partout.',
      },
      {
        titre: 'Cloche d’une alerte',
        pour: ['Site', 'Toutes les télés'],
        prepare: true,
        texte: 'Une alerte posée change la cloche sur le site et l’Apple TV, pas sur LG ni Android TV, où elle reste vide. Dans la barre du haut du site, un film n’a pas de cloche.',
        but: 'Une cloche pleine et blanche sur les trois télés. Elle reste rouge sur le site, et vient aussi dans la barre du haut d’un film.',
      },
      {
        titre: 'Boutons blancs avant la vidéo',
        pour: ['Site'],
        prepare: true,
        texte: 'Pendant le chargement, « Lancer maintenant » est blanc. Sur l’écran d’un titre pas encore sorti, le bouton principal aussi.',
        but: 'Rouge plein, comme tout bouton principal : la vidéo n’est pas encore là.',
        fichiers: 'src/components/watch/loading/WatchLoadingScreen.tsx, WatchNotFoundScreen.tsx',
      },
      {
        titre: 'Liens des guides d’installation',
        pour: ['Site'],
        texte: 'Dans les guides LG et Apple TV, les liens vers l’extérieur sont en indigo.',
        but: 'Rouges, comme les autres liens des guides.',
        fichiers: 'src/components/TutoExternalLink.tsx',
      },
      {
        titre: 'Coins des choix de Greenlight',
        pour: ['Site'],
        texte: 'Dans une nouvelle demande, les cartes à choisir ont des coins de 24 px.',
        but: '12 px, comme les autres cartes.',
        fichiers: 'src/pages/Greenlight/WishboardNewRequest.tsx',
      },
      {
        titre: 'Ancienne page des listes',
        pour: ['Site'],
        texte: 'Aucun autre fichier ne l’utilise, et elle a un bouton vert.',
        but: 'La retirer, après vérification.',
        fichiers: 'src/components/CustomLists.tsx',
      },
      {
        titre: 'Fond des messages d’un salon',
        pour: ['Site'],
        prepare: true,
        texte: 'Noir à 80 % sur le site, à 85 % à la télé.',
        but: '85 % partout.',
      },
    ],
  ],
  [
    'applis',
    'Applis',
    [
      {
        titre: 'Reflets de l’extension',
        pour: ['Extension'],
        texte: 'Un dégradé rouge tourne autour du logo, et les points d’état ont une lueur.',
        but: 'Ni dégradé, ni lueur.',
        fichiers: 'extension/Chrome/popup.html, extension/Firefox/popup.html',
      },
      {
        titre: 'Couleur au choix',
        pour: ['Toutes les télés'],
        prepare: true,
        texte: 'La télé laisse choisir une autre couleur que le rouge, dans « Apparence ».',
        but: 'Un seul rouge partout. Le réglage disparaît, et l’onglet « Apparence » de la télé avec lui.',
      },
      {
        titre: 'Fonctions à ajouter aux télés',
        pour: ['Toutes les télés'],
        texte: 'Il manque les commentaires, la liste des alertes, les pages 4K, Suggestions et France TV, le quiz de « Mon année », le tri du Top 10 par heures ou par vues et les réglages avancés du lecteur.',
        but: 'Les ajouter, maquette d’abord. Les commentaires se lisent seulement. France TV vient après un essai de lecture.',
      },
      {
        titre: 'Fin d’un film',
        pour: ['Site', 'Toutes les télés'],
        prepare: true,
        texte: 'À la fin d’un film, la télé ferme le lecteur. Le site propose un seul film.',
        but: '« Tu pourrais aimer » partout, avec trois films au choix. La suite d’une saga passe avant. Rien ne démarre tout seul.',
      },
      {
        titre: 'Chaînes impossibles à lire',
        pour: ['Toutes les télés'],
        prepare: true,
        texte: 'La télé cache les chaînes qui s’ouvrent dans une page web.',
        but: 'Les montrer en dernier, grisées, avec « Seulement sur le site ». OK ne lance rien.',
      },
      {
        titre: 'Noirs, blancs, notes et coins',
        pour: ['Toutes les télés'],
        prepare: true,
        texte: 'Le fond est #0a0a0a, les panneaux #151515 et le texte #f4f4f0. La note d’un film est blanche. Les cartes ont des coins de 14 px.',
        but: 'Comme le site : noir pur, #1f1f1f, blanc pur, note jaune et 12 px. À essayer sur une vraie télé : sur le noir pur, un logo à fond noir n’a plus de bord visible.',
      },
      {
        titre: 'Genres et demandes de l’appli',
        pour: ['iPhone'],
        texte: 'Un genre n’a pas la même couleur que sur le site. Commenter et demander un titre ouvrent le site.',
        but: 'Les couleurs du site, et tout dans l’appli.',
      },
      {
        titre: 'Infos du bandeau',
        pour: ['Toutes les télés'],
        prepare: true,
        texte: 'Le bandeau de l’accueil ne suit pas l’ordre de la fiche.',
        but: 'Le même ordre : année, note, durée ou saisons, genres. Seul l’âge manque.',
      },
      {
        titre: 'Mesures de la télé',
        pour: ['Toutes les télés'],
        prepare: true,
        texte: 'Un message plein écran commence à 280 px de la gauche ou à 168 px. Le fond noir sur la vidéo, les coins des fenêtres, l’agrandissement de l’élément choisi et l’appui changent d’un endroit à l’autre.',
        but: 'Une valeur chacun : 168 px, fond noir à 85 %, coins de 28 px, 6 % de plus, appui à 95 % (97 % pour une ligne de réglage).',
      },
      {
        titre: 'DNS chiffré',
        pour: ['Apple TV'],
        prepare: true,
        texte: 'Un réglage permet de le couper. Sur Android TV et LG, il est automatique.',
        but: 'Automatique partout, sans réglage.',
      },
    ],
  ],
];
export const Groupe = ({ id, nom, liste }: { id: string; nom: string; liste: Incoherence[] }) => (
  <>
    <H id={id} t={nom} />
    <ul className="mt-2 divide-y divide-white/10">
      {liste.map((g) => (
        <li key={g.titre} data-fiche className="py-8">
          <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <h3 className="text-lg font-semibold">{g.titre}</h3>
            <Etiquettes pour={g.pour} />
            <span
              className={`ml-auto rounded-full px-3 py-1 text-xs font-medium ${g.prepare ? 'bg-yellow-500/15 text-yellow-300' : 'bg-white/10 text-white/80'}`}
            >
              {g.prepare ? 'En préparation' : 'À corriger'}
            </span>
          </div>
          <div className="mt-2 max-w-2xl">
            <Phrases>{g.texte}</Phrases>
          </div>
          <div className={`mt-4 grid gap-4 ${g.aujourdhui ? 'md:grid-cols-2' : ''}`}>
            {g.aujourdhui && <Side n="Aujourd’hui">{g.aujourdhui}</Side>}
            <Side n="Le but">{g.but}</Side>
          </div>
          {g.fichiers && (
            <Code p={g.fichiers} />
          )}
        </li>
      ))}
    </ul>
  </>
);
