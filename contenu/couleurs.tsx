import { Button } from '@/components/ui/button';
import { POSTERS } from './films';
import { NUANCES } from './nuances';
import { H, Path, Couleurs, Groupe, Phrases, Regles } from '../page/morceaux';
import { OuiNon } from './ouinon';

/** La même chose sur la page noire et dans une fenêtre, pour voir si la couleur suit le fond. */
const Deux = ({ t, texte, children }: { t: string; texte: string; children: React.ReactNode }) => (
  <figure data-fiche className="min-w-0">
    <figcaption className="mb-3 text-[15px] font-medium">{t}</figcaption>
    <div className="grid grid-cols-2 overflow-hidden rounded-xl border border-white/10">
      {(['Sur la page', 'Dans une fenêtre'] as const).map((n, i) => (
        <div key={n} className={`min-w-0 space-y-3 p-4 ${i ? 'bg-gray-800' : 'bg-black'}`}>
          <p className="text-xs text-white/60">{n}</p>
          {children}
        </div>
      ))}
    </div>
    <div className="mt-3">
      <Phrases>{texte}</Phrases>
    </div>
  </figure>
);
/** Une chose posée devant un bout de page : on voit si elle le cache. */
const Devant = ({ t, texte, children }: { t: string; texte: string; children: React.ReactNode }) => (
  <figure data-fiche className="min-w-0">
    <figcaption className="mb-3 text-[15px] font-medium">{t}</figcaption>
    <div className="relative h-52 overflow-hidden rounded-xl border border-white/10 bg-black">
      <div className="flex gap-3 p-3" aria-hidden="true">
        {POSTERS.slice(0, 5).map((src) => (
          <img key={src} src={src} alt="" className="h-44 w-auto flex-none rounded-xl" />
        ))}
      </div>
      <div className="absolute inset-0 grid place-items-center">{children}</div>
    </div>
    <div className="mt-3">
      <Phrases>{texte}</Phrases>
    </div>
  </figure>
);
const Paire = ({ children }: { children: React.ReactNode }) => <div className="mt-8 grid gap-10 md:grid-cols-2">{children}</div>;

export const Colors = () => (
  <>
    <H id="couleurs" t="Couleurs">
      Fond noir, un seul rouge pour agir, et du blanc plus ou moins transparent pour tout le reste. Chaque couleur est rangée selon ce
      qu’elle sert à faire. Les fonds, les textes et les traits ont leurs valeurs dans la page de chaque appareil.
    </H>
    <Groupe nom="Rouge Movix">
      <Couleurs
        liste={[
          { role: 'Action principale', sert: 'Les boutons principaux, les choix actifs et les barres d’avancement.', classe: 'bg-red-600', valeur: NUANCES['red-600'], usages: 276 },
          { role: 'Survol du rouge', sert: 'Le même bouton, quand la souris est dessus.', classe: 'bg-red-700', valeur: NUANCES['red-700'], usages: 63 },
                    { role: 'Texte rouge, erreur', sert: 'Une erreur écrite, télé comprise.', classe: 'text-red-400', valeur: NUANCES['red-400'], usages: 224 },
        ]}
      />
      <figure data-fiche className="mt-8">
        <figcaption className="mb-3 text-[15px] font-medium">Les trois rouges, à leur place</figcaption>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-4 rounded-xl border border-white/10 p-4">
          <Button>Bouton</Button>
          <Button className="bg-red-700">Souris dessus</Button>
          <span className="h-1.5 w-32 overflow-hidden rounded-full bg-white/20">
            <span className="block h-full w-1/2 bg-red-600" />
          </span>
          <span className="text-sm text-red-400">Ce pseudo est déjà pris.</span>
        </div>
      </figure>
    </Groupe>
    <Groupe nom="Autres couleurs">
      <Regles
        liste={[
          ['Quand les prendre', 'Seulement pour dire quelque chose : jaune pour une note ou l’étoile d’une chaîne favorite, vert pour réussi, comme « Ajouté », mais pas pour un compteur, ambre pour attention ou VIP.', { ecarts: [['Chaque genre a sa couleur', 'Site']] }],
        ]}
      />
      <Couleurs
        liste={[
          { role: 'Note, étoile', classe: 'text-yellow-400', valeur: '#facc15', usages: 74 },
          { role: 'Réussi, disponible', classe: 'text-green-400', valeur: '#4ade80', usages: 125 },
          { role: 'Attention, VIP', classe: 'text-amber-400', valeur: '#fbbf24', usages: 80 },
        ]}
      />
    </Groupe>
  </>
);
export const CouleursSite = () => (
  <>
    <H id="couleurs-site" t="Fonds, textes et traits">
      Le rouge et les autres couleurs sont les mêmes partout.
    </H>
    <Groupe nom="Fonds">
      <div data-fiche className="mt-4 grid gap-6 md:grid-cols-[minmax(0,1fr)_260px]">
        <Phrases>
          Page noire. Ce qui s’ouvre par-dessus, fenêtre, liste, menu, infobulle ou notification, est en gris neutre gray-800, jamais bleuté.
        </Phrases>
        <OuiNon
          oui={<span className="block h-10 w-24 rounded-xl border border-white/10 bg-gray-800" />}
          non={<span className="block h-10 w-24 rounded-xl border border-white/10" style={{ background: '#1f2937' }} />}
        />
      </div>
      <div className="mt-8">
        <Couleurs
          liste={[
            { role: 'Page', sert: 'Le fond de toutes les pages.', classe: 'bg-black', valeur: NUANCES.black, usages: 220 },
            { role: 'Carte, champ', sert: 'Le fond des cartes et des champs.', classe: 'bg-white/5', valeur: 'rgb(255 255 255 / 0.05)', usages: 450 },
            { role: 'Bouton secondaire', sert: 'Le fond des boutons moins importants, comme « Annuler ».', classe: 'bg-white/10', valeur: 'rgb(255 255 255 / 0.1)', usages: 351 },
            { role: 'Fenêtre, liste, menu, infobulle, notification', sert: 'Le fond de ce qui s’ouvre par-dessus la page.', classe: 'bg-gray-800', valeur: NUANCES['gray-800'] },
          ]}
        />
      </div>
      <Paire>
        <Deux t="Bouton secondaire" texte="Transparent : s’éclaircit selon le fond.">
          <Button variant="secondary">Annuler</Button>
        </Deux>
        <Deux t="Carte, champ" texte="Transparent aussi, deux fois moins clair.">
          <div className="rounded-xl bg-white/5 p-3 text-sm">Carte</div>
        </Deux>
        <Devant t="Fenêtre, devant la page" texte="Plein : cache la page.">
          <div className="w-52 rounded-2xl border border-white/10 bg-gray-800 p-5 text-sm">Fenêtre</div>
        </Devant>
        <Devant t="Bouton secondaire, devant la page" texte="Transparent : laisse voir la page.">
          <span className="w-52 rounded-[14px] bg-white/10 p-5 text-center text-sm">Bouton secondaire</span>
        </Devant>
      </Paire>
    </Groupe>
    <Groupe nom="Textes">
      <Couleurs
        liste={[
          { role: 'Texte principal', sert: 'Les titres et ce qui se lit en premier.', classe: 'text-white', valeur: '#ffffff', usages: 2801 },
          { role: 'Texte secondaire, plein', sert: 'Les détails.', classe: 'text-gray-400', valeur: '#9ca3af', usages: 618 },
          { role: 'Texte secondaire, transparent', sert: 'Les détails.', classe: 'text-white/60', valeur: 'rgb(255 255 255 / 0.6)', usages: 227 },
        ]}
      />
      <Paire>
        <Deux t="Les deux textes secondaires" texte="Plein : le même gris partout. Transparent : s’éclaircit selon le fond.">
          <p className="text-sm text-gray-400">Plein</p>
          <p className="text-sm text-white/60">Transparent</p>
        </Deux>
      </Paire>
    </Groupe>
    <Groupe nom="Traits">
      <Couleurs
        liste={[
          { role: 'Trait normal', sert: 'Le bord des cartes, des champs et des fenêtres.', classe: 'border-white/10', valeur: 'rgb(255 255 255 / 0.1)', usages: 578 },
          { role: 'Trait au survol', sert: 'Le même bord, quand la souris est dessus.', classe: 'border-white/20', valeur: 'rgb(255 255 255 / 0.2)', usages: 78 },
        ]}
      />
      <Paire>
        <Deux t="Les deux traits" texte="Transparents : s’éclaircissent selon le fond.">
          <div className="rounded-xl border border-white/10 p-3 text-sm">Normal</div>
          <div className="rounded-xl border border-white/20 p-3 text-sm">Survol</div>
        </Deux>
      </Paire>
    </Groupe>
    <details className="mt-10 max-w-2xl text-sm leading-relaxed text-white/60">
      <summary className="cursor-pointer text-xs">Pour le code</summary>
      <p className="mt-2">
        Le nombre indique combien de fois la classe est écrite dans le code public du 28 décembre 2026. Le noir, les gris 700 à 950 et tous
        les rouges passent par des variables (<code className="font-mono text-white/80">--movix-red-600</code>…) : c’est ainsi que le thème
        Halloween change tout le site. Garder les classes <code className="font-mono text-white/80">red-*</code> plutôt qu’un code couleur
        écrit à la main.
      </p>
      <Path p="tailwind.config.js, src/index.css" />
    </details>
  </>
);
