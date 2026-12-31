import { NUANCES } from './nuances';
import React from 'react';
import { Star } from 'lucide-react';
import { Switch } from '@/components/ui/switch';
import { noop, H, Path, Pic } from '../page/morceaux';

// Une ligne par défaut du vrai code. Quand il est corrigé dans Movix : corrige: true.
// Les couleurs d'aujourd'hui sont écrites en dur : les composants de cette page sont déjà corrigés.
type Incoherence = {
  titre: string;
  ou: string;
  texte: string;
  aujourdhui?: React.ReactNode;
  but: React.ReactNode;
  fichiers?: string;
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
const Choice = ({ bg, color }: { bg: string; color: string }) => (
  <span className="block w-40 rounded-lg border border-white/10 p-1 text-sm">
    <span className="block px-3 py-1.5 text-white/60">Français</span>
    <span className="block rounded-md px-3 py-1.5" style={{ background: bg, color }}>
      Anglais ✓
    </span>
  </span>
);
export const INCOHERENCES: [string, string, Incoherence[]][] = [
  [
    'site',
    'Site',
    [
      {
        titre: 'Interrupteurs',
        ou: 'Site',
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
          'ui/switch.tsx, Settings/SettingsToggle.tsx, SourceCard.tsx, LanguageCard.tsx, OverrideModal.tsx, PerformanceSettings.tsx, HLSPlayerSettingsPanel.tsx, subtitles/SubtitleDelayControl.tsx',
      },
      {
        titre: 'Boutons rouges',
        ou: 'Site',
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
        titre: 'Choix dans une liste',
        ou: 'Site',
        texte: 'Le choix en cours est bleu dans la liste des filtres, blanc dans les deux autres.',
        aujourdhui: <Choice bg="rgba(37,99,235,.2)" color="#93c5fd" />,
        but: <Choice bg="rgb(var(--movix-red-600) / .2)" color="#fff" />,
        fichiers: 'CustomDropdown.tsx, ui/select.tsx, details/DetailsSelect.tsx',
      },
      {
        titre: 'Fermer une fenêtre',
        ou: 'Site',
        texte: 'La touche Échap ferme certaines fenêtres, mais pas la plus courante.',
        aujourdhui: 'Échap ne fait rien dans la fenêtre commune.',
        but: 'Échap ferme toujours la fenêtre du dessus.',
        fichiers: 'ui/reusable-modal.tsx, ui/dialog.tsx',
      },
      {
        titre: 'Coins des fenêtres',
        ou: 'Site',
        texte: 'Les deux modèles de fenêtre n’ont pas le même arrondi.',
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
        but: (
          <span className="grid h-16 w-24 place-items-center border border-white/20 text-xs" style={{ borderRadius: 16 }}>
            16 px
          </span>
        ),
        fichiers: 'ui/reusable-modal.tsx, ui/dialog.tsx',
      },
      {
        titre: 'Bleu et violet pour agir',
        ou: 'Site',
        texte: 'Des boutons et des liens sont encore bleus, violets ou indigo.',
        aujourdhui: (
          <>
            <Btn c="#2563eb">Créer</Btn>
            <Btn c="#9333ea">Créer</Btn>
            <Btn c="#4f46e5">Créer</Btn>
          </>
        ),
        but: <Btn>Créer</Btn>,
        fichiers: 'AddToListMenu.tsx et plusieurs pages, à trier une par une',
      },
      {
        titre: 'Modes audio du lecteur',
        ou: 'Site',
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
        texte: 'Dans le lecteur, le bouton principal est blanc, avec des coins de 4 px. Correction en préparation.',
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
        texte: 'Dans la recherche, la liste n’affiche pas le choix en cours.',
        aujourdhui: <span className="rounded-lg border border-white/10 px-3 py-2 text-sm">Sélectionner…</span>,
        but: 'Le nombre choisi est affiché.',
        fichiers: 'pages/Search.tsx',
      },
      {
        titre: 'Site ouvert sur une télé',
        ou: 'Site, télé',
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
        texte: 'De l’indigo sur toute la fenêtre.',
        aujourdhui: <Pic tel n="ap-ext" alt="Aujourd’hui" />,
        but: 'Les mêmes rouges et les mêmes noirs que le site.',
      },
      {
        titre: 'Entre les télés',
        ou: 'Android TV, Apple TV, LG',
        texte: 'L’interrupteur de l’Apple TV, les couleurs et les lettres de profil, l’arrondi et le fond des panneaux ne sont pas les mêmes partout. Correction en préparation.',
        but: 'Les mêmes sur les trois télés.',
      },
      {
        titre: 'Fenêtre de question à la télé',
        ou: 'Android TV, LG',
        texte: 'La même question est dans une boîte au centre sur Android TV, et en page pleine sur LG. Correction en préparation.',
        but: 'La boîte au centre, sur les trois télés.',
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
        texte: 'Son style est recopié dans sept pages. Une nouvelle page qui l’oublie a un titre sans style.',
        but: 'Un seul style, dans la feuille commune.',
        fichiers:
          'pages/Home.tsx, Movies.tsx, TVShows.tsx, Anime.tsx, ProviderContent.tsx, legacy/MovieDetailsLegacy.tsx, legacy/TVDetailsLegacy.tsx',
      },
      {
        titre: 'Éléments qui ne servent plus',
        ou: 'Site',
        texte: 'Aucun autre fichier ne les utilise.',
        but: 'Les retirer, après vérification.',
        fichiers: 'WatchButton.tsx, ContentRow.tsx, GenreFilter.tsx, ui/Tabs.tsx',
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
              className={`ml-auto rounded-full px-3 py-1 text-xs font-medium ${g.corrige ? 'bg-green-500/15 text-green-400' : 'bg-white/10 text-white/80'}`}
            >
              {g.corrige ? 'Corrigé' : 'À corriger'}
            </span>
          </div>
          <p className="mt-1 max-w-2xl text-[15px] leading-relaxed text-white/70">{g.texte}</p>
          <div className={`mt-4 grid gap-4 ${g.aujourdhui ? 'md:grid-cols-2' : ''}`}>
            {g.aujourdhui && <Side n="Aujourd’hui">{g.aujourdhui}</Side>}
            <Side n="Le but">{g.but}</Side>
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
