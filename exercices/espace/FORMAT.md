# Espace de travail des épreuves : format d'un outil

L'espace de travail est l'éditeur ouvert à droite du sujet d'une épreuve type. Un clic sur une question ouvre sa page ;
« Enregistrer » pose la réponse sous la question, dans le sujet, à gauche (blocs remontés avec `ctx.lectureSeule`).
La page d'une question défile dans `.esp-page`. Une réponse contient une suite de **blocs** (texte, calcul, système, tableau, molécule…). Chaque bloc est
créé par un **outil**. L'espace (`espace.js`) s'occupe de la barre, des menus déroulants, de la gomme,
de l'annulation, de l'enregistrement, de la lecture seule et de l'impression.

## Règle n° 1 : aucun indice

Un outil sert à écrire. Il ne résout rien, ne corrige rien, ne signale aucune erreur (pas de rouge si une équation
n'est pas équilibrée, pas de valence vérifiée, pas de total calculé). Les outils dépendent seulement de la classe et
de la matière, **jamais** du sujet ou de la question.

## Qui possède quel fichier

| Fichier | Contenu |
|---|---|
| `espace.js`, `champs.js`, `espace.css` | structure commune |
| `maths.js` | outils communs et de maths |
| `pc.js` + dossier `pc/` | outils de physique-chimie |
| `ecriture.js` + dossier `ecriture/` | écriture à la main |

Chaque fichier d'outils exporte `{ menus, outils, css }`. Un fichier qui échoue au chargement est ignoré.

```js
export default {
  menus: [{ id: "chimie", libelle: "Chimie", ordre: 60 }],   // menus déroulants ajoutés à la barre
  css: `.esp-molecule { … }`,                                 // facultatif ; préfixer toutes les classes par esp-
  outils: [ … ],
};
```

Menus existants (utilisables par tous) : `ecrire` (10), `calculs` (20), `raisonnement` (30), `tableaux` (40),
`figures` (50), `symboles` (90). Un menu sans outil pour la classe est masqué.

## Champs communs à tous les outils

```js
{
  id: "molecule",            // unique et DÉFINITIF : enregistré dans les brouillons
  type: "bloc",              // "bloc" | "palette" | "modele" | "panneau"
  menu: "chimie",            // ou barre: true pour un bouton direct dans la barre
  libelle: "Molécule",       // neutre : ce que c'est, pas à quoi ça sert dans l'exercice
  icone: "⌬",                // un caractère ou une chaîne <svg …> (24 × 24, currentColor)
  aide: "Dessiner une molécule",        // facultatif, infobulle
  cles: ["PC-Tle"],          // facultatif ; le tableau de classes.js (outils et symboles par classe, de la 6e à la Tle) prime sur cette ligne
}
```

## type "bloc"

```js
{
  …,
  nouveau: () => ({ … }),                // état initial, JSON pur
  monter(zone, etat, ctx) {              // construit l'interface dans zone (un <div> vide)
    …
    return {
      lire: () => ({ … }),               // état actuel, JSON pur, sans effet de bord
      focus: () => {},                   // place le curseur au bon endroit
      gommer: (cible, x, y) => false,    // facultatif, voir « Gomme »
      demonter: () => {},                // facultatif : écouteurs globaux, minuteries
    };
  },
}
```

- Appeler `ctx.signaler()` après **chaque** modification faite par l'élève : l'espace relit `lire()`, enregistre
  et ajoute un cran à l'annulation (les frappes rapprochées sont regroupées).
- Annuler et Rétablir remontent le bloc avec un ancien état : `monter(zone, lire())` doit redonner la même chose.
- Un ancien état doit rester lisible : ajouter des clés est permis, en renommer non.
- `ctx.lectureSeule` vrai : même affichage, sans boutons ni saisie (copie rendue, impression).
- Le bloc s'affiche dans une colonne de 320 à 700 px, à la souris, au doigt et au stylet. Pas de `alert`/`prompt`.

## type "palette" : symboles à insérer

```js
{ …, type: "palette", groupes: [{ titre: "Unités", touches: [
  { latex: "\\mathrm{mol\\cdot L^{-1}}", aide: "mole par litre" },       // affiché et inséré
  { latex: "\\dfrac{a}{b}", inserer: "\\frac{#@}{#?}", aide: "fraction" },  // #@ sélection, #? case vide (MathLive)
] }] }
```

L'insertion va dans la formule active ; si le curseur est dans du texte, une formule y est créée.

## type "modele" : suite de blocs préremplis (squelettes)

```js
{ …, type: "modele", blocs: [{ id: "titre", etat: { t: "Initialisation" } }, { id: "texte", etat: { contenu: ["…"] } }] }
```

Une case à compléter dans une formule s'écrit `\\placeholder{}`.

## type "panneau" : fenêtre ancrée en bas de l'écran

```js
{ …, type: "panneau", ouvrir(zone, ctx) { …; return { fermer: () => {} }; } }
```

Le panneau n'est pas enregistré. Il écrit dans la copie avec `ctx.inserer(latex)` ou `ctx.ajouterBloc(id, etat)`.

## Le contexte `ctx`

| Membre | Rôle |
|---|---|
| `cle`, `classe`, `matiere` | `"PC-Tle"`, `"Tle"`, `"pc"` ou `"maths"` |
| `lectureSeule` | booléen |
| `figures` | figures de l'énoncé de l'exercice (chaînes `<svg …>`), à annoter |
| `signaler()` | à appeler après une modification (blocs) |
| `champ({ latex, aide, change, entree })` | champ mathématique MathLive déjà réglé ; renvoie l'élément, lire `.value` ; signale tout seul |
| `texte({ contenu, aide, change })` | zone de texte mêlant phrases et formules ; renvoie `{ element, lire(), focus() }` ; signale tout seul |
| `bouton(libelle, action, { aide, icone })` | petit bouton au style de l'espace, absent de l'impression |
| `inserer(latex)` | insère à la position du curseur (dernière formule ou texte actif) |
| `ajouterBloc(id, etat)` | ajoute un bloc après le bloc actif de la question active |
| `rendu(latex)` | élément qui affiche une formule non modifiable |

## Gomme

Quand la gomme est active, l'espace intercepte les pointeurs : le bloc ne reçoit ni clic ni glisser. À chaque point
touché, dans l'ordre :

1. si le bloc a une méthode `gommer(cible, x, y)`, elle est appelée (coordonnées de fenêtre). Elle efface ce qui est
   sous le pointeur et renvoie `true`, ou renvoie `false` si rien ne la concerne ;
2. sinon l'espace marque le caractère touché dans un champ `ctx.champ` ou `ctx.texte`, et l'efface quand le geste se termine.

Pas besoin d'appeler `signaler()` dans `gommer` : renvoyer `true` suffit.

## États des blocs de base (pour `ajouterBloc`)

- `texte` : `{ contenu: ["Soit ", { m: "f(x)=x^2" }, " la fonction…\n"] }`
- `calcul` : `{ lignes: [{ lien: "", m: "2x+1=5", note: "" }, { lien: "\\Leftrightarrow", m: "x=2", note: "" }] }`
- `titre` : `{ t: "Initialisation" }`

## Essayer

Servir le dépôt en local (`python3 -m http.server`), ouvrir `index.html?essai`, se connecter avec n'importe quelle
adresse, puis aller à `index.html?essai#epreuves-PC-Tle-sujet-1`. Rien n'est envoyé en ligne.
