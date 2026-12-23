# Cours

## 1. Réduire et simplifier une expression

**Vocabulaire.** Une expression est une **somme** ou un **produit** selon la dernière opération à effectuer. $3x + 2$ est une somme ; $5(x + 4)$ est un produit.

**Réduire**, c'est regrouper les termes de même nature : $4x^2 + 3x - x^2 + 5x - 7 = 3x^2 + 8x - 7$.

**Opposé d'une expression.** Supprimer des parenthèses précédées du signe $-$, c'est changer le signe de **tous** les termes : $-(5 - 4x) = -5 + 4x$.

**Produits et quotients.** On regroupe les nombres et les lettres : $3x \times 5x = 15x^2$. On simplifie un quotient par un **facteur** commun au numérateur et au dénominateur :
$$\frac{6x(x + 1)}{3x} = 2(x + 1) \quad (x \neq 0).$$

> **Attention.** On ne simplifie que des facteurs, jamais des termes : dans $\dfrac{x + 3}{3}$, on ne peut pas « barrer les $3$ ».

## 2. Développer : simple et double distributivité

**Développer**, c'est transformer un produit en somme. Pour tous nombres $k$, $a$, $b$, $c$, $d$ :
$$k(a + b) = ka + kb \qquad k(a - b) = ka - kb$$
$$(a + b)(c + d) = ac + ad + bc + bd.$$

*Démonstration de la double distributivité.* On considère $(a + b)$ comme un seul nombre $k$ : $k(c + d) = kc + kd = (a + b)c + (a + b)d = ac + bc + ad + bd$.

> **Exemple.** $(2x + 3)(x - 5) = 2x^2 - 10x + 3x - 15 = 2x^2 - 7x - 15$.

## 3. Identités remarquables

**Propriété.** Pour tous nombres $a$ et $b$ :
$$(a + b)^2 = a^2 + 2ab + b^2$$
$$(a - b)^2 = a^2 - 2ab + b^2$$
$$(a - b)(a + b) = a^2 - b^2$$

*Démonstration.* $(a + b)^2 = (a + b)(a + b) = a^2 + ab + ba + b^2 = a^2 + 2ab + b^2$. Les deux autres se démontrent de la même façon ; dans la troisième, les termes $ab$ et $-ba$ se compensent.

> **Exemple.** $(x + 4)^2 = x^2 + 8x + 16$ ; $(3x - 2)^2 = 9x^2 - 12x + 4$ ; $(5x - 1)(5x + 1) = 25x^2 - 1$.

> **Attention.** $(a + b)^2$ n'est pas égal à $a^2 + b^2$ : le **double produit** $2ab$ ne doit pas être oublié.

> **Calcul mental.** $101^2 = (100 + 1)^2 = 10\,000 + 200 + 1 = 10\,201$ ; $49 \times 51 = (50 - 1)(50 + 1) = 2\,500 - 1 = 2\,499$.

## 4. Factoriser

**Factoriser**, c'est transformer une somme en produit.

**Avec un facteur commun :** $ka + kb = k(a + b)$. Le facteur commun peut être une expression.

> **Exemple.** $6x^2 + 9x = 3x(2x + 3)$.

> **Exemple.** $(x + 2)(3x - 1) + (x + 2)(x + 5) = (x + 2)\left[(3x - 1) + (x + 5)\right] = (x + 2)(4x + 4) = 4(x + 2)(x + 1)$.

**Avec une identité remarquable :**

- $x^2 + 10x + 25 = (x + 5)^2$, car $25 = 5^2$ et $10x = 2 \times x \times 5$ ;
- $4x^2 - 12x + 9 = (2x - 3)^2$ ;
- $x^2 - 49 = (x - 7)(x + 7)$.

## 5. Équations du premier degré

**Règles.** On obtient une équation qui a les mêmes solutions en ajoutant (ou en soustrayant) un même nombre aux deux membres, ou en multipliant (ou en divisant) les deux membres par un même nombre **non nul**.

> **Exemple.** $5x - 7 = 2x + 8$. On soustrait $2x$ : $3x - 7 = 8$. On ajoute $7$ : $3x = 15$. On divise par $3$ : $x = 5$. Vérification : $5 \times 5 - 7 = 18$ et $2 \times 5 + 8 = 18$. La solution est $5$.

## 6. Équation produit nul

**Propriété.** Un produit est nul si et seulement si **au moins un** de ses facteurs est nul :
$$A \times B = 0 \quad \text{équivaut à} \quad A = 0 \text{ ou } B = 0.$$

> **Exemple.** $(2x - 6)(x + 5) = 0$ : soit $2x - 6 = 0$, donc $x = 3$ ; soit $x + 5 = 0$, donc $x = -5$. Les solutions sont $-5$ et $3$.

Quand l'équation n'est pas un produit nul, on met tout dans un membre et on **factorise** : $x^2 = 4x$ s'écrit $x^2 - 4x = 0$, puis $x(x - 4) = 0$. Les solutions sont $0$ et $4$.

## 7. Inéquations du premier degré

**Règles.** L'inégalité garde le même sens quand on ajoute ou soustrait un même nombre aux deux membres, et quand on multiplie ou divise par un nombre strictement **positif**. Elle **change de sens** quand on multiplie ou divise par un nombre strictement **négatif**.

> **Exemple.** $4x \geq 10$ donne $x \geq 2{,}5$. Les solutions sont tous les nombres supérieurs ou égaux à $2{,}5$.

> **Exemple.** $-3x + 5 > 17$ donne $-3x > 12$, puis $x < -4$ (on a divisé par $-3$, le sens change).

**Représentation des solutions.** Sur une droite graduée, on colorie toutes les solutions. Le crochet est tourné **vers** les solutions si le nombre du bord en fait partie, vers l'extérieur sinon.

<div style="text-align:center;margin:14px 0">
<svg viewBox="0 0 512 80" role="img" aria-label="Solutions de x supérieur ou égal à 2,5 et de x strictement inférieur à −4 sur une droite graduée" style="width:100%;max-width:512px;height:auto" font-family="inherit">
<line x1="8" y1="44" x2="506" y2="44" stroke="currentColor" stroke-width="1.5"/>
<polygon points="506,44 497.7,40.5 497.7,47.5" fill="currentColor" fill-opacity="1" stroke="none" stroke-width="1.5"/>
<line x1="25" y1="39" x2="25" y2="49" stroke="currentColor" stroke-width="1.5"/>
<text x="25" y="65" text-anchor="middle" fill="currentColor" font-size="12">−6</text>
<line x1="67" y1="39" x2="67" y2="49" stroke="currentColor" stroke-width="1.5"/>
<text x="67" y="65" text-anchor="middle" fill="currentColor" font-size="12">−5</text>
<line x1="109" y1="39" x2="109" y2="49" stroke="currentColor" stroke-width="1.5"/>
<text x="109" y="65" text-anchor="middle" fill="currentColor" font-size="12">−4</text>
<line x1="151" y1="39" x2="151" y2="49" stroke="currentColor" stroke-width="1.5"/>
<text x="151" y="65" text-anchor="middle" fill="currentColor" font-size="12">−3</text>
<line x1="193" y1="39" x2="193" y2="49" stroke="currentColor" stroke-width="1.5"/>
<text x="193" y="65" text-anchor="middle" fill="currentColor" font-size="12">−2</text>
<line x1="235" y1="39" x2="235" y2="49" stroke="currentColor" stroke-width="1.5"/>
<text x="235" y="65" text-anchor="middle" fill="currentColor" font-size="12">−1</text>
<line x1="277" y1="39" x2="277" y2="49" stroke="currentColor" stroke-width="1.5"/>
<text x="277" y="65" text-anchor="middle" fill="currentColor" font-size="12">0</text>
<line x1="319" y1="39" x2="319" y2="49" stroke="currentColor" stroke-width="1.5"/>
<text x="319" y="65" text-anchor="middle" fill="currentColor" font-size="12">1</text>
<line x1="361" y1="39" x2="361" y2="49" stroke="currentColor" stroke-width="1.5"/>
<text x="361" y="65" text-anchor="middle" fill="currentColor" font-size="12">2</text>
<line x1="403" y1="39" x2="403" y2="49" stroke="currentColor" stroke-width="1.5"/>
<text x="403" y="65" text-anchor="middle" fill="currentColor" font-size="12">3</text>
<line x1="445" y1="39" x2="445" y2="49" stroke="currentColor" stroke-width="1.5"/>
<text x="445" y="65" text-anchor="middle" fill="currentColor" font-size="12">4</text>
<line x1="487" y1="39" x2="487" y2="49" stroke="currentColor" stroke-width="1.5"/>
<text x="487" y="65" text-anchor="middle" fill="currentColor" font-size="12">5</text>
<line x1="382" y1="44" x2="501.7" y2="44" stroke="var(--accent, #2563eb)" stroke-width="4.5"/>
<polyline points="389,33 382,33 382,55 389,55" fill="none" stroke="var(--accent, #2563eb)" stroke-width="2.5"/>
<line x1="109" y1="44" x2="12.4" y2="44" stroke="var(--accent, #2563eb)" stroke-width="4.5"/>
<polyline points="116,33 109,33 109,55 116,55" fill="none" stroke="var(--accent, #2563eb)" stroke-width="2.5"/>
<text x="440.8" y="24" text-anchor="middle" fill="var(--accent, #2563eb)" font-size="14">x ≥ 2,5</text>
<text x="62.8" y="24" text-anchor="middle" fill="var(--accent, #2563eb)" font-size="14">x &lt; −4</text>
</svg>
</div>

**Lecture graphique.** Résoudre graphiquement $4x \geq 10$, c'est chercher les abscisses des points de la droite des points $(x\,;\,4x)$ dont l'ordonnée est supérieure ou égale à $10$.

## 8. Démontrer avec le calcul littéral

Un exemple ne prouve pas une propriété générale ; une **lettre** permet de traiter tous les cas à la fois. Pour montrer qu'une propriété est fausse, un seul **contre-exemple** suffit.

> **Exemple.** *Programme : choisir un nombre, lui ajouter $3$, multiplier par $2$, soustraire le double du nombre choisi.* Avec $x$ : $2(x + 3) - 2x = 2x + 6 - 2x = 6$. On obtient toujours $6$.

**Raisonnement par analyse-synthèse.** Dans l'**analyse**, on suppose que $x$ est solution et on en déduit les valeurs possibles. Dans la **synthèse**, on vérifie quelles valeurs conviennent réellement.

> **Exemple.** On cherche un nombre $x$ tel que $\sqrt{x} = x - 2$. *Analyse* : si $x$ convient, alors $x = (x - 2)^2 = x^2 - 4x + 4$, donc $x^2 - 5x + 4 = 0$, c'est-à-dire $(x - 1)(x - 4) = 0$. Les valeurs possibles sont $1$ et $4$. *Synthèse* : pour $1$, $\sqrt{1} = 1$ et $1 - 2 = -1$, donc $1$ ne convient pas ; pour $4$, $\sqrt{4} = 2$ et $4 - 2 = 2$. La seule solution est $4$.

# Exercices

### Exercice 1 · ★☆☆☆☆ — Réduire

Réduire les expressions.

- a) $5x - 3 + 2x + 8$
- b) $x^2 + 4x - 3x^2 - x$
- c) $7 - (2x - 5)$
- d) $2x \times 4x + 3x^2$

<details><summary>Corrigé</summary>

a) $7x + 5$.

b) $-2x^2 + 3x$.

c) $7 - 2x + 5 = 12 - 2x$.

d) $8x^2 + 3x^2 = 11x^2$.

</details>

### Exercice 2 · ★☆☆☆☆ — Développer

Développer et réduire.

- a) $3(2x - 5)$
- b) $(x + 3)(x + 7)$
- c) $(2x - 1)(x + 4)$
- d) $(3x - 2)(5 - x)$

<details><summary>Corrigé</summary>

a) $6x - 15$.

b) $x^2 + 7x + 3x + 21 = x^2 + 10x + 21$.

c) $2x^2 + 8x - x - 4 = 2x^2 + 7x - 4$.

d) $15x - 3x^2 - 10 + 2x = -3x^2 + 17x - 10$.

</details>

### Exercice 3 · ★★☆☆☆ — Identités remarquables

Développer et réduire.

- a) $(x + 6)^2$
- b) $(2x - 5)^2$
- c) $(x - 9)(x + 9)$
- d) $(4x + 3)^2 - (4x - 3)^2$

<details><summary>Corrigé</summary>

a) $x^2 + 12x + 36$.

b) $4x^2 - 20x + 25$.

c) $x^2 - 81$.

d) $(16x^2 + 24x + 9) - (16x^2 - 24x + 9) = 48x$.

</details>

### Exercice 4 · ★★☆☆☆ — Factoriser

Factoriser.

- a) $8x + 12$
- b) $5x^2 - 15x$
- c) $x^2 - 100$
- d) $x^2 - 6x + 9$
- e) $(x - 1)(2x + 3) - 4(x - 1)$

<details><summary>Corrigé</summary>

a) $4(2x + 3)$.

b) $5x(x - 3)$.

c) $(x - 10)(x + 10)$.

d) $(x - 3)^2$.

e) $(x - 1)\left[(2x + 3) - 4\right] = (x - 1)(2x - 1)$.

</details>

### Exercice 5 · ★★☆☆☆ — Équations

Résoudre.

- a) $7x + 3 = 4x - 9$
- b) $3(x - 2) = 5x + 4$
- c) $(x - 8)(3x + 6) = 0$
- d) $x(5 - 2x) = 0$

<details><summary>Corrigé</summary>

a) $3x = -12$, donc $x = -4$.

b) $3x - 6 = 5x + 4$, donc $-2x = 10$ et $x = -5$.

c) $x - 8 = 0$ ou $3x + 6 = 0$ : les solutions sont $8$ et $-2$.

d) $x = 0$ ou $5 - 2x = 0$ : les solutions sont $0$ et $2{,}5$.

</details>

### Exercice 6 · ★★☆☆☆ — Inéquations

Résoudre et décrire l'ensemble des solutions.

- a) $2x + 3 < 11$
- b) $-5x \geq 20$
- c) $4x - 1 \leq 7x + 8$

<details><summary>Corrigé</summary>

a) $2x < 8$, donc $x < 4$ : tous les nombres strictement inférieurs à $4$.

b) On divise par $-5$, le sens change : $x \leq -4$.

c) $-3x \leq 9$, donc $x \geq -3$ : tous les nombres supérieurs ou égaux à $-3$.

</details>

### Exercice 7 · ★★★☆☆ — Deux programmes de calcul

*Programme A :* choisir un nombre, lui ajouter $5$, élever le résultat au carré, soustraire $25$.
*Programme B :* choisir un nombre, lui ajouter $10$, multiplier le résultat par le nombre choisi.

1. Quel résultat obtient-on avec chaque programme en partant de $3$ ? de $-2$ ?
2. Démontrer que les deux programmes donnent toujours le même résultat.
3. Quels nombres de départ donnent $0$ ?

<details><summary>Corrigé</summary>

1. Avec $3$ : A donne $8^2 - 25 = 39$ et B donne $13 \times 3 = 39$. Avec $-2$ : A donne $3^2 - 25 = -16$ et B donne $8 \times (-2) = -16$.
2. Avec $x$ : A donne $(x + 5)^2 - 25 = x^2 + 10x + 25 - 25 = x^2 + 10x$. B donne $x(x + 10) = x^2 + 10x$. Les résultats sont égaux pour tout $x$.
3. $x(x + 10) = 0$ : $x = 0$ ou $x = -10$.

</details>

### Exercice 8 · ★★★☆☆ — Les abonnements

Une salle de sport propose deux tarifs. *Tarif 1 :* $6$ € par séance. *Tarif 2 :* un abonnement de $40$ €, puis $3{,}50$ € par séance.

1. Exprimer le prix payé pour $x$ séances avec chaque tarif.
2. À partir de combien de séances le tarif 2 est-il plus avantageux ?

<details><summary>Corrigé</summary>

1. Tarif 1 : $6x$. Tarif 2 : $40 + 3{,}5x$.
2. On résout $40 + 3{,}5x < 6x$ : $40 < 2{,}5x$, donc $x > 16$. Le tarif 2 est plus avantageux à partir de $17$ séances (pour $16$ séances, les deux coûtent $96$ €).

</details>

### Exercice 9 · ★★★☆☆ — Développer, factoriser, résoudre

On pose $E = (3x + 1)^2 - 16$.

1. Développer et réduire $E$.
2. Factoriser $E$.
3. Résoudre $E = 0$.
4. Calculer $E$ pour $x = -\dfrac{1}{3}$ en choisissant la forme la plus pratique.

<details><summary>Corrigé</summary>

1. $E = 9x^2 + 6x + 1 - 16 = 9x^2 + 6x - 15$.
2. $E = (3x + 1)^2 - 4^2 = (3x + 1 - 4)(3x + 1 + 4) = (3x - 3)(3x + 5) = 3(x - 1)(3x + 5)$.
3. $x - 1 = 0$ ou $3x + 5 = 0$ : les solutions sont $1$ et $-\dfrac{5}{3}$.
4. Avec la forme de départ : $3 \times \left(-\dfrac{1}{3}\right) + 1 = 0$, donc $E = 0 - 16 = -16$.

</details>

### Exercice 10 · ★★★★☆ — Le cadre

Un jardin carré de côté $x$ mètres est entouré d'une allée de $2$ m de large.

1. Montrer que l'aire de l'allée est $8x + 16$ (en m²).
2. L'aire de l'allée est de $96$ m². Quel est le côté du jardin ?

<details><summary>Corrigé</summary>

1. L'ensemble forme un carré de côté $x + 4$. Aire de l'allée : $(x + 4)^2 - x^2 = x^2 + 8x + 16 - x^2 = 8x + 16$.
2. $8x + 16 = 96$ donne $8x = 80$, donc $x = 10$ : le jardin mesure $10$ m de côté.

</details>

### Exercice 11 · ★★★★☆ — Différence de deux carrés

1. Calculer $5^2 - 4^2$, $8^2 - 7^2$ et $13^2 - 12^2$. Que remarque-t-on ?
2. Démontrer que la différence des carrés de deux entiers consécutifs est égale à la somme de ces deux entiers.
3. Écrire $2\,027$ comme différence de deux carrés.

<details><summary>Corrigé</summary>

1. On trouve $9$, $15$ et $25$, c'est-à-dire $5 + 4$, $8 + 7$ et $13 + 12$.
2. $(n + 1)^2 - n^2 = \left[(n + 1) - n\right]\left[(n + 1) + n\right] = 1 \times (2n + 1) = (n + 1) + n$.
3. On cherche $2n + 1 = 2\,027$, donc $n = 1\,013$ : $2\,027 = 1\,014^2 - 1\,013^2$.

</details>

### Exercice 12 · ★★★★★ — Identité de Sophie Germain

1. Développer $(x^2 + 2)^2$.
2. En déduire que $x^4 + 4 = (x^2 + 2)^2 - (2x)^2$, puis factoriser $x^4 + 4$.
3. Montrer que $10^4 + 4$ n'est pas un nombre premier et en donner une écriture en produit.

<details><summary>Corrigé</summary>

1. $(x^2 + 2)^2 = x^4 + 4x^2 + 4$.
2. $(x^2 + 2)^2 - (2x)^2 = x^4 + 4x^2 + 4 - 4x^2 = x^4 + 4$. C'est une différence de deux carrés, donc
$$x^4 + 4 = (x^2 + 2 - 2x)(x^2 + 2 + 2x) = (x^2 - 2x + 2)(x^2 + 2x + 2).$$
3. Avec $x = 10$ : $10\,004 = (100 - 20 + 2)(100 + 20 + 2) = 82 \times 122$. Ce nombre a d'autres diviseurs que $1$ et lui-même : il n'est pas premier.

</details>

# Automatismes

Répondre de tête, puis vérifier.

1. Réduire $3x + 5x$ <details><summary>Réponse</summary>$8x$</details>
2. $3x \times 2x$ <details><summary>Réponse</summary>$6x^2$</details>
3. Développer $4(x - 3)$ <details><summary>Réponse</summary>$4x - 12$</details>
4. Factoriser $7x + 14$ <details><summary>Réponse</summary>$7(x + 2)$</details>
5. Opposé de $5 - 4x$ <details><summary>Réponse</summary>$-5 + 4x$</details>
6. $3x + 2$ est-il une somme ou un produit ? <details><summary>Réponse</summary>Une somme</details>
7. Résoudre $5x = 35$ <details><summary>Réponse</summary>$x = 7$</details>
8. Résoudre $2x + 1 = 9$ <details><summary>Réponse</summary>$x = 4$</details>
9. Développer $(x + 1)^2$ <details><summary>Réponse</summary>$x^2 + 2x + 1$</details>
10. Développer $(x - 5)(x + 5)$ <details><summary>Réponse</summary>$x^2 - 25$</details>
11. Factoriser $x^2 - 16$ <details><summary>Réponse</summary>$(x - 4)(x + 4)$</details>
12. Solutions de $(x - 2)(x + 3) = 0$ <details><summary>Réponse</summary>$2$ et $-3$</details>
13. Résoudre $3x > 12$ <details><summary>Réponse</summary>$x > 4$</details>
14. Résoudre $-2x < 6$ <details><summary>Réponse</summary>$x > -3$</details>
15. Valeur de $x^2 - 3x$ pour $x = -2$ <details><summary>Réponse</summary>$4 + 6 = 10$</details>

# Fiches méthodes

## Développer avec la double distributivité

1. Multiplier chaque terme de la première parenthèse par chaque terme de la seconde : quatre produits.
2. Faire attention aux signes : chaque terme garde le signe placé devant lui.
3. Réduire en regroupant les termes de même nature.

**Exemple.** $(x - 2)(3x + 5) = 3x^2 + 5x - 6x - 10 = 3x^2 - x - 10$.

## Reconnaître et utiliser une identité remarquable

1. Pour développer : repérer $a$ et $b$, puis écrire $a^2$, $2ab$ et $b^2$ avec des parenthèses.
2. Pour factoriser : chercher deux carrés.
3. Trois termes : vérifier que le terme du milieu est le double produit $2ab$. Deux carrés séparés par un signe $-$ : utiliser $a^2 - b^2 = (a - b)(a + b)$.

**Exemple.** $25x^2 + 20x + 4$ : $a = 5x$, $b = 2$ et $2ab = 20x$, donc $25x^2 + 20x + 4 = (5x + 2)^2$.

## Factoriser une expression

1. Chercher un facteur commun (nombre, lettre ou parenthèse).
2. Le placer devant, et écrire entre crochets ce qui reste de chaque terme.
3. Réduire le contenu du crochet.
4. S'il n'y a pas de facteur commun, chercher une identité remarquable.

**Exemple.** $(x + 4)^2 - 3(x + 4) = (x + 4)\left[(x + 4) - 3\right] = (x + 4)(x + 1)$.

## Résoudre une équation produit nul

1. Vérifier que l'un des membres est $0$ et que l'autre est un **produit** (sinon, factoriser).
2. Écrire : « un produit est nul si et seulement si au moins un de ses facteurs est nul ».
3. Résoudre chaque petite équation et donner toutes les solutions.

**Exemple.** $x^2 - 9 = 0$ s'écrit $(x - 3)(x + 3) = 0$ : les solutions sont $3$ et $-3$.

## Résoudre une inéquation

1. Regrouper les termes en $x$ d'un côté, les nombres de l'autre.
2. Diviser par le coefficient de $x$ ; **changer le sens** s'il est négatif.
3. Représenter les solutions sur une droite graduée et tester une valeur pour contrôler.

**Exemple.** $6 - 2x > 10$ donne $-2x > 4$, puis $x < -2$. Test avec $-3$ : $6 + 6 = 12 > 10$, c'est cohérent.
