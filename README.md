# Le style de Movix

La page de référence du style de Movix : les **règles** à suivre, les **exemples** faits avec les vrais composants du site, les **écarts voulus** et ce qui reste **à corriger**.

**Voir la page : https://mtx26.github.io/movix-style/**

Ce dépôt ne contient pas Movix. Le projet est ici : [movixstream/MovixOpenSource](https://github.com/movixstream/MovixOpenSource).

## Que modifier ?

| Pour changer… | Fichier |
| --- | --- |
| une règle vraie partout | `contenu/regles.tsx` (principes, éléments communs), `contenu/couleurs.tsx`, `contenu/mots.tsx` |
| une règle du site | `contenu/textes.tsx`, `contenu/formes.tsx`, `contenu/places.tsx`, ou à côté de son exemple dans `contenu/exemples/` |
| une règle des télés | `contenu/tele.tsx`, `contenu/places.tsx`, `contenu/exemples/elements-tele.tsx` |
| une règle de l’Apple TV ou de l’iPhone | `contenu/appareils.tsx` |
| un écart voulu, avec sa raison | `contenu/ecarts-voulus.tsx` |
| une capture sous une règle | `images/regles/`, puis `photo` dans la règle |
| les deux images d’un écart voulu | `images/ecarts/` |
| une erreur à corriger | `contenu/incoherences.tsx` ; ajouter `prepare: true` quand la correction est écrite ; retirer la ligne quand elle est dans une PR ouverte et prête du dépôt officiel, ou dans Movix |
| la valeur d’une couleur | `contenu/nuances.ts` |
| l’ordre des pages et des parties | `contenu/sommaire.tsx` |
| une capture d’écran | `images/` |

### Où ranger une règle

1. Vraie sur tous les appareils : dans « Partout ».
2. Sinon, dans la page du plus grand groupe d’appareils où elle est vraie. Ne pas la répéter ailleurs.
3. Une différence gardée exprès : dans « Écarts voulus », avec sa raison en une phrase. Depuis la règle, `ecarts` y renvoie.
4. Une différence sans raison : dans « À corriger ».

L’étiquette (« Partout », « Site »…) vient de la page ; `pour` la change, et `prepare` ajoute « En préparation ».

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

La page décrit Movix comme si les PR ouvertes et prêtes du [dépôt officiel](https://github.com/movixstream/MovixOpenSource) étaient fusionnées. « En préparation » veut dire : écrit, mais pas encore proposé là-bas. L'onglet « À corriger » dit ce qui ne suit pas encore les règles.

`npm run reprendre` cherche les composants utilisés par la page et les copie depuis la branche écrite dans `SOURCE`, en haut de `scripts/reprendre-movix.mjs`. C'est le seul réglage à changer. Quand les corrections seront dans Movix : `movixstream/MovixOpenSource`, branche `main`. Si le résultat ne se construit plus, l'ancienne page reste en ligne.

Les règles, les nombres d'usages, les incohérences et les captures ne changent pas tout seuls.

## Licences

- Code et composants : adaptés de [Movix](https://github.com/movixstream/MovixOpenSource), [CC BY-NC 4.0](LICENSE). Pas d'usage commercial.
- Logos (`logos/`) : MysticSaba, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.fr).
- Polices des télés (`polices/`) : Bricolage Grotesque et Instrument Sans, SIL Open Font License 1.1.
- Vidéo visible dans les captures du lecteur : Big Buck Bunny, © 2008 Blender Foundation, [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/).
