import { NUANCES } from './nuances';
import { H, Path, Couleurs } from '../page/morceaux';

export const Devices = () => (
  <>
    <H id="tele" t="Télé">
      Même rouge et mêmes noirs partout. À la télé, le texte et les polices changent pour se lire de loin.
    </H>
    <Couleurs
      liste={[
        { role: 'Crochets, avancement, interrupteurs', classe: 'Red', valeur: NUANCES['red-600'] },
        { role: 'Fond', classe: 'Ink', valeur: '#0a0a0a' },
        { role: 'Panneau', classe: 'Panel', valeur: '#151515' },
        { role: 'Texte, élément choisi', classe: 'Text', valeur: '#f4f4f0' },
        { role: 'Texte secondaire', classe: 'Muted', valeur: '#a1a1a1' },
      ]}
    />
    <ul className="mt-6 max-w-3xl list-disc space-y-2 pl-5 text-[15px] leading-relaxed text-white/70">
      <li>Polices : Bricolage Grotesque pour les titres, Instrument Sans pour le reste.</li>
      <li>Une carte ou un profil choisi se met entre les crochets rouges du logo et grandit de 6 %.</li>
      <li>Un bouton ou un menu choisi devient blanc cassé, texte noir.</li>
      <li>Paramètres : onglets arrondis avec un repère rouge pour la page ouverte, interrupteur pour oui ou non, boutons sans icône.</li>
      <li>Question : une boîte au centre, celle de Movix et pas celle du système. La réponse sans risque est choisie d’office.</li>
      <li>Message plein écran : à gauche, jamais au centre. Toutes les places sont dans « Places ».</li>
      <li>Menu de gauche : WatchParty a son icône, sous « TV en direct » (en préparation).</li>
      <li>
        Une page s’ouvre sur sa première carte, avec le titre de la page visible en entier, pas sur le champ de recherche ni sur le bouton du haut.
        Une carte CinéGraph s’ouvre sur « Voir la fiche » (en préparation sur Android TV et LG).
      </li>
      <li>Une page de recherche a son champ en haut. Une fiche ou une carte CinéGraph a son image de fond dans le coin droit.</li>
      <li>Un profil sans image montre une seule lettre, sur la même couleur partout.</li>
      <li>Écran dessiné en 1920 × 1080. Cartes : arrondi 14 px.</li>
      <li>L’utilisateur peut choisir une autre couleur que le rouge dans les paramètres.</li>
    </ul>
    <p className="mt-4">
      <Path p="app-tv/…/ui/theme/Theme.kt, app-tvos/MovixTV/Theme/Theme.swift, app-webos/src/app/ui/style.css" />
    </p>
  </>
);
