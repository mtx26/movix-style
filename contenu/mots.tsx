import { H } from '../page/morceaux';
import { Sections } from './places';

export const Mots = () => (
  <>
    <H id="mots" t="Mots et ordre">
      La même chose porte le même nom partout, et les boutons sont dans le même ordre. Plusieurs écrans ne suivent pas encore ces mots.
    </H>
    <Sections
      liste={[
        {
          id: 'mots-communs',
          nom: 'Sur tous les appareils',
          lignes: [
            ['Tu ou vous', '« Tu » partout : « Vérifie ta connexion, puis réessaie. » Le site dit encore souvent « vous » : à changer.'],
            ['Rangée de reprise', '« Reprendre », en anglais « Continue watching ». Pour enlever un titre : « Retirer de « Reprendre » ».'],
            ['Bouton de reprise', '« Reprendre S2 É4 », même pour l’épisode suivant. « Reprendre » pour un film. Jamais « Continuer ».'],
            ['Épisode', '« S2 É5 ». Sans titre connu : « Épisode 5 ».'],
            ['Durée et note', '« 2 h », pas « 2 h 00 ». Note avec une virgule en français, un point en anglais.'],
            [
              'Boutons d’une fiche',
              'Regarder, Bande-annonce, À voir, Favoris, Vu, Listes, CinéGraph, Mode animés. Un bouton absent d’un appareil est sauté.',
            ],
            ['Suite d’une fiche', 'Saga, distribution, vidéos, titres similaires.'],
            ['Top 10', '« Top 10 de Movix », ouvert sur « Semaine ».'],
            ['Affiche absente', 'Le titre est écrit dans la case.'],
            ['Panne', 'Une phrase claire et « Réessayer », en anglais « Try again ». Jamais « Aucun résultat » quand le serveur ne répond pas.'],
            ['Suite d’une liste en panne', 'Les titres déjà là restent, avec « La suite n’a pas pu être chargée. » et « Réessayer ».'],
            ['Limite d’âge', '« Restriction d’âge », « Aucune restriction ». Pour le code : « Changer le code », puis « Retirer le code ».'],
            ['Personne sans photo', 'Deux initiales. Un profil sans image n’en a qu’une.'],
          ],
        },
      ]}
    />
  </>
);
