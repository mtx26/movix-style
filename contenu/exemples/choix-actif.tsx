import { useState } from 'react';
import { Tabs } from '@/components/ui/Tabs';
import { Code, Row } from '../../page/morceaux';

export const ChoixActif = () => {
  const [tab, st] = useState<'watchlist' | 'history'>('watchlist');
  const [option, setOption] = useState('Auto');
  const [ligne, setLigne] = useState('Compte');
  return (
    <>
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
      <Code p="src/components/ui/Tabs.tsx" />
    </>
  );
};
