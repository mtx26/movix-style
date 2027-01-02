import { useState } from 'react';
import { H, Spec, Grid, Note } from '../page/morceaux';

const Ease = ({ n, d, e }: { n: string; d: string; e: string }) => {
  const [on, s] = useState(false);
  return (
    <button
      type="button"
      onClick={() => s(!on)}
      className="block w-full rounded-lg py-2 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
    >
      <span className="text-sm">{n}</span>{' '}
      <span className="font-mono text-xs text-white/50">
        {d} {e}
      </span>
      <span className="mt-2 block h-2 rounded-full bg-white/10">
        <span
          className="block h-2 w-10 rounded-full bg-red-600"
          style={{ transition: `margin ${d} ${e}`, marginLeft: on ? 'calc(100% - 2.5rem)' : 0 }}
        />
      </span>
    </button>
  );
};
export const Shapes = () => (
  <>
    <H id="formes" t="Formes">
      Arrondis, ombres, espaces et mouvements.
    </H>
    <Grid>
      <Spec
        wide
        t="Arrondis"
        p="Comptés dans src/"
        tech="md 6 px : 138 usages, lg 8 px : 972, xl 12 px : 624, 2xl 16 px : 204, 3xl 24 px : 34, full : 850"
        regles={[
          [
            'Règle',
            'Boutons 14 px, petits boutons 10 px, bouton liquide compris. Champs 8 px, recherche de l’en-tête comprise. Cartes 12 px, petit encadré 8 px (12 px d’espace ou moins autour du texte), fenêtres 16 px, bandeau 24 px. Étiquettes, boutons d’icône et « Voir tout » ronds.',
          ],
          ['À la télé', 'Cartes et images 14 px, fenêtres 28 px, menu d’appui long et invitation compris.'],
        ]}
      >
        <div className="grid grid-cols-3 gap-4 sm:grid-cols-7">
          {(
            [
              ['Champ', 8],
              ['Petit bouton', 10],
              ['Carte', 12],
              ['Bouton', 14],
              ['Fenêtre', 16],
              ['Bandeau', 24],
              ['Étiquette, icône', 999],
            ] as const
          ).map(([nom, r]) => (
            <div key={nom}>
              <div className="aspect-square max-w-24 border border-white/25 bg-white/10" style={{ borderRadius: r }} />
              <p className="mt-2 text-sm">{nom}</p>
              <p className="text-xs text-white/50">{r < 99 ? `${r} px` : 'rond'}</p>
            </div>
          ))}
        </div>
      </Spec>
      <Spec t="Espaces les plus courants" p="gap-2 1 049, px-4 584, gap-3 583, p-4 473">
        <ul className="space-y-3">
          {(
            [
              ['gap-1.5', 6, 223],
              ['gap-2', 8, 1049],
              ['gap-3', 12, 583],
              ['gap-4 / p-4', 16, 280],
              ['p-6', 24, 155],
            ] as const
          ).map(([k, v, n]) => (
            <li key={k} className="flex items-center gap-4 text-xs">
              <span className="w-20 font-mono">{k}</span>
              <span className="h-4 rounded-sm bg-red-600" style={{ width: v * 4 }} />
              <span className="text-white/55">
                {v} px, {n.toLocaleString('fr')} usages
              </span>
            </li>
          ))}
        </ul>
      </Spec>
      <Spec t="Ombres" p="shadow-lg 144, shadow-2xl 103, shadow-xl 28">
        <div className="flex flex-wrap gap-8 rounded-lg bg-gray-800 p-6">
          <div className="grid h-20 w-24 place-items-center rounded-xl bg-white/5 text-xs shadow-lg">shadow-lg</div>
          <div className="grid h-20 w-24 place-items-center rounded-xl bg-white/5 text-xs shadow-2xl">shadow-2xl</div>
          <div className="grid h-20 w-24 place-items-center rounded-xl bg-red-600 text-center text-xs shadow-lg shadow-red-500/20">
            lueur rouge
          </div>
        </div>
      </Spec>
      <Spec t="Mouvements" p="src/components/details/motion.tsx, duration-200 : 278, duration-300 : 113">
        <p className="mb-2 text-xs text-white/50">Cliquer sur une barre pour voir.</p>
        <Ease n="Normal" d="200ms" e="cubic-bezier(0.4,0,0.2,1)" />
        <Ease n="Arrivée douce" d="300ms" e="cubic-bezier(0.23,1,0.32,1)" />
        <Note>Un bouton pressé se réduit à 95 %, sur le site (active:scale-95) comme à la télé, boutons de fiche compris. À la télé, 97 % pour une ligne de réglage, et un élément choisi qui grandit prend 6 % de plus. Une carte survolée grandit à 105 %. Tout s’arrête si l’appareil demande moins
          d’animations.</Note>
      </Spec>
      <Spec
        wide
        t="Largeur de page et tailles d’écran"
        p="src/components/details/layout.ts (DETAILS_GRID)"
        regles={[['Page', 'Centrée, 1920 px au plus. Tout le contenu part de la même marge de gauche.']]}
        code="px-3 sm:px-6 md:px-12 lg:px-20 mx-auto max-w-[1920px]"
      >
        <div className="overflow-x-auto">
          <table className="w-full min-w-[30rem] text-left text-sm">
            <thead className="text-xs text-white/50">
              <tr>
                <th className="py-2 font-medium">Écran</th>
                <th className="font-medium">À partir de</th>
                <th className="font-medium">
                  Marge des fiches
                </th>
                <th className="font-medium">Usages du préfixe</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10 tabular-nums">
              {[
                ['Téléphone', '0', '12 px', ''],
                ['sm', '640 px', '24 px', '1 379'],
                ['md', '768 px', '48 px', '1 647'],
                ['lg', '1 024 px', '80 px', '415'],
                ['Maximum', '1 920 px', 'page centrée', ''],
              ].map((r) => (
                <tr key={r[0]}>
                  {r.map((c, i) => (
                    <td key={i} className="py-2">
                      {c}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Spec>
    </Grid>
  </>
);
