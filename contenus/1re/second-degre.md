# Cours

## 1. Fonction polynôme du second degré

**Définition.** Une **fonction polynôme du second degré** est une fonction $f$ définie sur $\mathbb{R}$ par $f(x) = ax^2 + bx + c$, où $a$, $b$, $c$ sont des réels avec $a \neq 0$. On dit que $ax^2 + bx + c$ est un **trinôme**. Une **racine** de $f$ est un réel $x_0$ tel que $f(x_0) = 0$.

Une même fonction peut s'écrire sous trois formes :

- **forme développée** : $f(x) = ax^2 + bx + c$ ;
- **forme canonique** : $f(x) = a(x - \alpha)^2 + \beta$ ;
- **forme factorisée** (quand elle existe) : $f(x) = a(x - x_1)(x - x_2)$.

> **Exemple.** $f(x) = 2x^2 - 4x - 6 = 2(x - 1)^2 - 8 = 2(x + 1)(x - 3)$. Les racines sont $-1$ et $3$.

## 2. Forme factorisée : racines, signe, somme et produit

**Propriété.** Si $f(x) = a(x - x_1)(x - x_2)$, alors les racines de $f$ sont $x_1$ et $x_2$, et :

$$x_1 + x_2 = -\frac{b}{a} \qquad \text{et} \qquad x_1 x_2 = \frac{c}{a}.$$

*Démonstration.* En développant, $a(x - x_1)(x - x_2) = ax^2 - a(x_1 + x_2)x + ax_1x_2$. Par identification avec $ax^2 + bx + c$ : $b = -a(x_1 + x_2)$ et $c = ax_1x_2$.

**Signe.** Pour $x_1 < x_2$, un tableau de signes des deux facteurs montre que $f(x)$ est **du signe de $a$ à l'extérieur des racines** et **du signe de $-a$ entre les racines**.

> **Exemple.** Les fonctions du second degré s'annulant en $2$ et $-5$ sont les fonctions $x \mapsto a(x - 2)(x + 5)$ avec $a \neq 0$. Celle qui vérifie $f(0) = 20$ : $a \times (-10) = 20$, donc $a = -2$.

> **Exemple : racines par somme et produit.** $x^2 - 7x + 12$ : on cherche deux nombres de somme $7$ et de produit $12$ : ce sont $3$ et $4$. Donc $x^2 - 7x + 12 = (x - 3)(x - 4)$.

## 3. Forme canonique

**Propriété.** Toute fonction polynôme du second degré s'écrit $f(x) = a(x - \alpha)^2 + \beta$ avec $\alpha = -\dfrac{b}{2a}$ et $\beta = f(\alpha)$.

Dans les cas simples, on l'obtient par **complétion du carré** grâce à l'identité $x^2 + 2kx = (x + k)^2 - k^2$.

> **Exemple.** $x^2 + 6x + 2 = (x + 3)^2 - 9 + 2 = (x + 3)^2 - 7$.

> **Exemple.** $2x^2 - 8x + 5 = 2(x^2 - 4x) + 5 = 2\left[(x - 2)^2 - 4\right] + 5 = 2(x - 2)^2 - 3$.

## 4. Discriminant et résolution de $ax^2 + bx + c = 0$

**Définition.** Le **discriminant** du trinôme $ax^2 + bx + c$ est $\Delta = b^2 - 4ac$.

**Théorème.**

- Si $\Delta > 0$ : deux racines distinctes $x_1 = \dfrac{-b - \sqrt{\Delta} }{2a}$ et $x_2 = \dfrac{-b + \sqrt{\Delta} }{2a}$, et $f(x) = a(x - x_1)(x - x_2)$.
- Si $\Delta = 0$ : une racine double $x_0 = -\dfrac{b}{2a}$, et $f(x) = a(x - x_0)^2$.
- Si $\Delta < 0$ : aucune racine réelle, et $f$ ne se factorise pas.

*Démonstration (résolution de l'équation du second degré).* Comme $a \neq 0$ :
$$ax^2 + bx + c = a\left[x^2 + \frac{b}{a}x + \frac{c}{a}\right] = a\left[\left(x + \frac{b}{2a}\right)^2 - \frac{b^2}{4a^2} + \frac{c}{a}\right] = a\left[\left(x + \frac{b}{2a}\right)^2 - \frac{\Delta}{4a^2}\right].$$
L'équation équivaut donc à $\left(x + \dfrac{b}{2a}\right)^2 = \dfrac{\Delta}{4a^2}$.

- Si $\Delta < 0$, le membre de droite est strictement négatif alors qu'un carré est positif : pas de solution.
- Si $\Delta = 0$ : $x + \dfrac{b}{2a} = 0$, d'où l'unique solution $-\dfrac{b}{2a}$.
- Si $\Delta > 0$ : $x + \dfrac{b}{2a} = \dfrac{\sqrt{\Delta} }{2a}$ ou $x + \dfrac{b}{2a} = -\dfrac{\sqrt{\Delta} }{2a}$, ce qui donne $x_1$ et $x_2$. De plus, $\left(x + \frac{b}{2a}\right)^2 - \left(\frac{\sqrt{\Delta} }{2a}\right)^2 = (x - x_1)(x - x_2)$ (différence de deux carrés), d'où la factorisation.

> **Exemple.** $3x^2 - 5x - 2 = 0$ : $\Delta = 25 + 24 = 49$, $x_1 = \dfrac{5 - 7}{6} = -\dfrac{1}{3}$, $x_2 = \dfrac{5 + 7}{6} = 2$. Donc $3x^2 - 5x - 2 = 3\left(x + \dfrac{1}{3}\right)(x - 2) = (3x + 1)(x - 2)$.

**Factorisation directe.** Inutile de calculer $\Delta$ si : il n'y a pas de terme constant ($2x^2 - 6x = 2x(x - 3)$) ; il n'y a pas de terme en $x$ ($x^2 - 9 = (x - 3)(x + 3)$) ; on reconnaît une identité remarquable ($x^2 - 10x + 25 = (x - 5)^2$) ; une racine est évidente ($1$ est racine si $a + b + c = 0$, l'autre vaut alors $\dfrac{c}{a}$).

## 5. Signe d'un trinôme

**Théorème.** Le trinôme $ax^2 + bx + c$ est :

- si $\Delta > 0$ : du signe de $a$ à l'extérieur des racines, du signe de $-a$ entre les racines ;
- si $\Delta = 0$ : du signe de $a$, et nul en $x_0$ ;
- si $\Delta < 0$ : strictement du signe de $a$ sur $\mathbb{R}$.

> **Exemple.** Résoudre $-x^2 + x + 6 > 0$ : $\Delta = 1 + 24 = 25$, racines $-2$ et $3$ ; $a = -1 < 0$ donc le trinôme est positif entre les racines : $S = ]-2\,;3[$.

## 6. Parabole, sommet, variations

La courbe de $f(x) = a(x - \alpha)^2 + \beta$ est une **parabole** de **sommet** $S(\alpha\,;\beta)$ et d'**axe de symétrie** la droite d'équation $x = \alpha$.

**Variations.** On a $f'(x) = 2ax + b$, qui s'annule en $\alpha = -\dfrac{b}{2a}$.

- Si $a > 0$ : $f$ est décroissante sur $]-\infty\,;\alpha]$, croissante sur $[\alpha\,;+\infty[$ ; $\beta$ est le **minimum** (parabole « tournée vers le haut »).
- Si $a < 0$ : $f$ est croissante puis décroissante ; $\beta$ est le **maximum**.

Quand les racines existent, $\alpha = \dfrac{x_1 + x_2}{2}$ : l'axe passe par le milieu des racines.

> **Exemple.** $f(x) = -2x^2 + 8x - 3$ : $\alpha = -\dfrac{8}{-4} = 2$, $\beta = f(2) = 5$. Maximum $5$ atteint en $2$, axe $x = 2$.

## 7. Algorithme : résolution automatique

```python
from math import sqrt

def racines(a, b, c):
    delta = b**2 - 4*a*c
    if delta > 0:
        return [(-b - sqrt(delta)) / (2*a), (-b + sqrt(delta)) / (2*a)]
    elif delta == 0:
        return [-b / (2*a)]
    else:
        return []

print(racines(3, -5, -2))   # [-0.333..., 2.0]
```

# Exercices

### Exercice 1 · ★☆☆☆☆

Résoudre dans $\mathbb{R}$ :

- a) $x^2 - 4x - 5 = 0$
- b) $4x^2 - 12x + 9 = 0$
- c) $x^2 + x + 1 = 0$
- d) $3x^2 - 12 = 0$

<details><summary>Corrigé</summary>

a) $\Delta = 16 + 20 = 36$, $x_1 = \dfrac{4 - 6}{2} = -1$, $x_2 = \dfrac{4 + 6}{2} = 5$. $S = \{-1\,;5\}$.

b) $\Delta = 144 - 144 = 0$ (c'est $(2x - 3)^2$) : $S = \left\{\dfrac{3}{2}\right\}$.

c) $\Delta = 1 - 4 = -3 < 0$ : $S = \varnothing$.

d) $3x^2 = 12 \iff x^2 = 4$ : $S = \{-2\,;2\}$.

</details>

### Exercice 2 · ★★☆☆☆

Mettre sous forme canonique, puis donner le sommet de la parabole et l'extremum de la fonction.

- a) $f(x) = x^2 - 8x + 3$
- b) $g(x) = -x^2 + 2x + 4$
- c) $h(x) = 3x^2 + 12x + 1$

<details><summary>Corrigé</summary>

a) $f(x) = (x - 4)^2 - 16 + 3 = (x - 4)^2 - 13$. Sommet $(4\,;-13)$, minimum $-13$.

b) $g(x) = -(x^2 - 2x) + 4 = -\left[(x - 1)^2 - 1\right] + 4 = -(x - 1)^2 + 5$. Sommet $(1\,;5)$, maximum $5$.

c) $h(x) = 3(x^2 + 4x) + 1 = 3\left[(x + 2)^2 - 4\right] + 1 = 3(x + 2)^2 - 11$. Sommet $(-2\,;-11)$, minimum $-11$.

</details>

### Exercice 3 · ★★☆☆☆

Factoriser sans calculer de discriminant.

- a) $x^2 - 5x + 6$
- b) $2x^2 + 3x - 5$
- c) $x^2 + 2x - 15$
- d) $5x^2 - 20x$

<details><summary>Corrigé</summary>

a) Somme $5$, produit $6$ : racines $2$ et $3$, donc $(x - 2)(x - 3)$.

b) $a + b + c = 0$ : $1$ est racine, l'autre est $\dfrac{c}{a} = -\dfrac{5}{2}$. Donc $2(x - 1)\left(x + \dfrac{5}{2}\right) = (x - 1)(2x + 5)$.

c) Somme $-2$, produit $-15$ : racines $3$ et $-5$, donc $(x - 3)(x + 5)$.

d) $5x(x - 4)$.

</details>

### Exercice 4 · ★★★☆☆

Résoudre les inéquations suivantes.

- a) $2x^2 - x - 3 \leq 0$
- b) $-x^2 + 4x - 4 < 0$
- c) $x^2 + 3 > 2x$

<details><summary>Corrigé</summary>

a) $\Delta = 1 + 24 = 25$, racines $\dfrac{1 - 5}{4} = -1$ et $\dfrac{1 + 5}{4} = \dfrac{3}{2}$. $a = 2 > 0$ : négatif entre les racines. $S = \left[-1\,;\dfrac{3}{2}\right]$.

b) $-x^2 + 4x - 4 = -(x - 2)^2$, strictement négatif sauf en $2$ où il est nul. $S = \mathbb{R} \setminus \{2\}$.

c) $x^2 - 2x + 3 > 0$ : $\Delta = 4 - 12 = -8 < 0$ et $a > 0$, donc toujours strictement positif. $S = \mathbb{R}$.

</details>

### Exercice 5 · ★★★☆☆

1. Déterminer la fonction polynôme du second degré $f$ qui s'annule en $-1$ et $4$ et telle que $f(2) = 12$.
2. Donner sa forme développée, les coordonnées du sommet de sa parabole et son tableau de variations.

<details><summary>Corrigé</summary>

1. $f(x) = a(x + 1)(x - 4)$ et $f(2) = a \times 3 \times (-2) = -6a = 12$, donc $a = -2$ : $f(x) = -2(x + 1)(x - 4)$.
2. $f(x) = -2(x^2 - 3x - 4) = -2x^2 + 6x + 8$. $\alpha = \dfrac{-1 + 4}{2} = \dfrac{3}{2}$ et $\beta = f\left(\dfrac{3}{2}\right) = -2 \times \dfrac{5}{2} \times \left(-\dfrac{5}{2}\right) = \dfrac{25}{2}$. Sommet $\left(\dfrac{3}{2}\,;\dfrac{25}{2}\right)$. Comme $a < 0$, $f$ est croissante sur $\left]-\infty\,;\dfrac{3}{2}\right]$ et décroissante sur $\left[\dfrac{3}{2}\,;+\infty\right[$, de maximum $12{,}5$.

</details>

### Exercice 6 · ★★★★☆

Un fermier dispose de $60$ m de clôture pour fermer un enclos rectangulaire adossé à un mur (le côté le long du mur n'est pas clôturé). On note $x$ la longueur (en m) de chacun des deux côtés perpendiculaires au mur.

1. Exprimer l'aire $A(x)$ de l'enclos en fonction de $x$, pour $x \in ]0\,;30[$.
2. Déterminer les dimensions qui rendent l'aire maximale.
3. Pour quelles valeurs de $x$ l'aire vaut-elle au moins $400$ m² ?

<details><summary>Corrigé</summary>

1. Le côté parallèle au mur mesure $60 - 2x$, donc $A(x) = x(60 - 2x) = -2x^2 + 60x$.
2. Racines $0$ et $30$, donc $\alpha = 15$ et $A(15) = 15 \times 30 = 450$. Comme $a = -2 < 0$, c'est un maximum : enclos de $15$ m sur $30$ m, d'aire $450$ m².
3. $-2x^2 + 60x \geq 400 \iff -2x^2 + 60x - 400 \geq 0 \iff x^2 - 30x + 200 \leq 0$. Somme $30$, produit $200$ : racines $10$ et $20$. Le trinôme $x^2 - 30x + 200$ est négatif entre ses racines : $x \in [10\,;20]$.

</details>

### Exercice 7 · ★★★★★

Soit $m$ un réel et $f_m(x) = x^2 + (m - 2)x + m + 1$.

1. Calculer le discriminant $\Delta_m$ en fonction de $m$.
2. Pour quelles valeurs de $m$ l'équation $f_m(x) = 0$ admet-elle une unique solution ? Préciser cette solution.
3. Pour quelles valeurs de $m$ a-t-on $f_m(x) > 0$ pour tout réel $x$ ?
4. On suppose $m = -2$. Sans calculer $\Delta$, déterminer le signe des racines.

<details><summary>Corrigé</summary>

1. $\Delta_m = (m - 2)^2 - 4(m + 1) = m^2 - 4m + 4 - 4m - 4 = m^2 - 8m = m(m - 8)$.
2. Unique solution si $\Delta_m = 0$, soit $m = 0$ ou $m = 8$.
   - $m = 0$ : $x^2 - 2x + 1 = (x - 1)^2$, solution $1$.
   - $m = 8$ : $x^2 + 6x + 9 = (x + 3)^2$, solution $-3$.
3. Le coefficient de $x^2$ vaut $1 > 0$ : $f_m(x) > 0$ pour tout $x$ si et seulement si $\Delta_m < 0$, soit $m(m - 8) < 0$, soit $m \in ]0\,;8[$ (trinôme en $m$ négatif entre ses racines).
4. $f_{-2}(x) = x^2 - 4x - 1$. Ici $a = 1$ et $c = -1$ sont de signes contraires, donc $-4ac > 0$ et $\Delta = b^2 - 4ac > 0$ : il y a deux racines. Leur produit vaut $\dfrac{c}{a} = -1 < 0$ : elles sont **de signes contraires** (ce sont $2 - \sqrt{5}$ et $2 + \sqrt{5}$).

</details>

# Automatismes

Répondre de tête, puis vérifier.

1. Discriminant de $x^2 + 3x - 4$ <details><summary>Réponse</summary>$9 + 16 = 25$</details>
2. Racines de $(x - 2)(x + 7)$ <details><summary>Réponse</summary>$2$ et $-7$</details>
3. Factoriser $x^2 - 16$ <details><summary>Réponse</summary>$(x - 4)(x + 4)$</details>
4. Abscisse du sommet de $y = 3x^2 - 12x + 1$ <details><summary>Réponse</summary>$\alpha = \dfrac{12}{6} = 2$</details>
5. Sommet de la parabole $y = -(x + 1)^2 + 4$ <details><summary>Réponse</summary>$(-1\,;4)$</details>
6. Racine évidente de $x^2 + 4x - 5$ ? <details><summary>Réponse</summary>$1$ (car $1 + 4 - 5 = 0$) ; l'autre est $-5$.</details>
7. Somme et produit des racines de $2x^2 - 6x + 1$ <details><summary>Réponse</summary>Somme $3$, produit $\dfrac{1}{2}$</details>
8. Factoriser $x^2 - 6x + 9$ <details><summary>Réponse</summary>$(x - 3)^2$</details>
9. Forme canonique de $x^2 + 4x$ <details><summary>Réponse</summary>$(x + 2)^2 - 4$</details>
10. Signe de $-3x^2 + x - 1$ ($\Delta = -11$) <details><summary>Réponse</summary>Strictement négatif sur $\mathbb{R}$</details>
11. Deux nombres de somme $9$ et de produit $20$ <details><summary>Réponse</summary>$4$ et $5$</details>
12. $f(x) = 2(x - 1)(x - 5)$ : maximum ou minimum, et en quel $x$ ? <details><summary>Réponse</summary>Minimum, en $x = 3$ (il vaut $-8$)</details>

# Fiches méthodes

## Résoudre une équation du second degré

1. Tout passer dans un membre pour obtenir $ax^2 + bx + c = 0$.
2. Chercher d'abord une factorisation directe : facteur commun ($c = 0$), différence de deux carrés ($b = 0$), identité remarquable, racine évidente.
3. Sinon, calculer $\Delta = b^2 - 4ac$ et appliquer les formules selon son signe.
4. Contrôler : la somme des racines doit valoir $-\dfrac{b}{a}$ et le produit $\dfrac{c}{a}$.

## Étudier le signe d'un trinôme ou résoudre une inéquation

1. Ramener l'inéquation à la forme $ax^2 + bx + c > 0$ (ou $\geq$, $<$, $\leq$).
2. Déterminer les racines éventuelles (factorisation ou discriminant).
3. Appliquer la règle : signe de $a$ à l'extérieur des racines, signe de $-a$ entre elles.
4. Lire l'ensemble des solutions en faisant attention aux bornes (crochets ouverts ou fermés).

## Obtenir la forme canonique par complétion du carré

1. Si $a \neq 1$, factoriser $a$ dans les termes en $x^2$ et en $x$ : $a\left(x^2 + \dfrac{b}{a}x\right) + c$.
2. Écrire $x^2 + 2kx = (x + k)^2 - k^2$ avec $k$ égal à la moitié du coefficient de $x$.
3. Redistribuer $a$ et réduire les constantes.
4. Vérifier : $\alpha = -\dfrac{b}{2a}$ et $\beta = f(\alpha)$.

## Choisir la bonne forme

1. **Forme développée** : pour lire $f(0) = c$, dériver, calculer $\Delta$.
2. **Forme canonique** : pour le sommet, l'axe de symétrie, l'extremum, les variations.
3. **Forme factorisée** : pour les racines, le signe, résoudre $f(x) = 0$ ou une inéquation.
4. Pour un problème d'optimisation, exprimer la grandeur en fonction d'une variable, puis chercher le sommet de la parabole.
