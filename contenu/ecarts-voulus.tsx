import React from 'react';
import { X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ancreEcart, Code, Etiquettes, Groupe, H, Phrases, Regles, type Ligne, type Pour } from '../page/morceaux';

// Une différence gardée exprès : une phrase pour ce qui change, une pour la raison. Sans raison, c'est une erreur : incoherences.tsx.
// Images : même écran, même titre et même version des deux côtés, recadrées sur la différence. Données inventées.
/** `dessin` remplace l'image quand l'écran n'existe pas avec ce texte. */
type Vue = { qui: string; image: string; alt: string; legende: string; dessin?: React.ReactNode };
type Paire = { nom?: string; texte?: string; vues: [Vue, Vue] };
type Ecart = { titre: string; pour: Pour[]; difference: string; pourquoi: string; regle?: string; images?: Paire[]; manque?: string; fichiers?: string };

const fichiers = import.meta.glob('../images/ecarts/*.jpg', { eager: true, import: 'default' }) as Record<string, string>;
const v = (qui: string, image: string, alt: string, legende: string): Vue => ({ qui, image, alt, legende });

const QuestionMovix = () => (
  <div className="m-6 max-w-sm rounded-2xl border border-white/10 bg-gray-800 text-left">
    <div className="flex items-center justify-between gap-4 border-b border-white/10 px-6 py-5">
      <p className="text-xl font-bold">Se déconnecter de cet appareil ?</p>
      <X className="h-5 w-5 flex-none text-gray-400" aria-hidden="true" />
    </div>
    <div className="p-6">
      <p className="text-sm text-white/80">L’historique et les listes seront effacés de cet iPhone, pas de ton compte. La clé VIP est retirée de l’iPhone.</p>
      <div className="mt-6 flex flex-wrap justify-end gap-2">
        <Button variant="secondary" tabIndex={-1}>Annuler</Button>
        <Button variant="destructive" tabIndex={-1}>Se déconnecter</Button>
      </div>
    </div>
  </div>
);

/** `petites` : les différences qu'une image n'explique pas mieux. La dernière phrase donne la raison. */
export const ECARTS: [id: string, nom: string, liste: Ecart[], petites: Ligne[]][] = [
  [
    'ecarts-site-teles',
    'Entre le site et les télés',
    [
      {
        titre: 'La télé n’a pas tous les boutons du site',
        pour: ['Toutes les télés'],
        difference: 'Télécharger, partager, publier une liste et faire une demande restent sur le site. La courbe des moments les plus vus, la galerie d’images, la carte de la communauté, Débrideur et les tutos aussi.',
        pourquoi: 'Beaucoup demandent d’écrire, d’envoyer un lien ou de garder un fichier : une télécommande s’y prête mal.',
        regle: 'En préparation : les commentaires se lisent à la télé, sans pouvoir répondre.',
        images: [{ vues: [
          v('Site', 'fiche-site', 'Les boutons de la fiche de Dune sur le site', 'Regarde « Télécharger » et « Partager ».'),
          v('Télé', 'fiche-tele', 'Les boutons de la fiche de Dune sur une télé', 'Les deux n’y sont pas.'),
        ] }],
      },
      {
        titre: 'Le choix en cours est gris à la télé, rouge sur le site',
        pour: ['Toutes les télés'],
        difference: 'Dans un menu ou une liste, ce qui est déjà choisi a un fond gris à la télé.',
        pourquoi: 'Le blanc montre où est la télécommande. Avec du rouge en plus, on la chercherait.',
        regle: 'Blanc : où est la télécommande. Gris : ce qui est choisi. Un interrupteur allumé reste rouge.',
        images: [{ vues: [
          v('Site', 'choix-site', 'Le menu des Paramètres du site', '« Apparence » est ouvert : fond rouge.'),
          v('Télé', 'choix-tele', 'Le menu des Paramètres d’une télé', '« Mode enfant » est ouvert : fond gris.'),
        ] }],
      },
      {
        titre: 'Certaines chaînes ne se lancent pas à la télé',
        pour: ['Toutes les télés'],
        difference: 'La télé les montre grisées, avec « Seulement sur le site ». Elles ne vont pas dans les favoris.',
        pourquoi: 'Elles s’ouvrent dans une page web, que l’appli de la télé ne sait pas lire.',
        images: [{ vues: [
          v('Site', 'direct-site', 'Des chaînes de sport sur le site', 'Un clic lance la chaîne.'),
          v('Télé', 'direct-tele', 'Les mêmes chaînes de sport sur une télé', 'La même chaîne est grisée, et la raison est écrite dessous.'),
        ] }],
      },
      {
        titre: 'Rejoindre une WatchParty est plus court à la télé',
        pour: ['Toutes les télés', 'iPhone'],
        difference: 'La télé et l’iPhone ont une seule page, avec le code, le nom et les salons ouverts. Pour inviter, la télé montre un code QR au lieu d’un lien. Pour ouvrir un salon, elle a deux boutons, Fluide et Synchro : le reste se règle après.',
        pourquoi: 'Écrire et envoyer un lien est long avec une télécommande.',
        regle: 'Les règles de lecture sont les mêmes partout.',
        images: [{ vues: [
          v('Site', 'salon-site', 'La page du site pour rejoindre un salon', 'Une page pour un seul salon.'),
          v('Télé', 'salon-tele', 'La page WatchParty d’une télé', 'Le code, le nom et les salons ouverts ensemble.'),
        ] }],
      },
      {
        titre: 'Le code parental se tape sur un pavé à la télé',
        pour: ['Toutes les télés', 'iPhone'],
        difference: 'Le site montre quatre cases, la télé un pavé de chiffres. L’appli iPhone a les deux. La télé accepte aussi une limite d’âge sans compte. Un code oublié se change sur le site.',
        pourquoi: 'Une télécommande n’a pas toujours de chiffres, et toute la famille se sert de la télé.',
        images: [{ vues: [
          v('Site', 'code-site', 'La fenêtre du code parental sur le site', 'Quatre cases, avec le clavier.'),
          v('Télé', 'code-tele', 'L’écran du code parental sur une télé', 'Un pavé, avec les flèches.'),
        ] }],
      },
      {
        titre: 'La télé a moins de réglages',
        pour: ['Toutes les télés'],
        difference: 'Le site a plus de réglages et une recherche. La télé garde les plus utiles. Elle peut demander « Qui regarde ? » à chaque lancement, comme l’appli iPhone.',
        pourquoi: 'Une longue liste est pénible avec une télécommande.',
        regle: 'En préparation : un code QR ouvre les autres réglages sur le téléphone.',
        images: [{ vues: [
          v('Site', 'reglages-site', 'La page Paramètres du site', 'Une recherche en haut et beaucoup de réglages par page.'),
          v('Télé', 'reglages-tele', 'La page Paramètres d’une télé', 'Une liste courte, sans recherche.'),
        ] }],
      },
    ],
    [
      ['Filtres et tris', 'Dans « Filtrer », la télé garde genres, tri, année, note, plateforme et origine. « Au hasard » n’y a aucun filtre. Les listes partagées n’ont ni tri ni favoris, et les demandes ni filtre ni recherche. Une longue page de filtres est pénible à la télécommande.', { pour: ['Toutes les télés'] }],
      ['Explorer', 'La télé y montre aussi les plateformes, les genres et les origines. C’est plus rapide que de remplir des filtres.', { pour: ['Toutes les télés'] }],
      ['Bandeau de l’accueil', 'Sur la télé, il décrit l’affiche choisie et n’a pas de bouton. La télécommande est déjà sur l’affiche.', { pour: ['Toutes les télés'] }],
      ['« Reprendre »', 'Pour retirer un titre : un bouton « − » sur le site et l’iPhone, un appui long à la télé. Un petit bouton sur une carte est difficile à viser.', { pour: ['Toutes les télés'] }],
      ['Recherche', 'Sans rien taper, la télé affiche une phrase d’aide à côté du clavier. Android TV a une touche micro, l’Apple TV la dictée d’Apple.', { pour: ['Toutes les télés'] }],
      ['Fiche', 'La télé met les saisons et la suite en rangées, l’une sous l’autre, et écrit « Vu » dans les infos. L’anti-spoil est dans ses Paramètres. On parcourt une rangée avec les flèches, pas avec des onglets.', { pour: ['Toutes les télés'] }],
      ['Bande-annonce impossible à lire', 'La télé dit quelle touche ramène à la fiche, l’iPhone propose « Ouvrir dans YouTube ». Chacun dit ce qu’on peut faire sur son appareil.', { pour: ['Toutes les télés', 'iPhone'] }],
      ['Calendrier', 'La télé montre les 30 prochains jours, sans vue par mois. Une grille de mois se parcourt mal avec des flèches.', { pour: ['Toutes les télés'] }],
      ['« Mon année »', 'La télé n’a pas le récit animé : une devinette, une fois par année, puis les chiffres. Le récit sert surtout à partager des images.', { pour: ['Toutes les télés'] }],
      ['« À voir » et les listes', 'À la télé, c’est une page du menu, et chaque liste a son onglet. Sur le site, c’est dans Profil. La télé n’a pas de page Profil : le compte est dans ses Paramètres.', { pour: ['Toutes les télés'] }],
      ['Sports et rencontres en direct', 'La télé a une seule liste « Tous les sports », car ces chaînes ne s’y lancent pas. Sans clé VIP, les rencontres sont cachées.', { pour: ['Toutes les télés', 'iPhone'] }],
      ['Avancer et reculer', 'À la télé, un appui fait 10 s, puis 30 s et 60 s si on continue. On ne peut pas viser la barre avec une souris ou un doigt. Pas de vitesse ×2 en gardant le bouton appuyé.', { pour: ['Android TV et LG'] }],
      ['Langue et qualité', '« VF » et « 1080p » sont écrits en bas de la vidéo. Ailleurs, c’est dans les menus. À la télé, on les voit ainsi sans rien ouvrir.', { pour: ['Android TV et LG'] }],
      ['Carte de l’épisode suivant', 'Sur le site, toucher la carte arrête le décompte : on lit peut-être le résumé. Ailleurs, le décompte attend pendant une pause, puis reprend.', { pour: ['Site'] }],
      ['Salon fermé', 'La vidéo s’arrête sur le site, car le salon est une page à part. Ailleurs, elle continue, car elle est dans le lecteur.', { pour: ['Toutes les télés', 'iPhone'] }],
      ['Retard des participants', 'En Synchro, seul le site montre le retard de chacun. C’est un outil de réglage, et « Ne plus attendre » est partout.', { pour: ['Site'] }],
      ['Se connecter', 'Le site demande Discord, Google ou la phrase secrète. La télé montre un code et un code QR, l’iPhone ouvre le site. On n’écrit ainsi aucun mot de passe dans l’appli.', { pour: ['Toutes les télés', 'iPhone'] }],
      ['Nouvelle adresse de Movix', 'Les applis demandent si on veut utiliser la nouvelle adresse. Le site mène seulement de l’ancien au nouveau. Un site bloqué ne peut plus ouvrir sa propre page, une appli oui.', { pour: ['Toutes les télés', 'iPhone'] }],
      ['Passer les séquences', 'La télé n’a pas ce réglage : elle suit le choix fait sur le site, lié au compte.', { pour: ['Toutes les télés'] }],
      ['Style des sous-titres', 'Le site a dix polices, la couleur libre et le contour. La télé a sept polices et quatre couleurs. Une liste courte se parcourt mieux à la télécommande.', { pour: ['Toutes les télés'] }],
      ['Écran de veille', 'Il vient après 5 minutes sur Android TV et LG. Sur le site il est éteint au départ, et l’iPhone n’en a pas. Une image fixe peut marquer une télé.', { pour: ['Android TV et LG'] }],
      ['Nom de l’appareil', '« Langue de la télé », « Langue de l’iPhone », « langue du navigateur ». Chacun nomme son appareil.', { pour: ['Partout'] }],
    ],
  ],
  [
    'ecarts-site',
    'Sur le site',
    [
      {
        titre: 'Le VIP est doré et une marque garde sa couleur',
        pour: ['Site'],
        difference: 'Le VIP, les dons, les boutons Google et Discord, les types du calendrier et « Mon année » ont leur propre couleur.',
        pourquoi: 'La couleur dit tout de suite de quoi on parle.',
        regle: 'Jamais pour un choix actif ni pour un bouton de Movix.',
        images: [{ vues: [
          v('Style Movix', 'marque-movix', 'Le bouton Reprendre, rouge', 'Un bouton de Movix est rouge.'),
          v('Site', 'marque-vip', 'Le bouton Devenir VIP, doré', 'Celui du VIP est doré.'),
        ] }],
      },
      {
        titre: 'Chaque genre a sa couleur',
        pour: ['Site', 'iPhone'],
        difference: 'Les tuiles « Action », « Comédie » ou « Drame » sont en couleur, alors que les autres tuiles sont grises.',
        pourquoi: 'On repère un genre sans lire.',
        regle: 'Un genre a la même couleur partout. Seulement pour ces tuiles.',
        fichiers: 'src/components/EmblaCarouselGenres.tsx, src/utils/genreTiles.ts, app-ios/MovixPhone/Search/SearchScreen.swift',
        images: [{ vues: [
          v('Style Movix', 'genres-movix', 'Des tuiles grises de la page Explorer de l’appli iPhone', 'Une tuile est grise.'),
          v('Genres', 'genres-couleur', 'Des tuiles de genre en couleur', 'Celle d’un genre a sa couleur.'),
        ] }],
      },
      {
        titre: 'Le bouton « Passer » est blanc',
        pour: ['Site', 'iPhone'],
        difference: 'Le bouton qui saute un générique est blanc, pas rouge.',
        pourquoi: 'Posé sur la vidéo, il doit se lire sur toutes les images.',
        regle: 'Seulement sur la vidéo.',
        fichiers: 'src/components/SkipSegmentPrompt.tsx',
        images: [{ vues: [
          v('Style Movix', 'marque-movix', 'Le bouton Reprendre, rouge', 'Le bouton principal est rouge.'),
          v('Site', 'passer', 'Le bouton Passer, blanc, sur la vidéo', 'Sur la vidéo, il est blanc.'),
        ] }],
      },
      {
        titre: 'Deux fenêtres n’ont pas de croix',
        pour: ['Site'],
        difference: 'Choisir un nouveau pseudo et accepter l’envoi vers un téléviseur se font dans une fenêtre sans croix.',
        pourquoi: 'Il faut répondre pour continuer.',
        fichiers: 'RequireUsernameChange.tsx, CastRelayDisclosure.tsx',
        images: [{ vues: [
          v('Style Movix', 'code-site', 'Une fenêtre de Movix avec sa croix', 'La croix est en haut à droite.'),
          v('Site', 'croix-sans', 'La fenêtre du nouveau pseudo', 'Ici, pas de croix.'),
        ] }],
      },
      {
        titre: 'L’ancien dessin des fiches existe encore',
        pour: ['Site'],
        difference: 'On peut le choisir dans les Paramètres. Il garde ses propres boutons, onglets et couleurs.',
        pourquoi: 'Des gens l’ont choisi : le retirer leur enlèverait ce choix.',
        regle: 'Un nouvel écran ne reprend rien de ce dessin.',
        fichiers: 'legacy/MovieDetailsLegacy.tsx, legacy/TVDetailsLegacy.tsx',
        images: [{ vues: [
          v('Style Movix', 'fiche-actuelle', 'La fiche de Dune avec le dessin actuel', 'Le dessin actuel.'),
          v('Ancien dessin', 'fiche-ancienne', 'La fiche de Dune avec l’ancien dessin', 'La même fiche, avec l’ancien.'),
        ] }],
      },
      {
        titre: 'Le site se décore à Noël et à Halloween',
        pour: ['Site'],
        difference: 'Le décor change quelques jours, sur le site seulement.',
        pourquoi: 'C’est une fête, pas une règle de style.',
        images: [{ vues: [
          v('Style Movix', 'noel-sans', 'L’accueil du site sans décor', 'Toute l’année.'),
          v('Noël', 'noel-avec', 'L’accueil du site avec le décor de Noël', 'Pendant la fête.'),
        ] }],
      },
    ],
    [
      ['Accueil', 'Le logo y mène, sans autre entrée. C’est l’habitude sur le web.', { pour: ['Site'] }],
      ['France TV', 'Seulement sur le site, ni sur les télés ni sur l’iPhone. C’est un choix du projet.', { pour: ['Site'] }],
      ['Pages numérotées', 'La recherche et les plateformes ont des numéros de page. Ailleurs, la suite arrive en défilant. Sur le web, on peut partager l’adresse d’une page.', { pour: ['Site'] }],
      ['Plusieurs vues', 'Les épisodes, les sagas et CinéGraph ont plusieurs vues. CinéGraph a aussi sa carte dessinée, le plein écran et son aide. Il faut de la place et une souris.', { pour: ['Site'] }],
      ['Page d’une personne', '« Connu pour », les liens et les autres noms. Dans les applis, les rangées commencent déjà par les titres les plus connus.', { pour: ['Site'] }],
      ['« Au hasard »', 'Rien n’est tiré avant « Tourner la roue ». Ailleurs, un titre sort tout de suite. Seul le site a une vraie roue.', { pour: ['Site'] }],
    ],
  ],
  [
    'ecarts-android-tv',
    'Sur Android TV',
    [
      {
        titre: 'Pas d’image de fond pour une personne sur un petit appareil',
        pour: ['Android TV'],
        difference: 'Sur un appareil qui a peu de mémoire, la page d’un acteur garde un fond noir.',
        pourquoi: 'Avec l’image, la page défile moins bien.',
        regle: 'Provisoire : l’image revient si l’essai passe sur une vraie télé.',
        manque: 'la même personne avec et sans image de fond',
      },
      {
        titre: 'Un réglage de son en plus',
        pour: ['Android TV'],
        difference: 'Android TV propose le « Son 5.1 en Dolby Digital ».',
        pourquoi: 'Sans lui, certaines télés n’envoient que de la stéréo à une barre de son.',
        images: [{ vues: [
          v('Autres télés', 'son-sans', 'La page Lecture des Paramètres sur LG', 'Rien après « Anti-spoil ».'),
          v('Android TV', 'son-avec', 'La page Lecture des Paramètres sur Android TV', 'Le réglage est en troisième.'),
        ] }],
      },
    ],
    [
      ['Mise à jour', 'Android TV l’installe après ton accord. LG et l’Apple TV montrent un code QR : leur système interdit à une appli de s’installer seule.', { pour: ['Android TV'] }],
    ],
  ],
  [
    'ecarts-apple-tv',
    'Sur l’Apple TV',
    [
      {
        titre: 'Le lecteur est celui d’Apple',
        pour: ['Apple TV'],
        difference: 'La barre de lecture, les boutons et les menus ont le dessin d’Apple. Pour une bande-annonce aussi.',
        pourquoi: 'Il apporte les gestes de la télécommande, la vitesse et le choix du son.',
        regle: 'Ce que Movix ajoute par-dessus, comme la carte de l’épisode suivant, suit nos règles.',
        fichiers: 'app-tvos/MovixTV/UI/Player/PlayerScreen.swift, PlayerMenus.swift, UI/Live/LivePlayerScreen.swift',
        images: [{ vues: [
          v('Autres télés', 'lecteur-movix', 'Le lecteur de Movix sur LG', 'Une barre fine, les boutons dessous.'),
          v('Apple TV', 'lecteur-apple', 'Le lecteur d’Apple', 'Le titre et les boutons au-dessus de la barre.'),
        ] }],
      },
      {
        titre: 'Le clavier de la recherche est celui d’Apple',
        pour: ['Apple TV'],
        difference: 'Les lettres sont sur une ou deux lignes, en haut. Ailleurs, c’est une grille à gauche.',
        pourquoi: 'On peut dicter, ou écrire depuis un iPhone.',
        regle: 'Seulement pour la recherche. Les résultats suivent nos règles.',
        fichiers: 'app-tvos/MovixTV/UI/Search/SystemSearch.swift',
        images: [{ vues: [
          v('Autres télés', 'clavier-movix', 'La recherche sur LG', 'Une grille de lettres.'),
          v('Apple TV', 'clavier-apple', 'La recherche sur l’Apple TV', 'Des lettres en ligne et la dictée.'),
        ] }],
      },
      {
        titre: 'Après OK, le menu de gauche garde la sélection',
        pour: ['Apple TV'],
        difference: 'Ailleurs, OK ouvre la page et y entre. Ici, il faut encore aller à droite. « Recherche » va quand même au clavier, et une page déjà ouverte prend la sélection.',
        pourquoi: 'Le système d’Apple gère lui-même le passage du menu à la page.',
        fichiers: 'app-tvos/MovixTV/App/RootView.swift',
        manque: 'le menu de l’Apple TV juste après OK',
      },
      {
        titre: 'Le menu d’appui long est celui d’Apple',
        pour: ['Apple TV', 'iPhone'],
        difference: 'Il s’ouvre à côté de l’affiche. Ailleurs, il s’ouvre au milieu de l’écran. Les choix sont les mêmes.',
        pourquoi: 'C’est le menu habituel de toutes les applis de l’Apple TV.',
        fichiers: 'app-tvos/MovixTV/UI/Components/CardMenu.swift',
        images: [{ vues: [
          v('Autres télés', 'menu-movix', 'Le menu d’appui long de Movix sur Android TV', 'Une boîte au milieu, avec le titre.'),
          v('Apple TV', 'menu-apple', 'Le menu d’appui long de l’Apple TV', 'Un menu collé à l’affiche.'),
        ] }],
      },
      {
        titre: 'Deux fenêtres de la WatchParty sont celles d’Apple',
        pour: ['Apple TV'],
        difference: 'Écrire un message et « Retirer Paul du salon ? » s’ouvrent au milieu, dans la fenêtre d’Apple. Ailleurs, c’est dans le panneau de droite.',
        pourquoi: 'Elles viennent du lecteur d’Apple, et la vidéo continue derrière.',
        regle: 'Toute autre question utilise la boîte de Movix.',
        fichiers: 'app-tvos/MovixTV/UI/Party/PartyMenu.swift',
        images: [{ vues: [
          v('Autres télés', 'retirer-movix', 'La question « Retirer Noé du salon ? » dans le panneau de LG', 'Dans le panneau, à droite de la vidéo. Seul le prénom change.'),
          v('Apple TV', 'retirer-apple', 'La même question dans la fenêtre d’Apple', 'Au milieu de l’écran.'),
        ] }],
      },
      {
        titre: 'Les icônes sont dessinées par Apple',
        pour: ['Apple TV', 'iPhone'],
        difference: 'Une icône garde sa place, mais son dessin change un peu.',
        pourquoi: 'Ce sont celles que l’on voit partout sur ces appareils.',
        regle: 'Seul le dessin peut changer. Une icône doit dire la même chose partout : là où ce n’est pas encore vrai, c’est à corriger.',
        images: [{ vues: [
          v('Autres télés', 'icones-movix', 'Le menu de gauche sur Android TV', 'Regarde « Films », « Séries » et « Animés ».'),
          v('Apple TV', 'icones-apple', 'Le menu de gauche sur l’Apple TV', 'Le dessin change un peu.'),
        ] }],
      },
      {
        titre: 'Movix apparaît sur l’écran d’accueil de l’Apple TV',
        pour: ['Apple TV'],
        difference: 'Une rangée Movix s’affiche sur l’écran d’accueil. L’écran de veille est celui d’Apple.',
        pourquoi: 'Le système d’Apple s’en occupe, pas l’appli.',
        manque: 'l’écran d’accueil et l’écran de veille de l’Apple TV',
      },
    ],
    [
      ['Ligne d’une source', 'Une seule ligne : langue, qualité, version. Ailleurs, le nom est au-dessus. C’est le menu d’Apple qui fixe la place.', { pour: ['Apple TV'] }],
    ],
  ],
  [
    'ecarts-iphone',
    'Sur iPhone et l’appli mobile',
    [
      {
        titre: 'L’appli mobile actuelle montre le site',
        pour: ['Appli mobile'],
        difference: 'L’appli d’aujourd’hui, sur iPhone et Android, affiche le site. Elle ajoute seulement ses réglages de navigateur et sa mise à jour.',
        pourquoi: 'Une page web ne peut pas régler ni mettre à jour l’appli.',
        regle: 'À ne pas confondre avec la nouvelle appli iPhone, juste dessous, qui a ses propres écrans.',
      },
      {
        titre: 'La nouvelle appli iPhone utilise les éléments d’Apple',
        pour: ['iPhone'],
        difference: 'Cette appli est en préparation. Ses fenêtres, sa barre du bas, ses petits choix, ses réglages et ses chaînes ont la forme habituelle de l’iPhone.',
        pourquoi: 'On s’y retrouve comme dans les autres applis, et elle suit les réglages d’accessibilité de l’iPhone.',
        regle: 'Le rouge, les mots et le reste suivent nos règles.',
        fichiers: 'app-ios/MovixPhone/App/RootScreen.swift, Account/ProfileScreen.swift, Library/LibraryScreen.swift, Explore/ExploreScreen.swift, DiscoveryScreens.swift, Settings/SettingsScreen.swift, Live/LiveScreen.swift',
        images: [
          { nom: 'Une question', vues: [
            { qui: 'Style Movix', image: '', alt: '', legende: 'Une croix, et le bouton rouge à droite. Dessin fait avec les composants de Movix.', dessin: <QuestionMovix /> },
            v('iPhone', 'iphone-question-apple', 'La même question dans la fenêtre d’Apple', 'Pas de croix, les boutons l’un sous l’autre.'),
          ] },
          { nom: 'La barre du bas', texte: 'L’appli a cinq onglets : Accueil, Explorer, Ma liste, Profil et Recherche. Films, Séries et Animés sont dans Explorer. Le site au téléphone a un bouton « Menu » en haut.', vues: [
            v('Site au téléphone', 'iphone-barre-movix', 'La barre du bas des Paramètres du site', 'Dans les Paramètres, l’onglet ouvert est en rouge plein.'),
            v('iPhone', 'iphone-barre-apple', 'La barre du bas de l’appli iPhone', 'Il est rouge sur une pastille grise.'),
          ] },
          { nom: 'Un petit choix', vues: [
            v('Site au téléphone', 'iphone-choix-movix', 'Films, Séries, Animés sur le site', 'Le choix en cours est souligné en rouge.'),
            v('iPhone', 'iphone-choix-apple', 'Films, Séries, Animés dans le sélecteur d’Apple', 'Le choix en cours est gris clair.'),
          ] },
          { nom: 'Les réglages', texte: 'L’appli range tout au même endroit. Le site en met une partie ailleurs : dans le lecteur, sur la fiche ou dans les profils. « Tous les réglages du site » ouvre le reste.', vues: [
            v('Site au téléphone', 'iphone-reglages-movix', 'Les Paramètres du site sur un téléphone', 'Une page par thème, et la barre du bas pour en changer.'),
            v('iPhone', 'iphone-reglages-apple', 'Les Paramètres de l’appli iPhone', 'Une liste d’Apple, avec des flèches.'),
          ] },
          { nom: 'Les chaînes', vues: [
            v('Site au téléphone', 'iphone-chaines-movix', 'Les chaînes du site sur un téléphone', 'Des cartes.'),
            v('iPhone', 'iphone-chaines-apple', 'Les chaînes de l’appli iPhone', 'Une ligne par chaîne : le nom entier se lit.'),
          ] },
        ],
      },
    ],
    [
      ['Télécharger', 'L’appli garde la vidéo dans l’iPhone, pour la regarder sans connexion. Le site donne des liens. Une page web ne peut pas garder une vidéo.', { pour: ['iPhone'] }],
      ['Partager et enregistrer', 'La feuille de partage d’Apple remplace la fenêtre du site. Une image s’enregistre dans Photos, une à la fois. C’est l’habitude sur iPhone.', { pour: ['iPhone'] }],
      ['Fiche', 'Un onglet à la fois, les épisodes en liste, et « M’alerter » et CinéGraph dans « Plus ». L’écran est étroit.', { pour: ['iPhone'] }],
      ['Recherche', 'Sans rien taper, « Tout parcourir » montre les genres, les séries et les animés. On touche au lieu d’écrire.', { pour: ['iPhone'] }],
      ['Calendrier et 4K', 'L’agenda montre un jour à la fois, et la page 4K a trois onglets. L’écran est étroit.', { pour: ['iPhone'] }],
      ['« Nos applis »', 'Ce groupe n’est pas dans l’appli. Inutile de la proposer à qui l’a déjà.', { pour: ['iPhone'] }],
    ],
  ],
];

const Comparer = ({ nom, texte, vues }: Paire) => (
  <div className="mt-6">
    {nom && <h4 className="mb-3 font-semibold">{nom}</h4>}
    {texte && <div className="mb-4 max-w-2xl"><Phrases>{texte}</Phrases></div>}
    <div className="grid gap-5 sm:grid-cols-2">
      {vues.map((e, i) => (
        <figure key={e.image} className="min-w-0">
          <p className="mb-2">
            <span className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${i ? 'bg-white text-black' : 'bg-white/10 text-white/80'}`}>{e.qui}</span>
          </p>
          <div className="grid place-items-center overflow-hidden rounded-xl border border-white/10 bg-black">
            {e.dessin ?? <img src={fichiers[`../images/ecarts/${e.image}.jpg`]} alt={e.alt} loading="lazy" className="max-h-[300px] w-auto max-w-full" />}
          </div>
          <figcaption className="mt-2 text-sm text-white/75">{e.legende}</figcaption>
        </figure>
      ))}
    </div>
  </div>
);

export const EcartsVoulus = ({ id, nom, liste, petites }: { id: string; nom: string; liste: Ecart[]; petites: Ligne[] }) => (
  <>
    <H id={id} t={nom} />
    {id === ECARTS[0][0] && <p className="mt-3 max-w-2xl text-sm text-white/55">
      D’abord la forme habituelle, puis, avec l’étiquette blanche, ce qui change. Comptes et chaînes inventés. Affiches et textes : TMDB (Movix n’est ni approuvé ni certifié par TMDB). Vidéo : Big Buck Bunny, © 2008 Blender Foundation, CC BY 3.0.
    </p>}
    <ul className="mt-2 divide-y divide-white/10">
      {liste.map((e) => (
        <li key={e.titre} id={ancreEcart(e.titre)} data-fiche className="scroll-mt-32 py-7 lg:scroll-mt-16">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
            <h3 className="text-lg font-semibold">{e.titre}</h3>
            <Etiquettes pour={e.pour} />
          </div>
          <div className="mt-3 max-w-2xl">
            <Phrases>{e.difference}</Phrases>
          </div>
          {e.images?.map((p) => <Comparer key={p.vues[1].image} {...p} />)}
          {e.manque && <p className="mt-4 text-sm text-white/55">Image à venir : {e.manque}.</p>}
          <div className="mt-5 max-w-2xl space-y-1.5 text-[15px] leading-relaxed text-white/75">
            <p><b className="text-white">Pourquoi :</b> {e.pourquoi}</p>
            {e.regle && <p><b className="text-white">À retenir :</b> {e.regle}</p>}
          </div>
          {e.fichiers && <Code p={e.fichiers} />}
        </li>
      ))}
    </ul>
    {petites.length > 0 && (
      <Groupe nom="Plus petites différences">
        <Regles liste={petites} />
      </Groupe>
    )}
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
