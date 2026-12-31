import { useState } from 'react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';
import ReusableModal from '@/components/ui/reusable-modal';
import ConfirmDialog from '@/components/ui/confirm-dialog';
import { H, Spec, Grid, Row } from '../../page/morceaux';

export const Windows = () => {
  const [d, sd] = useState('');
  const close = () => sd('');
  return (
    <>
      <H id="fenetres" t="Fenêtres et messages" />
      <Grid>
        <Spec t="Fenêtre et question" use="Question : quand il faut confirmer" p="src/components/ui/reusable-modal.tsx, confirm-dialog.tsx">
          <Row>
            <Button variant="secondary" onClick={() => sd('m')}>
              Fenêtre
            </Button>
            <Button variant="destructive" onClick={() => sd('c')}>
              Question
            </Button>
          </Row>
          <p className="text-sm text-white/60">Fond gray-900, trait white/10, arrondi 16 px. La touche Échap ferme la fenêtre.</p>
        </Spec>
        <Spec
          t="Message bref"
          use="sonner, 52 fichiers"
          p="src/components/ui/sonner.tsx, src/App.tsx (en bas à droite)"
          code="toast.success('Ajouté à la liste')"
        >
          <Row>
            <Button variant="outline" onClick={() => toast.success('Ajouté à la liste')}>
              Réussi
            </Button>
            <Button variant="outline" onClick={() => toast.error('La liste n’a pas pu être enregistrée')}>
              Erreur
            </Button>
            <Button variant="outline" onClick={() => toast('Lien copié')}>
              Neutre
            </Button>
          </Row>
        </Spec>
        <Spec t="Infobulle" p="src/components/ui/tooltip.tsx">
          <Tooltip>
            <TooltipTrigger asChild>
              <Button variant="outline">Survoler ici</Button>
            </TooltipTrigger>
            <TooltipContent>Ajouter à la liste</TooltipContent>
          </Tooltip>
        </Spec>
      </Grid>
      <ReusableModal isOpen={d === 'm'} onClose={close} title="Partager la liste" className="max-w-md">
        <p className="text-sm text-white/80">Contenu de la fenêtre.</p>
      </ReusableModal>
      <ConfirmDialog
        isOpen={d === 'c'}
        title="Supprimer la liste ?"
        message="Cette action est définitive."
        variant="destructive"
        confirmLabel="Supprimer"
        onCancel={close}
        onConfirm={close}
      />
    </>
  );
};
