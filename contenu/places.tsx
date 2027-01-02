import { H, Path, Groupe, Regles } from '../page/morceaux';

// Relevé dans le code des applis, pas inventé. Télé : pour un écran de 1920 × 1080 ; sur Android TV, la moitié en dp.
export const Places = () => (
  <>
    <H id="places" t="Places et ordre">
      Où mettre chaque chose. Un nouvel écran suit ces places. S’il en faut une autre, elle s’ajoute ici d’abord, pour tous les écrans.
    </H>
    <Regles
      liste={[
        ['Paramètres', 'Menu à gauche, contenu à droite. Au téléphone, le menu passe en bas.', { photo: { nom: 'parametres-site', alt: 'La page Paramètres du site', legende: 'Le menu à gauche, les réglages à droite.' } }],
        ['Message d’un salon WatchParty', 'Sur la vidéo, en haut au centre, avec ses boutons dedans. Fond noir à 85 %, comme à la télé.', { prepare: 'le fond à 85 %' }],
        ['Message du lecteur', 'Sous « Retour » et le titre.'],
        ['« Tu regardes toujours ? »', 'Échap ferme la question et laisse la vidéo en pause.'],
        ['Attendre quelqu’un dans un salon', 'Un bouton « Ne plus attendre » par personne.'],
        ['« M’alerter » sur une fiche', 'Après « Listes ». Dans la barre du haut, après Favoris, pour un film comme pour une série.', { prepare: 'dans la barre du haut, pour un film' }],
        ['« Ma liste » et profil', '« Alertes » vient avant « Listes ».'],
        ['Retirer d’« En cours »', 'Un bouton sur la ligne.'],
        ['Recherche, Top 10', 'Titre et champ au centre.'],
      ]}
    />
  </>
);
export const PlacesTele = () => (
  <>
    <H id="place-tele" t="Places à la télé">
      Où mettre chaque chose. Captures de LG, avec un compte inventé. Affiches et textes : TMDB (Movix n’est ni approuvé ni certifié par TMDB). Vidéo : Big Buck Bunny, © 2008 Blender Foundation, CC BY 3.0.
    </H>
    <Groupe nom="La page">
      <Regles liste={[
        ['Marges', '168 px à gauche, 96 px à droite. Titres, rangées et boutons partent tous de la marge de gauche.', { photo: { nom: 'marges', alt: 'L’accueil sur LG, avec les deux marges dessinées', legende: 'Les traits rouges montrent les deux marges. Le titre et les rangées partent du premier.', traits: [8.75, 95] } }],
        ['Menu', 'Collé à gauche, 120 px. Ouvert, il passe par-dessus la page et ne la déplace pas. OK entre dans la page choisie. Ouvert, ses lignes sont en blanc ; fermé, elles sont en gris #6b6b6b, sauf la page en cours.', { ecarts: [['Après OK, le menu de gauche garde la sélection', 'Apple TV']], photo: { nom: 'menu', alt: 'Le menu de gauche ouvert sur LG', legende: 'Ouvert sur « Films » : il passe par-dessus l’accueil.' } }],
        ['WatchParty dans le menu', 'WatchParty a son icône, sous « TV en direct ».'],
        ['Titre de page', 'À gauche, à 80 px du haut. 28 px avant ce qui suit, 44 px entre des onglets et le contenu. Trop long, il finit par « … » sans changer de taille.', { photo: { nom: 'titre-page', alt: 'Le haut de la page WatchParty sur LG', legende: 'Le titre, puis ce qui suit, tous alignés à gauche.' } }],
        ['Image de fond', 'Fiche et carte CinéGraph : en haut à droite, 1280 × 800, fondue vers le noir du côté du texte. Le bandeau l’a sur toute la largeur et 780 px de haut, pour la bande-annonce. « Au hasard » la garde sur tout l’écran.', { photo: { nom: 'fond-fiche', alt: 'La fiche de Dune sur LG', legende: 'L’image est en haut à droite et devient noire sous le texte.' } }],
        ['Bandeau de l’accueil', 'Titre sur une ligne. Résumé sur 760 px, deux lignes au plus, en 27 px. La largeur est la même sur les trois télés ; un mot peut quand même passer à la ligne un peu plus tôt, car chaque télé dessine ses lettres.', { photo: { nom: 'bandeau', alt: 'Le bandeau de l’accueil sur LG', legende: 'Le titre sur une ligne, le résumé sur deux.' } }],
        ['Fiche et saga', 'Texte sur 920 px, trois lignes de résumé au plus. 52 px au-dessus d’un titre de rangée. En attendant la suite, le titre, l’image et le résumé de la carte sont déjà là.'],
        ['Infos sous le titre', 'Un seul ordre, fiche et bandeau : année, âge, note, note Movix, durée ou saisons, épisodes sortis, genres, réalisateur d’un film, statut. Le bandeau saute l’âge. Trois genres au plus pour un film, deux pour une série, comme sur une fiche du site. Deux dans CinéGraph. Chacun garde sa majuscule : « Drame, Policier ».', { prepare: 'l’année avant la note dans le bandeau de la télé', photo: { nom: 'infos', alt: 'Les infos de Dune sur LG', legende: 'Année, âge, note, durée, genres, réalisateur.' } }],
        ['Sélection à l’ouverture', 'Ce que l’on vient faire sur la page : l’onglet ouvert, sinon la première carte, sinon le bouton principal. Jamais le champ de recherche. Le titre de la page reste visible en entier.'],
        ['Mon année', 'La page s’ouvre sur le choix de l’année.'],
        ['Chargement, « Qui regarde ? »', 'Au centre de l’écran.'],
        ['Page de recherche', 'Une page de recherche a son champ en haut.', { ecarts: [['Le clavier de la recherche est celui d’Apple', 'Apple TV']], photo: { nom: 'recherche', alt: 'La recherche sur LG', legende: 'Le champ est en haut, le clavier dessous.' } }],
      ]} />
    </Groupe>
    <Groupe nom="Ordre et noms">
      <Regles liste={[
        ['« M’alerter » sur une fiche', 'Après « À voir ».'],
        ['Vote d’une fiche', '« J’aime » et « Je n’aime pas », avec leur nombre, après CinéGraph. Choisi : le nom apparaît. Voté : le pouce est plein, sans vert ni rouge. OK encore retire le vote ; un seul vote par compte. Nombres non reçus : les icônes seules, jamais un faux « 0 ». Sans compte : « Connecte-toi pour voter. » Échec : « Ton vote n’est pas passé. Réessaie. » Rangée trop longue : elle glisse.', { photo: { nom: 'vote', alt: 'Les boutons de la fiche de Dune sur LG', legende: 'Les deux pouces sont à la fin. Ici, les nombres ne sont pas reçus.' } }],
        ['Retirer d’« En cours »', 'Dans le menu d’appui long.'],
        ['Profil sans image', 'Son initiale est sur la même couleur partout.'],
      ]} />
    </Groupe>
    <Groupe nom="Rangées et grilles">
      <Regles liste={[
        ['Rangées de l’accueil', 'Sous le bandeau, à partir de 504 px du haut. 36 px entre les cartes, 36 px entre le titre et ses cartes, 44 px entre le bas des images d’une rangée et le titre de la suivante.'],
        ['Épisodes d’une fiche', '36 px entre les images. « Maintenir OK pour les options » reste affiché à droite, à hauteur des saisons.'],
        ['Onglet « En cours »', '« Maintenir OK pour les options » à droite, à hauteur du titre. Après « Retirer », la sélection va à l’affiche voisine, ou à l’onglet si la liste est vide.'],
        ['Grille d’affiches', '7 affiches par ligne, 44 px entre elles. 56 px entre les lignes ; 44 px quand le nom est écrit sous l’affiche.'],
      ]} />
    </Groupe>
    <Groupe nom="Paramètres et sources">
      <Regles liste={[
        ['Paramètres', 'Onglets à gauche, 360 px. Contenu à 600 px du bord de l’écran, sur 1000 px. Sous le titre : 8 px, une phrase, puis 24 px. Le titre est le nom de l’onglet.', { photo: { nom: 'parametres', alt: 'La page Paramètres sur LG', legende: 'Les onglets à gauche, le contenu de l’onglet à droite.' } }],
        ['Plus de réglages', 'Un onglet montre un QR code. On règle le reste depuis son téléphone.', { prepare: 'maquette d’abord' }],
        ['Ordre des paramètres', 'Compte, Mode enfant, Sous-titres, Accueil, Menu de gauche, Lecture, Clé VIP, Clé TMDB, Langue, Mise à jour, À propos. Un onglet absent d’une télé est sauté.'],
        ['Mise à jour', 'La version installée, « Rechercher une mise à jour », et « Voir la nouvelle version » quand il y en a une. Une vérification par jour au plus. La mise à jour par code QR est la même sur Apple TV et LG.'],
        ['Choix de la source', 'La qualité est écrite quand elle est connue.'],
        ['Panneaux du lecteur', 'Fond plein #1f1f1f, sans transparence.', { pour: ['Android TV et LG'], prepare: 'la couleur', ecarts: [['Le lecteur est celui d’Apple', 'Apple TV']], photo: { nom: 'panneaux', alt: 'Les panneaux d’un salon sur LG', legende: 'Deux panneaux à fond plein : on ne voit pas la vidéo à travers.' } }],
        ['Épisodes du lecteur', 'Le numéro en haut à gauche de chaque image : « É3 ».'],
        ['Aucune source', 'La raison, puis un QR code qui ouvre le titre sur le site.', { photo: { nom: 'aucune-source', alt: 'L’écran d’un film sans source sur LG', legende: 'La raison à gauche, le code QR à droite.' } }],
        ['Décalage des sous-titres', 'Par pas de 0,5 s ou 3 s, avec « Remettre à zéro ».', { pour: ['Android TV et LG'], ecarts: [['Le lecteur est celui d’Apple', 'Apple TV']] }],
      ]} />
    </Groupe>
    <Groupe nom="Messages et menus">
      <Regles liste={[
        ['Message plein écran', '« Contenu restreint », erreur, réseau, page vide : toujours à gauche, jamais au centre. À 168 px de la gauche dans tous les cas, et à 300 px du haut, le bouton sous le texte. S’il y a un titre ou des filtres, la phrase se place dessous.', { prepare: '168 px de la gauche' }],
        ['Panne sous un titre', 'La phrase juste sous le titre ou les onglets, puis « Réessayer », choisi d’office. Les onglets, la liste choisie et la recherche restent. Dans le direct : « Chaînes injoignables ».'],
        ['Message court', 'En haut au centre, 8 secondes, sans bouton : il ne prend pas la télécommande.'],
        ['Fond sur la vidéo', 'Noir à 85 %, pour tout ce qui se pose sur la vidéo. Les panneaux du lecteur ont un fond plein.', { prepare: '85 % partout', photo: { nom: 'salon-message', alt: 'Les messages d’un salon sur la vidéo, sur LG', legende: 'Chaque message a son fond noir, et la vidéo reste visible autour.' } }],
        ['Menu d’appui long', 'Au centre, 800 px : l’image et le nom, puis des lignes de 80 px avec leur icône à gauche. Même fond assombri que pour une question, à 80 %.', { ecarts: [['Le menu d’appui long est celui d’Apple', 'Apple TV']] }],
      ]} />
    </Groupe>
    <p className="mt-3">
      <Path p="app-webos/src/app/ui/style.css, app-tv/…/ui/home/BrowseScreen.kt, PosterGrid.kt, ui/components/HoldMenu.kt" />
    </p>
  </>
);
