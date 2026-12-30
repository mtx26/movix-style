import { useState } from 'react';
import { H, Spec, Grid } from '../page/morceaux';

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
      <Spec t="Arrondis" p="Comptés dans src/">
        <div className="grid grid-cols-3 gap-4 sm:grid-cols-6">
          {(
            [
              ['md', 6, 138, ''],
              ['lg', 8, 972, 'Champs'],
              ['xl', 12, 624, 'Cartes'],
              ['2xl', 16, 204, 'Fenêtres'],
              ['3xl', 24, 34, 'Bandeau'],
              ['full', 999, 850, 'Pastilles'],
            ] as const
          ).map(([k, r, n, w]) => (
            <div key={k}>
              <div className="aspect-square border border-white/25 bg-white/10" style={{ borderRadius: r }} />
              <p className="mt-2 font-mono text-xs">
                {k}
                {r < 99 && ` ${r} px`}
              </p>
              <p className="text-xs text-white/50">{n} usages</p>
              <p className="text-xs text-white/50">{w}</p>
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
          <div className="grid h-20 w-24 place-items-center rounded-xl bg-gray-900 text-xs shadow-lg">shadow-lg</div>
          <div className="grid h-20 w-24 place-items-center rounded-xl bg-gray-900 text-xs shadow-2xl">shadow-2xl</div>
          <div className="grid h-20 w-24 place-items-center rounded-xl bg-red-600 text-center text-xs shadow-lg shadow-red-500/20">
            lueur rouge
          </div>
        </div>
      </Spec>
      <Spec t="Mouvements" p="src/components/details/motion.tsx, duration-200 : 278, duration-300 : 113">
        <p className="mb-2 text-xs text-white/50">Cliquer sur une barre pour voir.</p>
        <Ease n="Normal" d="200ms" e="cubic-bezier(0.4,0,0.2,1)" />
        <Ease n="Arrivée douce" d="300ms" e="cubic-bezier(0.23,1,0.32,1)" />
        <p className="mt-3 text-sm text-white/60">
          Un bouton pressé rétrécit un peu (active:scale-95). Une carte survolée grandit à 105 %. Tout s’arrête si l’appareil demande moins
          d’animations.
        </p>
      </Spec>
      <Spec
        wide
        t="Largeur de page et tailles d’écran"
        p="src/components/details/layout.ts (DETAILS_GRID)"
        code="px-3 sm:px-6 md:px-12 lg:px-20 mx-auto max-w-[1920px]"
      >
        <div className="overflow-x-auto">
          <table className="w-full min-w-[30rem] text-left text-sm">
            <thead className="text-xs text-white/50">
              <tr>
                <th className="py-2 font-medium">Écran</th>
                <th className="font-medium">À partir de</th>
                <th className="font-medium">Marge de côté</th>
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
