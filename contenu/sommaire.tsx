import type { ComponentType } from 'react';
import { Rules } from './regles';
import { Colors } from './couleurs';
import { TextS } from './textes';
import { Shapes } from './formes';
import { Places } from './places';
import { Mots } from './mots';
import { Devices } from './tele';
import { Buttons } from './exemples/boutons';
import { Fields } from './exemples/champs';
import { Cards } from './exemples/cartes';
import { Labels } from './exemples/etiquettes';
import { Windows } from './exemples/fenetres';
import { Waiting } from './exemples/attente';
import { Player } from './exemples/lecteur';
import { Pages } from './exemples/pages';
import { TvElements } from './exemples/elements-tele';
import { DeviceShots } from './exemples/televiseurs';
import { Logos } from './exemples/logos';
import { Groupe, INCOHERENCES } from './incoherences';

type Partie = { id: string; nom: string; Contenu: ComponentType };
type Onglet = { id: string; nom: string; titre: string; intro: string; parties: Partie[] };

const toutes = INCOHERENCES.flatMap(([, , liste]) => liste);
const preparees = toutes.filter((i) => i.prepare && !i.corrige).length;
const voulues = toutes.filter((i) => i.voulu).length;
const corrigees = toutes.filter((i) => i.corrige).length;

// Les onglets et leurs parties, dans l'ordre de la page.
// L'id d'une partie est aussi celui de son titre (<H id="…">) : il sert de lien, comme #boutons.
export const SOMMAIRE: Onglet[] = [
  {
    id: 'regles',
    nom: 'Règles',
    titre: 'Les règles',
    intro: 'Ce qu’il faut suivre pour tout nouvel écran, sur tous les appareils.',
    parties: [
      { id: 'principes', nom: 'Principes', Contenu: Rules },
      { id: 'couleurs', nom: 'Couleurs', Contenu: Colors },
      { id: 'textes', nom: 'Textes', Contenu: TextS },
      { id: 'formes', nom: 'Formes', Contenu: Shapes },
      { id: 'places', nom: 'Places', Contenu: Places },
      { id: 'mots', nom: 'Mots', Contenu: Mots },
      { id: 'tele', nom: 'Télé', Contenu: Devices },
    ],
  },
  {
    id: 'exemples',
    nom: 'Exemples',
    titre: 'Les exemples',
    intro:
      'Les vrais composants du site, déjà corrigés ici selon les règles. Sous chacun : son fichier, et souvent un bouton pour copier son code.',
    parties: [
      { id: 'boutons', nom: 'Boutons', Contenu: Buttons },
      { id: 'champs', nom: 'Champs', Contenu: Fields },
      { id: 'cartes', nom: 'Cartes', Contenu: Cards },
      { id: 'etiquettes', nom: 'Étiquettes', Contenu: Labels },
      { id: 'fenetres', nom: 'Fenêtres', Contenu: Windows },
      { id: 'attente', nom: 'Attente', Contenu: Waiting },
      { id: 'lecteur', nom: 'Lecteur', Contenu: Player },
      { id: 'pages', nom: 'Pages', Contenu: Pages },
      { id: 'elements-tele', nom: 'Éléments de télé', Contenu: TvElements },
      { id: 'televiseurs', nom: 'Télés', Contenu: DeviceShots },
      { id: 'logos', nom: 'Logos', Contenu: Logos },
    ],
  },
  {
    id: 'incoherences',
    nom: 'Incohérences',
    titre: 'Les incohérences',
    intro: `Ce qui ne suit pas encore les règles dans Movix : ${toutes.length - corrigees - voulues} à corriger, dont ${preparees} avec une correction en préparation, ${corrigees} corrigée${corrigees > 1 ? 's' : ''}, ${voulues} voulue${voulues > 1 ? 's' : ''}. État au 31 décembre 2026.`,
    parties: INCOHERENCES.map(([id, nom, liste]) => ({ id, nom, Contenu: () => <Groupe id={id} nom={nom} liste={liste} /> })),
  },
];
