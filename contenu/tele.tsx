import { NUANCES } from './nuances';
import { H, Path, Couleurs, Regles } from '../page/morceaux';

export const Devices = () => (
  <>
    <H id="tele" t="L’essentiel de la télé">
      Même rouge partout. Les noirs de la télé sont un peu différents : fond #0a0a0a, panneau #151515. À la télé, le texte et les polices changent pour se lire de loin.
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
    <figure data-fiche className="mt-8 max-w-xl">
      <figcaption className="mb-3 text-[15px] font-medium">Fond et panneau, l’un sur l’autre</figcaption>
      <div className="rounded-xl border border-white/10 p-5 text-sm" style={{ background: '#0a0a0a' }}>
        Fond
        <div className="mt-3 rounded-[14px] p-5" style={{ background: '#151515' }}>
          Panneau
        </div>
      </div>
    </figure>
    <Regles
      liste={[
        ['Polices', 'Bricolage Grotesque pour les titres, Instrument Sans pour le reste.'],
        ['Écran', 'Écran dessiné en 1920 × 1080.'],
        ['Élément visé', 'Il reste clair : la télécommande doit le montrer de loin.'],
        ['Arrondis', 'Cartes et images 14 px, fenêtres 28 px, menu d’appui long et invitation compris.'],
        ['Mouvements', 'Une ligne de réglage pressée se réduit à 97 %. Un élément choisi qui grandit prend 6 % de plus.'],
      ]}
    />
    <p className="mt-4">
      <Path p="app-tv/…/ui/theme/Theme.kt, app-tvos/MovixTV/Theme/Theme.swift, app-webos/src/app/ui/style.css" />
    </p>
  </>
);
