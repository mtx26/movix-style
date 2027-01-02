import React, { createContext, useContext, useState } from 'react';
import { Check, Copy, X } from 'lucide-react';
import { FILMS } from '../contenu/films';
import { simple } from './chercher';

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

/** Pour qui vaut une règle : toujours un de ces noms, jamais un autre. */
export type Pour =
  | 'Partout'
  | 'Site'
  | 'Site au téléphone'
  | 'Toutes les télés'
  | 'Android TV et LG'
  | 'Android TV'
  | 'Apple TV'
  | 'iPhone'
  | 'Appli mobile'
  | 'Extension';
/** L'étiquette des règles d'une page. Une règle peut dire la sienne avec `pour`. */
export const PourQui = createContext<Pour>('Partout');
export type Options = {
  pour?: Pour[];
  /** true, ou ce qui est en préparation : « sur le site ». */
  prepare?: true | string;
  /** Les écarts voulus liés à cette règle : leur titre, puis l'appareil. */
  ecarts?: [titre: string, qui: Pour][];
};
export const ancreEcart = (titre: string) => `ecart-${simple(titre).replace(/[^a-z0-9]+/g, '-')}`;
const PUCE = 'rounded-full px-2.5 py-0.5 text-xs font-medium';
export const Etiquettes = ({ pour, prepare, ecarts }: Options) => {
  const page = useContext(PourQui);
  return (
    <span className="flex flex-wrap items-center gap-1.5">
      {(pour ?? [page]).map((p) => (
        <span key={p} className={`${PUCE} bg-white/10 text-white/80`}>
          {p}
        </span>
      ))}
      {prepare && <span className={`${PUCE} bg-yellow-500/15 text-yellow-300`}>En préparation{prepare !== true && ` : ${prepare}`}</span>}
      {ecarts?.map(([titre, qui]) => (
        <a
          key={titre}
          href={`#${ancreEcart(titre)}`}
          className={`rounded-lg px-2.5 py-0.5 text-xs font-medium border border-white/25 text-white/80 hover:bg-white/10 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-white`}
        >
          Écart voulu, {qui} : {titre}
        </a>
      ))}
    </span>
  );
};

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
/** Un texte de règle, une idée par ligne. « Jamais… » et « Pas… » ont une croix. */
export const Phrases = ({ children }: { children: string }) => {
  const lignes = children.split(/(?<=(?<!janv|févr|déc)\.) (?=[A-ZÀÂÉÊÎÔ«\d])/);
  return (
    <ul className="space-y-1.5 text-[15px] leading-relaxed text-white/75">
      {lignes.map((l) => (
        <li key={l} className="flex gap-2.5">
          {/^(Jamais|Pas) /.test(l) ? (
            <X className="-ml-1 -mr-1 mt-[0.4em] h-3 w-3 flex-none text-white/45" aria-hidden="true" />
          ) : (
            <span className="mt-[0.65em] h-1 w-1 flex-none rounded-full bg-white/45" aria-hidden="true" />
          )}
          <span className="min-w-0">{l.replace(/« /g, '«\u00a0').replace(/ ([»:;?!%])/g, '\u00a0$1')}</span>
        </li>
      ))}
    </ul>
  );
};
/** Le texte sous un exemple, dans son cadre. */
export const Note = ({ children }: { children: string }) => (
  <div className="mt-6">
    <Phrases>{children}</Phrases>
  </div>
);
const photos = import.meta.glob('../images/regles/*.jpg', { eager: true, import: 'default' }) as Record<string, string>;
/** Une vraie capture sous une règle : images/regles/<nom>.jpg. `traits` : des lignes rouges, en % de la largeur. */
export type Photo = { nom: string; alt: string; legende: string; traits?: number[] };
const Capture = ({ nom, alt, legende, traits = [] }: Photo) => (
  <figure className="mt-4 max-w-xl">
    <div className="relative w-fit overflow-hidden rounded-xl border border-white/10">
      <img src={photos[`../images/regles/${nom}.jpg`]} alt={alt} loading="lazy" className="max-h-[320px] w-auto max-w-full" />
      {traits.map((x) => (
        <span key={x} className="absolute inset-y-0 w-0.5 bg-red-500" style={{ left: `${x}%` }} aria-hidden="true" />
      ))}
    </div>
    <figcaption className="mt-2 text-sm text-white/75">{legende}</figcaption>
  </figure>
);
export type Ligne = [nom: string, texte: string, options?: Options & { exemple?: React.ReactNode; photo?: Photo }];
/** Des règles : le nom et pour qui, une idée par ligne, puis l'exemple s'il y en a un. */
export const Regles = ({ liste }: { liste: Ligne[] }) => (
  <dl className="mt-2 divide-y divide-white/10">
    {liste.map(([nom, texte, { exemple, photo, ...options } = {}]) => (
      <div
        key={nom}
        data-fiche
        className={`grid gap-3 py-5 md:gap-8 ${exemple ? 'md:grid-cols-[220px_minmax(0,1fr)_260px]' : 'md:grid-cols-[220px_minmax(0,1fr)]'}`}
      >
        <dt className="space-y-2 text-base font-semibold">
          <p>{nom}</p>
          <Etiquettes {...options} />
        </dt>
        <dd>
          <Phrases>{texte}</Phrases>
          {photo && <Capture {...photo} />}
        </dd>
        {exemple && <dd>{exemple}</dd>}
      </div>
    ))}
  </dl>
);
/** Un titre et ce qu'il range : disparaît en entier quand la recherche n'y trouve rien. */
export const Groupe = ({ id, nom, children }: { id?: string; nom: string; children: React.ReactNode }) => (
  <section id={id} data-groupe className="mt-12 scroll-mt-32 lg:scroll-mt-16">
    <h3 className="text-lg font-semibold">{nom}</h3>
    {children}
  </section>
);
/** Ce qui sert seulement à écrire le code : replié. */
export const Code = ({ p, tech, code }: { p?: string; tech?: string; code?: string }) => (
  <details className="mt-3 text-white/50">
    <summary className="w-fit cursor-pointer rounded py-1.5 text-xs hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-white">
      Pour le code
    </summary>
    {tech && <p className="mt-1 text-xs">{tech}</p>}
    <div className="mt-1 flex items-start justify-between gap-3">
      {p && <Path p={p} />}
      {code && <CopyBtn text={code} />}
    </div>
  </details>
);
export const Path = ({ p }: { p: string }) => <code className="break-all font-mono text-xs text-white/50">{p}</code>;
export function Spec({
  t,
  p,
  tech,
  regles,
  use,
  code,
  children,
  wide,
  ...options
}: Options & {
  t: string;
  p: string;
  /** Mesures et nombres d'usages : repliés avec le code. */
  tech?: string;
  /** Les règles de cet élément, sous son exemple. */
  regles?: Ligne[];
  use?: string;
  code?: string;
  children: React.ReactNode;
  wide?: boolean;
}) {
  return (
    <section data-fiche className={`ds-spec min-w-0 ${wide ? 'lg:col-span-2' : ''}`}>
      <h3 className="text-base font-semibold text-white">{t}</h3>
      {use && <p className="mt-0.5 text-sm text-white/60">{use}</p>}
      <div className="mt-2">
        <Etiquettes {...options} />
      </div>
      <div className="mt-3 rounded-xl border border-white/10 bg-black p-4 sm:p-6">{children}</div>
      {regles?.map(([nom, texte, { exemple: _, ...options } = {}]) => (
        <div key={nom} className="mt-4">
          <div className="mb-1 flex flex-wrap items-center gap-2">
            <p className="text-sm font-semibold">{nom}</p>
            {Object.keys(options).length > 0 && <Etiquettes {...options} pour={options.pour ?? []} />}
          </div>
          <Phrases>{texte}</Phrases>
        </div>
      ))}
      <Code p={p} tech={tech} code={code} />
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

/** Un cadre avec son petit titre, dans une fiche d'écart. */
export const Side = ({ n, children }: { n: string; children: React.ReactNode }) => (
  <div className="min-w-0 rounded-xl border border-white/10 p-4">
    <p className="mb-3 text-xs text-white/55">{n}</p>
    <div className="flex flex-wrap items-center gap-3 text-[15px] text-white/80">{children}</div>
  </div>
);

export type Couleur = { role: string; sert?: string; classe: string; valeur: string; usages?: number };
/** Une couleur par ligne : son rôle, à quoi elle sert, puis son code en petit. */
export const Couleurs = ({ liste }: { liste: Couleur[] }) => (
  <>
    <ul className="mt-4 grid gap-x-8 gap-y-4 md:grid-cols-2">
      {liste.map(({ role, sert, classe, valeur }) => (
        <li key={classe} data-fiche className="flex min-w-0 items-center gap-4">
          <div className="h-16 w-16 flex-none rounded-lg border border-white/10" style={{ background: valeur }} />
          <div className="min-w-0">
            <p className="text-[15px] font-medium text-white">{role}</p>
            {sert && <p className="text-sm text-white/70">{sert}</p>}
            <p className="break-words font-mono text-xs text-white/45">
              {classe} · {valeur}
            </p>
          </div>
        </li>
      ))}
    </ul>
    {liste.some((c) => c.usages) && (
      <Code tech={liste.filter((c) => c.usages).map((c) => `${c.classe} : ${c.usages!.toLocaleString('fr')} usages`).join(', ')} />
    )}
  </>
);
export const Pic = ({ n, alt, tel }: { n: string; alt: string; tel?: boolean }) => (
  <figure data-fiche className="min-w-0">
    <img src={images[`../images/${n}.jpg`]} alt={alt} className={`w-full border border-white/10 ${tel ? 'rounded-3xl' : 'rounded-xl'}`} />
    <figcaption className="mt-2 text-xs text-white/55">{alt}</figcaption>
  </figure>
);
export const Logo = ({ s, n, light, h = 'h-14' }: { s: string; n: string; light?: boolean; h?: string }) => (
  <div data-fiche className="min-w-0">
    <div className={`grid h-36 place-items-center rounded-xl border border-white/10 p-6 ${light ? 'bg-white' : 'bg-black'}`}>
      <img src={`data:image/svg+xml,${encodeURIComponent(s)}`} alt={n} className={`${h} max-w-full`} />
    </div>
    <Path p={`brand/${n}`} />
  </div>
);
