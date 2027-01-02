import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { H, Regles, type Ligne } from '../page/morceaux';
import { ChoixActif } from './exemples/choix-actif';
import { OuiNon } from './ouinon';

const PRINCIPES: Ligne[] = [
  ['Pareil partout', 'À suivre pour tout écran, sur tous les appareils. Les trois télés sont pareilles. Entre le site et les télés, la présentation peut changer, pas les règles, les données ni les mots. Les couleurs et les composants suivent toujours cette page.'],
  ['Site et télé', 'Le site se touche ou se clique. La télé se regarde de loin avec une télécommande. La place des éléments, les menus et les dessins peuvent donc changer.'],
  ['Un écran différent', 'Il se corrige. S’il a une bonne raison, elle est écrite dans « Écarts voulus ».'],
  [
    'Action principale',
    'Rouge plein red-600, plus foncé au survol, même pour « Supprimer ». Jamais rouge pâle sur rouge sombre, ni bleu, violet, vert ou jaune. Seule exception : les boutons dorés du VIP et des dons.',
    {
      ecarts: [['Le VIP est doré et une marque garde sa couleur', 'Site']],
      exemple: (
      <OuiNon
        oui={
          <>
            <Button>Regarder</Button>
            <Button variant="destructive">Supprimer</Button>
          </>
        }
        non={
          <>
            <span className="rounded-[14px] px-4 py-2 text-sm font-medium" style={{ background: '#450a0a', color: '#f87171' }}>
              Supprimer
            </span>
            <span className="rounded-[14px] px-4 py-2 text-sm font-medium" style={{ background: '#2563eb' }}>
              Créer
            </span>
          </>
        }
      />
      ),
    },
  ],
  ['Choix actif', 'Une seule règle partout, pour un onglet, une option ou une ligne de menu : rouge plein red-600, texte blanc, sans contour en plus. Les autres choix restent en gris. Un onglet a seulement un trait rouge, une liste une coche rouge. Jamais un fond rouge pâle ni une autre couleur.', { ecarts: [['Le choix en cours est gris à la télé, rouge sur le site', 'Toutes les télés'], ['La nouvelle appli iPhone utilise les éléments d’Apple', 'iPhone']], exemple: <ChoixActif /> }],
  [
    'Contour clavier',
    'Blanc, avec un petit écart noir.',
    {
      exemple: (
      <span className="inline-block rounded-[14px] bg-red-600 px-4 py-2 text-sm font-medium ring-2 ring-white ring-offset-2 ring-offset-black">
        Regarder
      </span>
      ),
    },
  ],
  ['Mouvements', 'Un bouton pressé se réduit à 95 %, boutons de fiche compris. Tout s’arrête si l’appareil demande moins d’animations.'],
];
export const Rules = () => (
  <>
    <H id="principes" t="Principes">
      Les règles à connaître avant toutes les autres.
    </H>
    <Regles liste={PRINCIPES} />
  </>
);
export const Communs = () => (
  <>
    <H id="communs" t="Éléments communs">
      Ce qui est pareil dans un élément, sur tous les appareils. Sa taille et sa place sont dans la page de chaque appareil.
    </H>
    <Regles
      liste={[
        [
          'État d’une demande',
          'Les mêmes couleurs partout. La fenêtre d’une demande et l’historique du site suivent les mêmes couleurs. « Introuvable » a les couleurs de « Trop récent ».',
          {
            exemple: (
              <div className="flex flex-wrap gap-2">
                <Badge variant="pending">En attente</Badge>
                <Badge variant="searching">En recherche</Badge>
                <Badge variant="added">Ajouté</Badge>
                <Badge variant="rejected">Refusé</Badge>
              </div>
            ),
          },
        ],
        ['Chaîne en direct', 'Une carte 16:9, avec le logo entier.', { ecarts: [['La nouvelle appli iPhone utilise les éléments d’Apple', 'iPhone']] }],
        ['Étoile d’une chaîne favorite', 'Jaune #facc15 et pleine.'],
        ['Note d’un film', 'Jaune #facc15, avec son étoile.', { prepare: 'à la télé' }],
        ['Âge conseillé', 'Écrit en gris, sans couleur, France TV compris.', { prepare: 'sur France TV' }],
        ['Message du lecteur', 'En haut à gauche, quelques secondes, sans arrêter la vidéo.'],
        ['« Tu regardes toujours ? »', 'Cette question prend tout l’écran, car la lecture est arrêtée et on doit la lire de loin. La vidéo est assombrie derrière, sans boîte. L’image et le titre de l’épisode suivant sont montrés. « Continuer » est choisi d’office.'],
        ['Fin d’un film', '« Tu pourrais aimer » propose trois films. Celui qui est choisi montre son titre, son année, son âge, sa note, sa durée, trois genres au plus et sa description. L’ouvrir mène à sa fiche : rien ne démarre tout seul. Pour un film d’une saga, « La suite de la saga » passe avant, sans décompte. Rien ne s’affiche pendant le générique, pour laisser le regarder, ni dans un salon.', { prepare: true }],
        ['Réaction dans un salon', 'Le nom de la personne est écrit sous l’emoji, sur une étiquette noire.'],
        ['CinéGraph', 'Une étiquette grise dit le type au centre : « Film », « Série » ou « Artiste ». Chaque raison a sa couleur, la même partout.', { prepare: 'l’étiquette grise sur le site' }],
      ]}
    />
  </>
);
