import { Flame, Film } from 'lucide-react';
import EmblaCarousel from '@/components/EmblaCarousel';
import CarouselTitle from '@/components/CarouselTitle';
import { SearchGridCard, SearchListCard } from '@/components/SearchCard';
import { noop, H, Spec, Grid, ITEMS } from '../../page/morceaux';

export const Cards = () => (
  <>
    <H id="cartes" t="Cartes et rangées">
      Ce sont les vrais composants du site : passer la souris dessus, cliquer sur l’étoile, faire glisser la rangée. Affiches inventées.
    </H>
    <Grid>
      <Spec
        wide
        t="Rangée d’affiches"
        use="24 usages dans 14 fichiers"
        p="src/components/EmblaCarousel.tsx"
        code={'<EmblaCarousel title="Tendances" items={films} mediaType="movie" onViewAll={ouvrir} />'}
      >
        <div className="overflow-hidden px-3 py-3 md:px-4">
          <EmblaCarousel
            title={<CarouselTitle icon={Flame} iconClass="text-red-500" label="Tendances du jour" />}
            items={ITEMS}
            mediaType="movie"
            onViewAll={noop}
          />
        </div>
        <p className="text-sm text-white/60">
          Affiche 2:3, 192 px de large (144 px sur téléphone), 16 px entre deux cartes, arrondi 12 px. Au survol : 105 %, voile noir, titre,
          note, année et résumé. Flèches de 48 × 128 px au survol, dès 768 px.
        </p>
      </Spec>
      <Spec wide t="Classement" p="src/components/EmblaCarousel.tsx (showRanking), EmblaCarousel.css">
        <div className="overflow-hidden px-3 py-3 md:px-4">
          <EmblaCarousel title="Top 10" items={[...ITEMS].reverse()} mediaType="movie" showRanking />
        </div>
      </Spec>
      <Spec wide t="Reprendre la lecture" p="src/components/EmblaCarousel.tsx (isHistory)">
        <div className="overflow-hidden px-3 py-3 md:px-4">
          <EmblaCarousel
            title="Reprendre"
            items={
              ITEMS.slice(2, 6).map((x, i) => ({
                ...x,
                lastWatched: '2026-12-28',
                position: 900 * (i + 1),
                duration: 5400,
                currentEpisode: x.media_type === 'tv' ? { season: 1, episode: 4 } : undefined,
              })) as never
            }
            mediaType="movie"
            isHistory
            onRemoveItem={noop}
            onRemoveAll={noop}
          />
        </div>
      </Spec>
      <Spec t="Carte de recherche, grille" p="src/components/SearchCard.tsx (SearchGridCard)">
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
          {ITEMS.slice(0, 3).map((x, i) => (
            <SearchGridCard key={x.id} item={x as never} index={i} movieLabel="Film" serieLabel="Série" animateEntrance={false} />
          ))}
        </div>
      </Spec>
      <Spec t="Carte de recherche, liste" p="src/components/SearchCard.tsx (SearchListCard)">
        <div className="space-y-3">
          {ITEMS.slice(4, 6).map((x, i) => (
            <SearchListCard
              key={x.id}
              item={x as never}
              index={i}
              movieLabel="Film"
              serieLabel="Série"
              watchlistLabel="À voir"
              removeLabel="Retirer"
              noDescLabel=""
              animateEntrance={false}
            />
          ))}
        </div>
      </Spec>
    </Grid>
  </>
);
