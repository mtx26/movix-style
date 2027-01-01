import { useState } from 'react';
import { Search } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Switch } from '@/components/ui/switch';
import { Checkbox } from '@/components/ui/checkbox';
import { SmoothRange } from '@/components/ui/SmoothRange';
import { Tabs } from '@/components/ui/Tabs';
import { Select } from '@/components/ui/select';
import DetailsModeToggle from '@/components/details/DetailsModeToggle';
import { noop, H, Spec, Grid, Row, Note } from '../../page/morceaux';

const OPT = [
  { value: 'fr', label: 'Français' },
  { value: 'en', label: 'Anglais' },
  { value: 'ja', label: 'Japonais' },
];
const LANGUES = ['Français', 'Anglais', 'Japonais', 'Coréen', 'Espagnol', 'Italien', 'Allemand', 'Portugais'].map((l) => ({ value: l, label: l }));
const SAISONS = [
  { value: '1', label: 'Saison 1', count: 10, countLabel: '10 épisodes' },
  { value: '2', label: 'Saison 2', count: 10, countLabel: 'À venir · 10 épisodes' },
];
const HEADER_SEARCH =
  'w-full py-2 pl-9 pr-3 bg-white/5 text-white rounded-lg border border-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus:bg-white/10 placeholder-gray-500 text-sm transition-all';
// Copie de CodeInput (src/components/ParentalCodeModal.tsx), pas encore dans Movix : à remplacer par le vrai composant ensuite.
const CodeParental = ({ tapes }: { tapes: number }) => (
  <div className="flex w-fit gap-3" aria-hidden="true">
    {[0, 1, 2, 3].map((i) => (
      <span
        key={i}
        className={`flex h-14 w-12 items-center justify-center rounded-lg border border-white/10 bg-white/5 ${i === tapes ? 'ring-2 ring-white' : ''}`}
      >
        {i < tapes && <span className="h-3 w-3 rounded-full bg-white" />}
      </span>
    ))}
  </div>
);
export const Fields = () => {
  const [l, sl] = useState('fr');
  const [l2, s2] = useState('Français');
  const [s, ss] = useState('1');
  const [w, sw] = useState([true, false]);
  const [c, sc] = useState([true, false]);
  const [v, sv] = useState(60);
  const [tab, st] = useState<'watchlist' | 'history'>('watchlist');
  const [option, setOption] = useState('Auto');
  const [ligne, setLigne] = useState('Compte');
  const [m, sm] = useState<'simple' | 'advanced'>('simple');
  return (
    <>
      <H id="champs" t="Champs" />
      <Grid>
        <Spec t="Texte" tech="143 usages" p="src/components/ui/input.tsx, textarea.tsx" code={'<Input placeholder="Ton pseudo" />'}>
          <div className="space-y-4">
            <Input aria-label="Normal" placeholder="Normal" />
            <Input aria-label="Focus" className="bg-white/10 ring-2 ring-white" defaultValue="Focus" />
            <Input aria-label="Désactivé" disabled placeholder="Désactivé" />
            <div>
              <Input aria-label="Erreur" defaultValue="Erreur" aria-invalid />
              <p className="mt-1.5 text-xs text-red-400">Ce pseudo est déjà pris.</p>
            </div>
            <Textarea aria-label="Message" placeholder="Zone de texte" />
          </div>
          <Note>Le champ n’a pas de style d’erreur à lui : seul le message passe en rouge.</Note>
        </Spec>
        <Spec t="Code parental" use="Quatre chiffres. En préparation" p="src/components/ParentalCodeModal.tsx">
          <div className="space-y-5">
            <CodeParental tapes={2} />
            <div>
              <CodeParental tapes={0} />
              <p className="mt-3 text-sm text-red-400">Ce n’est pas le bon code.</p>
            </div>
          </div>
          <Note>Un rond remplace chaque chiffre tapé. Réservé au code à quatre chiffres.</Note>
        </Spec>
        <Spec t="Recherche de l’en-tête" p="src/components/Header.tsx" code={HEADER_SEARCH}>
          <div className="relative">
            <input aria-label="Recherche" className={HEADER_SEARCH} placeholder="Rechercher un film, une série…" />
            <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
          </div>
        </Spec>
        <Spec
          t="Liste de choix"
          use="Pour choisir une valeur parmi plusieurs"
          p="src/components/ui/select.tsx"
          code={'<Select value={langue} onChange={choisir} options={langues} placeholder="Langue" searchLabel="Chercher" emptyLabel="Rien" />'}
        >
          <Row label="Liste courte">
            <Select className="w-full" value={l} onChange={sl} options={OPT} placeholder="Langue" searchLabel="Chercher" emptyLabel="Rien" />
          </Row>
          <Row label="Plus de six choix : la recherche apparaît">
            <Select
              className="w-full"
              value={l2}
              onChange={s2}
              options={LANGUES}
              placeholder="Langue"
              searchLabel="Chercher"
              emptyLabel="Rien"
            />
          </Row>
          <Row label="Saisons, dans une fiche">
            <Select fit value={s} onChange={ss} options={SAISONS} placeholder="Saison" searchLabel="Chercher" emptyLabel="Rien" />
          </Row>
          <Note>Flèches, Entrée et Échap marchent au clavier. « À venir » devant le nombre d’épisodes d’une saison pas commencée : en préparation. Une seule liste dans tout le site, à la taille des champs (40 px, coins de 8 px) : en préparation aussi.</Note>
        </Spec>
        <Spec t="Curseur" use="Pour régler une valeur en glissant" p="src/components/ui/SmoothRange.tsx">
          <SmoothRange label="Volume" min={0} max={100} step={1} keyboardStep={5} value={v} onPreview={sv} />
          <p className="mt-2 text-sm tabular-nums text-white/60">{v} %</p>
        </Spec>
        <Spec regles={[['Couleurs de l’interrupteur', 'Rouge allumé, gris éteint, rond blanc.']]} t="Interrupteur et case" use="Interrupteur : effet immédiat. Case : à valider ensuite" p="src/components/ui/switch.tsx, checkbox.tsx">
          <Row label="Interrupteur : activé, coupé, petit, désactivé">
            <Switch aria-label="1" checked={w[0]} onCheckedChange={(x) => sw([x, w[1]])} />
            <Switch aria-label="2" checked={w[1]} onCheckedChange={(x) => sw([w[0], x])} />
            <Switch aria-label="3" size="sm" checked onCheckedChange={noop} />
            <Switch aria-label="4" disabled checked onCheckedChange={noop} />
          </Row>
          <Row label="Case à cocher">
            <Checkbox aria-label="1" checked={c[0]} onCheckedChange={(x) => sc([x, c[1]])} />
            <Checkbox aria-label="2" checked={c[1]} onCheckedChange={(x) => sc([c[0], x])} />
            <Checkbox aria-label="3" disabled checked onCheckedChange={noop} />
          </Row>
        </Spec>
        <Spec
          t="Choix actif"
          use="Le même partout : onglet, option, ligne de menu"
          p="src/components/ui/Tabs.tsx"
          regles={[['Rouge plein', 'Fond red-600 et texte blanc. Les autres choix restent en gris. Un onglet a seulement un trait rouge.']]}
        >
          <Row label="Onglets : changer le contenu de la page">
            <Tabs
              label="Exemple"
              tabs={[
                { id: 'watchlist', label: 'À voir', count: 12 },
                { id: 'history', label: 'En cours', count: 3 },
              ]}
              active={tab}
              onChange={st}
            />
          </Row>
          <Row label="Options : choisir un réglage">
            {['Auto', 'Meilleure qualité'].map((o) => (
              <button
                key={o}
                type="button"
                aria-pressed={o === option}
                onClick={() => setOption(o)}
                className={`rounded-xl border px-4 py-3 text-sm font-medium ${o === option ? 'border-red-600 bg-red-600 text-white' : 'border-white/10 bg-white/5 text-white/70 hover:bg-white/10'}`}
              >
                {o}
              </button>
            ))}
          </Row>
          <Row label="Ligne de menu : la page où l’on est">
            <div className="w-56 space-y-1">
              {['Compte', 'Apparence'].map((o) => (
                <button
                  key={o}
                  type="button"
                  aria-pressed={o === ligne}
                  onClick={() => setLigne(o)}
                  className={`block w-full rounded-xl px-3 py-2.5 text-left text-sm font-medium ${o === ligne ? 'bg-red-600 text-white' : 'text-white/60 hover:bg-white/5'}`}
                >
                  {o}
                </button>
              ))}
            </div>
          </Row>
        </Spec>
        <Spec t="Choix à deux positions" use="Pour changer l’affichage, sans changer de page" p="src/components/details/DetailsModeToggle.tsx">
          <div className="flex">
            <DetailsModeToggle value={m} onChange={sm} ariaLabel="Mode" />
          </div>
        </Spec>
      </Grid>
    </>
  );
};
