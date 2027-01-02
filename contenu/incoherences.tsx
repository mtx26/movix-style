import { NUANCES } from './nuances';
import React from 'react';
import { ChevronDown, Star } from 'lucide-react';
import { Switch } from '@/components/ui/switch';
import { noop, H, Code, Etiquettes, Phrases, Pic, Side, type Pour } from '../page/morceaux';

// Une ligne par défaut du vrai code. La correction est dans une PR : prepare: true. Elle est dans Movix : corrige: true.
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
  corrige?: boolean;
};
const Tog = ({ c, w = 44, h = 24 }: { c: string; w?: number; h?: number }) => (
  <span className="relative inline-block flex-none rounded-full" style={{ background: c, width: w, height: h }}>
    <i className="absolute rounded-full bg-white" style={{ width: h - 8, height: h - 8, right: 4, top: 4 }} />
  </span>
);
const Box = ({ c, n }: { c: string; n: string }) => (
  <span className="grid h-14 w-20 place-items-center rounded-xl border border-white/10 font-mono text-xs" style={{ background: c }}>
    {n}
  </span>
);
const Btn = ({ c = NUANCES['red-600'], r = 14, ring, children }: { c?: string; r?: number; ring?: string; children: React.ReactNode }) => (
  <span
    className="px-3 py-2 text-sm font-medium"
    style={{ background: c, borderRadius: r, boxShadow: ring && `0 0 0 2px #000, 0 0 0 4px ${ring}` }}
  >
    {children}
  </span>
);
const Liste = ({ fond, bord, color = '#fff', r = 8, h = 40 }: { fond: string; bord: string; color?: string; r?: number; h?: number }) => (
  <span
    className="flex w-32 items-center justify-between border px-3 text-sm"
    style={{ background: fond, borderColor: bord, color, borderRadius: r, height: h }}
  >
    Français <ChevronDown className="h-4 w-4" />
  </span>
);
const Champ = ({ fond, bord, r, h }: { fond: string; bord: string; r: number; h: number }) => (
  <span className="flex w-32 items-center border px-3 text-sm text-white/60" style={{ background: fond, borderColor: bord, borderRadius: r, height: h }}>
    Ton pseudo
  </span>
);
export const INCOHERENCES: [string, string, Incoherence[]][] = [
  [
    'doublons',
    'Doublons',
    [
      {
        titre: 'Listes de choix',
        pour: ['Site'],
        prepare: true,
        texte:
          'Trois listes différentes pour la même chose, et parfois celle du navigateur. Une seule marche avec les flèches du clavier et le lecteur d’écran.',
        aujourdhui: (
          <>
            <Liste fond="rgba(255,255,255,.05)" bord="rgba(255,255,255,.1)" />
            <Liste fond="#374151" bord="#4b5563" />
            <Liste fond="rgba(255,255,255,.14)" bord="rgba(255,255,255,.22)" r={14} h={48} />
            <Liste fond="#fff" bord="#767676" color="#000" r={3} h={30} />
          </>
        ),
        but: 'Une seule liste, avec la recherche quand il y a beaucoup de choix. Le choix en cours est en blanc avec une coche rouge.',
        fichiers:
          'ui/select.tsx (15 fichiers), CustomDropdown.tsx (7), details/DetailsSelect.tsx (3), et <select> dans AnnouncementManager.tsx, StreamingLinksManager.tsx, AlertsPage.tsx, AnimeCatalogPage.tsx, ProviderCatalogPage.tsx',
      },
      {
        titre: 'Interrupteurs',
        pour: ['Site'],
        prepare: true,
        texte: 'Cinq modèles différents, de quatre couleurs et cinq tailles.',
        aujourdhui: (
          <>
            <Tog c="#fde047" />
            <Tog c="#dc2626" w={56} h={32} />
            <Tog c="#6366f1" w={40} />
            <Tog c="#10b981" w={48} h={28} />
            <Tog c="#dc2626" w={40} h={20} />
          </>
        ),
        but: <Switch aria-label="Exemple" checked onCheckedChange={noop} />,
        fichiers:
          'ui/switch.tsx, Settings/SettingsToggle.tsx, SourceCard.tsx, LanguageCard.tsx, OverrideModal.tsx, PerformanceSettings.tsx, HLSPlayerSettingsPanel.tsx, subtitles/SubtitleDelayControl.tsx, pages/SettingsPage.tsx',
      },
      {
        titre: 'Fenêtres',
        pour: ['Site'],
        prepare: true,
        texte:
          'Deux modèles communs, avec des coins de 16 et 12 px, et une vingtaine de fichiers qui dessinent leur propre fenêtre. Certaines questions utilisent celle du navigateur.',
        aujourdhui: (
          <>
            <span className="grid h-16 w-24 place-items-center border border-white/20 text-xs" style={{ borderRadius: 16 }}>
              16 px
            </span>
            <span className="grid h-16 w-24 place-items-center border border-white/20 text-xs" style={{ borderRadius: 12 }}>
              12 px
            </span>
          </>
        ),
        but: 'Une seule fenêtre, et la même avec deux boutons pour une question. Le lecteur et les écrans pleins gardent la leur.',
        fichiers:
          'ui/reusable-modal.tsx, ui/dialog.tsx, details/DetailsConfirmDialog.tsx, AddToListMenu.tsx, NewListModal.tsx, AlertMenu.tsx, JoinPartyModal.tsx, VipModal.tsx, ShareButtons.tsx, pages/SettingsPage.tsx…',
      },
      {
        titre: 'Boutons',
        pour: ['Site'],
        prepare: true,
        texte: 'Beaucoup de boutons sont dessinés à la main, avec des coins de 4 à 16 px. La page de profil a ses propres boutons, tout ronds, et le bandeau de l’accueil recopie celui des fiches avec d’autres coins.',
        aujourdhui: (
          <>
            <Btn c="#dc2626" r={99}>
              Créer
            </Btn>
            <span className="border border-white/20 bg-white/15 px-5 py-3 text-sm font-medium" style={{ borderRadius: 16 }}>
              Plus d’infos
            </span>
          </>
        ),
        but: 'Le bouton commun partout ; celui des fiches sur les grandes images.',
        fichiers: 'profile/ui.tsx, HeroSlider.tsx',
      },
      {
        titre: 'Onglets',
        pour: ['Site'],
        prepare: true,
        texte: 'Chaque page redessine ses onglets : trait rouge, fond plein ou pastille.',
        but: 'Un seul modèle, avec le trait rouge.',
        fichiers:
          'profile/ProfileTabs.tsx, Settings/SourcePriorityPanel.tsx, HLSPlayerSettingsPanel.tsx, FranceTV/FranceTVPlayer.tsx, pages/Top10Page.tsx, legacy/MovieDetailsLegacy.tsx, legacy/TVDetailsLegacy.tsx',
      },
      {
        titre: 'Curseurs',
        pour: ['Site'],
        prepare: true,
        texte: 'Deux modèles communs, et celui du navigateur dans le lecteur.',
        but: 'Un seul modèle, utilisable au doigt et au clavier.',
        fichiers: 'ui/SmoothRange.tsx, CustomSlider.tsx, HLSPlayerSettingsPanel.tsx, LiveTVPlayer.tsx, FloatingPlayer.tsx, pages/SettingsPage.tsx',
      },
      {
        titre: 'Cases à cocher',
        pour: ['Site'],
        prepare: true,
        texte: 'Deux modèles communs, et celui du navigateur dans plusieurs pages.',
        but: 'Un seul modèle.',
        fichiers: 'ui/checkbox.tsx, CustomCheckbox.tsx, SearchApiToggle.tsx, StreamingLinksManager.tsx, AdminComments.tsx, pages/CreateAccount.tsx…',
      },
    ],
  ],
  [
    'site',
    'Site',
    [
      {
        titre: 'Champs de texte',
        pour: ['Site'],
        prepare: true,
        texte: 'Environ 80 champs sont dessinés à la main, avec d’autres fonds, d’autres coins et un contour rouge, bleu ou absent.',
        aujourdhui: (
          <>
            <Champ fond="#374151" bord="#4b5563" r={12} h={48} />
            <Champ fond="rgba(0,0,0,.4)" bord="#dc2626" r={8} h={44} />
          </>
        ),
        but: 'Le champ commun partout, avec un contour blanc quand on écrit dedans.',
        fichiers: 'ui/input.tsx, ui/textarea.tsx',
      },
      {
        titre: 'Bas des fenêtres',
        pour: ['Site'],
        prepare: true,
        texte: 'Les boutons changent de place, d’ordre et de largeur d’une fenêtre à l’autre.',
        but: 'En bas à droite, 8 px entre eux : « Annuler », puis l’action en rouge.',
      },
      {
        titre: 'Boutons rouges',
        pour: ['Site'],
        prepare: true,
        texte: 'Les coins changent d’un écran à l’autre, et le survol aussi.',
        aujourdhui: (
          <>
            {[4, 6, 8, 12, 16, 99].map((r) => (
              <Btn key={r} c="#dc2626" r={r}>
                Regarder
              </Btn>
            ))}
          </>
        ),
        but: <Btn>Regarder</Btn>,
        fichiers: 'ui/button.tsx, profile/ui.tsx, details/DetailsButton.tsx, App.tsx, CreateAccount.tsx…',
      },
      {
        titre: 'Fonds',
        pour: ['Site'],
        prepare: true,
        texte: 'Des gris bleutés se mélangent à des noirs presque pareils.',
        aujourdhui: (
          <>
            <Box c="#1f2937" n="#1f2937" />
            <Box c="#111827" n="#111827" />
            <Box c="#141414" n="#141414" />
            <Box c="#141416" n="#141416" />
            <Box c="#262626" n="#262626" />
          </>
        ),
        but: (
          <>
            <Box c={NUANCES['gray-800']} n={NUANCES['gray-800']} />
          </>
        ),
        fichiers: 'tailwind.config.js, et des couleurs écrites à la main dans src/',
      },
      {
        titre: 'Contour au clavier',
        pour: ['Site'],
        prepare: true,
        texte: 'La couleur qui montre l’élément choisi change selon l’endroit.',
        aujourdhui: (
          <>
            <Btn c="#262626" ring="#fff">
              A
            </Btn>
            <Btn c="#262626" ring="#ef4444">
              B
            </Btn>
            <Btn c="#262626" ring="#fde047">
              C
            </Btn>
            <Btn c="#262626" ring="#6366f1">
              D
            </Btn>
            <Btn c="#262626" ring="#3b82f6">
              E
            </Btn>
          </>
        ),
        but: <Btn ring="#fff">Regarder</Btn>,
        fichiers: 'ui/button.tsx, ui/switch.tsx, details/layout.ts, Settings/SourceCard.tsx',
      },
      {
        titre: 'Fermer une fenêtre',
        pour: ['Site'],
        prepare: true,
        texte: 'La touche Échap ferme certaines fenêtres, mais pas la plus courante.',
        aujourdhui: 'Échap ne fait rien dans la fenêtre commune.',
        but: 'Échap ferme toujours la fenêtre du dessus.',
        fichiers: 'ui/reusable-modal.tsx, ui/dialog.tsx',
      },
      {
        titre: 'Autres couleurs pour agir',
        pour: ['Site'],
        prepare: true,
        texte: 'Des boutons et des liens sont encore bleus, violets, indigo, verts ou jaunes, dont ceux de Greenlight. Dans Greenlight, le titre, les icônes et les cadres deviennent rouges aussi. Le vert reste pour un état, comme « Ajouté ». Le titre du Top 10 n’est plus doré. Le doré du VIP et des dons reste.',
        aujourdhui: (
          <>
            <Btn c="#2563eb">Créer</Btn>
            <Btn c="#9333ea">Créer</Btn>
            <Btn c="#4f46e5">Créer</Btn>
            <Btn c="#16a34a">Créer</Btn>
          </>
        ),
        but: <Btn>Créer</Btn>,
        fichiers: 'AddToListMenu.tsx, pages/Greenlight/, SuggestionPage.tsx, CreateAccount.tsx, AppDownloadPage.tsx…',
      },
      {
        titre: 'Choix actif',
        pour: ['Site'],
        prepare: true,
        texte: 'Dans les Paramètres, le lecteur et le calendrier, le choix en cours a un fond rouge pâle, bleu ou vert selon l’endroit.',
        aujourdhui: (
          <>
            <Btn c="rgba(220,38,38,.15)">Auto</Btn>
            <Btn c="rgba(2,132,199,.15)">Français</Btn>
          </>
        ),
        but: <Btn>Auto</Btn>,
        fichiers: 'pages/SettingsPage.tsx, pages/CalendarPage.tsx, HLSPlayerSettingsPanel.tsx, LiveTVPlayer.tsx…',
      },
      {
        titre: 'Messages de panne',
        pour: ['Site'],
        prepare: true,
        texte: 'Une page vide ou en panne montre une carte grise, avec une icône rouge. Dans l’administration aussi.',
        but: 'Le message sans carte, avec une icône grise et « Réessayer ».',
        fichiers: 'EmptyState.tsx, pages/Movies.tsx, TVShows.tsx, Anime.tsx',
      },
      {
        titre: 'Modes audio du lecteur',
        pour: ['Site'],
        prepare: true,
        texte: 'Le mode choisi change de couleur selon le mode.',
        aujourdhui: (
          <>
            {(
              [
                ['#9333ea', 'Cinéma'],
                ['#2563eb', 'Musique'],
                ['#16a34a', 'Dialogue'],
                ['#ea580c', 'Perso'],
              ] as const
            ).map(([c, n]) => (
              <Btn key={n} c={c} r={99}>
                {n}
              </Btn>
            ))}
          </>
        ),
        but: <Btn r={99}>Actif</Btn>,
        fichiers: 'HLSPlayerSettingsPanel.tsx',
      },
      {
        titre: 'Boutons de fin d’épisode',
        pour: ['Site'],
        prepare: true,
        texte: 'Dans le lecteur, le bouton principal est blanc, avec des coins de 4 px.',
        aujourdhui: (
          <>
            <span className="rounded bg-white px-4 py-2 text-sm font-medium text-black">Regarder</span>
            <span className="rounded px-4 py-2 text-sm font-medium" style={{ background: 'rgba(75,85,99,.5)' }}>
              Annuler
            </span>
          </>
        ),
        but: <Btn>Regarder</Btn>,
        fichiers: 'UpNextPanel.tsx, StillWatchingPrompt.tsx',
      },
      {
        titre: 'Titres de pages',
        pour: ['Site'],
        prepare: true,
        texte: 'Plusieurs pages ont un titre bleu ou violet, avec des cadres de la même couleur.',
        aujourdhui: (
          <>
            <b className="text-xl" style={{ color: '#6366f1' }}>
              Application
            </b>
            <b className="text-xl" style={{ color: '#a855f7' }}>
              Suggestion
            </b>
          </>
        ),
        but: <b className="text-xl text-red-500">Application</b>,
        fichiers: 'pages/AppDownloadPage.tsx, ExtensionPage.tsx, SuggestionPage.tsx, SharedListPage.tsx, SharedListsCatalogPage.tsx',
      },
      {
        titre: 'Taille des titres et marge des pages',
        pour: ['Site'],
        prepare: true,
        texte: 'Le titre d’une page va de 24 à 60 px, et la marge de gauche change d’une page à l’autre.',
        but: '30 px, ou 48 px pour une page de présentation. 12 px de marge au téléphone, 80 px sur un grand écran, comme l’en-tête.',
      },
      {
        titre: 'Coins des cartes',
        pour: ['Site'],
        prepare: true,
        texte: 'Les cartes ont des coins de 8 à 24 px.',
        but: '12 px. Un petit encadré garde 8 px.',
      },
      {
        titre: 'Étoile « À voir »',
        pour: ['Site'],
        prepare: true,
        texte: 'Son fond jaune est plus clair dans les rangées que dans la recherche.',
        aujourdhui: (
          <>
            {[0.4, 0.25].map((a) => (
              <span key={a} className="rounded-full p-2" style={{ background: `rgba(234,179,8,${a})` }}>
                <Star className="h-4 w-4 text-yellow-400" fill="currentColor" />
              </span>
            ))}
          </>
        ),
        but: 'Le même fond partout.',
        fichiers: 'EmblaCarousel.tsx, SearchCard.tsx',
      },
      {
        titre: 'Nombre de cartes par ligne',
        pour: ['Site au téléphone'],
        prepare: true,
        texte: 'Dans la recherche, la liste n’affiche pas le choix en cours.',
        aujourdhui: <span className="rounded-lg border border-white/10 px-3 py-2 text-sm">Sélectionner…</span>,
        but: 'Le nombre choisi est affiché.',
        fichiers: 'pages/Search.tsx',
      },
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
        texte: 'Pendant le chargement, « Lancer maintenant » est blanc. Sur l’écran d’un titre pas encore sorti, le bouton principal aussi.',
        but: 'Rouge plein, comme tout bouton principal : la vidéo n’est pas encore là.',
        fichiers: 'src/components/watch/loading/WatchLoadingScreen.tsx, WatchNotFoundScreen.tsx',
      },
      {
        titre: 'Fond des messages d’un salon',
        pour: ['Site'],
        prepare: true,
        texte: 'Noir à 80 % sur le site, à 85 % à la télé.',
        but: '85 % partout.',
      },
      {
        titre: 'Site ouvert sur une télé',
        pour: ['Site'],
        prepare: true,
        texte: 'L’élément choisi a un contour violet.',
        aujourdhui: <Pic n="ap-webtv" alt="Aujourd’hui" />,
        but: <Btn ring="#fff">Regarder</Btn>,
      },
    ],
  ],
  [
    'applis',
    'Applis',
    [
      {
        titre: 'Trois états d’un titre',
        pour: ['Partout'],
        prepare: true,
        texte:
          '« À voir », « Déjà vu » et « Historique » se recoupaient : un titre pouvait être à deux endroits. Les télés n’avaient pas d’endroit pour les titres commencés.',
        but: '« À voir », « En cours », « Vu » : un seul à la fois, avec les mêmes noms et le même ordre partout.',
        fichiers: 'Profile.tsx, profile/HistoryTab.tsx, app-webos/…/library.tsx, app-tv/…/ui/library, app-tvos/…/LibraryScreen.swift',
      },
      {
        titre: 'Bouton d’une alerte déjà posée',
        pour: ['Site', 'Toutes les télés'],
        prepare: true,
        texte: 'Le site écrivait « Alerte activée », les télés « Ne plus me prévenir ».',
        but: '« M’alerter », puis « Alerte activée » une fois l’alerte posée. Le même texte partout, pour un film comme pour un épisode.',
        fichiers: 'MovieAlertButton.tsx, app-tv/…/strings_explore.xml, app-tvos/…/MovieAlertButton.swift, TitleActions.swift',
      },
      {
        titre: 'Appli mobile',
        pour: ['Appli mobile'],
        prepare: true,
        texte: 'Du violet dans les paramètres, la mise à jour et les erreurs. Des boutons sans fond, et les fenêtres du téléphone pour les questions.',
        aujourdhui: <Pic tel n="ap-mobile" alt="Aujourd’hui" />,
        but: (
          <>
            <Tog c={NUANCES['red-600']} />
            <Btn>Mettre à jour</Btn>
            <span className="text-sm">Et la fenêtre de Movix, avec une croix.</span>
          </>
        ),
      },
      {
        titre: 'Barre de l’appli mobile',
        pour: ['Appli mobile'],
        prepare: true,
        texte: 'La barre du navigateur a deux fonds en trop : #111111 et #1a1a1a.',
        but: 'Deux fonds seulement : #0a0a0a et #151515.',
        fichiers: 'app/src/components/BrowserToolbar.tsx, screens/BrowserScreen.tsx',
      },
      {
        titre: 'Extension',
        pour: ['Extension'],
        prepare: true,
        texte: 'De l’indigo sur toute la fenêtre.',
        aujourdhui: <Pic tel n="ap-ext" alt="Aujourd’hui" />,
        but: 'Les mêmes rouges et les mêmes noirs que le site, sans dégradé ni lueur.',
      },
      {
        titre: 'Direct après une pause',
        pour: ['Toutes les télés'],
        prepare: true,
        texte: 'Après une pause, la télé revient au direct. Le site reprend où l’on était.',
        but: 'Reprendre où l’on était, avec un bouton « Revenir au direct » quand on est en retard.',
      },
      {
        titre: 'Réglages du compte',
        pour: ['Toutes les télés'],
        prepare: true,
        texte: 'Un réglage changé sur le site ne change pas sur la télé, langue comprise.',
        but: 'La même valeur partout avec un compte. Ce qui dépend de la télé y reste : qualité maximale et son 5.1.',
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
        pour: ['Toutes les télés'],
        texte: 'Sans suite, la télé ferme le lecteur. Le site propose un film.',
        but: 'Proposer un film comme le site, sans le lancer tout seul. Maquette d’abord.',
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
      {
        titre: 'Entre les télés',
        pour: ['Toutes les télés'],
        prepare: true,
        texte: 'L’interrupteur de l’Apple TV, les couleurs et les lettres de profil, l’arrondi et le fond des panneaux ne sont pas les mêmes partout.',
        but: 'Les mêmes sur les trois télés.',
      },
      {
        titre: 'Image choisie',
        pour: ['Android TV et LG'],
        prepare: true,
        texte: 'Une photo de personne et un épisode du lecteur ont un bord blanc, un avatar un anneau rouge. Une affiche a les crochets.',
        but: 'Les crochets rouges et 6 % de plus partout : un seul signe pour « choisi ».',
        fichiers: 'app-webos/src/app/ui/style.css (.cast, .avt, .edit, .epc)',
      },
      {
        titre: 'Gérer les profils',
        pour: ['Android TV et LG'],
        prepare: true,
        texte: 'Le bouton « Gérer les profils » a un crayon. Sur l’Apple TV, il n’en a pas.',
        but: 'Un bouton sans icône sur les trois télés. Le crayon sur chaque profil à modifier reste.',
        fichiers: 'app-tv/…/ui/profiles/ProfilePickerScreen.kt, app-webos/src/app/screens/profiles.tsx',
      },
      {
        titre: 'Groupes d’avatars',
        pour: ['Apple TV'],
        prepare: true,
        texte: 'Il faut appuyer sur OK pour changer de groupe d’avatars. Sur Android TV et LG, il suffit d’aller dessus.',
        but: 'La même organisation sur les trois télés : aller sur un groupe le montre.',
        fichiers: 'app-tvos/MovixTV/UI/Account/AvatarPicker.swift',
      },
      {
        titre: 'Fenêtre de question à la télé',
        pour: ['Android TV et LG'],
        prepare: true,
        texte: 'La même question est dans une boîte au centre sur Android TV, et en page pleine sur LG.',
        but: 'La boîte au centre, sur les trois télés.',
      },
      {
        titre: 'Étoile d’une chaîne favorite',
        pour: ['Toutes les télés'],
        prepare: true,
        texte: 'L’étoile est rouge sur les télés, et jaune sur le site.',
        but: 'Jaune #facc15 partout. Le rouge montre ce qui est choisi.',
        fichiers: 'app-webos/src/app/ui/style.css (.tvc .st), app-tv/…/ui/live/LiveTvScreen.kt, app-tvos/MovixTV/UI/Live/LiveScreen.swift',
      },
      {
        titre: 'Largeur du résumé, bandeau de l’accueil',
        pour: ['Apple TV'],
        prepare: true,
        texte: 'Le résumé fait 860 px de large sur l’Apple TV, et 760 px sur Android TV et LG.',
        but: '760 px sur les trois télés.',
        fichiers: 'app-tvos/MovixTV/UI/Browse/BrowseScreen.swift',
      },
      {
        titre: 'Supprimer un profil',
        pour: ['Apple TV'],
        texte: 'La question prend une page entière, avec une poubelle. Sur Android TV et LG, c’est la boîte de Movix.',
        but: 'La boîte de Movix, avec la sélection sur la réponse sans risque.',
        fichiers: 'app-tvos/MovixTV/UI/Account/ProfileEditor.swift',
      },
      {
        titre: 'Message plein écran à la télé',
        pour: ['Apple TV'],
        prepare: true,
        texte: '« Contenu restreint », les erreurs et les pages vides sont au centre sur l’Apple TV, et à gauche sur Android TV et LG.',
        but: 'À gauche, à la même place sur les trois télés.',
        fichiers: 'app-tvos/MovixTV/UI/Browse/BrowseScreen.swift (MessageView)',
      },
      {
        titre: 'Espaces à la télé',
        pour: ['Toutes les télés'],
        prepare: true,
        texte: 'Entre deux lignes d’affiches, l’écart va de 32 à 76 px selon la page. Derrière une question, LG assombrit à 86 % et Android TV à 80 %.',
        but: 'Les mesures de la partie « Places à la télé », sur les trois télés.',
        fichiers: 'app-webos/src/app/ui/style.css, app-tv/…/ui/home/PosterGrid.kt',
      },
    ],
  ],
  [
    'code',
    'Code',
    [
      {
        titre: 'Titre de rangée',
        pour: ['Site'],
        prepare: true,
        texte: 'Son style est recopié dans sept pages. Une nouvelle page qui l’oublie a un titre sans style.',
        but: 'Un seul style, dans la feuille commune.',
        fichiers:
          'pages/Home.tsx, Movies.tsx, TVShows.tsx, Anime.tsx, ProviderContent.tsx, legacy/MovieDetailsLegacy.tsx, legacy/TVDetailsLegacy.tsx',
      },
      {
        titre: 'Recherche, listes et sources',
        pour: ['Site'],
        prepare: true,
        texte:
          'La recherche ne montre ni saga, ni personne, ni recherche récente. Une liste se choisit une seule fois, puis la fenêtre se ferme. Une affiche absente dit « MOVIX ». « Auto » lance la première source, même en 480p. Les fiches n’ont pas de bouton CinéGraph.',
        but: 'Les mêmes règles que les télés, dans la partie « Mots et ordre ».',
        fichiers: 'pages/Search.tsx, AddToListMenu.tsx, Footer.tsx, EmblaCarousel.tsx, utils/sourceAutoSelect.ts',
      },
      {
        titre: 'Détails de l’accueil et des salons',
        pour: ['Site'],
        prepare: true,
        texte:
          '« Reprendre » a une corbeille et ne dit pas le temps qui reste. Le bandeau ne donne ni la durée ni les genres. Une rangée ne montre pas tous ses titres. Une réaction dans un salon ne dit pas qui l’envoie. Se déconnecter demande de garder le bouton appuyé.',
        but: 'Comme sur les télés : un signe moins et « il reste 33 min », les mêmes informations dans le bandeau, « Voir tout », le nom sous la réaction, et une fenêtre de question pour se déconnecter.',
        fichiers: 'EmblaCarousel.tsx, HeroSlider.tsx, CatalogRows.tsx, PosterGrid.tsx, FloatingReaction.tsx, ui/hold-button.tsx',
      },
      {
        titre: 'Rangées de l’accueil, Films, Séries et Animés',
        pour: ['Partout'],
        prepare: true,
        texte: 'Chaque appli a sa propre liste : d’autres rangées, d’autres noms, un autre ordre. Le même film revient dans plusieurs rangées.',
        but: 'Une seule liste, lue par toutes les applis, dans la partie « Mots et ordre ».',
        fichiers: 'src/data/rows.json',
      },
      {
        titre: 'Langue absente et sources en panne',
        pour: ['Site'],
        prepare: true,
        texte:
          'Sans VF, un écran demande quoi faire au lieu de lancer la langue suivante. Après plusieurs sources en panne, le chargement ne finit pas.',
        but: 'La suite démarre toute seule, avec un message en haut à gauche. Les mêmes phrases que les télés.',
      },
      {
        titre: 'Bouton principal',
        pour: ['Site'],
        prepare: true,
        texte: 'Le site écrit « Commencer S1 É1 » ou « Continuer S2 É4 ». Une saga dit « Commencer par le premier film », puis « Continuer avec le film 2 ». Les télés écrivent « Regarder », puis « Reprendre ».',
        but: '« Regarder », puis « Reprendre », partout.',
        fichiers: 'pages/TVDetails.tsx, pages/CollectionDetails.tsx',
      },
      {
        titre: 'Alertes de sortie et profils',
        pour: ['Site'],
        prepare: true,
        texte:
          'Trois sorties ouvrent trois fenêtres l’une sur l’autre. Le profil en cours peut être supprimé. Des profils impossibles à charger ne donnent aucun message.',
        but: 'Une seule alerte, un refus expliqué, et « Réessayer ».',
      },
      {
        titre: 'Commandes et carte de l’épisode suivant',
        pour: ['Android TV'],
        prepare: true,
        texte: 'La carte disparaît quand les commandes s’ouvrent, mais le décompte continue. Pause relance la vidéo au deuxième appui.',
        but: 'La carte reste visible. Pause arrête, Lecture lance.',
      },
      {
        titre: 'Tu ou vous',
        pour: ['Site'],
        prepare: true,
        texte: 'Environ 670 textes disent « vous ». Les autres disent « tu ». Les télés aussi, sauf « Vous regardez toujours ? ».',
        but: '« Tu » partout. Les nouveaux textes le font déjà.',
      },
      {
        titre: 'Éléments qui ne servent plus',
        pour: ['Site'],
        prepare: true,
        texte: 'Aucun autre fichier ne les utilise.',
        but: 'Les retirer, après vérification.',
        fichiers: 'WatchButton.tsx, ContentRow.tsx, GenreFilter.tsx',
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
              className={`ml-auto rounded-full px-3 py-1 text-xs font-medium ${g.corrige ? 'bg-green-500/15 text-green-400' : g.prepare ? 'bg-yellow-500/15 text-yellow-300' : 'bg-white/10 text-white/80'}`}
            >
              {g.corrige ? 'Corrigé' : g.prepare ? 'En préparation' : 'À corriger'}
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
