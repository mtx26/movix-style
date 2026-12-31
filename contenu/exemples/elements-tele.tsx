import { Check, ChevronDown, ChevronUp } from 'lucide-react';
import { H, Grid, Spec } from '../../page/morceaux';
import './tele.css';

const LG = 'app-webos/src/app/ui/style.css';
const COULEURS = ['#dc2626', '#2563eb', '#16a34a', '#9333ea', '#ea580c', '#db2777', '#eab308'];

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
    <H id="elements-tele" t="Éléments de télé">
      Les mêmes sur Android TV, Apple TV et LG, montrés à moitié taille. En blanc : l’élément choisi à la télécommande.
      Sur l’Apple TV, et pour les crochets des profils sur Android TV et LG, ce dessin est encore en préparation.
    </H>
    <Grid>
      <Spec t="Boutons" p={`${LG} (.btn)`}>
        <div className="tv tv-ligne">
          <span className="tv-bouton vise">Changer de profil</span>
          <span className="tv-bouton">Gérer les profils</span>
        </div>
      </Spec>
      <Spec t="Choix" use="Un seul à la fois" p={`${LG} (.chip)`}>
        <div className="tv tv-ligne">
          <span className="tv-choix pris">VF</span>
          <span className="tv-choix vise">VOSTFR</span>
          <span className="tv-choix">VO</span>
        </div>
      </Spec>
      <Spec t="Onglets des réglages" use="Repère rouge : page ouverte" p={`${LG} (.tab)`}>
        <div className="tv">
          <div className="tv-onglet">Compte</div>
          <div className="tv-onglet ouvert">Lecture</div>
          <div className="tv-onglet">Sous-titres</div>
        </div>
      </Spec>
      <Spec t="Réglage oui / non" use="Toute la ligne est le bouton" p={`${LG} (.tog)`}>
        <div className="tv tv-colonne">
          <Reglage nom="Enchaîner l’épisode suivant" detail="À la fin d’un épisode, le suivant démarre tout seul." oui vise />
          <Reglage nom="Anti-spoiler" detail="Masque les épisodes pas encore vus." />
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
      <Spec t="Couleur au choix" p={`${LG} (.sw)`}>
        <div className="tv tv-ligne">
          {COULEURS.map((c, i) => (
            <div key={c} className={`tv-couleur ${i ? '' : 'vise'}`}>
              <div style={{ background: c }}>{!i && <Check color="#fff" />}</div>
            </div>
          ))}
        </div>
      </Spec>
      <Spec wide t="Profils" use="Crochets et 6 % sur le profil choisi" p={`${LG} (.tile, .agebadge)`}>
        <div className="tv tv-ligne" style={{ alignItems: 'flex-start', gap: 56 }}>
          <Profil nom="Camille" couleur="#dc2626" actuel />
          <Profil nom="Léa" couleur="#2563eb" age={12} choisi />
          <Profil nom="Noé" couleur="#16a34a" age={7} />
        </div>
      </Spec>
      <Spec wide t="Question" use="La réponse sans risque en premier, choisie d’office" p={`${LG} (.veil, .ask)`}>
        <div className="tv">
          <div className="tv-question">
            <div className="tv-titre">Se déconnecter ?</div>
            <p className="tv-texte">La reprise et Ma liste restent sur cette télé, mais ne suivent plus le site.</p>
            <div className="tv-ligne">
              <span className="tv-bouton vise">Annuler</span>
              <span className="tv-bouton">Se déconnecter</span>
            </div>
          </div>
        </div>
      </Spec>
    </Grid>
  </>
);
