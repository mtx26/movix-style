import React, { useState } from 'react';
import { MemoryRouter } from 'react-router-dom';
import { LightModeProvider } from '@/context/LightModeContext';
import { TooltipProvider } from '@/components/ui/tooltip';
import { Toaster } from '@/components/ui/sonner';
import { MovixWordmark } from '@/components/brand/MovixWordmark';
import origine from '@/origine.json';
import { Search, X } from 'lucide-react';
import { ETAGES, SOMMAIRE } from '../contenu/sommaire';
import { PourQui } from './morceaux';
import { filtrer } from './chercher';

// L'adresse garde la page ou la partie : #incoherences, #boutons…
const place = (): [(typeof SOMMAIRE)[number], string] => {
  const h = decodeURIComponent(location.hash.slice(1));
  for (const o of SOMMAIRE) {
    if (o.id === h) return [o, ''];
    const p = o.parties.find((p) => p.id === h || p.ancres?.includes(h));
    // `ecrans` était une page : elle n'a plus son titre, on va à la partie.
    if (p) return [o, h === 'ecrans' ? p.id : h];
  }
  return [SOMMAIRE[0], ''];
};
const LINK = 'flex-none rounded-lg px-3 py-2 text-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-white';
export function App() {
  const [[page, part], go] = useState(place);
  const [demande, chercher] = useState('');
  const [trouve, compter] = useState(0);
  const champ = React.useRef<HTMLInputElement>(null);
  const resultats = React.useRef<HTMLDivElement>(null);
  const cherche = demande.trim().length > 1;
  React.useLayoutEffect(() => {
    if (cherche) compter(filtrer(resultats.current!, demande));
  }, [cherche, demande]);
  React.useEffect(() => {
    const f = () => {
      chercher('');
      go(place());
    };
    addEventListener('hashchange', f);
    return () => removeEventListener('hashchange', f);
  }, []);
  React.useLayoutEffect(() => {
    const e = part && document.getElementById(part);
    if (!e) {
      scrollTo(0, 0);
      return;
    }
    e.scrollIntoView();
    // Les images arrivent après et poussent la partie : on y revient, sauf si la personne a déjà bougé.
    const suivre = new ResizeObserver(() => e.scrollIntoView());
    suivre.observe(document.body);
    const fin = () => suivre.disconnect();
    const gestes = ['wheel', 'touchstart', 'pointerdown', 'keydown'] as const;
    gestes.forEach((g) => addEventListener(g, fin, { once: true, passive: true }));
    const delai = setTimeout(fin, 3000);
    return () => {
      fin();
      clearTimeout(delai);
      gestes.forEach((g) => removeEventListener(g, fin));
    };
  }, [page, part]);
  // Un second clic sur la même partie y retourne aussi.
  const again = (id: string) => () => {
    chercher('');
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
                <nav aria-label="Étages" className="flex gap-0.5 sm:gap-1">
                  {ETAGES.map(({ id: etage, nom: n, long }) => {
                    const { id } = SOMMAIRE.find((o) => o.etage === etage)!;
                    const ici = page.etage === etage;
                    return (
                    <a
                      key={id}
                      href={`#${id}`}
                      onClick={again(id)}
                      aria-current={ici ? 'page' : undefined}
                      className={`${LINK} !px-2 font-semibold sm:!px-3 ${etage === 'corriger' ? 'ml-1 sm:ml-4' : ''} ${!cherche && ici ? 'bg-red-600 text-white' : 'text-white/70 hover:bg-white/10 hover:text-white'}`}
                    >
                      {n}
                      {long && <span className="hidden sm:inline"> {long}</span>}
                    </a>
                    );
                  })}
                </nav>
                <button
                  type="button"
                  aria-label="Chercher une règle"
                  onClick={() => {
                    scrollTo(0, 0);
                    champ.current!.focus({ preventScroll: true });
                  }}
                  className="-ml-4 flex-none rounded-lg p-2 text-white/70 hover:bg-white/10 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-white sm:ml-auto"
                >
                  <Search className="h-5 w-5" />
                </button>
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
              <main className="min-w-0 pb-24 pt-6 lg:pt-12">
                <div className="relative max-w-xl">
                  <Search className="pointer-events-none absolute left-3 top-3 h-4 w-4 text-white/50" aria-hidden="true" />
                  <input
                    ref={champ}
                    type="text"
                    enterKeyHint="search"
                    aria-label="Chercher une règle dans toute la page"
                    placeholder="Chercher : bouton, fenêtre, épisode…"
                    value={demande}
                    onChange={(e) => chercher(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && e.currentTarget.blur()}
                    className="h-10 w-full rounded-lg border border-white/10 bg-white/5 pl-9 pr-10 text-base text-white placeholder:text-white/50 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
                  />
                  {demande && (
                    <button type="button" aria-label="Effacer la recherche" onClick={() => chercher('')} className="absolute right-1 top-1 rounded-lg p-2 text-white/60 hover:text-white">
                      <X className="h-4 w-4" />
                    </button>
                  )}
                </div>
                {cherche ? (
                  <div ref={resultats} key="recherche">
                    <p role="status" className="mt-6 text-base text-white/70">
                      {trouve ? `${trouve} résultat${trouve > 1 ? 's' : ''}` : `Rien ne contient « ${demande.trim()} ».`}
                    </p>
                    {SOMMAIRE.map((o) =>
                      o.parties.map(({ id, nom, Contenu }) => (
                        <section key={id} data-partie={nom}>
                          <p className="-mb-10 mt-10 text-sm text-white/50">{o.nom}</p>
                          <PourQui.Provider value={o.pour}>
                            <Contenu />
                          </PourQui.Provider>
                        </section>
                      )),
                    )}
                  </div>
                ) : (
                  <div key={page.id}>
                    <h1 className="mt-8 text-3xl font-bold sm:text-5xl">{page.titre}</h1>
                    <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/70">{page.intro}</p>
                    {page.etage === 'appareils' && (
                      <nav aria-label="Appareils" className="mt-6 flex flex-wrap gap-2">
                        {SOMMAIRE.filter((o) => o.etage === 'appareils').map(({ id, nom }) => (
                          <a
                            key={id}
                            href={`#${id}`}
                            onClick={again(id)}
                            aria-current={page.id === id ? 'page' : undefined}
                            className={`rounded-[10px] px-3 py-2 text-sm font-medium focus-visible:outline focus-visible:outline-2 focus-visible:outline-white ${page.id === id ? 'bg-red-600 text-white' : 'bg-white/10 text-white/80 hover:bg-white/20'}`}
                          >
                            {nom}
                          </a>
                        ))}
                      </nav>
                    )}
                    <PourQui.Provider value={page.pour}>
                      {page.parties.map(({ id, Contenu }) => (
                        <Contenu key={id} />
                      ))}
                    </PourQui.Provider>
                  </div>
                )}
                <p className="mt-20 text-sm text-white/50">
                  Composants de Movix : version {origine.commit}
              {origine.branche !== 'main' && ', avec les corrections proposées'}, licence CC BY-NC 4.0. Nombres d’usages : code public du 28 décembre 2026. Logos : MysticSaba,
              CC BY-SA 4.0. Films et affiches inventés.
                </p>
              </main>
            </div>
          </div>
          <Toaster position="bottom-right" />
        </TooltipProvider>
      </MemoryRouter>
    </LightModeProvider>
  );
}
