import { useState } from 'react';
import { Star, Tv, X } from 'lucide-react';
import HLSSeekBar from '@/components/HLSSeekBar';
import PlayPauseIcon from '@/components/PlayPauseIcon';
import { Button } from '@/components/ui/button';
import { FILMS, POSTERS } from '../films';
import { noop, H, Spec, Grid, Row, Pic, Note } from '../../page/morceaux';

export const Player = () => {
  const [p, sp] = useState(false);
  const [t, st] = useState(2100);
  const [film, setFilm] = useState(2);
  return (
    <>
      <H id="lecteur" t="Lecteur" />
      <Grid>
        <Spec t="Barre de lecture" p="src/components/HLSSeekBar.tsx">
          <div className="pt-10">
            <HLSSeekBar
              currentTime={t}
              duration={5400}
              bufferedPercent={62}
              ariaLabel="Position"
              valueText="35:00"
              heat={Array.from({ length: 100 }, (_, i) => 0.25 + 0.6 * Math.abs(Math.sin(i / 9)) * (i > 60 && i < 75 ? 1.2 : 0.7))}
              onHover={noop}
              onHoverEnd={noop}
              onScrubStart={st}
              onScrub={st}
              onScrubEnd={st}
              onScrubCancel={noop}
            />
          </div>
          <Note>Rouge : lu. Gris : chargé. La courbe des moments les plus vus sort au survol. 12 px de haut, 6 px sur téléphone.</Note>
        </Spec>
        <Spec t="Boutons du lecteur" p="src/components/PlayPauseIcon.tsx, src/index.css (.player-touch-tiles)">
          <Row label="Ordinateur : icônes blanches de 24 px">
            <button
              type="button"
              aria-label="Lecture ou pause"
              onClick={() => sp(!p)}
              className="text-white transition-colors hover:text-gray-300"
            >
              <PlayPauseIcon playing={p} size={24} />
            </button>
          </Row>
          <div className="player-touch-tiles">
            <Row label="Téléphone : tuiles de 40 px">
              <button
                type="button"
                aria-label="Lecture ou pause"
                onClick={() => sp(!p)}
                className="player-touch-tile flex h-10 w-10 items-center justify-center text-white"
              >
                <PlayPauseIcon playing={p} size={22} />
              </button>
              <button
                type="button"
                aria-label="Télévision"
                className="player-touch-tile flex h-10 w-10 items-center justify-center text-white"
              >
                <Tv size={22} />
              </button>
            </Row>
          </div>
        </Spec>
        <Spec wide prepare t="Tu pourrais aimer" use="À la fin d’un film" regles={[['Place', 'En bas de la vidéo, sur un dégradé noir. Sur un téléphone tenu debout, un tiroir en bas de l’écran, avec les boutons l’un sous l’autre.'], ['Choix', 'Un contour blanc autour de l’affiche. À la souris, le survol choisit et le clic ouvre la fiche. Au doigt, le premier appui choisit, le second ouvre.'], ['Suite d’une saga', 'Le panneau de l’épisode suivant, à droite, avec « La suite de la saga ».']]} p="src/components/FilmIdeasPanel.tsx">
          <div className="rounded-xl bg-gray-800 p-4 md:bg-black">
            <div className="mb-3 flex items-start justify-between gap-3">
              <p className="text-xl font-bold text-white">Tu pourrais aimer</p>
              <button type="button" aria-label="Fermer" className="rounded p-1 text-gray-400 transition-colors hover:text-white">
                <X size={18} />
              </button>
            </div>
            <div className="md:flex md:gap-8">
              <div className="flex shrink-0 gap-3 md:gap-5">
                {[1, 2, 3].map((i) => (
                  <button
                    key={i}
                    type="button"
                    aria-label={FILMS[i].t}
                    aria-pressed={i === film}
                    onMouseEnter={() => setFilm(i)}
                    onFocus={() => setFilm(i)}
                    onClick={() => setFilm(i)}
                    className={`w-[calc((100%-24px)/3)] self-start overflow-hidden rounded-xl outline outline-2 outline-offset-[3px] md:w-[130px] ${i === film ? 'outline-white' : 'outline-transparent'}`}
                  >
                    <img src={POSTERS[i]} alt="" className="aspect-[2/3] w-full object-cover" />
                  </button>
                ))}
              </div>
              <div className="mt-4 flex min-w-0 flex-1 flex-col md:mt-0">
                <p className="text-lg font-bold leading-tight text-white md:text-2xl">{FILMS[film].t}</p>
                <p className="mt-1.5 flex flex-wrap gap-x-3 text-sm text-gray-300">
                  <span>2008</span>
                  <span>Tous publics</span>
                  <span className="inline-flex items-center gap-1 font-semibold text-yellow-400">
                    <Star size={13} aria-hidden="true" className="fill-current" />
                    7,0
                  </span>
                  <span>1 h 37</span>
                  <span>Action, Aventure, Drame</span>
                </p>
                <p className="mt-2 text-sm leading-relaxed text-gray-300">La description du film, sur quatre lignes au plus.</p>
                <div className="mt-4 flex flex-col gap-2 md:mt-auto md:flex-row md:gap-3">
                  <Button type="button" className="rounded-[14px] shadow-none">Voir la fiche</Button>
                  <Button type="button" variant="secondary" className="rounded-[14px]">Revoir</Button>
                </div>
              </div>
            </div>
          </div>
        </Spec>
      </Grid>
      <div className="mt-10 grid gap-6 md:grid-cols-[3fr_1fr]">
        <Pic n="pc-lecteur" alt="Lecteur, ordinateur" />
        <Pic n="tel-lecteur" tel alt="Lecteur, téléphone" />
      </div>
      <p className="mt-4 text-xs text-white/50">
        Vidéo de test : Big Buck Bunny, © 2008 Blender Foundation,{' '}
        <a className="underline" href="https://creativecommons.org/licenses/by/3.0/">
          CC BY 3.0
        </a>
        .
      </p>
    </>
  );
};
