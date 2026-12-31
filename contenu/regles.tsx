import React from 'react';
import { Check, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { noop, H } from '../page/morceaux';

const REGLES: { nom: string; regle: string; exemple: React.ReactNode }[] = [
  {
    nom: 'Actif, action principale',
    regle: 'Rouge red-600, plus foncé au survol. Jamais bleu, violet, vert ou jaune. Seule exception : les boutons dorés du VIP et des dons.',
    exemple: <Button>Regarder</Button>,
  },
  {
    nom: 'Interrupteur',
    regle: 'Rouge allumé, gris éteint, rond blanc.',
    exemple: <Switch aria-label="Exemple" checked onCheckedChange={noop} />,
  },
  {
    nom: 'Fond',
    regle: 'Page noire. Fenêtres et panneaux en noir neutre gray-900, jamais bleuté.',
    exemple: <span className="block h-10 w-24 rounded-xl border border-white/10 bg-gray-900" />,
  },
  {
    nom: 'Contour clavier',
    regle: 'Blanc, avec un petit écart noir.',
    exemple: (
      <span className="rounded-[14px] bg-red-600 px-4 py-2 text-sm font-medium ring-2 ring-white ring-offset-2 ring-offset-black">
        Regarder
      </span>
    ),
  },
  {
    nom: 'Arrondi',
    regle: 'Boutons 14 px, petits boutons 10 px, champs 8 px, cartes 12 px, fenêtres 16 px, étiquettes et boutons d’icône ronds.',
    exemple: (
      <span className="flex gap-2">
        {[14, 8, 12, 16].map((r) => (
          <i key={r} className="h-10 w-10 border border-white/30 bg-white/10" style={{ borderRadius: r }} />
        ))}
      </span>
    ),
  },
  {
    nom: 'Fermer une fenêtre',
    regle: 'Croix, clic à côté et touche Échap. Échap ferme seulement celle du dessus.',
    exemple: <kbd className="rounded-md border border-white/40 px-2 py-1 font-mono text-sm">Échap</kbd>,
  },
  {
    nom: 'Autres couleurs',
    regle: 'Seulement pour dire quelque chose : jaune pour une note, vert pour réussi, ambre pour attention ou VIP.',
    exemple: (
      <span className="flex items-center gap-3">
        <Star className="h-5 w-5 text-yellow-400" fill="currentColor" />
        <Check className="h-5 w-5 text-green-400" />
      </span>
    ),
  },
];
export const Rules = () => (
  <>
    <H id="principes" t="Principes">
      À suivre pour tout écran, sur tous les appareils. Les trois télés sont pareilles. Entre le site et les télés, la présentation peut changer, pas les règles, les données ni les mots. Un écran différent se corrige. S’il a une bonne raison, elle est écrite dans « Écarts voulus ».
    </H>
    <ul className="mt-6 divide-y divide-white/10">
      {REGLES.map(({ nom, regle, exemple }) => (
        <li key={nom} className="grid items-center gap-3 py-5 md:grid-cols-[180px_minmax(0,1fr)_180px] md:gap-8">
          <h3 className="text-base font-semibold">{nom}</h3>
          <p className="text-[15px] leading-relaxed text-white/70">{regle}</p>
          <div className="md:justify-self-end">{exemple}</div>
        </li>
      ))}
    </ul>
  </>
);
