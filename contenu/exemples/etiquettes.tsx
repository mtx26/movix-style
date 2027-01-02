import { Star, Film } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import DetailsPill from '@/components/details/DetailsPill';
import { H, Spec, Grid, Row } from '../../page/morceaux';

const B = ['default', 'pending', 'searching', 'added', 'rejected', 'movie', 'tv', 'premium', 'secondary', 'outline'] as const;
const NOMS: Record<string, string> = { pending: 'En attente', searching: 'En recherche', added: 'Ajouté', rejected: 'Refusé', movie: 'Film', tv: 'Série' };
export const Labels = () => (
  <>
    <H id="etiquettes" t="Étiquettes" />
    <Grid>
      <Spec t="État" use="Pour dire où en est une demande" tech={B.map((b) => (NOMS[b] ? `${NOMS[b]} : ${b}` : b)).join(', ')} p="src/components/ui/badge.tsx" code={'<Badge variant="added">Ajouté</Badge>'}>
        <Row>
          {B.map((b) => (
            <Badge key={b} variant={b}>
              {NOMS[b] ?? b}
            </Badge>
          ))}
        </Row>
      </Spec>
      <Spec t="Pastille" use="Fiche et bandeau : une information sur le film. Bandeau : durée ou nombre de saisons, et genres" prepare="un troisième genre dans le bandeau d’un film" p="src/components/details/DetailsPill.tsx">
        <Row>
          <DetailsPill uppercase icon={<Film />}>
            Film
          </DetailsPill>
          <DetailsPill>2026</DetailsPill>
          <DetailsPill tone="rating" icon={<Star fill="currentColor" />}>
            7,4
          </DetailsPill>
          <DetailsPill dot="on">Sorti</DetailsPill>
          <DetailsPill dot="pending">Bientôt</DetailsPill>
        </Row>
      </Spec>
      <Spec
        t="Étiquettes d’une carte"
        use="Posées sur une affiche"
        p="src/components/EmblaCarousel.tsx"
        code="px-2 py-1 rounded-full bg-black/75 text-[10px] font-semibold uppercase tracking-wider text-white/80"
      >
        <Row>
          <span className="px-2 py-1 rounded-full bg-black/75 border border-white/10 text-[10px] font-semibold uppercase tracking-wider text-white/80">
            Série
          </span>
          <span className="px-2 py-1 rounded-full bg-red-600 text-[10px] font-semibold tracking-wider text-white">S1 É4</span>
        </Row>
        <p className="mt-3 text-xs text-white/50">Le trait fin autour de « Série » est ajouté ici pour la voir sur fond noir.</p>
      </Spec>
    </Grid>
  </>
);
