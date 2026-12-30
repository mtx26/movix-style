import { useState } from 'react';
import { Bell, Bookmark, Check, ChevronRight, Download, Heart, Info, Loader2, Play, Share2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { LiquidButton } from '@/components/ui/liquid-button';
import DetailsButton from '@/components/details/DetailsButton';
import DetailsActionButton, { DetailsActionRow, DetailsBarIconButton } from '@/components/details/DetailsActionButton';
import { Button as ProfileButton } from '@/components/profile/ui';
import { H, Spec, Grid, Row } from '../../page/morceaux';

const V = [
  ['default', 'Principal', 'bg-red-700'],
  ['secondary', 'Secondaire', 'bg-white/20'],
  ['outline', 'Contour', 'bg-white/10'],
  ['ghost', 'Discret', 'bg-white/10 text-white'],
  ['destructive', 'Danger', 'bg-red-600/30'],
  ['link', 'Lien', 'underline'],
] as const;
export const Buttons = () => {
  const [a, s] = useState(true);
  const [f, sf] = useState(true);
  return (
    <>
      <H id="boutons" t="Boutons">
        Le bouton commun est le premier. Les autres familles servent à des endroits précis.
      </H>
      <Grid>
        <Spec
          wide
          t="Bouton commun"
          use="235 usages dans 47 fichiers"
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
          use="34 usages"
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
        <Spec t="Actions des fiches" p="src/components/details/DetailsActionButton.tsx">
          <DetailsActionRow columns={4}>
            <DetailsActionButton icon={Bookmark} label="À voir" active={a} fillWhenActive onClick={() => s(!a)} />
            <DetailsActionButton icon={Heart} label="Favoris" active={f} fillWhenActive onClick={() => sf(!f)} />
            <DetailsActionButton icon={Check} label="Vu" />
            <DetailsActionButton icon={Share2} label="Partager" />
          </DetailsActionRow>
          <div className="mt-5">
            <Row label="Rond, dans la barre collée">
              <DetailsBarIconButton icon={Bookmark} label="À voir" active fillWhenActive />
              <DetailsBarIconButton icon={Heart} label="Favoris" />
            </Row>
          </div>
        </Spec>
        <Spec t="Boutons du profil" use="22 usages dans 8 fichiers" p="src/components/profile/ui.tsx">
          <Row>
            <ProfileButton variant="primary">Principal</ProfileButton>
            <ProfileButton>Secondaire</ProfileButton>
            <ProfileButton variant="ghost">Discret</ProfileButton>
            <ProfileButton variant="danger">Supprimer</ProfileButton>
            <ProfileButton variant="light">Clair</ProfileButton>
          </Row>
          <Row label="En cours, désactivé">
            <ProfileButton variant="primary" loading>
              Envoi
            </ProfileButton>
            <ProfileButton disabled>Désactivé</ProfileButton>
          </Row>
        </Spec>
        <Spec t="Bouton liquide" use="5 usages" p="src/components/ui/liquid-button.tsx">
          <div className="flex max-w-xs flex-col gap-3">
            <LiquidButton>Se connecter</LiquidButton>
            <LiquidButton tone="gold">Devenir VIP</LiquidButton>
            <LiquidButton tone="light">Activer les notifications</LiquidButton>
          </div>
          <p className="mt-4 text-sm text-white/60">
            Se remplit au survol. Idée d’Animate UI, licence à respecter (voir l’en-tête du fichier).
          </p>
        </Spec>
        <Spec
          t="Bouton du bandeau"
          p="src/components/HeroSlider.tsx"
          code="inline-flex items-center justify-center gap-2 bg-white/15 hover:bg-white/25 text-white px-5 sm:px-6 md:px-7 py-3 min-h-[48px] rounded-xl sm:rounded-2xl text-sm sm:text-base font-medium border border-white/20 transition-colors"
        >
          <button
            type="button"
            className="inline-flex items-center justify-center gap-2 bg-white/15 hover:bg-white/25 text-white px-5 sm:px-6 md:px-7 py-3 sm:py-3 min-h-[48px] rounded-xl sm:rounded-2xl text-sm sm:text-base font-medium border border-white/20 transition-colors touch-manipulation"
          >
            <Info className="w-4 h-4 sm:w-5 sm:h-5" />
            Plus d'infos
          </button>
        </Spec>
        <Spec
          t="« Voir tous » d’une rangée"
          p="src/components/EmblaCarousel.tsx"
          code="flex items-center gap-1 px-3 py-1 text-xs font-medium text-gray-300 hover:text-white bg-gray-800/50 hover:bg-gray-700/70 rounded-full transition-all duration-200 border border-gray-700/50 hover:border-gray-600"
        >
          <button
            type="button"
            className="flex items-center gap-1 px-3 py-1 text-xs font-medium text-gray-300 hover:text-white bg-gray-800/50 hover:bg-gray-700/70 rounded-full transition-all duration-200 border border-gray-700/50 hover:border-gray-600"
          >
            Voir tous
            <ChevronRight className="w-3 h-3" />
          </button>
        </Spec>
      </Grid>
    </>
  );
};
