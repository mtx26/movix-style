import type { ComponentType, ReactNode } from 'react';
import type { Pour } from '../page/morceaux';
import { Communs, Rules } from './regles';
import { Colors, CouleursSite } from './couleurs';
import { TextS } from './textes';
import { Shapes } from './formes';
import { Places, PlacesTele } from './places';
import { Mots } from './mots';
import { Devices } from './tele';
import { AppleTv, IPhone, Lecture } from './appareils';
import { Buttons } from './exemples/boutons';
import { Fields } from './exemples/champs';
import { Cards } from './exemples/cartes';
import { Labels } from './exemples/etiquettes';
import { Windows } from './exemples/fenetres';
import { Waiting } from './exemples/attente';
import { Player } from './exemples/lecteur';
import { Pages } from './exemples/pages';
import { TvCartes, TvElements, TvLecteur } from './exemples/elements-tele';
import { DeviceShots } from './exemples/televiseurs';
import { Logos } from './exemples/logos';
import { ancreEcart } from '../page/morceaux';
import { ECARTS, EcartsDe, EcartsVoulus } from './ecarts-voulus';
import { Groupe, INCOHERENCES } from './incoherences';

/** `ancres` : les autres adresses qui mènent à cette partie. */
type Partie = { id: string; nom: string; Contenu: ComponentType; ancres?: string[] };
type Etage = 'partout' | 'appareils' | 'voulus' | 'corriger';
/** `pour` : l'étiquette de toutes les règles de la page, sauf celles qui disent la leur. */
type Page = { id: string; etage: Etage; nom: string; titre: string; intro: ReactNode; pour: Pour; parties: Partie[]; ancres?: string[] };

const toutes = INCOHERENCES.flatMap(([, , liste]) => liste);
const preparees = toutes.filter((i) => i.prepare).length;
/** Groupes vidés : leurs liens mènent au groupe voisin. */
const ANCIENNES: Record<string, string[]> = { site: ['doublons', 'code'] };
const ecartsDe = (id: string, ...qui: Pour[]): Partie => ({ id, nom: 'Écarts voulus', Contenu: () => <EcartsDe id={id} qui={qui} /> });

/** Les trois étages, puis ce qui reste à corriger, à part. `long` : ajouté quand il y a la place. */
export const ETAGES: { id: Etage; nom: string; long?: string }[] = [
  { id: 'partout', nom: 'Partout' },
  { id: 'appareils', nom: 'Appareils' },
  { id: 'voulus', nom: 'Écarts', long: 'voulus' },
  { id: 'corriger', nom: 'À corriger' },
];

// Les pages et leurs parties, dans l'ordre. Le premier étage où une règle est vraie est le bon : elle n'est écrite que là.
// L'id d'une partie est aussi celui de son titre (<H id="…">) : il sert de lien, comme #boutons. Ne pas changer un id.
export const SOMMAIRE: Page[] = [
  {
    id: 'regles',
    etage: 'partout',
    nom: 'Partout',
    titre: 'Partout',
    intro: 'Ce qui est vrai sur tous les appareils. À lire en premier, pour tout nouvel écran.',
    pour: 'Partout',
    parties: [
      { id: 'principes', nom: 'Principes', Contenu: Rules },
      { id: 'couleurs', nom: 'Couleurs', Contenu: Colors },
      { id: 'mots', nom: 'Mots et ordre', Contenu: Mots, ancres: ['mots-communs', 'ordre', 'ecrans'] },
      { id: 'communs', nom: 'Éléments communs', Contenu: Communs, ancres: ['ecart-fin-de-video'] },
      { id: 'logos', nom: 'Logos', Contenu: Logos },
    ],
  },
  {
    id: 'appareils',
    etage: 'appareils',
    nom: 'Vue d’ensemble',
    titre: 'Par appareil',
    intro: 'Seulement ce qui s’ajoute ou change. Le reste est dans « Partout ».',
    pour: 'Partout',
    parties: [{ id: 'lecture', nom: 'Quoi lire', Contenu: Lecture }],
  },
  {
    id: 'exemples',
    etage: 'appareils',
    nom: 'Site',
    titre: 'Le site',
    intro: 'Sur ordinateur et au téléphone. Les vrais composants, déjà corrigés ici selon les règles. Chaque élément est montré, puis ses règles sont dessous.',
    pour: 'Site',
    parties: [
      { id: 'couleurs-site', nom: 'Fonds et textes', Contenu: CouleursSite },
      { id: 'textes', nom: 'Tailles de texte', Contenu: TextS },
      { id: 'formes', nom: 'Formes', Contenu: Shapes },
      { id: 'boutons', nom: 'Boutons', Contenu: Buttons },
      { id: 'champs', nom: 'Champs', Contenu: Fields },
      { id: 'cartes', nom: 'Cartes', Contenu: Cards },
      { id: 'etiquettes', nom: 'Étiquettes', Contenu: Labels },
      { id: 'fenetres', nom: 'Fenêtres', Contenu: Windows },
      { id: 'attente', nom: 'Messages', Contenu: Waiting },
      { id: 'lecteur', nom: 'Lecteur', Contenu: Player },
      { id: 'places', nom: 'Places et ordre', Contenu: Places },
      { id: 'pages', nom: 'Pages', Contenu: Pages },
      ecartsDe('voulus-site', 'Site'),
    ],
  },
  {
    id: 'teles',
    etage: 'appareils',
    nom: 'Toutes les télés',
    titre: 'Toutes les télés',
    intro: 'Ce qui vaut pour Android TV, Apple TV et LG à la fois.',
    pour: 'Toutes les télés',
    parties: [
      { id: 'tele', nom: 'L’essentiel', Contenu: Devices },
      { id: 'place-tele', nom: 'Places et ordre', Contenu: PlacesTele },
      { id: 'elements-tele', nom: 'Boutons', Contenu: TvElements },
      { id: 'tele-cartes', nom: 'Cartes', Contenu: TvCartes },
      { id: 'tele-lecteur', nom: 'Lecteur', Contenu: TvLecteur },
      { id: 'televiseurs', nom: 'Photos', Contenu: DeviceShots },
      ecartsDe('voulus-teles', 'Toutes les télés'),
    ],
  },
  {
    id: 'apple-tv',
    etage: 'appareils',
    nom: 'Apple TV',
    titre: 'Apple TV',
    intro: 'Ce qui s’ajoute à « Partout » et à « Toutes les télés ».',
    pour: 'Apple TV',
    parties: [{ id: 'apple-tv-salon', nom: 'Salon', Contenu: AppleTv }, ecartsDe('voulus-apple-tv', 'Apple TV')],
  },
  {
    id: 'iphone',
    etage: 'appareils',
    nom: 'iPhone',
    titre: 'iPhone',
    intro: 'L’appli iPhone native, en préparation. Ce qui s’ajoute à « Partout ».',
    pour: 'iPhone',
    parties: [{ id: 'iphone-bases', nom: 'Couleurs et formes', Contenu: IPhone }, ecartsDe('voulus-iphone', 'iPhone')],
  },
  {
    id: 'voulus',
    etage: 'voulus',
    nom: 'Écarts voulus',
    titre: 'Les écarts voulus',
    intro: 'Ce qui change exprès d’un appareil à l’autre, en images, et pourquoi. Une différence absente d’ici et de la page de l’appareil est une erreur.',
    pour: 'Partout',
    parties: ECARTS.map(([id, nom, liste, petites]) => ({
      id,
      nom,
      Contenu: () => <EcartsVoulus id={id} nom={nom} liste={liste} petites={petites} />,
      ancres: liste.map((e) => ancreEcart(e.titre)),
    })),
  },
  {
    id: 'incoherences',
    etage: 'corriger',
    nom: 'À corriger',
    titre: 'À corriger',
    intro: `Ce ne sont pas des règles : ce qui ne les suit pas encore dans Movix. ${toutes.length} à corriger, dont ${preparees} avec une correction en préparation. La page décrit Movix avec les changements déjà proposés au projet officiel. État au 2 janvier 2027.`,
    pour: 'Partout',
    parties: INCOHERENCES.map(([id, nom, liste]) => ({ id, nom, Contenu: () => <Groupe id={id} nom={nom} liste={liste} />, ancres: ANCIENNES[id] })),
  },
];
