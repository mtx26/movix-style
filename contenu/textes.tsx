import { Flame } from 'lucide-react';
import CarouselTitle from '@/components/CarouselTitle';
import { H, Spec, Grid, Note } from '../page/morceaux';

const TITLE_CSS = '<h2 className="section-title">Tendances du jour</h2>';
export const TextS = () => (
  <>
    <H id="textes" t="Textes">
      Pas de police à charger : le site prend celle de l’appareil (Segoe UI sur Windows, San Francisco sur Apple, Roboto sur Android).
    </H>
    <Grid>
      <Spec t="Titre de rangée" p="src/pages/Home.tsx (style), src/components/EmblaCarousel.tsx" code={TITLE_CSS}>
        <h2 className="section-title">
          <CarouselTitle icon={Flame} iconClass="text-red-500" label="Tendances du jour" />
        </h2>
        <Note>24 px gras, capitales, dégradé blanc, trait rouge de 40 px qui s’étire au survol.</Note>
      </Spec>
      <Spec
        t="Titre de fiche"
        p="src/components/details/DetailsSection.tsx"
        code="text-xl font-bold leading-[1.2] tracking-[-0.01em] text-white md:text-2xl 2xl:text-[28px]"
      >
        <p className="text-xl font-bold leading-[1.2] tracking-[-0.01em] text-white md:text-2xl 2xl:text-[28px]">Distribution</p>
        <Note>20 px sur téléphone, 24 px dès 768 px, 28 px dès 1 536 px.</Note>
      </Spec>
      <Spec
        wide
        t="Échelle"
        p="Classes Tailwind, comptées dans src/**/*.tsx et *.ts"
        regles={[['Titre de page', '30 px. 48 px seulement pour une page de présentation : VIP, extension, Greenlight, aide. Jamais plus grand.']]}
      >
        <ul className="divide-y divide-white/10">
          {(
            [
              ['text-5xl', '48 px', 58, 'Bandeau, page de présentation'],
              ['text-3xl', '30 px', 99, 'Titre de page'],
              ['text-2xl', '24 px', 195, 'Titre de section'],
              ['text-xl', '20 px', 190, 'Titre de fenêtre'],
              ['text-lg', '18 px', 283, 'Sous-titre'],
              ['text-base', '16 px', 203, 'Texte'],
              ['text-sm', '14 px', 1681, 'Texte courant'],
              ['text-xs', '12 px', 1354, 'Détail'],
              ['text-[10px]', '10 px', 173, 'Étiquette de carte'],
            ] as const
          ).map(([c, px, n, w]) => (
            <li key={c} className="flex flex-col gap-1 py-2.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
              <span className={`${c} min-w-0 font-bold leading-tight`}>{w}</span>
              <span className="flex-none font-mono text-xs text-white/55 sm:text-right">
                {c}
                <br />
                {px}, {n.toLocaleString('fr')} usages
              </span>
            </li>
          ))}
        </ul>
      </Spec>
      <Spec wide t="Graisses" p="font-medium 909, font-semibold 850, font-bold 460">
        <div className="flex flex-wrap gap-x-10 gap-y-3 text-lg">
          <span className="font-normal">Normal 400</span>
          <span className="font-medium">Moyen 500</span>
          <span className="font-semibold">Demi-gras 600</span>
          <span className="font-bold">Gras 700</span>
        </div>
      </Spec>
    </Grid>
  </>
);
