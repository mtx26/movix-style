import React, { useState } from 'react';
import { Check, Copy, Film } from 'lucide-react';
import { FILMS } from '../contenu/films';

export const noop = () => {};
const images = import.meta.glob('../images/*.jpg', { eager: true, import: 'default' }) as Record<string, string>;
export const ITEMS = FILMS.map((f, i) => ({
  id: 9000 + i,
  title: f.t,
  poster_path: `/ds-${i}.jpg`,
  backdrop_path: '',
  overview: 'Film inventé pour cette page : une histoire courte, juste pour voir où tombe le texte.',
  vote_average: 6.2 + (i % 4) * 0.7,
  release_date: `${2019 + i}-03-01`,
  media_type: (i % 3 === 1 ? 'tv' : 'movie') as 'movie' | 'tv',
  name: f.t,
}));

export const H = ({ id, t, children }: { id: string; t: string; children?: React.ReactNode }) => (
  <header id={id} className="scroll-mt-32 pt-14 lg:scroll-mt-16">
    <h2 className="section-title">{t}</h2>
    {children && <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-white/60">{children}</p>}
  </header>
);
export function CopyBtn({ text }: { text: string }) {
  const [ok, set] = useState<null | boolean>(null);
  const go = async () => {
    let r = true;
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const a = document.createElement('textarea');
      a.value = text;
      document.body.append(a);
      a.select();
      r = document.execCommand('copy');
      a.remove();
    }
    set(r);
    setTimeout(() => set(null), 1500);
  };
  return (
    <button
      type="button"
      onClick={go}
      className="inline-flex min-h-8 flex-none items-center gap-1.5 rounded-lg px-2 text-xs text-white/60 hover:bg-white/10 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
    >
      {ok ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
      {ok === null ? 'Copier' : ok ? 'Copié' : 'Échec'}
    </button>
  );
}
export const Path = ({ p }: { p: string }) => <code className="break-all font-mono text-xs text-white/50">{p}</code>;
export function Spec({
  t,
  p,
  use,
  code,
  children,
  wide,
}: {
  t: string;
  p: string;
  use?: string;
  code?: string;
  children: React.ReactNode;
  wide?: boolean;
}) {
  return (
    <section className={`ds-spec min-w-0 ${wide ? 'lg:col-span-2' : ''}`}>
      <div className="mb-3 flex flex-wrap items-baseline gap-x-3 gap-y-0.5">
        <h3 className="text-base font-semibold text-white">{t}</h3>
        {use && <span className="text-xs text-white/50">{use}</span>}
      </div>
      <div className="rounded-xl border border-white/10 bg-black p-4 sm:p-6">{children}</div>
      <div className="mt-2 flex items-start justify-between gap-3">
        <Path p={p} />
        {code && <CopyBtn text={code} />}
      </div>
    </section>
  );
}
export const Grid = ({ children }: { children: React.ReactNode }) => (
  <div className="mt-8 grid grid-cols-1 gap-x-8 gap-y-12 lg:grid-cols-2">{children}</div>
);
export const Row = ({ children, label }: { children: React.ReactNode; label?: string }) => (
  <div className="mb-5 last:mb-0">
    {label && <p className="mb-2 text-xs text-white/50">{label}</p>}
    <div className="flex flex-wrap items-center gap-3">{children}</div>
  </div>
);

export type Couleur = { role: string; classe: string; valeur: string; usages?: number };
/** Une rangée d'échantillons de couleur. */
export const Couleurs = ({ liste }: { liste: Couleur[] }) => (
  <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-6 sm:grid-cols-3 lg:grid-cols-5">
    {liste.map(({ role, classe, valeur, usages }) => (
      <li key={classe} className="min-w-0">
        <div className="h-16 rounded-lg border border-white/10" style={{ background: valeur }} />
        <p className="mt-2 text-sm font-medium text-white">{role}</p>
        <p className="break-all font-mono text-xs text-white/60">{classe}</p>
        <p className="break-all font-mono text-xs text-white/45">{valeur}</p>
        {usages && <p className="text-xs text-white/45">{usages.toLocaleString('fr')} usages</p>}
      </li>
    ))}
  </ul>
);
export const Pic = ({ n, alt, tel }: { n: string; alt: string; tel?: boolean }) => (
  <figure className="min-w-0">
    <img src={images[`../images/${n}.jpg`]} alt={alt} className={`w-full border border-white/10 ${tel ? 'rounded-3xl' : 'rounded-xl'}`} />
    <figcaption className="mt-2 text-xs text-white/55">{alt}</figcaption>
  </figure>
);
export const Logo = ({ s, n, light, h = 'h-14' }: { s: string; n: string; light?: boolean; h?: string }) => (
  <div className="min-w-0">
    <div className={`grid h-36 place-items-center rounded-xl border border-white/10 p-6 ${light ? 'bg-white' : 'bg-black'}`}>
      <img src={`data:image/svg+xml,${encodeURIComponent(s)}`} alt={n} className={`${h} max-w-full`} />
    </div>
    <Path p={`brand/${n}`} />
  </div>
);
