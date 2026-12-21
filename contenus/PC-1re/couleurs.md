# Cours

## 1. Lumière blanche et couleurs complémentaires

La **lumière blanche** (Soleil, lampe à incandescence) est **polychromatique** : un prisme la décompose en un spectre continu allant du violet ($\approx 400\ \mathrm{nm}$) au rouge ($\approx 800\ \mathrm{nm}$).

En première approche, on décrit la lumière blanche comme la superposition de trois lumières colorées dites **primaires** : **rouge (R)**, **vert (V)** et **bleu (B)**.

Deux lumières colorées sont **complémentaires** si leur superposition donne du **blanc**. Sur le cercle chromatique, elles sont diamétralement opposées :

| Couleur | Complémentaire |
|---|---|
| Rouge | Cyan (vert + bleu) |
| Vert | Magenta (rouge + bleu) |
| Bleu | Jaune (rouge + vert) |

## 2. Synthèse additive

La **synthèse additive** consiste à **superposer des lumières colorées** (projecteurs, pixels d'écran) : chaque lumière **ajoute** sa contribution sur l'œil.

- $\mathrm{R} + \mathrm{V} = \mathrm{Jaune}$
- $\mathrm{R} + \mathrm{B} = \mathrm{Magenta}$
- $\mathrm{V} + \mathrm{B} = \mathrm{Cyan}$
- $\mathrm{R} + \mathrm{V} + \mathrm{B} = \mathrm{Blanc}$ ; absence de lumière : **noir**.

En faisant varier l'intensité de chaque primaire, on obtient toutes les nuances.

> **Exemple.** Un pixel d'écran codé $(255,\ 255,\ 0)$ en RVB allume ses sous-pixels rouge et vert à fond, bleu éteint : il apparaît **jaune**.

## 3. Synthèse soustractive

La **synthèse soustractive** consiste à **retirer** des composantes à une lumière blanche à l'aide de **filtres** ou de **pigments** (encres, peintures). Les couleurs primaires de la synthèse soustractive sont le **cyan**, le **magenta** et le **jaune**.

- Un filtre **cyan** absorbe le rouge, transmet le vert et le bleu.
- Un filtre **magenta** absorbe le vert, transmet le rouge et le bleu.
- Un filtre **jaune** absorbe le bleu, transmet le rouge et le vert.

Superposer des filtres revient à cumuler les absorptions : seule la lumière transmise par **tous** les filtres passe.

> **Exemple.** Lumière blanche à travers un filtre jaune puis un filtre cyan : le jaune retire le bleu (reste R + V), le cyan retire le rouge (reste V). On obtient du **vert**. Jaune + magenta + cyan donne du **noir**.

**Choisir le modèle** : lumières qui se superposent (écrans, projecteurs, éclairage de scène) → synthèse **additive** ; lumière qui traverse ou se réfléchit sur de la matière colorée (filtres, impression, peinture) → synthèse **soustractive**.

## 4. Couleur des objets

Un objet éclairé peut :

- **absorber** une partie de la lumière reçue ;
- **diffuser** une partie de la lumière dans toutes les directions (objet opaque) ;
- **transmettre** une partie de la lumière (objet transparent ou translucide).

La **couleur perçue** d'un objet est celle de la lumière qu'il diffuse (ou transmet) vers l'œil. Elle dépend donc de l'objet **et** de la **lumière incidente**.

- Un objet **blanc** diffuse toutes les couleurs ; un objet **noir** les absorbe toutes.
- Une solution ou un objet qui absorbe une couleur apparaît, en lumière blanche, de la **couleur complémentaire** de celle absorbée.

> **Exemple.** Une tomate (qui diffuse le rouge et absorbe vert et bleu) éclairée en lumière cyan ne reçoit pas de rouge : elle ne diffuse rien et apparaît **noire**. Éclairée en lumière jaune (R + V), elle diffuse le rouge : elle apparaît **rouge**.

## 5. Vision des couleurs et trichromie

La rétine contient deux types de cellules photosensibles :

- les **bâtonnets**, très sensibles, permettent la vision en faible lumière mais ne distinguent pas les couleurs ;
- les **cônes**, de trois types, sensibles respectivement au **rouge**, au **vert** et au **bleu**.

C'est la **trichromie** : le cerveau reconstruit chaque couleur à partir des stimulations relatives des trois types de cônes. Une lumière jaune monochromatique ($580\ \mathrm{nm}$) et un mélange rouge + vert stimulent les cônes de la même façon : l'œil ne les distingue pas. C'est ce qui permet aux écrans de restituer les couleurs avec seulement trois types de pixels.

Le **daltonisme** est dû à un défaut d'un type de cônes.

# Exercices

### Exercice 1 · ★☆☆☆☆

Donner la couleur obtenue par superposition, sur un écran blanc, des faisceaux de projecteurs :

1. rouge et bleu ;
2. vert et bleu ;
3. rouge, vert et bleu ;
4. jaune et bleu.

<details><summary>Corrigé</summary>

Synthèse additive :

1. Magenta.
2. Cyan.
3. Blanc.
4. Jaune = R + V, donc R + V + B : blanc (jaune et bleu sont complémentaires).

</details>

### Exercice 2 · ★★☆☆☆

On éclaire en lumière blanche une série de filtres. Donner la couleur de la lumière transmise :

1. filtre magenta seul ;
2. filtre magenta puis filtre jaune ;
3. filtre cyan puis filtre rouge ;
4. filtre vert puis filtre magenta.

<details><summary>Corrigé</summary>

Synthèse soustractive :

1. Magenta (R + B).
2. Le magenta laisse R + B, le jaune absorbe B : **rouge**.
3. Le cyan laisse V + B, le filtre rouge ne transmet que R : **noir** (rien ne passe).
4. Le vert laisse V, le magenta absorbe V : **noir**.

</details>

### Exercice 3 · ★★☆☆☆

Pour chaque situation, indiquer s'il faut utiliser le modèle de la synthèse additive ou soustractive :

1. l'affichage d'une photo sur un smartphone ;
2. l'impression de cette photo sur une imprimante jet d'encre ;
3. l'éclairage d'une scène de théâtre par plusieurs projecteurs colorés ;
4. un peintre qui mélange deux tubes de gouache.

<details><summary>Corrigé</summary>

1. Additive (pixels lumineux R, V, B).
2. Soustractive (encres cyan, magenta, jaune et noir qui absorbent).
3. Additive (superposition de lumières).
4. Soustractive (pigments qui absorbent).

</details>

### Exercice 4 · ★★★☆☆

Un tee-shirt apparaît jaune en lumière blanche.

1. Quelles couleurs diffuse-t-il ? absorbe-t-il ?
2. Quelle est sa couleur apparente en lumière rouge ? verte ? bleue ? magenta ?

<details><summary>Corrigé</summary>

1. Il diffuse le rouge et le vert, il absorbe le bleu.

2. En lumière rouge : il diffuse le rouge, il paraît **rouge**. En lumière verte : **vert**. En lumière bleue : il absorbe tout, il paraît **noir**. En lumière magenta (R + B) : il diffuse R et absorbe B, il paraît **rouge**.

</details>

### Exercice 5 · ★★★☆☆

Le spectre d'absorption d'une solution de sulfate de cuivre montre une forte absorption dans le rouge et l'orangé (au-delà de $600\ \mathrm{nm}$), et une absorption faible entre $400$ et $550\ \mathrm{nm}$.

1. Quelle est la couleur de la solution en lumière blanche ? Justifier.
2. Quel phénomène permet de voir cette couleur à travers un tube à essai ?

<details><summary>Corrigé</summary>

1. La solution absorbe le rouge : elle transmet surtout le bleu et le vert, c'est-à-dire la couleur complémentaire du rouge. Elle apparaît **bleu-cyan** (bleu clair).

2. La **transmission** : la lumière qui traverse la solution sans être absorbée arrive à l'œil.

</details>

### Exercice 6 · ★★★★☆

Le drapeau français (bleu, blanc, rouge) est éclairé successivement en lumière rouge, puis en lumière cyan, puis à travers un filtre jaune placé devant une lampe blanche. On suppose les couleurs du drapeau « pures » (le bleu ne diffuse que le bleu, le rouge que le rouge).

Donner l'aspect des trois bandes dans chaque cas.

<details><summary>Corrigé</summary>

| Lumière | Bande bleue | Bande blanche | Bande rouge |
|---|---|---|---|
| Rouge | Noire | Rouge | Rouge |
| Cyan (V + B) | Bleue | Cyan | Noire |
| Jaune (R + V) | Noire | Jaune | Rouge |

Méthode : une bande blanche diffuse toute la lumière reçue, une bande colorée ne diffuse que sa couleur **si elle est présente** dans la lumière incidente, sinon elle paraît noire. Le filtre jaune transmet R + V (synthèse soustractive), puis on raisonne comme pour un éclairage jaune.

</details>

### Exercice 7 · ★★★★★

Un écran affiche une image composée de pixels RVB dont chaque sous-pixel est commandé par une valeur entre $0$ (éteint) et $255$ (intensité maximale).

1. Quelle couleur affiche un pixel $(0,\ 255,\ 255)$ ? $(255,\ 0,\ 255)$ ? $(128,\ 128,\ 128)$ ?
2. Expliquer, avec la trichromie, pourquoi un pixel $(255,\ 255,\ 0)$ est perçu comme la lumière jaune monochromatique d'une lampe au sodium alors que leurs spectres sont très différents.
3. On photographie l'écran affichant un pixel $(255,\ 255,\ 0)$, puis on imprime la photo. Quelles encres l'imprimante dépose-t-elle à cet endroit ? Justifier.

<details><summary>Corrigé</summary>

1. $(0,\ 255,\ 255)$ : vert + bleu, **cyan**. $(255,\ 0,\ 255)$ : rouge + bleu, **magenta**. $(128,\ 128,\ 128)$ : les trois primaires à mi-intensité, **gris**.

2. L'œil ne possède que trois types de cônes. Le mélange rouge + vert et la lumière jaune monochromatique produisent les mêmes stimulations relatives des cônes rouges et verts : le cerveau perçoit la même couleur, bien que les spectres diffèrent (deux bandes d'un côté, une raie de l'autre).

3. Il faut que le papier blanc diffuse R + V et pas B : on dépose de l'encre **jaune** seule, qui absorbe le bleu. C'est la synthèse soustractive.

</details>

# Automatismes

Répondre de tête, puis vérifier.

1. Les trois couleurs primaires de la synthèse additive <details><summary>Réponse</summary>Rouge, vert, bleu</details>
2. Les trois couleurs primaires de la synthèse soustractive <details><summary>Réponse</summary>Cyan, magenta, jaune</details>
3. Rouge + vert (lumières) <details><summary>Réponse</summary>Jaune</details>
4. Complémentaire du bleu <details><summary>Réponse</summary>Jaune</details>
5. Complémentaire du vert <details><summary>Réponse</summary>Magenta</details>
6. Couleur absorbée par un filtre cyan <details><summary>Réponse</summary>Rouge</details>
7. Filtre jaune puis filtre magenta en lumière blanche <details><summary>Réponse</summary>Rouge</details>
8. Cyan + magenta + jaune (filtres superposés) <details><summary>Réponse</summary>Noir</details>
9. Objet blanc éclairé en lumière bleue <details><summary>Réponse</summary>Bleu</details>
10. Objet vert éclairé en lumière rouge <details><summary>Réponse</summary>Noir</details>
11. Solution qui absorbe le bleu : couleur en lumière blanche <details><summary>Réponse</summary>Jaune (complémentaire)</details>
12. Cellules de la rétine responsables de la vision des couleurs <details><summary>Réponse</summary>Les cônes (trois types)</details>
13. Synthèse utilisée par un écran <details><summary>Réponse</summary>Additive</details>

# Fiches méthodes

## Prévoir l'effet de filtres colorés

1. Décomposer la lumière incidente en primaires R, V, B (blanc = R + V + B).
2. Pour chaque filtre, retirer les primaires qu'il absorbe (cyan absorbe R, magenta absorbe V, jaune absorbe B, un filtre rouge ne laisse que R, etc.).
3. Appliquer les filtres successivement : la lumière finale est ce qui reste.
4. Recomposer la couleur restante par synthèse additive (rien → noir).

**Exemple d'application.** Lumière blanche, filtre magenta puis filtre cyan : magenta laisse R + B, cyan retire R, il reste **bleu**.

## Prévoir la couleur apparente d'un objet

1. Décomposer la lumière incidente en primaires.
2. Lister les primaires que l'objet diffuse (sa couleur en lumière blanche).
3. Garder uniquement les primaires **à la fois** présentes dans la lumière et diffusées par l'objet.
4. Recomposer par synthèse additive (aucune → noir).

**Exemple d'application.** Objet magenta (diffuse R + B) éclairé en lumière jaune (R + V) : seule R est commune, l'objet paraît **rouge**.

## Choisir le bon modèle de synthèse

1. Se demander si des **lumières** s'ajoutent sur l'œil ou sur un écran blanc : synthèse **additive**.
2. Se demander si de la lumière est **filtrée** ou **réfléchie** par de la matière colorée : synthèse **soustractive**.
3. Utiliser alors les primaires correspondantes (RVB ou CMJ).

**Exemple d'application.** Vitrail éclairé par le Soleil : la lumière traverse un verre coloré qui absorbe certaines couleurs, c'est la synthèse **soustractive**.
