import { Button } from '@/components/ui/button';
import { H, Phrases } from '../page/morceaux';
import { OuiNon } from './ouinon';

const PRINCIPES: { nom: string; regle: string; exemple?: React.ReactNode }[] = [
  {
    nom: 'Pareil partout',
    regle:
      'À suivre pour tout écran, sur tous les appareils. Les trois télés sont pareilles. Entre le site et les télés, la présentation peut changer, pas les règles, les données ni les mots. Les couleurs et les composants suivent toujours cette page.',
  },
  {
    nom: 'Site et télé',
    regle:
      'Le site se touche ou se clique. La télé se regarde de loin avec une télécommande. La place des éléments, les menus et les dessins peuvent donc changer.',
  },
  {
    nom: 'Un écran différent',
    regle: 'Il se corrige. S’il a une bonne raison, elle est écrite dans « Écarts voulus ».',
  },
  {
    nom: 'Action principale',
    regle:
      'Rouge plein red-600, plus foncé au survol, même pour « Supprimer ». Jamais rouge pâle sur rouge sombre, ni bleu, violet, vert ou jaune. Seule exception : les boutons dorés du VIP et des dons.',
    exemple: (
      <OuiNon
        oui={
          <>
            <Button>Regarder</Button>
            <Button variant="destructive">Supprimer</Button>
          </>
        }
        non={
          <>
            <span className="rounded-[14px] px-4 py-2 text-sm font-medium" style={{ background: '#450a0a', color: '#f87171' }}>
              Supprimer
            </span>
            <span className="rounded-[14px] px-4 py-2 text-sm font-medium" style={{ background: '#2563eb' }}>
              Créer
            </span>
          </>
        }
      />
    ),
  },
  {
    nom: 'Choix actif',
    regle:
      'Une seule règle partout : rouge plein red-600, texte blanc, sans contour en plus. Un onglet a un trait rouge, une liste une coche rouge. À la télé, l’élément visé reste clair : la télécommande doit le montrer de loin. L’appli iPhone native a deux exceptions, dans « Écarts voulus ». Jamais un fond rouge pâle ni une autre couleur. L’exemple est dans « Champs ».',
  },
  {
    nom: 'Contour clavier',
    regle: 'Blanc, avec un petit écart noir.',
    exemple: (
      <span className="inline-block rounded-[14px] bg-red-600 px-4 py-2 text-sm font-medium ring-2 ring-white ring-offset-2 ring-offset-black">
        Regarder
      </span>
    ),
  },
];
export const Rules = () => (
  <>
    <H id="principes" t="Principes">
      Les règles qui valent partout. Les autres sont à côté de l’élément qu’elles concernent.
    </H>
    <ul className="mt-4 divide-y divide-white/10">
      {PRINCIPES.map(({ nom, regle, exemple }) => (
        <li key={nom} data-fiche className="grid gap-3 py-5 md:grid-cols-[180px_minmax(0,1fr)_260px] md:gap-8">
          <h3 className="text-base font-semibold">{nom}</h3>
          <Phrases>{regle}</Phrases>
          {exemple && <div>{exemple}</div>}
        </li>
      ))}
    </ul>
  </>
);
