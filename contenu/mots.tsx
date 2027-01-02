import { H, Groupe, Regles } from '../page/morceaux';

export const Mots = () => (
  <>
    <H id="mots" t="Mots et ordre">
      La même chose porte le même nom partout, et les boutons sont dans le même ordre. Plusieurs écrans ne suivent pas encore ces mots.
    </H>
    <Groupe id="mots-communs" nom="Les mots, sur tous les appareils">
      <Regles
        liste={[
            ['Tu ou vous', '« Tu » partout : « Vérifie ta connexion, puis réessaie. » « Vous » reste seulement quand on parle à plusieurs personnes. Sur le site : en préparation.'],
          ['Rangée de reprise', '« Reprendre », en anglais « Continue watching ». Pour enlever un titre : « Retirer de « Reprendre » ».'],
          ['Bouton principal', '« Regarder » tant que rien n’est commencé, « Regarder la série » quand il faut le préciser. Ensuite « Reprendre S2 É4 », même pour l’épisode suivant. « Reprendre » pour un film. Jamais « Commencer » ni « Continuer ».'],
          ['Épisode', '« S2 É5 ». Sans titre connu : « Épisode 5 ».'],
          ['Durée et note', '« 45 min », « 2 h », « 2 h 05 ». Jamais « 2 h 00 ». Note avec une virgule en français, un point en anglais.'],
            ['Panne', 'Une phrase claire et « Réessayer », en anglais « Try again ». Jamais « Aucun résultat » quand le serveur ne répond pas : « Le serveur Movix ne répond pas », puis « Vérifie ta connexion, puis réessaie. »'],
            ['Langue absente', 'La langue suivante démarre, et un message le dit : « Pas de VF, lecture en VOSTFR. » Rien si la source ne donne pas sa langue. En préparation.'],
            ['Source en panne', '« Cette source ne marche pas, essai de la suivante… » Aucune question avant la dernière source. En préparation.'],
            ['Épisode pas encore sorti', 'Aujourd’hui ou demain, avec l’heure : « À venir · aujourd’hui à 21:00 ». En préparation sur les télés.'],
            ['Alertes de sortie', 'Une seule à la fois : la première sortie, puis « Et 2 autres sorties. » En préparation sur le site.'],
            ['M’alerter pour un film', '« Quelle sortie attends-tu ? » : « Sortie à la maison » ou « Sortie au cinéma », avec la date, ou « Date à venir ». Puis le délai : « Le jour même », « 1 jour avant », « 7 jours avant ». Ensuite, le bouton dit « Alerte activée », comme pour un épisode. Si la date change, l’alerte suit. En préparation.'],
            ['M’alerter pour une série', 'Le même bouton, pour chaque nouvel épisode. La fenêtre a pour sous-titre « Tous les nouveaux épisodes » et demande seulement le délai. Sans date connue, l’alerte attend. Pas de bouton pour une série terminée ou annulée, sauf pour enlever une alerte déjà posée. En préparation.'],
            ['Profil en cours', 'Il ne se supprime pas : « Le profil en cours d’utilisation ne peut pas être supprimé : passe d’abord sur un autre profil. »'],
          ['Suite d’une liste en panne', 'Les titres déjà là restent, avec « La suite n’a pas pu être chargée. » et « Réessayer ».'],
          ['Limite d’âge', '« Restriction d’âge », « Aucune restriction ». Pour le code : « Changer le code », puis « Retirer le code ».'],
          ['Nouveau profil', 'Le nom est vide et choisi à l’ouverture. « Créer le profil » et « Enregistrer » restent grisés tant qu’il est vide. En préparation à la télé.'],
          ['Mentions', 'En bas de page ou dans « À propos » : la phrase demandée par TMDB, puis la licence.'],
        ]}
      />
    </Groupe>
    <Groupe id="ordre" nom="Le contenu et son ordre, sur tous les appareils">
      <Regles
        liste={[
          ['États d’un titre', 'Un seul à la fois. « À voir » : ajouté, pas commencé. « En cours » : commencé, à partir de 5 %. « Vu » : film fini, ou série dont tous les épisodes sortis sont vus. Une nouvelle saison sortie remet la série dans « En cours », avec « Nouvelle saison ». En préparation.'],
          ['Ma liste et profil', 'À voir, En cours, Vu, puis Favoris, et les listes. Sur le site, « Alertes » vient avant « Listes ». Plus de « Déjà vu » ni d’« Historique ». En préparation.'],
          ['Retirer d’« En cours »', '« Retirer » enlève le titre d’ici et de « Reprendre », et garde la progression. Il revient à la prochaine lecture. Site : un bouton sur la ligne. Télé : dans le menu d’appui long. En préparation.'],
          ['Boutons d’une fiche', 'Regarder, Bande-annonce, À voir, Favoris, Vu, Listes, CinéGraph, Mode animés. Un bouton absent d’un appareil est sauté. « M’alerter » : après « Listes » sur le site, et après Favoris dans la barre du haut d’une série ; à la télé, après « À voir » (en préparation).'],
          ['Vote d’une fiche, à la télé', '« J’aime » et « Je n’aime pas », avec leur nombre, après CinéGraph. Choisi : le nom apparaît. Voté : le pouce est plein, sans vert ni rouge. OK encore retire le vote ; un seul vote par compte. Nombres non reçus : les icônes seules, jamais un faux « 0 ». Sans compte : « Connecte-toi pour voter. » Échec : « Ton vote n’est pas passé. Réessaie. » Rangée trop longue : elle glisse. En préparation.'],
          ['Suite d’une fiche', 'Saga, distribution, vidéos, titres similaires.'],
          ['Top 10', '« Top 10 de Movix », ouvert sur « Semaine ».'],
          ['Affiche absente', 'Le titre est écrit dans la case.'],
          ['Recherche', 'Les sagas, puis les personnes, au-dessus des titres. Une rangée vide ne se montre pas. Une saga avec un film pour adultes ne se montre jamais. Le début d’un mot suffit : « inter » trouve Interstellar. Rien de tapé : les 8 dernières recherches du profil, avec « Tout effacer ». En panne : « Réessayer ».'],
          ['Rangées', 'Accueil, Films, Séries et Animés ont les mêmes rangées, les mêmes noms et le même ordre partout. La liste est écrite une seule fois, dans src/data/rows.json. « Reprendre » vient toujours avant. Un titre ne se montre qu’une fois par page, sauf dans un Top 10 ou s’il resterait moins de 8 titres dans la rangée. Une rangée vide ne se montre pas. En préparation.'],
          ['Listes', 'On coche et décoche ; la fenêtre reste ouverte jusqu’à « Terminé ». Pour en créer une : « Nouvelle liste ».'],
          ['Résumé d’une saga', '« 9 films, 1977 – 2019, 20 h 11 au total, ★ 7,3 en moyenne », puis les films vus. Son nom s’écrit sans « - Saga ».'],
          ['Choix de la source : Auto', 'Dans la bonne langue, 720p ou plus d’abord. À qualité égale, l’ordre habituel décide.'],
          ['Page d’une personne', 'Année de naissance, âge et lieu. Puis ses rangées, avec leur nombre de titres : « Réalisation et scénario · 23 », « Films · 1 ».'],
          ['Personne sans photo', 'Deux initiales. Un profil sans image n’en a qu’une, sur la même couleur partout à la télé.'],
        ]}
      />
    </Groupe>
  </>
);
