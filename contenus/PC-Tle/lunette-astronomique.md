# Cours

## 1. Rappels sur la lentille mince convergente

Une lentille convergente de centre optique $O$ a un **foyer objet** $F$ et un **foyer image** $F'$, symétriques par rapport à $O$. Sa **distance focale** est $f' = \overline{OF'} > 0$.

Trois rayons particuliers :

- un rayon passant par $O$ n'est **pas dévié** ;
- un rayon incident **parallèle à l'axe** émerge en passant par $F'$ ;
- un rayon incident passant par $F$ émerge **parallèle à l'axe**.

**Objet à l'infini** : ses rayons arrivent parallèles entre eux ; ils convergent dans le **plan focal image** (en $F'$ si l'objet est sur l'axe). Un objet placé dans le **plan focal objet** donne une image **à l'infini**.

## 2. Modèle de la lunette astronomique

Une lunette est modélisée par deux lentilles minces convergentes de même axe :

- l'**objectif** $L_1$ (côté objet), de **grande** distance focale $f'_1$ ;
- l'**oculaire** $L_2$ (côté œil), de **petite** distance focale $f'_2$.

Une lunette est **afocale** si le foyer image de l'objectif est confondu avec le foyer objet de l'oculaire : $F'_1 = F_2$. Alors :

- un objet à l'infini (astre) donne par l'objectif une **image intermédiaire** $A_1B_1$ dans le plan focal image de l'objectif ;
- cette image, située dans le plan focal objet de l'oculaire, donne une **image finale à l'infini** : l'œil observe **sans accommoder**, donc sans fatigue.

La longueur de la lunette vaut $O_1O_2 = f'_1 + f'_2$. L'image finale est **renversée**.

**Faisceau émergent.** Pour un point objet $B$ à l'infini, hors de l'axe, les rayons incidents sont parallèles entre eux (angle $\alpha$ avec l'axe). Ils convergent en $B_1$ (on trace le rayon passant par $O_1$, non dévié), puis émergent parallèles entre eux (angle $\alpha'$, donné par le rayon issu de $B_1$ passant par $O_2$).

## 3. Grossissement

Le **grossissement** compare l'angle sous lequel on voit l'objet **à travers** la lunette ($\alpha'$) à celui sous lequel on le voit **à l'œil nu** ($\alpha$) :

$$G = \frac{\alpha'}{\alpha}$$

**Établir l'expression** (petits angles, $\tan\theta \approx \theta$) : dans le triangle $O_1F'_1B_1$, $\alpha \approx \dfrac{A_1B_1}{f'_1}$ ; dans le triangle $O_2F_2B_1$, $\alpha' \approx \dfrac{A_1B_1}{f'_2}$. Donc :

$$G = \frac{f'_1}{f'_2}$$

Le grossissement est d'autant plus grand que l'objectif a une grande focale et l'oculaire une petite focale. On change d'**oculaire** pour changer le grossissement.

## 4. Données d'une lunette commerciale

Une lunette « 70/700 » a un objectif de diamètre $D = 70\ \mathrm{mm}$ et de focale $f'_1 = 700\ \mathrm{mm}$. Avec un oculaire de $25\ \mathrm{mm}$ : $G = 28$ ; avec un oculaire de $10\ \mathrm{mm}$ : $G = 70$.

Un grand **diamètre** d'objectif collecte plus de lumière (astres peu lumineux) et réduit la diffraction (meilleure résolution).

# Exercices

### Exercice 1 · ★☆☆☆☆

Une lunette afocale a un objectif de focale $900\ \mathrm{mm}$ et un oculaire de focale $10\ \mathrm{mm}$. Calculer son grossissement et sa longueur.

<details><summary>Corrigé</summary>

$G = \dfrac{900}{10} = 90$ ; longueur $f'_1 + f'_2 = 910\ \mathrm{mm}$.

</details>

### Exercice 2 · ★★☆☆☆

Une lunette « 70/700 » est livrée avec deux oculaires de $25\ \mathrm{mm}$ et $10\ \mathrm{mm}$. Quels grossissements peut-on obtenir ? Lequel choisir pour observer d'abord un champ large d'étoiles ?

<details><summary>Corrigé</summary>

$G = 700/25 = 28$ et $G = 700/10 = 70$. Pour un champ large, le plus faible grossissement ($G = 28$, oculaire de $25\ \mathrm{mm}$).

</details>

### Exercice 3 · ★★☆☆☆

Que signifie « lunette afocale » ? Quel est l'intérêt pour l'observateur ?

<details><summary>Corrigé</summary>

Le foyer image de l'objectif est confondu avec le foyer objet de l'oculaire : d'un objet à l'infini, la lunette donne une image à l'infini. L'œil normal observe sans accommoder, donc sans fatigue.

</details>

### Exercice 4 · ★★★☆☆

Avec la lunette de l'exercice 1, on observe la Lune, de diamètre apparent $\alpha = 0{,}52°$.

1. Calculer $\alpha$ en radians, puis la taille de l'image intermédiaire.
2. Sous quel angle voit-on la Lune dans la lunette ? Est-elle vue en entier ?

<details><summary>Corrigé</summary>

1. $\alpha = 0{,}52 \times \dfrac{\pi}{180} \approx 9{,}1 \times 10^{-3}\ \mathrm{rad}$ ; $A_1B_1 \approx f'_1 \alpha = 900 \times 9{,}1 \times 10^{-3} \approx 8{,}2\ \mathrm{mm}$.

2. $\alpha' = G\alpha \approx 0{,}82\ \mathrm{rad} \approx 47°$ : la Lune occupe un grand angle ; selon le champ de l'oculaire, on n'en voit qu'une partie.

</details>

### Exercice 5 · ★★★☆☆

Établir l'expression du grossissement d'une lunette afocale en fonction de $f'_1$ et $f'_2$ (décrire le schéma utilisé).

<details><summary>Corrigé</summary>

Schéma : un rayon issu de $B$ (à l'infini) passe par $O_1$ sans déviation, avec l'angle $\alpha$, et atteint $B_1$ dans le plan focal $F'_1 = F_2$. Un rayon issu de $B_1$ passant par $O_2$ sort avec l'angle $\alpha'$.
$\tan\alpha = \dfrac{A_1B_1}{f'_1}$ et $\tan\alpha' = \dfrac{A_1B_1}{f'_2}$. Petits angles : $G = \dfrac{\alpha'}{\alpha} = \dfrac{f'_1}{f'_2}$.

</details>

### Exercice 6 · ★★★★☆

Jupiter a un diamètre apparent d'environ $46''$ (secondes d'arc). L'œil ne distingue pas deux points séparés de moins de $3 \times 10^{-4}\ \mathrm{rad}$.

1. Peut-on voir Jupiter comme un disque à l'œil nu ?
2. Avec une lunette de grossissement $50$ ? ($1'' = \dfrac{1}{3600}°$)

<details><summary>Corrigé</summary>

1. $\alpha = \dfrac{46}{3600} \times \dfrac{\pi}{180} \approx 2{,}2 \times 10^{-4}\ \mathrm{rad} < 3 \times 10^{-4}$ : Jupiter apparaît comme un point.

2. $\alpha' = 50\alpha \approx 1{,}1 \times 10^{-2}\ \mathrm{rad}$, très supérieur au pouvoir séparateur : on voit un disque.

</details>

# Automatismes

Répondre de tête, puis vérifier.

1. Lentille côté objet dans une lunette <details><summary>Réponse</summary>L'objectif</details>
2. Condition pour qu'une lunette soit afocale <details><summary>Réponse</summary>$F'_1 = F_2$</details>
3. Où se forme l'image intermédiaire d'un astre ? <details><summary>Réponse</summary>Dans le plan focal image de l'objectif</details>
4. Où se trouve l'image finale d'une lunette afocale ? <details><summary>Réponse</summary>À l'infini</details>
5. Définition du grossissement <details><summary>Réponse</summary>$G = \alpha' / \alpha$</details>
6. Grossissement d'une lunette afocale <details><summary>Réponse</summary>$G = f'_1 / f'_2$</details>
7. Longueur d'une lunette afocale <details><summary>Réponse</summary>$f'_1 + f'_2$</details>
8. Rayon passant par le centre optique <details><summary>Réponse</summary>Non dévié</details>
9. L'image finale est-elle droite ou renversée ? <details><summary>Réponse</summary>Renversée</details>
10. Pour augmenter $G$ on choisit un oculaire de focale… <details><summary>Réponse</summary>plus petite</details>
11. $1°$ en radians <details><summary>Réponse</summary>$\pi/180 \approx 0{,}0175\ \mathrm{rad}$</details>

# Fiches méthodes

## Tracer la marche d'un faisceau dans une lunette afocale

1. Placer $O_1$, $F'_1 = F_2$, $O_2$, puis $F'_2$.
2. Faisceau incident parallèle incliné de $\alpha$ : tracer le rayon passant par $O_1$ (non dévié) ; il coupe le plan focal en $B_1$.
3. Tous les rayons du faisceau convergent en $B_1$.
4. Tracer le rayon $B_1O_2$ (non dévié) : il donne la direction $\alpha'$ ; tous les rayons émergents lui sont **parallèles**.

## Calculer un grossissement ou une taille d'image

- $G = \dfrac{f'_1}{f'_2}$ (focales dans la même unité).
- Image intermédiaire : $A_1B_1 \approx f'_1\,\alpha$ ($\alpha$ en radians).
- Angle final : $\alpha' = G\alpha$.
