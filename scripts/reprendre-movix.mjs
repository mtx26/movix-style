// Remplit movix/ avec les vrais composants de Movix : npm run reprendre
// Part des imports « @/… » de la page et suit ceux des fichiers trouvés.
// Les fichiers de page/doublures/ prennent la place des originaux.
import { execFileSync } from 'node:child_process';
import { cpSync, existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, normalize } from 'node:path';

const DEPOT = 'movixstream/MovixOpenSource';
// Les corrections de style attendent dans cette PR. Une fois fusionnée, on suit main.
const PR = 82;
// Parties des textes français dont les composants repris ont besoin.
const TEXTES = ['common', 'profile', 'lists', 'details', 'search', 'home'];

const entetes = process.env.GITHUB_TOKEN ? { authorization: `Bearer ${process.env.GITHUB_TOKEN}` } : {};
const reponse = await fetch(`https://api.github.com/repos/${DEPOT}/pulls/${PR}`, { headers: entetes });
if (!reponse.ok) throw new Error(`GitHub a répondu ${reponse.status} pour la PR ${PR}`);
const { merged: fusionnee, mergeable: propre } = await reponse.json();
// GitHub ne met plus « merge » à jour en cas de conflit : mieux vaut s'arrêter que reprendre du vieux code.
if (!fusionnee && propre === false) throw new Error(`La PR ${PR} est en conflit avec main`);
const ref = fusionnee ? 'refs/heads/main' : `refs/pull/${PR}/merge`;

const temp = mkdtempSync(join(tmpdir(), 'movix-'));
const git = (...args) => execFileSync('git', ['-C', temp, ...args], { encoding: 'utf8' }).trim();
const fichiers = (dossier) => readdirSync(dossier, { recursive: true, encoding: 'utf8' }).filter((f) => statSync(join(dossier, f)).isFile());
try {
  git('init', '-q');
  git('sparse-checkout', 'set', '--no-cone', '/src/**/*.ts', '/src/**/*.tsx', '/src/**/*.css', '/src/i18n/locales/fr.json');
  git('fetch', '-q', '--depth', '1', '--filter=blob:none', `https://github.com/${DEPOT}.git`, ref);
  git('checkout', '-q', 'FETCH_HEAD');

  const doublures = new Set(fichiers('page/doublures'));
  const trouver = (chemin) =>
    ['', '.ts', '.tsx', '/index.ts', '/index.tsx']
      .map((fin) => chemin + fin)
      .find((f) => doublures.has(f) || (existsSync(join(temp, 'src', f)) && statSync(join(temp, 'src', f)).isFile()));
  const imports = (texte) => [...texte.matchAll(/(?:from|import)\s*\(?\s*['"]([^'"]+)['"]/g)].map((m) => m[1]);

  const reste = ['contenu', 'page'].flatMap((d) =>
    fichiers(d)
      .filter((f) => /\.tsx?$/.test(f))
      .flatMap((f) => imports(readFileSync(join(d, f), 'utf8')))
      // origine.json et fr.json sont écrits par ce script
      .filter((i) => i.startsWith('@/') && !i.endsWith('.json'))
      .map((i) => i.slice(2)),
  );
  const repris = new Map();
  while (reste.length) {
    const chemin = reste.pop();
    const f = trouver(chemin);
    if (!f) throw new Error(`Introuvable dans Movix : src/${chemin}`);
    if (repris.has(f) || doublures.has(f)) continue;
    const texte = readFileSync(join(temp, 'src', f), 'utf8');
    repris.set(f, texte);
    for (const i of imports(texte)) {
      if (i.startsWith('@/')) reste.push(i.slice(2));
      else if (i.startsWith('.')) reste.push(normalize(join(dirname(f), i)));
    }
  }

  const textes = JSON.parse(readFileSync(join(temp, 'src/i18n/locales/fr.json'), 'utf8'));
  // movix/ n'est vidé qu'ici : une erreur plus haut laisse la copie précédente.
  rmSync('movix', { recursive: true, force: true });
  for (const [f, texte] of repris) {
    mkdirSync(dirname(join('movix', f)), { recursive: true });
    // Les types de Movix sont vérifiés dans Movix.
    writeFileSync(join('movix', f), f.endsWith('.css') ? texte : `// @ts-nocheck\n${texte}`);
  }
  cpSync('page/doublures', 'movix', { recursive: true });
  writeFileSync('movix/fr.json', JSON.stringify(Object.fromEntries(TEXTES.map((t) => [t, textes[t]])), null, 2) + '\n');
  // Le commit « merge » de la PR est recréé par GitHub : ses parents, eux, sont stables.
  const commit = fusionnee ? git('rev-parse', '--short=7', 'HEAD') : git('cat-file', '-p', 'HEAD').match(/^parent (\w{7})/m)[1];
  writeFileSync('movix/origine.json', JSON.stringify({ depot: DEPOT, commit, pr: fusionnee ? null : PR }, null, 2) + '\n');
  console.log(`${repris.size} fichiers repris de ${DEPOT} (${commit}${fusionnee ? '' : ` + PR ${PR}`})`);
} finally {
  rmSync(temp, { recursive: true, force: true });
}
