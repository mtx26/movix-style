import { Loader2, SearchX } from 'lucide-react';
import { Skeleton } from '@/components/ui/Skeleton';
import MediaCardSkeleton from '@/components/skeletons/MediaCardSkeleton';
import { EmptyState, Spinner } from '@/components/profile/ui';
import { noop, H, Spec, Grid } from '../../page/morceaux';

export const Waiting = () => (
  <>
    <H id="attente" t="Attente, vide, erreur" />
    <Grid>
      <Spec t="Carte en chargement" use="Skeleton, 24 fichiers" p="src/components/skeletons/MediaCardSkeleton.tsx, ui/Skeleton.tsx">
        <div className="grid grid-cols-3 gap-4">
          <MediaCardSkeleton />
          <MediaCardSkeleton />
          <MediaCardSkeleton />
        </div>
        <div className="mt-5 space-y-2">
          <Skeleton variant="text" height={16} width="70%" />
          <Skeleton variant="text" height={16} width="45%" />
        </div>
        <p className="mt-3 text-sm text-white/60">Base #1a1a1a, reflet #2a2a2a.</p>
      </Spec>
      <Spec t="Attente en rond" p="src/components/profile/ui.tsx (Spinner), Loader2 de lucide-react (100 usages)">
        <Spinner label="Chargement…" />
      </Spec>
      <Spec wide t="Rien à montrer" p="src/components/profile/ui.tsx (EmptyState)">
        <EmptyState
          icon={<SearchX />}
          title="Aucun titre ici"
          description="Les films ajoutés à la liste apparaîtront ici."
          action={{ label: 'Parcourir les films', onClick: noop }}
        />
      </Spec>
      <Spec t="Erreur" p="src/components/Settings/SkipSegmentsPanel.tsx" code="text-red-400 bg-red-500/10">
        <p className="rounded-lg bg-red-500/10 px-4 py-3 text-sm text-red-400">Le chargement a échoué.</p>
      </Spec>
    </Grid>
  </>
);
