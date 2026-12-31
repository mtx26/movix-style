import { NUANCES } from './nuances';
import React from 'react';
import { ChevronDown, Star } from 'lucide-react';
import { Switch } from '@/components/ui/switch';
import { noop, H, Path, Pic } from '../page/morceaux';

// Une ligne par défaut du vrai code. La correction est dans une PR : prepare: true. Elle est dans Movix : corrige: true.
// L'écart est gardé exprès : voulu: true.
// Les couleurs d'aujourd'hui sont écrites en dur : les composants de cette page sont déjà corrigés.
type Incoherence = {
  titre: string;
  ou: string;
  texte: string;
  aujourdhui?: React.ReactNode;
  but: React.ReactNode;
  fichiers?: string;
  prepare?: boolean;
  corrige?: boolean;
  voulu?: boolean;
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
export const INCOHERENCES: [string, string, Incoherence[]][] = [
  [
    'doublons',
    'Doublons',
    [
      {
        titre: 'Listes de choix',
        ou: 'Site',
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
        ou: 'Site',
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
        ou: 'Site',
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
        ou: 'Site',
        prepare: true,
        texte: 'La page de profil a ses propres boutons, tout ronds, et le bandeau de l’accueil recopie celui des fiches avec d’autres coins.',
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
        ou: 'Site',
        prepare: true,
        texte: 'Chaque page redessine ses onglets : trait rouge, fond plein ou pastille.',
        but: 'Un seul modèle, avec le trait rouge.',
        fichiers:
          'profile/ProfileTabs.tsx, Settings/SourcePriorityPanel.tsx, HLSPlayerSettingsPanel.tsx, FranceTV/FranceTVPlayer.tsx, pages/Top10Page.tsx, legacy/MovieDetailsLegacy.tsx, legacy/TVDetailsLegacy.tsx',
      },
      {
        titre: 'Curseurs',
        ou: 'Site',
        prepare: true,
        texte: 'Deux modèles communs, et celui du navigateur dans le lecteur.',
        but: 'Un seul modèle, utilisable au doigt et au clavier.',
        fichiers: 'ui/SmoothRange.tsx, CustomSlider.tsx, HLSPlayerSettingsPanel.tsx, LiveTVPlayer.tsx, FloatingPlayer.tsx, pages/SettingsPage.tsx',
      },
      {
        titre: 'Cases à cocher',
        ou: 'Site',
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
        titre: 'Boutons rouges',
        ou: 'Site',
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
        ou: 'Site',
        prepare: true,
        texte: 'Des gris bleutés se mélangent à des noirs presque pareils.',
        aujourdhui: (
          <>
            <Box c="#1f2937" n="#1f2937" />
            <Box c="#111827" n="#111827" />
            <Box c="#141414" n="#141414" />
            <Box c="#1a1a1a" n="#1a1a1a" />
            <Box c="#262626" n="#262626" />
          </>
        ),
        but: (
          <>
            <Box c={NUANCES['gray-900']} n={NUANCES['gray-900']} />
            <Box c={NUANCES['gray-800']} n={NUANCES['gray-800']} />
          </>
        ),
        fichiers: 'tailwind.config.js, et des couleurs écrites à la main dans src/',
      },
      {
        titre: 'Contour au clavier',
        ou: 'Site',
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
        ou: 'Site',
        prepare: true,
        texte: 'La touche Échap ferme certaines fenêtres, mais pas la plus courante.',
        aujourdhui: 'Échap ne fait rien dans la fenêtre commune.',
        but: 'Échap ferme toujours la fenêtre du dessus.',
        fichiers: 'ui/reusable-modal.tsx, ui/dialog.tsx',
      },
      {
        titre: 'Autres couleurs pour agir',
        ou: 'Site',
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
        titre: 'Modes audio du lecteur',
        ou: 'Site',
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
        ou: 'Site',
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
        ou: 'Site',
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
        titre: 'Étoile « À voir »',
        ou: 'Site',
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
        ou: 'Site, téléphone',
        prepare: true,
        texte: 'Dans la recherche, la liste n’affiche pas le choix en cours.',
        aujourdhui: <span className="rounded-lg border border-white/10 px-3 py-2 text-sm">Sélectionner…</span>,
        but: 'Le nombre choisi est affiché.',
        fichiers: 'pages/Search.tsx',
      },
      {
        titre: 'Site ouvert sur une télé',
        ou: 'Site, télé',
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
        titre: 'Appli mobile',
        ou: 'Téléphone',
        prepare: true,
        texte: 'Du violet dans les paramètres, la mise à jour et les erreurs.',
        aujourdhui: <Pic tel n="ap-mobile" alt="Aujourd’hui" />,
        but: (
          <>
            <Tog c={NUANCES['red-600']} />
            <Btn>Mettre à jour</Btn>
          </>
        ),
      },
      {
        titre: 'Extension',
        ou: 'Navigateur',
        prepare: true,
        texte: 'De l’indigo sur toute la fenêtre.',
        aujourdhui: <Pic tel n="ap-ext" alt="Aujourd’hui" />,
        but: 'Les mêmes rouges et les mêmes noirs que le site.',
      },
      {
        titre: 'Entre les télés',
        ou: 'Android TV, Apple TV, LG',
        prepare: true,
        texte: 'L’interrupteur de l’Apple TV, les couleurs et les lettres de profil, l’arrondi et le fond des panneaux ne sont pas les mêmes partout.',
        but: 'Les mêmes sur les trois télés.',
      },
      {
        titre: 'Fenêtre de question à la télé',
        ou: 'Android TV, LG',
        prepare: true,
        texte: 'La même question est dans une boîte au centre sur Android TV, et en page pleine sur LG.',
        but: 'La boîte au centre, sur les trois télés.',
      },
      {
        titre: 'Message plein écran à la télé',
        ou: 'Apple TV',
        texte: '« Contenu restreint », les erreurs et les pages vides sont au centre sur l’Apple TV, et à gauche sur Android TV et LG.',
        but: 'À gauche, à la même place sur les trois télés.',
        fichiers: 'app-tvos/MovixTV/UI/Browse/BrowseScreen.swift (MessageView)',
      },
      {
        titre: 'Espaces à la télé',
        ou: 'Android TV, Apple TV, LG',
        texte: 'Entre deux lignes d’affiches, l’écart va de 32 à 76 px selon la page. Derrière une question, LG assombrit à 86 % et Android TV à 80 %.',
        but: 'Les mesures de la partie « Places », sur les trois télés.',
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
        ou: 'Site',
        prepare: true,
        texte: 'Son style est recopié dans sept pages. Une nouvelle page qui l’oublie a un titre sans style.',
        but: 'Un seul style, dans la feuille commune.',
        fichiers:
          'pages/Home.tsx, Movies.tsx, TVShows.tsx, Anime.tsx, ProviderContent.tsx, legacy/MovieDetailsLegacy.tsx, legacy/TVDetailsLegacy.tsx',
      },
      {
        titre: 'Tu ou vous',
        ou: 'Site',
        texte: 'Environ 400 textes disent « vous ». Les autres, et les télés, disent « tu ».',
        but: '« Tu » partout. Les nouveaux textes le font déjà.',
      },
      {
        titre: 'Éléments qui ne servent plus',
        ou: 'Site',
        prepare: true,
        texte: 'Aucun autre fichier ne les utilise.',
        but: 'Les retirer, après vérification.',
        fichiers: 'WatchButton.tsx, ContentRow.tsx, GenreFilter.tsx, ui/Tabs.tsx',
      },
    ],
  ],
  [
    'voulus',
    'Écarts voulus',
    [
      {
        titre: 'Anciennes fiches',
        ou: 'Site',
        voulu: true,
        texte: 'L’ancien dessin des fiches, à choisir dans les Paramètres, garde ses propres boutons, onglets et couleurs. C’est un choix du projet.',
        but: 'Ne pas y toucher. Un nouvel écran ne reprend rien de ce dessin.',
        fichiers: 'legacy/MovieDetailsLegacy.tsx, legacy/TVDetailsLegacy.tsx',
      },
      {
        titre: 'Boutons dorés',
        ou: 'Site',
        voulu: true,
        texte: 'Les boutons du VIP et des dons sont dorés, pas rouges. C’est un choix du projet.',
        but: 'Le doré seulement pour le VIP et les dons.',
        fichiers: 'pages/VipPage.tsx, pages/VipDonatePage.tsx…',
      },
      {
        titre: 'Lecteur d’Apple',
        ou: 'Apple TV',
        voulu: true,
        texte: 'C’est le lecteur d’Apple : barre de lecture, menus et boutons ont son dessin. Il apporte les gestes de la télécommande, la vitesse et le choix du son.',
        but: 'Garder celui d’Apple. Ce que Movix ajoute par-dessus, comme la carte de l’épisode suivant ou les messages, suit nos règles.',
        fichiers: 'app-tvos/MovixTV/UI/Player/PlayerScreen.swift, PlayerMenus.swift, UI/Live/LivePlayerScreen.swift',
      },
      {
        titre: 'Recherche et clavier',
        ou: 'Apple TV',
        voulu: true,
        texte: 'Le clavier et le champ de recherche sont ceux d’Apple, pour la dictée et la saisie depuis un iPhone.',
        but: 'Garder ceux d’Apple. Les résultats et le reste de la page suivent nos règles.',
        fichiers: 'app-tvos/MovixTV/UI/Search/SystemSearch.swift',
      },
      {
        titre: 'Écrire un message',
        ou: 'Apple TV',
        voulu: true,
        texte: 'Dans une WatchParty, le message s’écrit dans la fenêtre d’Apple, car le clavier s’ouvre par-dessus la vidéo qui continue.',
        but: 'Seulement pour écrire dans le lecteur. Toute autre question utilise la boîte de Movix.',
        fichiers: 'app-tvos/MovixTV/UI/Party/PartyMenu.swift',
      },
      {
        titre: 'Appui long sur une carte',
        ou: 'Apple TV',
        voulu: true,
        texte: 'Le menu qui s’ouvre est celui du système.',
        but: 'Garder celui d’Apple.',
        fichiers: 'app-tvos/MovixTV/UI/Components/CardMenu.swift',
      },
      {
        titre: 'Icônes',
        ou: 'Apple TV',
        voulu: true,
        texte: 'Les icônes sont celles du système, dessinées par Apple.',
        but: 'Même sens et même place que sur les autres télés, avec le dessin d’Apple.',
      },
      {
        titre: 'Gérer les profils',
        ou: 'Apple TV',
        voulu: true,
        texte: 'Les boutons sont écrits, sans icône. Android TV et LG montrent un crayon sur chaque profil. C’est un choix du projet.',
        but: 'Des boutons sans icône sur l’Apple TV, le crayon ailleurs.',
      },
      {
        titre: 'Son 5.1',
        ou: 'Android TV',
        voulu: true,
        texte: 'Le son Dolby Digital 5.1 est proposé seulement sur Android TV.',
        but: 'Ne pas l’afficher là où il n’existe pas.',
      },
      {
        titre: 'Carte CinéGraph',
        ou: 'Site',
        voulu: true,
        texte: 'Le site dessine les liens entre les films. À la télé, les mêmes films sont en rangées, une par raison, pour la télécommande.',
        but: 'Mêmes raisons et mêmes couleurs, deux dessins.',
        fichiers: 'src/components/cinegraph/zones.ts',
      },
      {
        titre: 'Souris et télécommande',
        ou: 'Tous',
        voulu: true,
        texte:
          'Le site a un en-tête, le survol et l’étoile au coin des cartes. La télé a un menu à gauche et l’appui long, car la télécommande va d’un élément à l’autre.',
        but: 'Mêmes mots et mêmes actions, chacun avec son geste.',
      },
      {
        titre: 'Bandeau',
        ou: 'Tous',
        voulu: true,
        texte:
          'Le site fait défiler des titres avec leurs boutons. À la télé, le bandeau montre la carte choisie, et OK ouvre sa fiche : il n’a pas de bouton.',
        but: 'Deux bandeaux, mêmes infos sous le titre.',
      },
      {
        titre: 'Bouton principal',
        ou: 'Tous',
        voulu: true,
        texte:
          'La télé écrit « Regarder » et lance la lecture. Le site peut dire « Commencer S1 É1 », et une saga y ouvre la fiche.',
        but: '« Reprendre » est le même partout.',
      },
      {
        titre: 'Repère « Vu »',
        ou: 'Tous',
        voulu: true,
        texte:
          'La télé met une coche, le site écrit « Vu ». L’avancement d’une saga a aussi son dessin sur chaque écran.',
        but: 'Le même sens partout.',
      },
      {
        titre: 'Fiche',
        ou: 'Site',
        voulu: true,
        texte:
          'Télécharger, Partager, J’aime, les onglets, le choix entre cartes, liste et menu pour les épisodes, et les alertes de sortie existent seulement sur le site.',
        but: 'Leur absence à la télé n’est pas un oubli.',
      },
      {
        titre: 'Recherche',
        ou: 'Tous',
        voulu: true,
        texte:
          'Le site propose des titres pendant la frappe et a ses filtres. La télé montre les résultats tout de suite, car valider coûte des touches ; ses filtres sont dans Explorer, « Filtrer ».',
        but: 'La dictée dépend de chaque télé.',
      },
      {
        titre: 'Explorer',
        ou: 'Tous',
        voulu: true,
        texte:
          'Un menu sur le site, une page à la télé. Les pages 4K, Suggestions et France TV sont seulement sur le site pour l’instant.',
        but: 'Même ordre et mêmes noms pour les pages communes.',
      },
      {
        titre: 'Filtres d’Explorer',
        ou: 'Android TV, Apple TV, LG',
        voulu: true,
        texte:
          'Six filtres et cinq tris, un seul choix à la fois, Films ou Séries. Plus simple à la télécommande. Le site garde tous les siens, avec sa vue en liste.',
        but: 'Une seule grille à la télé.',
      },
      {
        titre: 'Top 10, sagas, calendrier, hasard',
        ou: 'Tous',
        voulu: true,
        texte:
          'La télé montre l’essentiel : affiches et rang, grille de sagas, quatre filtres de calendrier, tirage direct. Le site garde le tri, les chiffres, les explications, le calendrier du mois et la roue animée.',
        but: 'Mêmes titres et même ordre.',
      },
      {
        titre: 'Mon année et Demandes',
        ou: 'Tous',
        voulu: true,
        texte:
          'Le site raconte l’année avec une animation, un quiz et de la musique. La télé la montre sur une seule page. Pour les demandes, la télé a deux tris et des affiches sans titre. Proposer et voter se font sur le site.',
        but: 'Mêmes chiffres et mêmes états.',
      },
      {
        titre: 'Listes et compte',
        ou: 'Site',
        voulu: true,
        texte:
          'Partager, publier, voter, ranger une liste, filtrer « Ma liste », voir l’historique, les alertes et les appareils se font sur le site. La télé peut copier une liste.',
        but: 'À la télé, « Ma liste » a des affiches seules.',
      },
      {
        titre: 'Lecteur',
        ou: 'Site, Android TV, LG',
        voulu: true,
        texte:
          'Le site a plus de réglages : formats d’image, style détaillé des sous-titres, courbe des moments, ordre des sources. La télé a les choix courants. Sa barre grossit quand elle est choisie.',
        but: 'La télé suit les choix du compte pour passer l’intro.',
      },
      {
        titre: 'Fin de vidéo',
        ou: 'Tous',
        voulu: true,
        texte:
          'Sans suite, la télé ferme le lecteur. Le site propose un film. L’écran « Vous regardez toujours ? » garde l’image de l’épisode, sans boîte. C’est un choix du projet.',
        but: '« Continuer » est choisi d’office sur cet écran.',
      },
      {
        titre: 'TV en direct',
        ou: 'Tous',
        voulu: true,
        texte:
          'La télé montre seulement les chaînes qu’elle peut lire : certaines s’ouvrent dans une page web. Reprendre y ramène au direct ; sur le site, un bouton le propose. L’avertissement et l’encart VIP restent sur le site.',
        but: 'Ne pas montrer une chaîne qui ne marchera pas.',
      },
      {
        titre: 'WatchParty',
        ou: 'Tous',
        voulu: true,
        texte:
          'La télé a une seule page, un code QR pour inviter et cherche sa propre source du même titre, car beaucoup de vidéos sont liées à un appareil. Le site garde l’étape du pseudo, l’aide et le partage du lien.',
        but: 'Mêmes règles de lecture. « Rejoindre » apparaît à partir d’une seconde d’écart.',
      },
      {
        titre: 'Code parental',
        ou: 'Tous',
        voulu: true,
        texte:
          'Quatre cases sur le site, un pavé à la télé. Sans compte, la limite existe seulement sur les télés, car elles servent à toute la famille.',
        but: 'Même limite et mêmes mots.',
      },
      {
        titre: 'Paramètres',
        ou: 'Tous',
        voulu: true,
        texte:
          'Le site a bien plus de réglages, avec une recherche. Ils suivent le profil sur le site, et restent sur la télé à la télé, car elle est partagée. La langue aussi.',
        but: 'La télé garde les réglages utiles, plus ceux de son menu de gauche.',
      },
      {
        titre: 'Système de l’Apple TV',
        ou: 'Apple TV',
        voulu: true,
        texte:
          'La rangée de l’écran d’accueil, la veille, l’avatar par appui long, l’interrupteur du DNS chiffré et la mise à jour par code QR viennent du système d’Apple ou de ses limites.',
        but: 'Les autres télés font sans, ou le font seules.',
      },
      {
        titre: 'Appli mobile',
        ou: 'Téléphone',
        voulu: true,
        texte:
          'L’appli montre le site. Elle ajoute ses propres réglages de navigateur et sa mise à jour.',
        but: 'Deux fonds seulement : #0a0a0a et #151515.',
      },
      {
        titre: 'Décor de saison',
        ou: 'Site',
        voulu: true,
        texte:
          'Noël et Halloween changent le décor du site seulement.',
        but: 'Les règles valent hors décor.',
      },
    ],
  ],
];
const Side = ({ n, children }: { n: string; children: React.ReactNode }) => (
  <div className="min-w-0 rounded-xl border border-white/10 p-4">
    <p className="mb-3 text-xs text-white/55">{n}</p>
    <div className="flex flex-wrap items-center gap-3 text-[15px] text-white/80">{children}</div>
  </div>
);
export const Groupe = ({ id, nom, liste }: { id: string; nom: string; liste: Incoherence[] }) => (
  <>
    <H id={id} t={nom} />
    <ul className="mt-2 divide-y divide-white/10">
      {liste.map((g) => (
        <li key={g.titre} className="py-8">
          <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <h3 className="text-lg font-semibold">{g.titre}</h3>
            <span className="text-sm text-white/55">{g.ou}</span>
            <span
              className={`ml-auto rounded-full px-3 py-1 text-xs font-medium ${g.corrige ? 'bg-green-500/15 text-green-400' : g.prepare ? 'bg-yellow-500/15 text-yellow-300' : 'bg-white/10 text-white/80'}`}
            >
              {g.voulu ? 'Voulu' : g.corrige ? 'Corrigé' : g.prepare ? 'En préparation' : 'À corriger'}
            </span>
          </div>
          <p className="mt-1 max-w-2xl text-[15px] leading-relaxed text-white/70">{g.texte}</p>
          <div className={`mt-4 grid gap-4 ${g.aujourdhui ? 'md:grid-cols-2' : ''}`}>
            {g.aujourdhui && <Side n="Aujourd’hui">{g.aujourdhui}</Side>}
            <Side n={g.voulu ? 'La règle' : 'Le but'}>{g.but}</Side>
          </div>
          {g.fichiers && (
            <p className="mt-3">
              <Path p={g.fichiers} />
            </p>
          )}
        </li>
      ))}
    </ul>
  </>
);
