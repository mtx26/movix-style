import { ArrowDown, ArrowUp, Check, ChevronDown, ChevronRight, ChevronUp, Clapperboard, Clock, Delete, Hourglass, List, Pause, Pencil, Play, Search, Star, ThumbsDown, ThumbsUp, Users, X } from 'lucide-react';
import { H, Grid, Note, Spec } from '../../page/morceaux';
import { FILMS, POSTERS } from '../films';
import './tele.css';

const LG = 'app-webos/src/app/ui/style.css';
/** Nom, icône, fond (80 %), texte, bord (30 %). */
const ETATS = [
  ['En attente', Clock, '#451a03', '#fde68a', '#f59e0b'],
  ['En recherche', Search, '#172554', '#bfdbfe', '#3b82f6'],
  ['Ajouté', Check, '#052e16', '#bbf7d0', '#22c55e'],
  ['Refusé', X, '#450a0a', '#fecaca', '#ef4444'],
  ['Trop récent', Hourglass, '#431407', '#fed7aa', '#f97316'],
] as const;
/** Heures regardées chaque mois, inventées. */
const MOIS = [5, 2, 11, 1.5, 0, 3.5, 7, 9, 3, 4, 12, 15];
const GENRES = [['Science-fiction', 41], ['Drame', 27], ['Animation', 12]] as const;
const CHIFFRES = [['64', 'Titres'], ['121', 'Jours actifs'], ['9', 'Jours d’affilée']];

const Crochet = () => (
  <svg viewBox="0 0 22 236" fill="#dc2626" fillRule="evenodd" aria-hidden="true">
    <path d={`M0 0h20v10H10v216h10v10H0z${Array.from({ length: 14 }, (_, i) => `M2.5 ${23.5 + i * 14}h5v5.6h-5z`).join('')}`} />
  </svg>
);
const Reglage = ({ nom, detail, oui, vise }: { nom: string; detail?: string; oui?: boolean; vise?: boolean }) => (
  <div className={`tv-reglage ${vise ? 'vise' : ''}`}>
    <div>
      {nom}
      {detail && <div className="tv-petit">{detail}</div>}
    </div>
    <span className={`tv-inter ${oui ? 'oui' : ''}`} />
  </div>
);
const Profil = ({ nom, couleur, age, choisi, actuel }: { nom: string; couleur: string; age?: number; choisi?: boolean; actuel?: boolean }) => (
  <div className={`tv-profil ${choisi ? 'choisi' : ''}`}>
    <div className="tv-rond" style={{ background: couleur }}>
      {choisi && <Crochet />}
      {choisi && <Crochet />}
      {nom[0]}
      {age && <span className="tv-age">{age}+</span>}
    </div>
    {nom}
    {actuel && <div className="tv-actuel">Profil actuel</div>}
  </div>
);

export const TvElements = () => (
  <>
    <H id="elements-tele" t="Boutons et réglages">
      Les mêmes sur Android TV, Apple TV et LG, montrés à moitié taille. En blanc : l’élément choisi à la télécommande.
    </H>
    <Grid>
      <Spec regles={[['Bouton choisi', 'Un bouton ou un menu choisi devient blanc, texte noir.']]} t="Boutons" p={`${LG} (.btn)`}>
        <div className="tv tv-ligne">
          <span className="tv-bouton vise">Changer de profil</span>
          <span className="tv-bouton">Gérer les profils</span>
        </div>
      </Spec>
      <Spec t="Bouton rond" use="Une icône seule ; choisi, il s’élargit et montre son nom" prepare="la cloche, sur Android TV et LG" regles={[['Bouton activé', 'Son icône est pleine et blanche, comme le cœur des favoris ou la cloche d’une alerte. Sur un bouton choisi, elle est noire.']]} p={`${LG} (.btn.round)`}>
        <div className="tv tv-ligne">
          <span className="tv-bouton vise" style={{ gap: 16, padding: '0 32px 0 24px' }}>
            <Check /> Vu
          </span>
          <span className="tv-bouton" style={{ padding: '0 20px' }}>
            <Star />
          </span>
        </div>
      </Spec>
      <Spec wide t="Vote d’une fiche" use="Après CinéGraph" regles={[['Nombre', 'Choisi, le nom apparaît avant le nombre, qui passe à 65 %. Voté, le pouce est plein.'], ['Rangée', 'Trop longue, elle glisse : le bouton choisi reste entier, à 96 px du bord droit au plus.']]} p={`${LG} (.btn), src/components/LikeDislikeButton.tsx`}>
        <div className="tv tv-ligne">
          <span className="tv-bouton vise" style={{ gap: 16, padding: '0 24px' }}>
            <ThumbsUp fill="currentColor" aria-hidden="true" /> J’aime <span style={{ opacity: 0.65 }}>1249</span>
          </span>
          <span className="tv-bouton" style={{ gap: 12, padding: '0 24px' }}>
            <ThumbsDown aria-label="Je n’aime pas" /> 37
          </span>
        </div>
      </Spec>
      <Spec t="Choix" use="Un seul à la fois" p={`${LG} (.chip)`}>
        <div className="tv tv-ligne">
          <span className="tv-choix pris">VF</span>
          <span className="tv-choix vise">VOSTFR</span>
          <span className="tv-choix">VO</span>
        </div>
      </Spec>
      <Spec regles={[['Paramètres', 'Onglets arrondis avec un repère rouge pour la page ouverte, interrupteur pour oui ou non, boutons sans icône.']]} t="Onglets des paramètres" p={`${LG} (.tab)`}>
        <div className="tv">
          <div className="tv-onglet">Compte</div>
          <div className="tv-onglet ouvert">Lecture</div>
          <div className="tv-onglet">Sous-titres</div>
        </div>
      </Spec>
      <Spec t="Réglage oui / non" use="Toute la ligne est le bouton" p={`${LG} (.tog)`}>
        <div className="tv tv-colonne">
          <Reglage nom="Enchaîner l’épisode suivant" detail="À la fin d’un épisode, le suivant démarre tout seul." oui vise />
          <Reglage nom="Anti-spoil" detail="Masque les épisodes pas encore vus." />
        </div>
      </Spec>
      <Spec regles={[['Réglages avec une clé', '« OK pour modifier » dans le champ. Pour la clé TMDB : « Revenir à la clé de Movix ». « Rétablir les préférences » pose d’abord la question.']]} t="Champ de texte" p={`${LG} (.field)`}>
        <div className="tv tv-colonne">
          <div className="tv-champ vise-bord">Camille</div>
          <div className="tv-champ" style={{ color: 'var(--muted)' }}>
            OK pour modifier
          </div>
        </div>
      </Spec>
      <Spec t="Ordre des rangées" p={`${LG} (.arow, .arr)`}>
        <div className="tv tv-ligne" style={{ flexWrap: 'nowrap', gap: 12 }}>
          <div style={{ flex: 1 }}>
            <Reglage nom="Films récents" oui />
          </div>
          <span className="tv-fleche vise">
            <ChevronUp />
          </span>
          <span className="tv-fleche">
            <ChevronDown />
          </span>
        </div>
      </Spec>
      <Spec t="Avatar du profil" use="Dans « Modifier le profil », à gauche du nom. Choisi : crochets rouges, 6 % plus grand" p={`${LG} (.edit)`}>
        <div className="tv tv-ligne">
          <div className="tv-edit choisi">
            <div className="tv-anneau tv-carte choisi">
              <Crochet />
              <Crochet />
              <div className="tv-rond" style={{ background: '#dc2626' }}>C</div>
              <span className="tv-crayon"><Pencil size={30} /></span>
            </div>
            Changer l’avatar
          </div>
        </div>
      </Spec>
      <Spec t="Carte du compte" use="Première section des paramètres. Sans limite d’âge, la ligne de l’âge disparaît" p={`${LG} (.agebadge)`}>
        <div className="tv tv-colonne">
          <div>Profil Léa</div>
          <div className="tv-ligne" style={{ flexWrap: 'nowrap' }}>
            <span className="tv-pastille">12+</span>
            <span className="tv-petit">Restriction d’âge : 12+. Seuls les titres classés pour cet âge sont proposés.</span>
          </div>
          <div className="tv-petit">Reprise, historique et « À voir » synchronisés avec le site.</div>
        </div>
      </Spec>
      <Spec wide t="Liaison du compte" use="Logo, titre et étapes à gauche ; à droite, le QR code et les boutons" p={`${LG} (.lk, .code)`}>
        <div className="tv tv-code">
          {['K', '7', 'M', '2', 'X'].map((c) => (
            <span key={c}>{c}</span>
          ))}
        </div>
        <Note>Dessous : « Nouveau code dans 9 min 42 ». L’avis d’une nouvelle version a la même page, sans code. En attendant le code, une roue tourne à la place du QR code, et « Plus tard » est choisi d’office.</Note>
      </Spec>
    </Grid>
  </>
);
export const TvCartes = () => (
  <>
    <H id="tele-cartes" t="Cartes et profils">Les mêmes sur Android TV, Apple TV et LG, montrés à moitié taille. En blanc : l’élément choisi à la télécommande.</H>
    <Grid>
      <Spec regles={[['Choisi', 'Une image choisie se met entre les crochets rouges du logo et grandit de 6 % : carte, profil, avatar, photo ronde d’une personne, épisode du lecteur. Ni bord blanc ni anneau rouge.']]} wide t="Profils" p={`${LG} (.tile, .agebadge)`}>
        <div className="tv tv-ligne" style={{ alignItems: 'flex-start', gap: 56 }}>
          <Profil nom="Camille" couleur="#dc2626" actuel />
          <Profil nom="Léa" couleur="#2563eb" age={12} choisi />
          <Profil nom="Noé" couleur="#16a34a" age={7} />
        </div>
      </Spec>
      <Spec t="Carte « Voir tout »" use="Au bout d’une rangée ; choisie, son rond devient blanc" p={`${LG} (.more)`}>
        <div className="tv">
          <div className="tv-tout">
            <span>
              <ChevronRight />
            </span>
            Voir tout
          </div>
        </div>
      </Spec>
      <Spec t="Plateforme" use="Première rangée de l’accueil" prepare="coins de 12 px" regles={[['Carte', 'Carré de 140 px, 12 px d’arrondi, 36 px entre les cartes. Le logo de la plateforme la remplit, sans nom dessous.']]} p={`${LG} (.prov)`}>
        <div className="tv tv-ligne" style={{ gap: 36 }}>
          {['#1d4ed8', '#7f1d1d', '#14532d'].map((fond, i) => (
            <div key={fond} className={`tv-carte ${i ? '' : 'choisi'}`}>
              {!i && <Crochet />}
              {!i && <Crochet />}
              <div className="tv-plateforme" style={{ background: fond }}>Logo</div>
            </div>
          ))}
        </div>
      </Spec>
      <Spec t="Saga" use="Rangée « Les sagas incontournables »" regles={[['Texte', 'Le nom sans « - Saga », puis les films déjà vus.']]} p={`${LG} (.sagp, .cs)`}>
        <div className="tv tv-ligne" style={{ gap: 36, alignItems: 'flex-start' }}>
          {[['Les Marées', '2 / 4 vus'], ['Le Phare', '0 / 3 vus']].map(([nom, vus], i) => (
            <div key={nom} style={{ width: 184 }}>
              <img className="tv-affiche" src={POSTERS[i]} alt="" />
              <div className="tv-nom">{nom}</div>
              <div className="tv-detail">{vus}</div>
            </div>
          ))}
        </div>
      </Spec>
      <Spec t="Film d’une saga" use="Dans la page d’une saga" regles={[['À suivre', 'Pastille rouge en haut à droite, à 12 px des bords. Un seul film la porte : le prochain à voir. Dans la saga d’une fiche, le film ouvert porte « Actuel ».'], ['Texte', 'Le titre, puis l’année et la durée, puis la note.']]} p={`${LG} (.next, .cs)`}>
        <div className="tv tv-ligne" style={{ gap: 36, alignItems: 'flex-start' }}>
          {[['La Marée', '1977 · 2 h 01', '★ 8,2'], ['La Marée 2', '1980 · 2 h 04', '★ 8,4']].map(([nom, duree, note], i) => (
            <div key={nom} style={{ width: 184 }}>
              <div style={{ position: 'relative' }}>
                <img className="tv-affiche" src={POSTERS[i]} alt="" />
                {i === 1 && <span className="tv-pastille" style={{ position: 'absolute', top: 12, right: 12, fontSize: 20, fontWeight: 700 }}>À suivre</span>}
              </div>
              <div className="tv-nom">{nom}</div>
              <div className="tv-detail">{duree}</div>
              <div className="tv-detail" style={{ color: '#facc15' }}>{note}</div>
            </div>
          ))}
        </div>
      </Spec>
      <Spec t="Titre en cours" use="Dans Ma liste, onglet « En cours »" regles={[['Avancée', 'Une barre rouge en bas de l’affiche.'], ['Nouvelle saison', 'En haut, sur toute la largeur moins 8 px de chaque côté. Fond noir à 70 %, texte blanc.']]} p={`${LG} (.post .im .n)`}>
        <div className="tv tv-ligne" style={{ gap: 44 }}>
          {[40, 0].map((avance, i) => (
            <div key={avance} className="tv-encours">
              <img className="tv-affiche" src={POSTERS[i]} alt="" />
              {avance ? <i><b style={{ width: `${avance}%` }} /></i> : <span>Nouvelle saison</span>}
            </div>
          ))}
        </div>
      </Spec>
      <Spec t="Affiche absente" regles={[['Titre', 'Au centre de la carte, en demi-gras de 24 px, sur 5 lignes au plus.']]} p={`${LG} (.nt)`}>
        <div className="tv tv-ligne">
          <div className="tv-affiche tv-sans">La Dernière Marée</div>
        </div>
      </Spec>
      <Spec regles={[['Film', '« Pas sorti · 15 déc. 2027 » à la fin des infos de la fiche. « Regarder » pose d’abord la question « Film à venir », avec la date ; « Annuler » est choisi d’office.']]} t="Pas encore sorti" use="Du texte, sans pastille sur l’image" p="app-webos/, app-tv/, app-tvos/">
        <div className="tv tv-colonne">
          <div className="tv-ligne">
            <span className="tv-choix pris">Saison 1</span>
            <span className="tv-choix">Saison 2 · À venir</span>
          </div>
          <div className="tv-petit">Diffusion prévue le 13 janv. 2027</div>
        </div>
        <Note>« À venir » sur l’onglet d’une saison pas commencée. La date sous le titre d’un épisode, avant la durée ; rien si elle est inconnue.</Note>
      </Spec>
      <Spec t="Ligne sous le titre" use="Bandeau de l’accueil" prepare="l’année avant la note" p={`${LG} (.meta)`}>
        <div className="tv">
          <div className="tv-infos">
            <span>2026</span>
            <span style={{ color: '#facc15' }}>★ 7,9</span>
            <span>1 saison</span>
            <span>Science-fiction, Action</span>
          </div>
        </div>
        <Note>Le même ordre que sur une fiche, sans l’âge : année, note, durée ou nombre de saisons, puis les genres, trois au plus pour un film et deux pour une série, chacun avec sa majuscule.</Note>
      </Spec>
      <Spec t="État d’une demande"  p="src/components/ui/badge.tsx">
        <div className="tv tv-ligne">
          {ETATS.map(([nom, Icone, fond, texte, bord]) => (
            <span key={nom} className="tv-etat" style={{ background: `${fond}cc`, color: texte, borderColor: `${bord}4d` }}>
              <Icone size={26} strokeWidth={2.5} aria-hidden="true" />
              {nom}
            </span>
          ))}
        </div>
        <Note>Sous une affiche, la même en plus petit.</Note>
      </Spec>
      <Spec regles={[['Carte', '296 × 166 px, 44 px entre les cartes. Le logo est sur fond sombre.'], ['Étoile', 'Sur la carte, dans la liste des chaînes et sur le bouton du lecteur.'], ['Titres', '« Favoris 1 », puis « Autres chaînes 10 », sans y répéter les favoris. Le nombre est en gris.'], ['Match', 'Sans logo : l’icône du sport, puis le nom de la rencontre en dessous.'], ['Seulement sur le site', 'Une chaîne que la télé ne sait pas lire vient en dernier, image à 45 %, avec ces mots sous son nom.']]} t="Chaîne en direct" prepare="les chaînes « Seulement sur le site »" p={`${LG} (.tvc)`}>
        <div className="tv tv-ligne" style={{ gap: 44 }}>
          {['Exemple Sport', 'Exemple Info'].map((nom, i) => (
            <div key={nom}>
              <div className={`tv-chaine tv-carte ${i ? '' : 'choisi'}`}>
                {!i && <Crochet />}
                {!i && <Crochet />}
                {!i && <Star size={26} fill="#facc15" color="#facc15" aria-hidden="true" />}
                <b>{nom}</b>
              </div>
              <div className="tv-nom" style={{ color: i ? undefined : '#fff' }}>{nom}</div>
            </div>
          ))}
        </div>
      </Spec>
      <Spec wide t="Liste partagée" use="Trois cartes par ligne" p={`${LG} (.shg, .by1)`}>
        <div className="tv">
          <div className={'tv-carte choisi tv-liste'}>
            <Crochet />
            <Crochet />
            <div>
              {POSTERS.slice(0, 4).map((src) => (
                <img key={src} src={src} alt="" />
              ))}
            </div>
          </div>
          <div className="tv-nom" style={{ fontSize: 28, lineHeight: '34px' }}>
            Soirée science-fiction
          </div>
          <div className="tv-ligne tv-detail" style={{ gap: 16, marginTop: 10 }}>
            <span className="tv-auteur">P</span>
            Paul
            <span>12 titres</span>
            <ThumbsUp size={24} aria-hidden="true" />
            18
          </div>
        </div>
        <Note>Quatre affiches côte à côte, puis le nom, l’auteur, le nombre de titres et les pouces.</Note>
      </Spec>
      <Spec wide t="Résultats de recherche" p={`${LG} (.post, .cast)`}>
        <div className="tv tv-ligne" style={{ alignItems: 'flex-start', gap: 96 }}>
          <div>
            <div className="tv-rangee">Sagas</div>
            <img className="tv-affiche" src={POSTERS[0]} alt="" />
            <div className="tv-nom">La Dernière Marée</div>
            <div className="tv-detail">0 / 8 vus</div>
          </div>
          <div>
            <div className="tv-rangee">Personnes</div>
            <div className="tv-personne">
              <div className="tv-photo">AM</div>
              <div className="tv-nom" style={{ color: 'var(--muted)' }}>
                Alix Moreau
              </div>
              <div className="tv-detail">Actrice</div>
            </div>
          </div>
        </div>
        <Note>Au-dessus de « Films et séries », et seulement s’il y a un résultat.</Note>
      </Spec>
      <Spec wide t="Rangée d’une carte CinéGraph" p={`${LG} (.cgz, .cg), src/components/cinegraph/zones.ts`}>
        <div className="tv">
          <div className="tv-raison" style={{ color: '#f43f5e' }}>
            <h4>
              <Clapperboard aria-hidden="true" />
              Même réalisateur
            </h4>
            <p>Même réalisateur que « La Dernière Marée » : Alix Moreau</p>
            <div className="tv-ligne" style={{ gap: 36 }}>
              {POSTERS.slice(1, 5).map((src, i) => (
                <div key={src} className={`tv-carte ${i ? '' : 'choisi'}`}>
                  {!i && <Crochet />}
                  {!i && <Crochet />}
                  <img className="tv-affiche" src={src} alt="" />
                </div>
              ))}
            </div>
          </div>
        </div>
        <Note>Trait à gauche, icône et titre de la même couleur. La phrase explique la rangée, puis le lien précis de la carte choisie.</Note>
      </Spec>
      <Spec wide t="« Pourquoi c’est là ? »" p={`${LG} (.cgw, .cgl)`}>
        <div className="tv">
          <div style={{ color: '#f43f5e' }}>Pourquoi c’est là ?</div>
          <div className="tv-titre">Rouge Désert</div>
          <div className="tv-lien" style={{ color: '#f43f5e' }}>
            <img src={POSTERS[0]} alt="" />
            <i />
            <div>
              <div className="tv-photo">AM</div>
              Alix Moreau
            </div>
            <i />
            <img src={POSTERS[1]} alt="" />
          </div>
          <div className="tv-ligne">
            <span className="tv-bouton vise">Explorer d’ici</span>
            <span className="tv-bouton">Voir la fiche</span>
          </div>
        </div>
        <Note>Les deux vignettes reliées par un trait, la raison au milieu, dans la couleur de la rangée.</Note>
      </Spec>
      <Spec wide t="Chiffres de « Mon année »" use="Un seul grand chiffre rouge, en 72 px, le reste en blanc dans des cases. Heures et minutes ; les cases passent à la ligne si la place manque" p={`${LG} (.big, .yf)`}>
        <div className="tv tv-ligne" style={{ gap: 28 }}>
          <div style={{ marginRight: 40 }}>
            <div className="tv-grand">73 h 20</div>
            <div className="tv-petit">regardées en 2026</div>
          </div>
          {CHIFFRES.map(([nombre, nom]) => (
            <div key={nom} className="tv-chiffre">
              <b>{nombre}</b>
              <span>{nom}</span>
            </div>
          ))}
        </div>
      </Spec>
      <Spec wide t="Graphique et parts" use="Barres rouges, traits gris" regles={[['Panneau', 'Toujours visible, à 168 px de la gauche. Choisi, il prend un bord blanc de 4 px, comme un champ : la page peut alors défiler jusqu’à lui.']]} p={`${LG} (.yend, .yb, .yg)`}>
        <div className="tv">
          <div className="tv-annee vise-bord">
            <div>
              <div className="tv-rangee">Mois par mois</div>
              <div className="tv-barres" aria-hidden="true">
                {MOIS.map((h, i) => (
                  <div key={i}>
                    <i style={{ height: h * 16 }} />
                    {'JFMAMJJASOND'[i]}
                  </div>
                ))}
              </div>
            </div>
            <div>
              <div className="tv-rangee">Genres</div>
              {GENRES.map(([nom, part]) => (
                <div key={nom} className="tv-part">
                  <div>
                    <span>{nom}</span>
                    <span>{part} %</span>
                  </div>
                  <i style={{ background: `linear-gradient(90deg, var(--red) ${part}%, var(--chip) ${part}%)` }} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </Spec>
    </Grid>
  </>
);
export const TvLecteur = () => (
  <>
    <H id="tele-lecteur" t="Questions, lecteur et salon">Les mêmes sur Android TV, Apple TV et LG, montrés à moitié taille. En blanc : l’élément choisi à la télécommande.</H>
    <Grid>
      <Spec ecarts={[['Deux fenêtres de la WatchParty sont celles d’Apple', 'Apple TV']]} regles={[['Place', 'Dans la boîte de Movix, pas celle du système : au centre, 1040 px, boutons sous le texte. La réponse sans risque est en premier et choisie d’office. Derrière, la page est assombrie à 80 %.']]} wide t="Question" p={`${LG} (.veil, .ask)`}>
        <div className="tv">
          <div className="tv-question">
            <div className="tv-titre">Se déconnecter ?</div>
            <p className="tv-texte">L’historique et les listes seront effacés de cette télé, pas de ton compte.</p>
            <div className="tv-ligne">
              <span className="tv-bouton vise">Annuler</span>
              <span className="tv-bouton">Se déconnecter</span>
            </div>
          </div>
        </div>
        <Note>La même boîte prévient avant un épisode à venir : « Annuler », puis « Continuer quand même ».</Note>
      </Spec>
      <Spec regles={[['Place', 'Une page entière, tout au centre : titre, quatre points, puis le pavé. Effacer est à droite du 0. Le code part au quatrième chiffre. La touche choisie ne grandit pas.']]} t="Code du profil" p={`${LG} (.pin, .key)`}>
        <div className="tv" style={{ textAlign: 'center' }}>
          <div className="tv-points">
            {[1, 1, 0, 0].map((plein, i) => (
              <i key={i} className={plein ? 'plein' : ''} />
            ))}
          </div>
          <div className="tv-pave">
            {['1', '2', '3', '4', '5', '6', '7', '8', '9', '', '0', '⌫'].map((c, i) => (
              <span key={i} className={c === '5' ? 'vise' : ''} style={c ? undefined : { background: 'none' }}>
                {c === '⌫' ? <Delete aria-label="Effacer" /> : c}
              </span>
            ))}
          </div>
        </div>
      </Spec>
      <Spec t="Attente" use="Pour toutes les pages" regles={[['Place', 'Une roue de 72 px au centre de l’écran, sans texte. CinéGraph écrit « Recherche des liens… » dessous : l’attente y est plus longue.']]} p={`${LG} (.spin)`}>
        <div className="tv grid place-items-center" style={{ minHeight: 240 }}>
          <span className="tv-roue" role="img" aria-label="Chargement" />
        </div>
      </Spec>
      <Spec pour={['Android TV et LG']} ecarts={[['Le lecteur est celui d’Apple', 'Apple TV']]} wide t="Commandes du direct" use="Au bas de l’écran" regles={[['Revenir au direct', 'Seulement quand on est en retard, par exemple après une pause. À gauche, après « Direct » et la qualité.']]} p={`${LG} (.ctrl, .cb), app-webos/src/app/player/liveScreen.tsx`}>
        <div className="tv tv-ligne" style={{ background: '#1b1f19', justifyContent: 'space-between' }}>
          <div className="tv-ligne" style={{ gap: 12 }}>
            <span className="tv-label" style={{ background: 'var(--red)' }}>Direct</span>
            <span className="tv-label">1080p</span>
            <span className="tv-bouton">Revenir au direct</span>
          </div>
          <div className="tv-ligne">
            <span className="tv-commande"><ArrowDown aria-label="Chaîne précédente" /></span>
            <span className="tv-commande grande vise"><Pause aria-label="Pause" /></span>
            <span className="tv-commande"><ArrowUp aria-label="Chaîne suivante" /></span>
          </div>
          <div className="tv-ligne" style={{ gap: 12 }}>
            <span className="tv-commande"><Star aria-label="Favori" /></span>
            <span className="tv-commande"><List aria-label="Chaînes" /></span>
          </div>
        </div>
      </Spec>
      <Spec regles={[['Carte', 'Sa carte reste visible quand les commandes s’ouvrent. Contour blanc de 4 px quand elle est choisie.']]} t="Épisode suivant" use="Le bouton se remplit pendant le décompte" p={`${LG} (.nx)`}>
        <div className="tv" style={{ background: '#3f4a3a' }}>
          <div className="tv-suivant">
            <div className="tv-ligne">
              <img src={POSTERS[0]} alt="" />
              <div>
                <div className="tv-petit">Épisode suivant · S2 É5</div>
                La Dernière Marée
              </div>
            </div>
            <div className="tv-decompte" style={{ color: 'var(--text)' }}>
              Épisode suivant dans 7 s
            </div>
          </div>
        </div>
        <Note>Dessous, l’aide : « Retour : regarder le générique » ; « Retour : quitter » quand la vidéo est finie.</Note>
      </Spec>
      <Spec wide prepare t="Tu pourrais aimer" use="À la fin d’un film" regles={[['Choix', 'Les crochets rouges entourent l’affiche choisie. À droite, ses infos changent avec elle.'], ['Touches', 'OK ouvre la fiche. Retour ferme le lecteur.'], ['Suite d’une saga', 'La carte de l’épisode suivant, avec « La suite de la saga · 1980 » et un bouton blanc « Lancer le film », sans décompte.']]} p="app-webos/src/app/player/panels.tsx (Ideas)">
        <div className="tv" style={{ background: 'linear-gradient(to top, #000 8%, rgba(0, 0, 0, .88) 60%, rgba(0, 0, 0, .6)), #3f4a3a' }}>
          <div className="tv-titre" style={{ marginBottom: 40, fontSize: 64, lineHeight: '68px' }}>
            Tu pourrais aimer
          </div>
          <div className="tv-ligne" style={{ gap: 44, alignItems: 'flex-start' }}>
            <img className="tv-affiche" src={POSTERS[1]} alt="" />
            <div className="tv-affiche-visee">
              <img className="tv-affiche" src={POSTERS[2]} alt="" />
              <Crochet />
              <Crochet />
            </div>
            <img className="tv-affiche" src={POSTERS[3]} alt="" />
            <div style={{ flex: '1 1 480px', maxWidth: 860 }}>
              <div className="tv-titre">{FILMS[2].t}</div>
              <div className="tv-infos" style={{ margin: '12px 0 14px' }}>
                <span style={{ color: 'inherit' }}>2008</span>
                <span>Tous publics</span>
                <span style={{ color: '#facc15' }}>★ 7,0</span>
                <span>1 h 37</span>
                <span>Action, Aventure, Drame</span>
              </div>
              <div className="tv-texte" style={{ margin: '0 0 24px' }}>
                La description du film, sur trois lignes au plus.
              </div>
              <div className="tv-petit">OK : voir la fiche · Retour : quitter</div>
            </div>
          </div>
        </div>
      </Spec>
      <Spec wide t="Tu regardes toujours ?" use="Retour quitte le lecteur, comme « Arrêter »" p={`${LG} (.ask.page)`}>
        <div className="tv" style={{ background: '#13160f' }}>
          <div className="tv-titre" style={{ fontSize: 80, lineHeight: '84px', fontWeight: 800 }}>
            Tu regardes toujours ?
          </div>
          <div className="tv-texte" style={{ maxWidth: 960 }}>
            La lecture est en pause après plusieurs épisodes enchaînés sans toucher la télécommande.
          </div>
          <div className="tv-suite tv-ligne">
            <img src={POSTERS[0]} alt="" />
            <div>
              <div className="tv-petit">Épisode suivant · S2 É5</div>
              La Dernière Marée
            </div>
          </div>
          <div className="tv-ligne">
            <span className="tv-bouton vise">
              <Play size={26} fill="currentColor" style={{ marginRight: 16 }} />
              Continuer
            </span>
            <span className="tv-bouton">Arrêter</span>
          </div>
        </div>
      </Spec>
      <Spec regles={[['Place', 'Dans la même colonne que les messages du salon.']]} t="Message du lecteur" use="Sans bouton" p={`${LG} (.pn)`}>
        <div className="tv" style={{ background: '#3f4a3a' }}>
          <div className="tv-message">Le salon attend Paul et Léa</div>
        </div>
        <Note>Trois noms : « Paul, Léa et Noé ».</Note>
      </Spec>
      <Spec wide t="WatchParty dans le lecteur" use="En bas à droite" regles={[['Sélection', 'Elle reste sur la lecture : il faut monter pour choisir un bouton.'], ['Boutons', '« Oui » et « Non » pour un vote, pendant 20 s. « Annuler la pause » pour l’hôte et les co-hôtes. « Réessayer » quand la connexion au salon est perdue. La raison est écrite en haut à gauche, avec les messages du salon.']]} p={`${LG} (.corner), app-tv/, app-tvos/`}>
        <div className="tv tv-ligne" style={{ gap: 16, background: '#3f4a3a' }}>
          {['Oui', 'Non', 'Annuler la pause', 'Rejoindre', 'Réessayer'].map((nom) => (
            <span key={nom} className="tv-bouton sur-video">{nom}</span>
          ))}
          <span className="tv-bouton vise">Ne plus attendre Paul</span>
        </div>
        <Note>Fond noir à 85 % sur la vidéo. « Rejoindre » reste là pendant une pause pour soi. « Ne plus attendre » vise une personne à la fois ; sans prénom s’il n’y en a qu’une.</Note>
      </Spec>
      <Spec wide t="Personnes du salon" use="Dans le menu du salon, pour l’hôte" regles={[['Retirer', 'En rouge. Une question s’ouvre à la même place, avec la sélection sur « Annuler ».']]} p={`${LG} (.side, .opt, .bad)`}>
        <div className="tv tv-ligne" style={{ gap: 44, alignItems: 'flex-start' }}>
          <div className="tv-cote">
            <div className="tv-titre">Personnes</div>
            <div className="tv-petit">Paul · a les commandes</div>
            <div className="tv-choix vise">Reprendre les commandes</div>
            <div className="tv-choix mal">Retirer du salon</div>
            <div className="tv-petit">Léa</div>
            <div className="tv-choix mal">Retirer du salon</div>
          </div>
          <div className="tv-cote">
            <div className="tv-titre">Retirer Paul du salon ?</div>
            <div className="tv-choix vise">Annuler</div>
            <div className="tv-choix mal">Retirer du salon</div>
          </div>
        </div>
      </Spec>
      <Spec t="Salons injoignables" use="Sous « Salons publics »" regles={[['Texte', 'Ce qui ne va pas, quoi faire, puis « Réessayer ». Jamais toute la phrase dans le bouton.']]} p={`${LG} (.party .down)`}>
        <div className="tv">
          <div className="tv-titre" style={{ fontSize: 34, lineHeight: '42px' }}>Salons injoignables</div>
          <p className="tv-texte" style={{ margin: '24px 0' }}>Vérifie la connexion de la télé, puis réessaie.</p>
          <div className="tv-ligne"><span className="tv-bouton">Réessayer</span></div>
        </div>
      </Spec>
      <Spec t="Salon WatchParty" use="Le titre sur deux lignes au plus, puis les places prises et l’épisode. « Complet » s’il est plein" p={`${LG} (.prm)`}>
        <div className="tv">
          <div className="tv-salon">
            <div>La Dernière Marée</div>
            <div className="tv-ligne tv-petit" style={{ marginTop: 18 }}>
              <Users size={28} color="#dc2626" aria-hidden="true" />
              <span>3 sur 10</span>
              <span>S1 É2</span>
            </div>
          </div>
        </div>
        <Note>Code tapé : le titre du salon s’écrit dessous. Pendant l’entrée, une petite roue tourne dans le bouton ou la carte.</Note>
      </Spec>
      <Spec t="Messages du salon" use="Sur la vidéo, en haut à gauche : 96 px et 56 px du bord. Sans bouton" p={`${LG} (.pn)`}>
        <div className="tv tv-colonne">
          <div className="tv-message">
            <b style={{ color: '#dc2626', marginRight: 16 }}>Léa</b>On commence ?
          </div>
          <div className="tv-message" style={{ color: '#a1a1a1' }}>Paul a rejoint le salon</div>
        </div>
        <Note>Un message s’efface après 8 s. « Écrire un message » montre les quatre derniers. Chat fermé par l’hôte : la ligne reste, en gris, avec « Le chat est désactivé ».</Note>
      </Spec>
      <Spec t="Invitation" use="Sur la vidéo, en haut à droite" p={`${LG} (.inv)`}>
        <div className="tv">
          <div className="tv-invitation">
            <div className="tv-titre" style={{ fontSize: 34, lineHeight: '42px' }}>Regarder ensemble</div>
            <div className="tv-qr">QR</div>
            <div className="tv-code-salon">ABC123</div>
            <div className="tv-petit">Scanne ce code, ou entre-le dans WatchParty sur le site ou l’appli.</div>
          </div>
        </div>
      </Spec>
    </Grid>
  </>
);
