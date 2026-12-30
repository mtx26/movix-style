// Affiches inventées, dessinées ici : aucune vraie affiche de film.
type P = { t: string; c: string; d: string; art: string };
const moon = (x: number, y: number, r: number, f = '#fff', o = 0.85) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" opacity="${o}"/>`;
export const FILMS: P[] = [
  {
    t: 'La Dernière Marée',
    c: '#1f6f8b',
    d: '#07202b',
    art:
      moon(250, 220, 90, '#ffe9c2') +
      '<path d="M0 470q60-34 125 0t125 0 125 0 125 0V750H0Z" fill="#0d3a4a"/><path d="M0 540q60-34 125 0t125 0 125 0 125 0V750H0Z" fill="#082630"/><path d="M210 478h90l-18 30h-54z" fill="#f4d9a4"/><path d="M252 472V400l40 66z" fill="#fff"/>',
  },
  {
    t: 'Rouge Désert',
    c: '#b4452c',
    d: '#2a0d08',
    art:
      moon(360, 190, 62, '#ffd08a') +
      '<path d="M0 500 140 330l90 110 90-150 180 230V750H0Z" fill="#6b2213"/><path d="M0 600q150-90 280-20t220-40V750H0Z" fill="#3b120a"/>',
  },
  {
    t: 'Forêt de Verre',
    c: '#2f7d4f',
    d: '#07190f',
    art:
      moon(130, 170, 48) +
      [60, 150, 240, 330, 420]
        .map((x, i) => `<path d="M${x} ${230 + (i % 2) * 70} ${x + 62} 620H${x - 62}Z" fill="${i % 2 ? '#174a2d' : '#0f3520'}"/>`)
        .join(''),
  },
  {
    t: 'Métro Minuit',
    c: '#5a45a8',
    d: '#110b28',
    art:
      '<path d="M170 750 235 300h30l65 450Z" fill="#cbb8ff" opacity=".35"/>' +
      [0, 1, 2, 3, 4]
        .map(
          (i) =>
            `<rect x="${30 + i * 92}" y="${260 + (i % 3) * 50}" width="70" height="500" fill="#1d1340"/><rect x="${48 + i * 92}" y="${300 + (i % 3) * 50}" width="12" height="18" fill="#ffd978"/>`,
        )
        .join(''),
  },
  {
    t: 'Le Phare Muet',
    c: '#a8842f',
    d: '#241a05',
    art: '<path d="M250 250 0 170v110Z" fill="#fff2bd" opacity=".5"/><path d="M222 260h56l26 370H196Z" fill="#f3e4c0"/><path d="M216 360h68l6 80h-80zM206 520h88l4 60h-96z" fill="#b63a2a"/><rect x="216" y="222" width="68" height="40" fill="#fff6d0"/><path d="M0 630h500v120H0Z" fill="#1a1203"/>',
  },
  {
    t: 'Orbite 9',
    c: '#2b4fa3',
    d: '#050b1f',
    art:
      moon(250, 330, 130, '#7fa3ff', 0.9) +
      '<ellipse cx="250" cy="330" rx="215" ry="42" fill="none" stroke="#e6edff" stroke-width="10" opacity=".7"/>' +
      [
        [70, 120],
        [410, 90],
        [440, 500],
        [90, 540],
        [300, 80],
      ]
        .map(([x, y]) => moon(x, y, 4))
        .join(''),
  },
  {
    t: 'Les Gants Noirs',
    c: '#7a2347',
    d: '#1c0610',
    art: '<path d="M150 620V360q0-110 100-110t100 110v260Z" fill="#2b0a18"/><circle cx="250" cy="230" r="64" fill="#f0c7b0"/><path d="M160 200h180l-34-86H194Z" fill="#16050c"/>',
  },
  {
    t: 'Vent du Nord',
    c: '#4a6f80',
    d: '#0d171c',
    art: '<path d="M0 560 170 250l110 170 80-100 140 240V750H0Z" fill="#233945"/><path d="m170 250 50 78-40-10-26 26-24-20zM360 320l34 58-30-8-26 14z" fill="#eef7fb"/>',
  },
];
const make = ({ t, c, d, art }: P) => {
  const w = t.split(' ');
  const mid = Math.ceil(w.length / 2);
  const lines = w.length > 2 ? [w.slice(0, mid).join(' '), w.slice(mid).join(' ')] : w;
  const text = lines.map((l, i) => `<tspan x="250" y="${675 - (lines.length - 1 - i) * 50}">${l.toUpperCase()}</tspan>`).join('');
  return `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 500 750" width="500" height="750"><defs><linearGradient id="g" x2="0" y2="1"><stop stop-color="${c}"/><stop offset="1" stop-color="${d}"/></linearGradient></defs><rect width="500" height="750" fill="url(#g)"/>${art}<text font-family="Arial Black,Arial,sans-serif" font-weight="900" font-size="42" fill="#fff" text-anchor="middle">${text}</text></svg>`)}`;
};
export const POSTERS = FILMS.map(make);
export const index = (src?: string | null) => {
  const m = src?.match(/ds-(\d+)\.jpg/);
  return m ? Number(m[1]) : -1;
};
