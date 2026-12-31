import { useState } from 'react';
import { Search } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { Checkbox } from '@/components/ui/checkbox';
import { Tabs } from '@/components/ui/Tabs';
import CustomDropdown from '@/components/CustomDropdown';
import CustomSlider from '@/components/CustomSlider';
import { SettingsToggle } from '@/components/Settings/SettingsToggle';
import DetailsSelect from '@/components/details/DetailsSelect';
import DetailsModeToggle from '@/components/details/DetailsModeToggle';
import { noop, H, Spec, Grid, Row } from '../../page/morceaux';

const OPT = [
  { value: 'fr', label: 'Français' },
  { value: 'en', label: 'Anglais' },
  { value: 'ja', label: 'Japonais' },
];
const HEADER_SEARCH =
  'w-full py-2 pl-9 pr-3 bg-white/5 text-white rounded-xl border border-white/10 focus:outline-none focus:border-red-500/50 focus:ring-1 focus:ring-red-500/30 focus:bg-white/10 placeholder-gray-500 text-sm transition-all';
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
  const [l, sl] = useState('');
  const [l2, s2] = useState('fr');
  const [l3, s3] = useState('fr');
  const [w, sw] = useState([true, false]);
  const [c, sc] = useState([true, false]);
  const [r, sr] = useState(true);
  const [v, sv] = useState(60);
  const [tab, st] = useState('films');
  const [m, sm] = useState<'simple' | 'advanced'>('simple');
  return (
    <>
      <H id="champs" t="Champs" />
      <Grid>
        <Spec t="Texte" use="48 usages" p="src/components/ui/input.tsx, textarea.tsx" code={'<Input placeholder="Votre pseudo" />'}>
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
          <p className="mt-3 text-sm text-white/60">Le champ n’a pas de style d’erreur à lui : seul le message passe en rouge.</p>
        </Spec>
        <Spec t="Code parental" use="Pas encore dans Movix : en préparation" p="src/components/ParentalCodeModal.tsx">
          <div className="space-y-5">
            <CodeParental tapes={2} />
            <div>
              <CodeParental tapes={0} />
              <p className="mt-3 text-sm text-red-400">Ce n’est pas le bon code.</p>
            </div>
          </div>
          <p className="mt-3 text-sm text-white/60">Un rond remplace chaque chiffre tapé. Réservé au code à quatre chiffres.</p>
        </Spec>
        <Spec t="Recherche de l’en-tête" p="src/components/Header.tsx" code={HEADER_SEARCH}>
          <div className="relative">
            <input aria-label="Recherche" className={HEADER_SEARCH} placeholder="Rechercher un film, une série…" />
            <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
          </div>
        </Spec>
        <Spec t="Liste commune" use="26 usages" p="src/components/ui/select.tsx">
          <Select value={l} onValueChange={sl}>
            <SelectTrigger aria-label="Langue">
              <SelectValue placeholder="Langue" />
            </SelectTrigger>
            <SelectContent>
              {OPT.map((o) => (
                <SelectItem key={o.value} value={o.value}>
                  {o.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </Spec>
        <Spec t="Liste des fiches" use="3 usages" p="src/components/details/DetailsSelect.tsx">
          <DetailsSelect value={l2} onChange={s2} options={OPT} placeholder="Langue" searchLabel="Chercher" emptyLabel="Rien" />
        </Spec>
        <Spec t="Liste des filtres" use="15 usages dans 7 fichiers" p="src/components/CustomDropdown.tsx">
          <CustomDropdown value={l3} onChange={s3} options={OPT} />
        </Spec>
        <Spec t="Curseur" use="2 usages" p="src/components/CustomSlider.tsx">
          <CustomSlider min={0} max={100} step={1} value={v} onChange={sv} />
          <p className="mt-2 text-sm tabular-nums text-white/60">{v} %</p>
        </Spec>
        <Spec t="Interrupteur et case" use="Switch 19 usages" p="src/components/ui/switch.tsx, checkbox.tsx">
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
        <Spec t="Interrupteur des paramètres" p="src/components/Settings/SettingsToggle.tsx">
          <div className="-ml-4 flex">
            <SettingsToggle aria-label="Exemple" checked={r} onToggle={() => sr(!r)} />
            <SettingsToggle aria-label="Coupé" checked={false} onToggle={noop} />
          </div>
        </Spec>
        <Spec t="Onglets" p="src/components/ui/Tabs.tsx (aucun import trouvé)">
          <div className="-mb-8">
            <Tabs
              tabs={[
                { id: 'films', label: 'Films', count: 12 },
                { id: 'series', label: 'Séries' },
              ]}
              activeTab={tab}
              onTabChange={st}
            />
          </div>
        </Spec>
        <Spec t="Choix à deux positions" p="src/components/details/DetailsModeToggle.tsx">
          <div className="flex">
            <DetailsModeToggle value={m} onChange={sm} ariaLabel="Mode" />
          </div>
        </Spec>
      </Grid>
    </>
  );
};
