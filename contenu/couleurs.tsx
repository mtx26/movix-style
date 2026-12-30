import { NUANCES } from './nuances';
import { H, Path, Couleurs } from '../page/morceaux';

export const Colors = () => (
  <>
    <H id="couleurs" t="Couleurs">
      Fond noir, un seul rouge pour agir, et du blanc plus ou moins transparent pour tout le reste. Le nombre indique combien de fois la
      classe est écrite dans le code public du 28 décembre 2026.
    </H>
    <h3 className="mt-8 text-base font-semibold">Rouge Movix</h3>
    <Couleurs
      liste={[
        { role: 'Action principale', classe: 'bg-red-600', valeur: NUANCES['red-600'], usages: 276 },
        { role: 'Survol du rouge', classe: 'bg-red-700', valeur: NUANCES['red-700'], usages: 63 },
        { role: 'Rouge vif, avancement', classe: 'bg-red-500', valeur: NUANCES['red-500'], usages: 51 },
        { role: 'Texte rouge, erreur', classe: 'text-red-400', valeur: NUANCES['red-400'], usages: 224 },
        { role: 'Fond d’alerte', classe: 'bg-red-500/10', valeur: 'rgb(239 68 68 / 0.1)', usages: 88 },
      ]}
    />
    <h3 className="mt-10 text-base font-semibold">Fonds</h3>
    <Couleurs
      liste={[
        { role: 'Page', classe: 'bg-black', valeur: NUANCES.black, usages: 220 },
        { role: 'Carte, champ', classe: 'bg-white/5', valeur: 'rgb(255 255 255 / 0.05)', usages: 450 },
        { role: 'Bouton secondaire', classe: 'bg-white/10', valeur: 'rgb(255 255 255 / 0.1)', usages: 351 },
        { role: 'Fenêtre, liste, panneau', classe: 'bg-gray-900', valeur: NUANCES['gray-900'] },
        { role: 'Surface plus claire', classe: 'bg-gray-800', valeur: NUANCES['gray-800'] },
      ]}
    />
    <h3 className="mt-10 text-base font-semibold">Textes et traits</h3>
    <Couleurs
      liste={[
        { role: 'Texte principal', classe: 'text-white', valeur: '#ffffff', usages: 2801 },
        { role: 'Texte secondaire', classe: 'text-gray-400', valeur: '#9ca3af', usages: 618 },
        { role: 'Texte secondaire', classe: 'text-white/60', valeur: 'rgb(255 255 255 / 0.6)', usages: 227 },
        { role: 'Trait normal', classe: 'border-white/10', valeur: 'rgb(255 255 255 / 0.1)', usages: 578 },
        { role: 'Trait au survol', classe: 'border-white/20', valeur: 'rgb(255 255 255 / 0.2)', usages: 78 },
      ]}
    />
    <h3 className="mt-10 text-base font-semibold">Autres rôles</h3>
    <Couleurs
      liste={[
        { role: 'Note, étoile', classe: 'text-yellow-400', valeur: '#facc15', usages: 74 },
        { role: 'Réussi, disponible', classe: 'text-green-400', valeur: '#4ade80', usages: 125 },
        { role: 'Attention, VIP', classe: 'text-amber-400', valeur: '#fbbf24', usages: 80 },
      ]}
    />
    <p className="mt-6 max-w-2xl text-sm leading-relaxed text-white/60">
      Le noir, les gris 700 à 950 et tous les rouges passent par des variables (
      <code className="font-mono text-white/80">--movix-red-600</code>…) : c’est ainsi que le thème Halloween change tout le site. Garder
      les classes <code className="font-mono text-white/80">red-*</code> plutôt qu’un code couleur écrit à la main. <br />
      <Path p="tailwind.config.js, src/index.css" />
    </p>
  </>
);
