# Lecture de l'écriture à la main

L'élève écrit, la page affiche la formule lue, l'élève la corrige ou choisit une autre lecture, puis l'insère.
Tout le calcul se fait dans son navigateur : aucun tracé n'est envoyé ni enregistré.

| Fichier | Rôle |
|---|---|
| `../ecriture.js` | panneau : tracé, gomme, plusieurs lignes, correction, insertion |
| `service.js`, `ouvrier.js` | calcul en arrière-plan, chargement du modèle à la première ouverture |
| `lecteur.js` | des traits aux jetons LaTeX (réseau de neurones écrit en JavaScript, sans bibliothèque) |
| `latex.js` | des jetons au LaTeX du site : `cases`, `pmatrix`, `\ln`, virgule décimale, `\overrightarrow`… |
| `modele.bin` | poids sur 8 bits (7 Mo) |
| `version.js` | changer `v` à chaque nouveau modèle, sinon le navigateur garde l'ancien |

Règle : le lecteur transcrit, il ne corrige pas et ne complète pas. Une égalité fausse reste fausse.

## Origine du modèle et droits

Modèle entraîné pour ce site, à partir de zéro, sur :

- **MathWriting** (Google, 2024), formules manuscrites réelles et composées, licence **CC BY-NC-SA 4.0** :
  usage non commercial, citation obligatoire. Gervais, Fadeeva, Maksai, *MathWriting: A Dataset For Handwritten
  Mathematical Expression Recognition*, arXiv 2404.10690.
- des formules de collège et de lycée composées avec les mêmes glyphes (notations françaises, systèmes, chimie).

Le modèle est diffusé sous la même licence CC BY-NC-SA 4.0.
