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
            ['Recherche', 'Les sagas, puis les personnes, au-dessus des titres. Une rangée vide ne se montre pas. Une saga avec un film pour adultes ne se montre jamais. Le début d’un mot suffit : « inter » trouve Interstellar. Rien de tapé : les 8 dernières recherches du profil, avec « Tout effacer ».'],
            ['Rangées', 'Accueil, Films, Séries et Animés ont les mêmes rangées, les mêmes noms et le même ordre partout. La liste est écrite une seule fois, dans src/data/rows.json. « Reprendre » vient toujours avant. Un titre ne se montre qu’une fois par page, sauf dans un Top 10. Une rangée vide ne se montre pas. En préparation.'],
            ['Listes', 'On coche et décoche ; la fenêtre reste ouverte jusqu’à « Terminé ». Pour en créer une : « Nouvelle liste ».'],
            ['Résumé d’une saga', '« 9 films, 1977 – 2019, 20 h 11 au total, ★ 7,3 en moyenne », puis les films vus. Son nom s’écrit sans « - Saga ».'],
            ['Choix de la source : Auto', 'Dans la bonne langue, 720p ou plus d’abord. À qualité égale, l’ordre habituel décide.'],
            ['Mentions', 'En bas de page ou dans « À propos » : la phrase demandée par TMDB, puis la licence.'],
            ['Panne', 'Une phrase claire et « Réessayer », en anglais « Try again ». Jamais « Aucun résultat » quand le serveur ne répond pas.'],
            ['Suite d’une liste en panne', 'Les titres déjà là restent, avec « La suite n’a pas pu être chargée. » et « Réessayer ».'],
            ['Limite d’âge', '« Restriction d’âge », « Aucune restriction ». Pour le code : « Changer le code », puis « Retirer le code ».'],
            ['Page d’une personne', 'Année de naissance, âge et lieu. Puis ses rangées, avec leur nombre de titres : « Réalisation et scénario · 23 », « Films · 1 ».'],
            ['Personne sans photo', 'Deux initiales. Un profil sans image n’en a qu’une.'],
          ],
        },
      ]}
    />
  </>
);
