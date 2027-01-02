import { SearchX, WifiOff } from 'lucide-react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { OuiNon } from '../ouinon';
import { Skeleton } from '@/components/ui/Skeleton';
import MediaCardSkeleton from '@/components/skeletons/MediaCardSkeleton';
import { Button as Bouton, EmptyState, Spinner } from '@/components/profile/ui';
import { noop, H, Spec, Grid, Row, Phrases, Note } from '../../page/morceaux';

const fermer = () => toast.dismiss('sortie');
// Copie de src/components/NotificationToast.tsx, pas encore dans Movix.
const sortie = () =>
  toast.info('L’épisode S2 É5 de La Dernière Marée sort demain\u00a0! Et une autre sortie.', {
    id: 'sortie',
    duration: 15000,
    description: (
      <>
        <p>Sort le vendredi 1 janvier</p>
        <div className="mt-3 flex flex-wrap gap-2">
          <Bouton variant="default" size="sm" onClick={fermer}>Voir la série</Bouton>
          <Bouton size="sm" onClick={fermer}>Plus tard</Bouton>
          <Bouton size="sm" onClick={fermer}>Ignorer</Bouton>
        </div>
      </>
    ),
  });
export const Waiting = () => (
  <>
    <H id="attente" t="Messages et attente" />
    <div data-fiche className="mt-6 grid gap-6 md:grid-cols-[minmax(0,1fr)_260px]">
      <div>
        <h3 className="mb-2 text-base font-semibold">Message</h3>
        <Phrases>
          Panne, page vide ou question : icône grise dans un rond gris, jamais rouge. Dans une page, il est posé sur le fond, sans carte. Dans une notification, seule l’icône a une couleur : vert pour réussi, rouge pour une erreur.
        </Phrases>
      </div>
      <OuiNon
        oui={
          <span className="flex h-14 w-14 items-center justify-center rounded-full bg-white/10 text-gray-300">
            <WifiOff className="h-6 w-6" />
          </span>
        }
        non={
          <span className="flex h-14 w-14 items-center justify-center rounded-full bg-red-600/15 text-red-400">
            <WifiOff className="h-6 w-6" />
          </span>
        }
      />
    </div>
    <Grid>
      <Spec wide regles={[['Message plein écran', 'Au centre, avec une icône : un cadenas pour « Contenu restreint ».']]} t="Erreur" p="src/components/profile/ui.tsx (EmptyState)">
        <div>
          <EmptyState
            icon={<WifiOff />}
            title="Chaînes injoignables"
            description="Vérifie ta connexion, puis réessaie."
            action={{ label: 'Réessayer', onClick: noop }}
          />
        </div>
      </Spec>
      <Spec wide t="Rien à montrer" p="src/components/profile/ui.tsx (EmptyState)">
        <div>
          <EmptyState
            icon={<SearchX />}
            title="Aucun titre ici"
            description="Les films ajoutés à la liste apparaîtront ici."
            action={{ label: 'Parcourir les films', onClick: noop }}
          />
        </div>
      </Spec>
        <Spec
          t="Message bref"
          prepare="les boutons"
          tech="sonner, 52 fichiers"
          regles={[['Place', 'En bas à droite.']]}
          p="src/components/ui/sonner.tsx, src/App.tsx (en bas à droite)"
          code="toast.success('Lien copié')"
        >
          <Row>
            <Button variant="outline" onClick={() => toast.success('Lien copié')}>
              Réussi
            </Button>
            <Button variant="outline" onClick={() => toast.error('La liste n’a pas pu être enregistrée')}>
              Erreur
            </Button>
            <Button variant="outline" onClick={() => toast.info('Nouvelle version disponible')}>
              Neutre
            </Button>
          </Row>
          <Row label="Avec des boutons">
            <Button variant="outline" onClick={sortie}>
              Sortie d’un épisode
            </Button>
          </Row>
          <Note>Les boutons vont sous le texte : le principal en rouge, les autres en gris. Elle reste 15 secondes.</Note>
        </Spec>
      <Spec t="Attente en rond" regles={[['Une page ou un bloc', 'Toujours ce rond, au centre. Dans un bouton, la petite icône qui tourne.']]} p="src/components/profile/ui.tsx (Spinner), Loader2 de lucide-react dans un bouton">
        <Spinner label="Chargement…" />
      </Spec>
      <Spec t="Carte en chargement" tech="Skeleton, 24 fichiers" p="src/components/skeletons/MediaCardSkeleton.tsx, ui/Skeleton.tsx">
        <div className="grid grid-cols-3 gap-4">
          <MediaCardSkeleton />
          <MediaCardSkeleton />
          <MediaCardSkeleton />
        </div>
        <div className="mt-5 space-y-2">
          <Skeleton variant="text" height={16} width="70%" />
          <Skeleton variant="text" height={16} width="45%" />
        </div>
        <Note>Base #1a1a1a, reflet #2a2a2a. Une affiche pas encore chargée prend la base.</Note>
      </Spec>
    </Grid>
  </>
);
