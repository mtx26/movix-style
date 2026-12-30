import { useState } from 'react';
import { Tv } from 'lucide-react';
import HLSSeekBar from '@/components/HLSSeekBar';
import PlayPauseIcon from '@/components/PlayPauseIcon';
import { noop, H, Spec, Grid, Row, Pic } from '../../page/morceaux';

export const Player = () => {
  const [p, sp] = useState(false);
  const [t, st] = useState(2100);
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
          <p className="mt-2 text-sm text-white/60">
            Rouge : lu. Gris : chargé. La courbe des moments les plus vus sort au survol. 12 px de haut, 6 px sur téléphone.
          </p>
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
