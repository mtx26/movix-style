import { ancreEcart, Code, Etiquettes, H, Phrases, Side, type Pour } from '../page/morceaux';

// Une différence gardée exprès. Sa raison tient en une phrase. Sans raison, c'est une erreur : incoherences.tsx.
type Ecart = { titre: string; pour: Pour[]; difference: string; pourquoi: string; regle: string; fichiers?: string };

export const ECARTS: [id: string, nom: string, liste: Ecart[]][] = [
  [
    'ecarts-site-teles',
    'Entre le site et les télés',
    [
      {
        titre: 'Fonctions absentes des télés',
        pour: ['Toutes les télés'],
        difference:
          'Télécharger, partager, publier une liste, proposer et voter dans les demandes, et la courbe des moments les plus vus.',
        pourquoi: 'Une télé a peu de place et pas de messagerie, et on y écrit mal. Le vote a un contrôle anti-robot. La courbe n’y est pas utile.',
        regle: 'Leur absence n’est pas un oubli. Les autres fonctions du site arrivent sur les télés : voir « À corriger ».',
      },
      {
        titre: 'Fin de vidéo',
        pour: ['Site', 'Toutes les télés'],
        difference:
          'L’écran « Tu regardes toujours ? » garde l’image de l’épisode, sans boîte.',
        pourquoi: 'C’est un choix du projet.',
        regle: '« Continuer » est choisi d’office sur cet écran.',
      },
      {
        titre: 'Choix en cours',
        pour: ['Toutes les télés'],
        difference: 'Dans les paramètres et les listes, le choix en cours a un fond gris, pas rouge.',
        pourquoi: 'L’élément visé par la télécommande est blanc : avec du rouge en plus, on le verrait moins bien.',
        regle: 'Blanc : où est la télécommande. Gris : ce qui est choisi. Un interrupteur allumé reste rouge.',
      },
      {
        titre: 'TV en direct',
        pour: ['Site', 'Toutes les télés'],
        difference:
          'Certaines chaînes s’ouvrent dans une page web. La télé les montre avec « Seulement sur le site », sans les lancer. L’avertissement et l’encart VIP restent sur le site.',
        pourquoi: 'L’appli de la télé ne sait pas lire ces pages.',
        regle: 'Dire avant d’appuyer qu’une chaîne ne se lance pas ici.',
      },
      {
        titre: 'WatchParty',
        pour: ['Site', 'Toutes les télés'],
        difference:
          'La télé a une seule page pour entrer dans un salon et un code QR pour inviter. Elle cherche sa propre source du même titre. Le site garde l’étape du pseudo, l’aide et le partage du lien.',
        pourquoi: 'Beaucoup de vidéos ne marchent que sur l’appareil qui les a demandées, et un lien se partage mal à la télécommande.',
        regle:
          'Mêmes règles de lecture. « Rejoindre » apparaît à partir d’une seconde d’écart après un saut ou une pause pour soi. Si la vidéo prend du retard seule, en mode Fluide, à partir de 5 secondes.',
      },
      {
        titre: 'Code parental',
        pour: ['Site', 'Toutes les télés'],
        difference: 'Quatre cases sur le site, un pavé à la télé. Sans compte, la limite existe seulement sur les télés.',
        pourquoi: 'La télécommande n’a pas toujours de chiffres, et les télés servent à toute la famille.',
        regle: 'Même limite et mêmes mots.',
      },
      {
        titre: 'Paramètres',
        pour: ['Site', 'Toutes les télés'],
        difference:
          'Le site a bien plus de réglages, avec une recherche. La télé peut demander « Qui regarde ? » à chaque lancement ; le site garde le dernier profil.',
        pourquoi: 'Une télécommande se prête mal aux longues listes, et une télé sert à toute la famille, un téléphone à une seule personne.',
        regle: 'La télé garde les réglages utiles, plus ceux de son menu de gauche. Un QR code ouvre le reste sur le téléphone.',
      },
    ],
  ],
  [
    'ecarts-site',
    'Sur le site',
    [
      {
        titre: 'Couleurs d’une marque ou d’un type',
        pour: ['Site'],
        difference:
          'Le doré du VIP et des dons, les boutons Google, Discord et Telegram, les types du calendrier et le bilan « Mon année ».',
        pourquoi: 'La couleur dit de quoi on parle.',
        regle: 'Jamais pour montrer un choix actif ou un bouton de Movix.',
      },
      {
        titre: 'Genres en couleur',
        pour: ['Site', 'iPhone'],
        difference:
          'Chaque genre a une tuile de couleur avec ses affiches, sur le site et dans l’appli iPhone native, en préparation. Ces couleurs ne veulent rien dire, mais un genre a la même partout.',
        pourquoi: 'On repère un genre sans lire.',
        regle: 'Seulement pour les tuiles de genre. Le nom est blanc et reste lisible sur la couleur.',
        fichiers: 'src/components/EmblaCarouselGenres.tsx, src/utils/genreTiles.ts, app-ios/MovixPhone/Search/SearchScreen.swift',
      },
      {
        titre: 'Boutons blancs du lecteur',
        pour: ['Site'],
        difference: '« Passer » et « Voir les détails » sont blancs.',
        pourquoi: 'Ils sont posés sur la vidéo et doivent rester lisibles sur toutes les images.',
        regle: 'Seulement sur la vidéo. Partout ailleurs, le bouton principal est rouge.',
      },
      {
        titre: 'Fenêtres sans croix',
        pour: ['Site'],
        difference: 'Choisir un nouveau pseudo et accepter l’envoi vers un téléviseur se font dans une fenêtre sans croix.',
        pourquoi: 'Il faut répondre pour continuer.',
        regle: 'Seulement quand la réponse est obligatoire.',
        fichiers: 'RequireUsernameChange.tsx, CastRelayDisclosure.tsx',
      },
      {
        titre: 'Anciennes fiches',
        pour: ['Site'],
        difference: 'L’ancien dessin des fiches, à choisir dans les Paramètres, garde ses propres boutons, onglets et couleurs.',
        pourquoi: 'Chacun peut garder l’ancien dessin, c’est un choix du projet.',
        regle: 'Ne pas y toucher. Un nouvel écran ne reprend rien de ce dessin.',
        fichiers: 'legacy/MovieDetailsLegacy.tsx, legacy/TVDetailsLegacy.tsx',
      },
      {
        titre: 'Décor de saison',
        pour: ['Site'],
        difference: 'Noël et Halloween changent le décor du site seulement.',
        pourquoi: 'C’est un décor de quelques jours.',
        regle: 'Le décor passe au-dessus des règles, le temps de la fête.',
      },
    ],
  ],
  [
    'ecarts-android-tv',
    'Sur Android TV',
    [
      {
        titre: 'Image de fond d’une personne',
        pour: ['Android TV'],
        difference: 'Sur un appareil Android TV à peu de mémoire, la page d’une personne n’a pas d’image de fond.',
        pourquoi: 'Avec cette image, défiler devient moins fluide : essai fait sur un émulateur, pas sur une vraie télé.',
        regle: 'Seulement là où la mémoire manque.',
      },
      {
        titre: 'Son 5.1',
        pour: ['Android TV'],
        difference: 'Le son Dolby Digital 5.1 est proposé seulement sur Android TV.',
        pourquoi: 'Certaines télés Android ne donnent que de la stéréo à une barre de son sans ce réglage.',
        regle: 'Ne pas l’afficher là où il n’existe pas.',
      },
    ],
  ],
  [
    'ecarts-apple-tv',
    'Sur l’Apple TV',
    [
      {
        titre: 'Lecteur d’Apple',
        pour: ['Apple TV'],
        difference: 'C’est le lecteur d’Apple : barre de lecture, menus et boutons ont son dessin.',
        pourquoi: 'Il apporte les gestes de la télécommande, la vitesse et le choix du son.',
        regle: 'Garder celui d’Apple. Ce que Movix ajoute par-dessus, comme la carte de l’épisode suivant ou les messages, suit nos règles.',
        fichiers: 'app-tvos/MovixTV/UI/Player/PlayerScreen.swift, PlayerMenus.swift, UI/Live/LivePlayerScreen.swift',
      },
      {
        titre: 'Menu de gauche',
        pour: ['Apple TV'],
        difference: 'Après OK, la sélection reste dans le menu.',
        pourquoi: 'Le système d’Apple gère lui-même le passage du menu à la page.',
        regle: 'Aller à droite entre dans la page.',
        fichiers: 'app-tvos/MovixTV/App/RootView.swift',
      },
      {
        titre: 'Recherche et clavier',
        pour: ['Apple TV'],
        difference: 'Le clavier et le champ de recherche sont ceux d’Apple.',
        pourquoi: 'On peut dicter, ou écrire depuis un iPhone.',
        regle: 'Garder ceux d’Apple, seulement pour la recherche. Les résultats et le reste de la page suivent nos règles.',
        fichiers: 'app-tvos/MovixTV/UI/Search/SystemSearch.swift',
      },
      {
        titre: 'Fenêtres du menu du salon',
        pour: ['Apple TV'],
        difference: 'Dans une WatchParty, écrire un message et « Retirer Paul du salon ? » s’ouvrent dans la fenêtre d’Apple.',
        pourquoi: 'Elles viennent du menu du lecteur d’Apple, par-dessus la vidéo qui continue.',
        regle:
          'Seulement pour ces deux fenêtres. La sélection commence sur « Annuler » avant de retirer quelqu’un. Toute autre question utilise la boîte de Movix.',
        fichiers: 'app-tvos/MovixTV/UI/Party/PartyMenu.swift',
      },
      {
        titre: 'Appui long sur une carte',
        pour: ['Apple TV'],
        difference: 'Le menu qui s’ouvre est celui du système.',
        pourquoi: 'C’est le menu habituel de toutes les applis de l’Apple TV.',
        regle: 'Garder celui d’Apple.',
        fichiers: 'app-tvos/MovixTV/UI/Components/CardMenu.swift',
      },
      {
        titre: 'Icônes',
        pour: ['Apple TV', 'iPhone'],
        difference: 'Les icônes sont celles du système, dessinées par Apple. L’appli iPhone native est en préparation.',
        pourquoi: 'Ce sont celles que l’on voit partout sur ces appareils.',
        regle: 'Même sens et même place que sur les autres appareils, avec le dessin d’Apple.',
      },
      {
        titre: 'Système de l’Apple TV',
        pour: ['Apple TV'],
        difference: 'La rangée Movix sur l’écran d’accueil et l’écran de veille.',
        pourquoi: 'Le système d’Apple s’en occupe.',
        regle: 'Les autres télés font sans, ou le font seules.',
      },
    ],
  ],
  [
    'ecarts-iphone',
    'Sur iPhone et l’appli mobile',
    [
      {
        titre: 'Questions et composants d’Apple',
        pour: ['iPhone'],
        difference:
          'Dans l’appli iPhone native, en préparation, une question comme « Supprimer cette liste ? » s’ouvre dans la fenêtre d’Apple, au centre de l’écran, pas dans celle de Movix.',
        pourquoi: 'C’est celle des autres applis, et elle suit les réglages d’accessibilité de l’iPhone.',
        regle: 'L’appli prend un composant d’Apple quand il apporte quelque chose. Le reste suit nos règles.',
        fichiers: 'app-ios/MovixPhone/Library/LibraryScreen.swift, Account/ProfileScreen.swift',
      },
      {
        titre: 'Chaînes en lignes',
        pour: ['iPhone'],
        difference: 'Dans l’appli iPhone native, en préparation, la TV en direct montre une ligne par chaîne au lieu des cartes 16:9.',
        pourquoi: 'Le nom entier et le genre se lisent, et l’étoile est plus loin du bouton de lecture.',
        regle: 'Seulement dans cette appli. Ailleurs, la carte 16:9. L’étoile garde ses couleurs.',
        fichiers: 'app-ios/MovixPhone/Live/LiveScreen.swift',
      },
      {
        titre: 'Barre du bas',
        pour: ['iPhone'],
        difference:
          'Dans l’appli iPhone native, en préparation, la barre du bas est celle d’Apple. L’onglet choisi est rouge sur une pastille grise, pas en rouge plein.',
        pourquoi: 'L’appli doit bien s’intégrer à l’iPhone.',
        regle: 'Seulement pour cette barre. Le rouge est celui de Movix.',
        fichiers: 'app-ios/MovixPhone/App/RootScreen.swift',
      },
      {
        titre: 'Choix court',
        pour: ['iPhone'],
        difference:
          'Dans l’appli iPhone native, en préparation, un choix court où une seule réponse est possible, comme « Films / Séries / Animés » ou « Agenda / Mois », prend le sélecteur d’Apple au lieu des boutons rouges.',
        pourquoi: 'L’appli doit bien s’intégrer à l’iPhone.',
        regle: 'Seulement pour ces choix courts. Ailleurs, le choix actif reste en rouge plein.',
        fichiers: 'app-ios/MovixPhone/Explore/ExploreScreen.swift, DiscoveryScreens.swift',
      },
      {
        titre: 'Listes de réglages',
        pour: ['iPhone'],
        difference: 'Dans l’appli iPhone native, en préparation, les Paramètres et les Filtres sont des listes groupées d’Apple.',
        pourquoi: 'L’appli doit bien s’intégrer à l’iPhone.',
        regle: 'Mêmes réglages et mêmes mots que sur le site.',
        fichiers: 'app-ios/MovixPhone/Settings/SettingsScreen.swift',
      },
      {
        titre: 'Appli mobile',
        pour: ['Appli mobile'],
        difference: 'L’appli montre le site. Elle ajoute ses propres réglages de navigateur et sa mise à jour.',
        pourquoi: 'Une page web ne peut pas régler ni mettre à jour l’appli.',
        regle: 'Tout le reste est le site. L’appli iPhone native, en préparation, a ses propres écrans.',
      },
    ],
  ],
];

export const EcartsVoulus = ({ id, nom, liste }: { id: string; nom: string; liste: Ecart[] }) => (
  <>
    <H id={id} t={nom} />
    <ul className="mt-2 divide-y divide-white/10">
      {liste.map((e) => (
        <li key={e.titre} id={ancreEcart(e.titre)} data-fiche className="scroll-mt-32 py-8 lg:scroll-mt-16">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
            <h3 className="text-lg font-semibold">{e.titre}</h3>
            <Etiquettes pour={e.pour} />
          </div>
          <div className="mt-3 max-w-2xl">
            <Phrases>{e.difference}</Phrases>
          </div>
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            <Side n="Pourquoi">{e.pourquoi}</Side>
            <Side n="La règle">{e.regle}</Side>
          </div>
          {e.fichiers && <Code p={e.fichiers} />}
        </li>
      ))}
    </ul>
  </>
);

/** Les écarts d'un appareil, en liens : ils ne sont écrits que dans leur page. */
export const EcartsDe = ({ id, qui }: { id: string; qui: Pour[] }) => (
  <>
    <H id={id} t="Ses écarts voulus">
      Chacun a sa raison, dans « Écarts voulus ».
    </H>
    <ul className="mt-5 flex flex-wrap gap-2">
      {ECARTS.flatMap(([, , liste]) => liste)
        .filter((e) => e.pour.some((p) => qui.includes(p)))
        .map((e) => (
          <li key={e.titre}>
            <a
              href={`#${ancreEcart(e.titre)}`}
              className="block rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
            >
              {e.titre}
            </a>
          </li>
        ))}
    </ul>
  </>
);
