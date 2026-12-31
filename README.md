# Le style de Movix

La page de référence du style de Movix : les **règles** à suivre, les **exemples** faits avec les vrais composants du site, et les **incohérences** qui restent à corriger.

**Voir la page : https://mtx26.github.io/movix-style/**

Ce dépôt ne contient pas Movix. Le projet est ici : [movixstream/MovixOpenSource](https://github.com/movixstream/MovixOpenSource).

## Que modifier ?

| Pour changer… | Fichier |
| --- | --- |
| une couleur | `contenu/nuances.ts` (partout sur la page), `contenu/couleurs.tsx` (son rôle), `contenu/tele.tsx` (télé) |
| une règle | `contenu/regles.tsx` |
| les textes, les formes, la télé | `contenu/textes.tsx`, `contenu/formes.tsx`, `contenu/tele.tsx` |
| un exemple | `contenu/exemples/`, un fichier par partie |
| une incohérence | `contenu/incoherences.tsx` ; ajouter `prepare: true` quand la correction est dans une PR, puis `corrige: true` quand elle est dans Movix, ou `voulu: true` si l’écart est gardé exprès |
| l'ordre des onglets et des parties | `contenu/sommaire.tsx` |
| une capture d'écran | `images/` |

`page/` contient l'affichage de la page elle-même.

**Ne pas modifier `movix/` à la main** : ce dossier est repris chaque jour du code de Movix, et tout changement y serait effacé. Un composant se corrige dans Movix.

## Proposer un changement

1. Ouvrir le fichier sur GitHub et cliquer sur le crayon. GitHub crée une copie du dépôt si besoin.
2. Faire le changement, puis « Propose changes » et « Create pull request ».
3. Expliquer en une phrase ce qui change et pourquoi, avec une image si cela se voit.

Le contrôle automatique vérifie que la page se construit. Une fois la proposition acceptée, la page est mise à jour toute seule.

Avec une IA : lui donner l'adresse de ce dépôt et le changement voulu ; ce README lui suffit.

Pas de nom, de clé, ni de capture montrant un vrai compte. Les films et les affiches sont inventés (`contenu/films.ts`).

## Essayer sur son ordinateur

Il faut Node.js 22 ou plus.

```sh
npm install
npm run dev        # ouvre la page en local
npm run check      # le même contrôle que GitHub
npm run reprendre  # reprend tout de suite les composants de Movix
```

## Lien avec le code de Movix

La page montre Movix tel qu'il doit être, avec les corrections de style déjà proposées, même si elles ne sont pas encore dans Movix. L'onglet « Écarts » dit où en est chaque correction.

`npm run reprendre` cherche les composants utilisés par la page et les copie depuis la branche écrite dans `SOURCE`, en haut de `scripts/reprendre-movix.mjs`. C'est le seul réglage à changer. Quand les corrections seront dans Movix : `movixstream/MovixOpenSource`, branche `main`. Si le résultat ne se construit plus, l'ancienne page reste en ligne.

Les règles, les nombres d'usages, les incohérences et les captures ne changent pas tout seuls.

## Licences

- Code et composants : adaptés de [Movix](https://github.com/movixstream/MovixOpenSource), [CC BY-NC 4.0](LICENSE). Pas d'usage commercial.
- Logos (`logos/`) : MysticSaba, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.fr).
- Polices des télés (`polices/`) : Bricolage Grotesque et Instrument Sans, SIL Open Font License 1.1.
- Vidéo visible dans les captures du lecteur : Big Buck Bunny, © 2008 Blender Foundation, [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/).
