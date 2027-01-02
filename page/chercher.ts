export const simple = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/’/g, "'").toLowerCase();

/** Ne laisse voir que les fiches qui contiennent tous les mots ; rend leur nombre. */
export const filtrer = (racine: HTMLElement, demande: string) => {
  const mots = simple(demande).split(/\s+/).filter(Boolean);
  const tout = (s: string) => mots.every((m) => simple(s).includes(m));
  let n = 0;
  racine.querySelectorAll<HTMLElement>('[data-partie]').forEach((partie) => {
    const entiere = tout(partie.dataset.partie!);
    partie.querySelectorAll<HTMLElement>('[data-fiche]').forEach((f) => {
      f.hidden = !entiere && !tout(f.textContent!);
      if (!f.hidden) n++;
    });
    [...partie.querySelectorAll<HTMLElement>('[data-groupe]'), partie].forEach((g) => {
      g.hidden = !g.querySelector('[data-fiche]:not([hidden])');
    });
  });
  return n;
};
