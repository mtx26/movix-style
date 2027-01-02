import { H, Regles, type Pour } from '../page/morceaux';
import { ECARTS } from './ecarts-voulus';

const Lien = ({ a, children }: { a: string; children: React.ReactNode }) => (
  <a href={`#${a}`} className="underline decoration-white/30 underline-offset-4 hover:decoration-white">
    {children}
  </a>
);
const PARTOUT = ['regles', 'Partout'] as const;
const TELES = ['teles', 'Toutes les télés'] as const;
/** Quoi lire pour chaque appareil, dans l'ordre. */
const LECTURE: { nom: Pour; lire: (readonly [id: string, nom: string])[]; aussi?: Pour[] }[] = [
  { nom: 'Site', lire: [PARTOUT, ['exemples', 'Site']] },
  { nom: 'Android TV', lire: [PARTOUT, TELES], aussi: ['Toutes les télés'] },
  { nom: 'Apple TV', lire: [PARTOUT, TELES, ['apple-tv', 'Apple TV']], aussi: ['Toutes les télés'] },
  { nom: 'iPhone', lire: [PARTOUT, ['iphone', 'iPhone']] },
  { nom: 'Appli mobile', lire: [PARTOUT, ['exemples', 'Site']], aussi: ['Site'] },
  { nom: 'Extension', lire: [PARTOUT, ['applis', 'À corriger']] },
];
const LG = { nom: 'LG', lire: LECTURE[1].lire, aussi: ['Toutes les télés'] as Pour[] };
const nombre = (qui: string[]) => ECARTS.flatMap(([, , l]) => l).filter((e) => e.pour.some((p) => qui.includes(p))).length;

export const Lecture = () => (
  <>
    <H id="lecture" t="Quoi lire pour chaque appareil">
      De gauche à droite, du plus général au plus précis. Une page d’appareil dit seulement ce qui s’ajoute ou change.
    </H>
    <ul className="mt-4 divide-y divide-white/10">
      {[...LECTURE.slice(0, 2), LG, ...LECTURE.slice(2)].map(({ nom, lire, aussi = [] }) => {
        const n = nombre([nom, ...aussi]);
        return (
          <li key={nom} data-fiche className="grid gap-2 py-5 md:grid-cols-[220px_minmax(0,1fr)_160px] md:gap-8">
            <h3 className="text-base font-semibold">{nom}</h3>
            <p className="text-[15px] text-white/75">
              {lire.map(([id, n], i) => (
                <span key={id}>
                  {i > 0 && ' → '}
                  <Lien a={id}>{n}</Lien>
                </span>
              ))}
            </p>
            <p className="text-sm text-white/55">
              {n === 0 ? 'Aucun écart voulu' : <Lien a="voulus">{`${n} écart${n > 1 ? 's' : ''} voulu${n > 1 ? 's' : ''}`}</Lien>}
            </p>
          </li>
        );
      })}
    </ul>
  </>
);
export const AppleTv = () => (
  <>
    <H id="apple-tv-salon" t="Salon WatchParty" />
    <Regles
      liste={[
        [
          'Boutons du salon dans le lecteur',
          'Ce sont les boutons du lecteur d’Apple, où un texte long défile : le bouton dit seulement « Ne plus attendre », et le prénom est dans une pastille juste au-dessus. Le système choisit le premier bouton d’office.',
          { prepare: true },
        ],
        [
          'Personnes du salon',
          'Le menu et la fenêtre du système. « Retirer du salon » n’est en rouge que dans la question.',
          { prepare: true, ecarts: [['Fenêtres du menu du salon', 'Apple TV']] },
        ],
      ]}
    />
  </>
);
export const IPhone = () => (
  <>
    <H id="iphone-bases" t="Couleurs et formes" />
    <Regles liste={[['Mêmes valeurs que le site', 'Les fonds, les traits, les arrondis et le rouge d’un bouton activé sont ceux du site.', { prepare: true }]]} />
  </>
);
