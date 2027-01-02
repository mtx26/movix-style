import { useState } from 'react';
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
      <H id="fenetres" t="Fenêtres et bulles" />
      <Grid>
        <Spec
          regles={[
            ['Fermer une fenêtre', 'Croix, clic à côté et touche Échap. Échap ferme seulement celle du dessus.', { ecarts: [['Deux fenêtres n’ont pas de croix', 'Site']] }],
            ['Place', 'Au centre. Titre à gauche, croix en haut à droite, 24 px autour du contenu. Trait white/10.'],
            ['Boutons d’une question', 'En bas à droite, 8 px entre eux. L’action est la dernière, « Annuler » juste avant.', { ecarts: [['La nouvelle appli iPhone utilise les éléments d’Apple', 'iPhone']] }],
          ]}
          t="Fenêtre et question" use="Question : quand il faut confirmer" p="src/components/ui/reusable-modal.tsx, confirm-dialog.tsx">
          <Row>
            <Button variant="secondary" onClick={() => sd('m')}>
              Fenêtre
            </Button>
            <Button variant="destructive" onClick={() => sd('c')}>
              Question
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
