import React, { useState } from 'react';
import { MemoryRouter } from 'react-router-dom';
import { LightModeProvider } from '@/context/LightModeContext';
import { TooltipProvider } from '@/components/ui/tooltip';
import { Toaster } from '@/components/ui/sonner';
import { MovixWordmark } from '@/components/brand/MovixWordmark';
import origine from '@/origine.json';
import { SOMMAIRE } from '../contenu/sommaire';

// L'adresse garde la page ou la partie : #incoherences, #boutons…
const place = (): [(typeof SOMMAIRE)[number], string] => {
  const h = decodeURIComponent(location.hash.slice(1));
  const onglet = SOMMAIRE.find((o) => o.id === h || o.parties.some((p) => p.id === h)) ?? SOMMAIRE[0];
  return [onglet, h === onglet.id ? '' : h];
};
const LINK = 'flex-none rounded-lg px-3 py-2 text-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-white';
export function App() {
  const [[page, part], go] = useState(place);
  React.useEffect(() => {
    const f = () => go(place());
    addEventListener('hashchange', f);
    return () => removeEventListener('hashchange', f);
  }, []);
  React.useLayoutEffect(() => {
    const e = part && document.getElementById(part);
    if (e) e.scrollIntoView();
    else scrollTo(0, 0);
  }, [page, part]);
  // Un second clic sur la même partie y retourne aussi.
  const again = (id: string) => () => {
    if (location.hash === `#${id}`) go(place());
  };
  return (
    <LightModeProvider>
      <MemoryRouter>
        <TooltipProvider delayDuration={200}>
          <div id="ds" className="text-white mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10">
            <header className="sticky top-0 z-[900] -mx-4 border-b border-white/10 bg-black px-4 sm:-mx-6 sm:px-6 lg:mx-0 lg:px-0">
              <div className="flex items-center gap-6 py-2">
                <MovixWordmark className="hidden h-7 w-auto text-[#f4f4f0] sm:block" />
                <nav aria-label="Pages" className="flex gap-1">
                  {SOMMAIRE.map(({ id, nom: n }) => (
                    <a
                      key={id}
                      href={`#${id}`}
                      onClick={again(id)}
                      aria-current={page.id === id ? 'page' : undefined}
                      className={`${LINK} font-semibold ${page.id === id ? 'bg-red-600 text-white' : 'text-white/70 hover:bg-white/10 hover:text-white'}`}
                    >
                      {n}
                    </a>
                  ))}
                </nav>
              </div>
              <nav aria-label="Sommaire" className="scrollbar-hide flex gap-1 overflow-x-auto pb-2 lg:hidden">
                {page.parties.map(({ id, nom: n }) => (
                  <a key={id} href={`#${id}`} onClick={again(id)} className={`${LINK} text-white/60 hover:text-white`}>
                    {n}
                  </a>
                ))}
              </nav>
            </header>
            <div className="lg:grid lg:grid-cols-[150px_minmax(0,1fr)] lg:gap-12">
              <aside className="hidden lg:block">
                <nav aria-label="Sommaire" className="sticky top-20 flex flex-col gap-1 pt-10">
                  {page.parties.map(({ id, nom: n }) => (
                    <a key={id} href={`#${id}`} onClick={again(id)} className={`${LINK} text-white/60 hover:bg-white/5 hover:text-white`}>
                      {n}
                    </a>
                  ))}
                </nav>
              </aside>
              <main key={page.id} className="min-w-0 pb-24 pt-8 lg:pt-12">
                <h1 className="text-3xl font-bold sm:text-5xl">{page.titre}</h1>
                <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/70">{page.intro}</p>
                {page.parties.map(({ id, Contenu }) => (
                  <Contenu key={id} />
                ))}
                <p className="mt-20 text-sm text-white/50">
                  Composants de Movix : version {origine.commit}
              {origine.pr && ` et corrections de la PR ${origine.pr}`}, licence CC BY-NC 4.0. Nombres d’usages : code public du 28 décembre 2026. Logos : MysticSaba,
              CC BY-SA 4.0. Films et affiches inventés.
                </p>
              </main>
            </div>
          </div>
          <Toaster position="bottom-right" richColors />
        </TooltipProvider>
      </MemoryRouter>
    </LightModeProvider>
  );
}
