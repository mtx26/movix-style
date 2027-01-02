import { useState } from 'react';
import { Bell, BellRing, Bookmark, Check, ChevronRight, Download, Heart, Loader2, Play, Share2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { LiquidButton } from '@/components/ui/liquid-button';
import DetailsButton from '@/components/details/DetailsButton';
import DetailsActionButton, { DetailsActionRow, DetailsBarIconButton } from '@/components/details/DetailsActionButton';
import { H, Spec, Grid, Row, Note } from '../../page/morceaux';

const V = [
  ['default', 'Principal', 'bg-red-700'],
  ['secondary', 'Secondaire', 'bg-white/20'],
  ['outline', 'Contour', 'bg-white/10'],
  ['ghost', 'Discret', 'bg-white/10 text-white'],
  ['destructive', 'Supprimer', 'bg-red-700'],
  ['link', 'Lien', 'underline'],
] as const;
export const Buttons = () => {
  const [a, s] = useState(true);
  const [f, sf] = useState(true);
  return (
    <>
      <H id="boutons" t="Boutons">
        Le bouton commun sert partout. Les autres ne servent qu’à l’endroit écrit sous leur nom.
      </H>
      <Grid>
        <Spec
          wide
          t="Bouton commun"
          use="Partout, sauf les cas ci-dessous"
          p="src/components/ui/button.tsx"
          code={
            '<Button>Regarder</Button>\n<Button variant="secondary">Annuler</Button>\n<Button variant="outline" size="sm">Filtrer</Button>'
          }
        >
          <div className="overflow-x-auto">
            <table className="w-full min-w-[44rem] text-left">
              <thead className="text-xs text-white/50">
                <tr>
                  {['', 'Normal', 'Survol', 'Focus clavier', 'Désactivé', 'Chargement'].map((h) => (
                    <th key={h} className="pb-3 font-medium">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {V.map(([v, n, h]) => (
                  <tr key={v}>
                    <td className="py-2.5 pr-4 font-mono text-xs text-white/60">{v}</td>
                    <td className="py-2.5">
                      <Button variant={v}>{n}</Button>
                    </td>
                    <td>
                      <Button variant={v} className={h}>
                        {n}
                      </Button>
                    </td>
                    <td>
                      <Button variant={v} className="ring-2 ring-white ring-offset-2 ring-offset-black">
                        {n}
                      </Button>
                    </td>
                    <td>
                      <Button variant={v} disabled>
                        {n}
                      </Button>
                    </td>
                    <td>
                      <Button variant={v} disabled>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        {n}
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-6 border-t border-white/10 pt-5">
            <Row label="Tailles : sm 32 px, default 40 px, lg 48 px, icon 40 px">
              <Button size="sm">Petit</Button>
              <Button>Normal</Button>
              <Button size="lg">Grand</Button>
              <Button size="icon" aria-label="Alertes">
                <Bell className="h-4 w-4" />
              </Button>
            </Row>
          </div>
        </Spec>
        <Spec
          t="Boutons des fiches"
          use="Sur une grande image : fiche et bandeau"
          p="src/components/details/DetailsButton.tsx"
          code={'<DetailsButton variant="primary" size="hero" icon={<Play fill="currentColor" />}>Regarder</DetailsButton>'}
        >
          <Row>
            <DetailsButton variant="primary" size="hero" icon={<Play fill="currentColor" />}>
              Regarder
            </DetailsButton>
            <DetailsButton icon={<Download />}>Télécharger</DetailsButton>
          </Row>
          <Row label="Reprise, avec barre d’avancement">
            <DetailsButton variant="primary" size="hero" icon={<Play fill="currentColor" />} detail="42 min" progress={0.4}>
              Reprendre
            </DetailsButton>
          </Row>
          <Row label="Désactivé">
            <DetailsButton variant="primary" disabled icon={<Play fill="currentColor" />}>
              Regarder
            </DetailsButton>
          </Row>
        </Spec>
        <Spec prepare="« À voir » éteint, « M’alerter »" t="Actions des fiches" use="Une icône et son nom, sous le titre" regles={[['Bouton activé', 'Son icône devient rouge : « À voir », Favoris, la cloche d’une alerte.']]} p="src/components/details/DetailsActionButton.tsx">
          <DetailsActionRow columns={4}>
            <DetailsActionButton icon={Bookmark} label="À voir" active={a} fillWhenActive onClick={() => s(!a)} />
            <DetailsActionButton icon={Heart} label="Favoris" active={f} fillWhenActive onClick={() => sf(!f)} />
            <DetailsActionButton icon={Check} label="Vu" />
            <DetailsActionButton icon={Share2} label="Partager" />
          </DetailsActionRow>
          <div className="mt-5">
            <Row label="Titre commencé ou vu : « À voir » est éteint">
              <DetailsActionButton icon={Bookmark} label="À voir" disabled className="disabled:pointer-events-none disabled:opacity-50" />
            </Row>
            <Row label="Alerte d’un film ou d’une série : à poser, puis posée">
              <DetailsActionButton icon={Bell} label="M’alerter" />
              <DetailsActionButton icon={BellRing} label="Alerte activée" active />
            </Row>
          </div>
          <div className="mt-5">
            <Row label="Rond, dans la barre collée">
              <DetailsBarIconButton icon={Bookmark} label="À voir" active fillWhenActive />
              <DetailsBarIconButton icon={Heart} label="Favoris" />
            </Row>
          </div>
        </Spec>
        <Spec t="Bouton liquide" use="Menu du compte et notifications" p="src/components/ui/liquid-button.tsx">
          <div className="flex max-w-xs flex-col gap-3">
            <LiquidButton>Se connecter</LiquidButton>
            <LiquidButton tone="gold">Devenir VIP</LiquidButton>
            <LiquidButton tone="light">Activer les notifications</LiquidButton>
          </div>
          <Note>Se remplit au survol. Coins de 14 px, 10 px en petit. Idée d’Animate UI, licence à respecter (voir l’en-tête du fichier).</Note>
        </Spec>
        <Spec
          t="« Voir tout » d’une rangée"
          use="À côté du titre d’une rangée. Ouvre tous ses titres, en grille"
          prepare
          p="src/components/EmblaCarousel.tsx"
          code="flex items-center gap-1 px-3 py-1 text-xs font-medium text-gray-300 hover:text-white bg-white/5 hover:bg-white/10 rounded-full transition-all duration-200 border border-white/10 hover:border-gray-600"
        >
          <button
            type="button"
            className="flex items-center gap-1 px-3 py-1 text-xs font-medium text-gray-300 hover:text-white bg-white/5 hover:bg-white/10 rounded-full transition-all duration-200 border border-white/10 hover:border-gray-600"
          >
            Voir tout
            <ChevronRight className="w-3 h-3" />
          </button>
        </Spec>
      </Grid>
    </>
  );
};
