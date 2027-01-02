import { NUANCES } from './nuances';
import { H, Path, Couleurs, Regles } from '../page/morceaux';

export const Devices = () => (
  <>
    <H id="tele" t="L’essentiel de la télé">
      Les mêmes rouges, noirs et blancs que le site. Les noirs et les blancs sont en préparation : voir « Noirs, blancs, notes et coins », dans « À corriger ». À la télé, la taille du texte et les polices changent pour se lire de loin.
    </H>
    <Couleurs
      liste={[
        { role: 'Crochets, avancement, interrupteurs', classe: 'Red', valeur: NUANCES['red-600'] },
        { role: 'Fond', classe: 'Ink', valeur: NUANCES.black },
        { role: 'Panneau', classe: 'Panel', valeur: NUANCES['gray-800'] },
        { role: 'Texte, élément choisi', classe: 'Text', valeur: '#ffffff' },
        { role: 'Texte secondaire', classe: 'Muted', valeur: '#a1a1a1' },
      ]}
    />
    <figure data-fiche className="mt-8 max-w-xl">
      <figcaption className="mb-3 text-[15px] font-medium">Fond et panneau, l’un sur l’autre</figcaption>
      <div className="rounded-xl border border-white/10 p-5 text-sm" style={{ background: NUANCES.black }}>
        Fond
        <div className="mt-3 rounded-xl p-5" style={{ background: NUANCES['gray-800'] }}>
          Panneau
        </div>
      </div>
    </figure>
    <Regles
      liste={[
        ['Polices', 'Bricolage Grotesque pour les titres, Instrument Sans pour le reste.'],
        ['Écran', 'Écran dessiné en 1920 × 1080.'],
        ['Élément visé', 'Il reste clair : la télécommande doit le montrer de loin.'],
        ['Arrondis', 'Cartes et images 12 px, comme sur le site. Fenêtres 28 px, menu d’appui long et invitation compris.', { prepare: true }],
        ['Mouvements', 'Une ligne de réglage pressée se réduit à 97 %. Un élément choisi qui grandit prend 6 % de plus.'],
      ]}
    />
    <p className="mt-4">
      <Path p="app-tv/…/ui/theme/Theme.kt, app-tvos/MovixTV/Theme/Theme.swift, app-webos/src/app/ui/style.css" />
    </p>
  </>
);
