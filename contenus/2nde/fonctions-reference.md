# Cours

## 1. Fonctions affines

**Définition.** Une **fonction affine** est une fonction $f$ définie sur $\mathbb{R}$ par $f(x) = mx + p$, où $m$ et $p$ sont deux réels. Le nombre $m$ est le **coefficient directeur**, $p$ est l'**ordonnée à l'origine**.

- Si $p = 0$, $f(x) = mx$ : $f$ est **linéaire** (situation de proportionnalité).
- Si $m = 0$, $f(x) = p$ : $f$ est **constante**.

**Courbe.** La courbe représentative d'une fonction affine est une **droite** d'équation $y = mx + p$. Elle coupe l'axe des ordonnées au point $(0\,;p)$. Une fonction linéaire est représentée par une droite passant par l'origine.

**Propriété.** Si $A(x_A\,;y_A)$ et $B(x_B\,;y_B)$ sont deux points de la droite avec $x_A \neq x_B$, alors $m = \dfrac{y_B - y_A}{x_B - x_A}$.

> **Exemple.** La fonction affine $f$ telle que $f(1) = 3$ et $f(4) = 9$ a pour coefficient directeur $m = \dfrac{9 - 3}{4 - 1} = 2$, puis $p = 3 - 2 \times 1 = 1$ : $f(x) = 2x + 1$.

## 2. Fonction carré

**Définition.** La **fonction carré** est la fonction définie sur $\mathbb{R}$ par $f(x) = x^2$.

**Propriétés.**

- Pour tout réel $x$, $x^2 \geq 0$, et $x^2 = 0$ seulement pour $x = 0$.
- Pour tout réel $x$, $(-x)^2 = x^2$ : deux nombres opposés ont le même carré.

**Courbe.** Sa courbe est une **parabole** de sommet l'origine $O$, symétrique par rapport à l'axe des ordonnées. Elle passe par $(-2\,;4)$, $(-1\,;1)$, $(0\,;0)$, $(1\,;1)$, $(2\,;4)$.

**Variations.** La fonction carré est décroissante sur $]-\infty\,;0]$ et croissante sur $[0\,;+\infty[$ ; son minimum est $0$, atteint en $0$.

> **Exemple.** $(-3)^2 = 9$, $0{,}5^2 = 0{,}25$, $\left(\dfrac{2}{3}\right)^2 = \dfrac{4}{9}$.

## 3. Fonction inverse

**Définition.** La **fonction inverse** est la fonction définie sur $\mathbb{R}^* = ]-\infty\,;0[\,\cup\,]0\,;+\infty[$ par $f(x) = \dfrac{1}{x}$. Le nombre $0$ n'a pas d'image : c'est une **valeur interdite**.

**Propriétés.**

- $\dfrac{1}{x}$ est du signe de $x$ ; il n'est jamais nul.
- Pour tout réel $x \neq 0$, $\dfrac{1}{-x} = -\dfrac{1}{x}$.

**Courbe.** Sa courbe est une **hyperbole** formée de deux branches, symétrique par rapport à l'origine $O$. Elle passe par $\left(\dfrac{1}{2}\,;2\right)$, $(1\,;1)$, $\left(2\,;\dfrac{1}{2}\right)$ et leurs symétriques par rapport à $O$.

**Variations.** La fonction inverse est décroissante sur $]-\infty\,;0[$ et décroissante sur $]0\,;+\infty[$ (mais pas sur $\mathbb{R}^*$ tout entier : $-1 < 1$ et $\frac{1}{-1} < \frac{1}{1}$).

> **Exemple.** L'inverse de $4$ est $0{,}25$ ; l'inverse de $-0{,}2$ est $-5$.

## 4. Fonction racine carrée

**Définition.** La **fonction racine carrée** est la fonction définie sur $[0\,;+\infty[$ par $f(x) = \sqrt{x}$, où $\sqrt{x}$ est l'unique nombre **positif** dont le carré vaut $x$.

**Propriétés.** Pour tout $x \geq 0$ : $\sqrt{x} \geq 0$ et $\left(\sqrt{x}\right)^2 = x$. Pour tout réel $x$ : $\sqrt{x^2} = |x|$ (et non $x$).

**Courbe.** Sa courbe est une **demi-parabole** partant de l'origine. Elle passe par $(0\,;0)$, $(1\,;1)$, $(4\,;2)$, $(9\,;3)$.

**Variations.** La fonction racine carrée est croissante sur $[0\,;+\infty[$.

> **Exemple.** $\sqrt{49} = 7$, $\sqrt{0{,}09} = 0{,}3$, $\sqrt{(-5)^2} = 5$.

## 5. Fonction cube

**Définition.** La **fonction cube** est la fonction définie sur $\mathbb{R}$ par $f(x) = x^3$.

**Propriétés.** $x^3$ est du signe de $x$, et $(-x)^3 = -x^3$.

**Courbe.** Sa courbe est symétrique par rapport à l'origine $O$. Elle passe par $(-2\,;-8)$, $(-1\,;-1)$, $(0\,;0)$, $(1\,;1)$, $(2\,;8)$.

**Variations.** La fonction cube est croissante sur $\mathbb{R}$.

> **Exemple.** $(-2)^3 = -8$, $0{,}1^3 = 0{,}001$, $\left(-\dfrac{1}{2}\right)^3 = -\dfrac{1}{8}$.

## 6. Comparer deux images

Pour comparer $f(a)$ et $f(b)$, on peut calculer les deux valeurs, lire la courbe, ou utiliser le **sens de variation** :

- si $f$ est croissante sur un intervalle contenant $a$ et $b$, alors $f(a)$ et $f(b)$ sont rangés **dans le même ordre** que $a$ et $b$ ;
- si $f$ est décroissante sur un tel intervalle, ils sont rangés **dans l'ordre contraire**.

> **Exemple.** $-1{,}5 < -1{,}4 \leq 0$ et la fonction carré est décroissante sur $]-\infty\,;0]$, donc $(-1{,}5)^2 > (-1{,}4)^2$.

> **Exemple.** $3{,}1 < 3{,}2$ et la fonction inverse est décroissante sur $]0\,;+\infty[$, donc $\dfrac{1}{3{,}1} > \dfrac{1}{3{,}2}$.

**Attention.** Si $a$ et $b$ ne sont pas dans un même intervalle où $f$ est monotone, on ne peut pas conclure directement : $-3 < 2$ mais $(-3)^2 > 2^2$.

## 7. Résoudre f(x) = k et f(x) < k

**Graphiquement.** On trace la droite horizontale d'équation $y = k$ : les solutions de $f(x) = k$ sont les abscisses des points d'intersection avec la courbe ; celles de $f(x) < k$ sont les abscisses des points de la courbe situés **strictement en dessous** de la droite.

**Algébriquement.**

- **Affine** ($m \neq 0$) : $mx + p = k \iff x = \dfrac{k - p}{m}$.
- **Carré** : si $k > 0$, $x^2 = k \iff x = -\sqrt{k}$ ou $x = \sqrt{k}$ ; si $k = 0$, $x = 0$ ; si $k < 0$, pas de solution. Pour $k > 0$ : $x^2 < k \iff -\sqrt{k} < x < \sqrt{k}$.
- **Inverse** : pour $k \neq 0$, $\dfrac{1}{x} = k \iff x = \dfrac{1}{k}$ ; $\dfrac{1}{x} = 0$ n'a pas de solution.
- **Racine carrée** : si $k \geq 0$, $\sqrt{x} = k \iff x = k^2$ ; si $k < 0$, pas de solution. Pour $k \geq 0$ : $\sqrt{x} < k \iff 0 \leq x < k^2$.
- **Cube** : $x^3 = k$ a une unique solution, notée $\sqrt[3]{k}$ ; $x^3 < k \iff x < \sqrt[3]{k}$.

> **Exemple.** $x^2 \geq 5$ : les points de la parabole au-dessus de la droite $y = 5$ ont pour abscisses $S = ]-\infty\,;-\sqrt{5}]\cup[\sqrt{5}\,;+\infty[$.

> **Exemple.** $\dfrac{1}{x} < 2$ : si $x < 0$, $\dfrac{1}{x} < 0 < 2$ toujours ; si $x > 0$, la fonction inverse est décroissante et $\dfrac{1}{x} < 2 = \dfrac{1}{1/2}$ pour $x > \dfrac{1}{2}$. $S = ]-\infty\,;0[\,\cup\,]\tfrac{1}{2}\,;+\infty[$.

## 8. Position relative des courbes y = x, y = x², y = x³

**Propriété.** Pour $x \geq 0$ :

- si $0 \leq x \leq 1$ : $x^3 \leq x^2 \leq x$ ;
- si $x \geq 1$ : $x \leq x^2 \leq x^3$.

Les trois courbes se coupent aux points $O(0\,;0)$ et $(1\,;1)$. Sur $[0\,;1]$, la courbe de $x \mapsto x^3$ est en dessous de la parabole, elle-même en dessous de la droite $y = x$ ; sur $[1\,;+\infty[$, c'est l'inverse.

*Démonstration.* On étudie le signe des différences.

- $x^2 - x = x(x - 1)$. Pour $x \geq 0$, $x \geq 0$ ; donc $x^2 - x$ est du signe de $x - 1$ : négatif sur $[0\,;1]$, positif sur $[1\,;+\infty[$.
- $x^3 - x^2 = x^2(x - 1)$. Comme $x^2 \geq 0$, $x^3 - x^2$ est du signe de $x - 1$ : négatif sur $[0\,;1]$, positif sur $[1\,;+\infty[$.

Sur $[0\,;1]$ on a donc $x^2 \leq x$ et $x^3 \leq x^2$ ; sur $[1\,;+\infty[$, $x^2 \geq x$ et $x^3 \geq x^2$. Les égalités ont lieu pour $x = 0$ et $x = 1$.

> **Exemple.** $0{,}7^3 = 0{,}343 < 0{,}7^2 = 0{,}49 < 0{,}7$, alors que $1{,}2 < 1{,}2^2 = 1{,}44 < 1{,}2^3 = 1{,}728$.

# Exercices

### Exercice 1 · ★☆☆☆☆ — Calculer des images

Calculer sans calculatrice :

- a) le carré de $-3$ et de $-0{,}5$ ;
- b) l'inverse de $4$ et de $-0{,}2$ ;
- c) la racine carrée de $49$ et de $0{,}09$ ;
- d) le cube de $-2$ et de $0{,}1$.

<details><summary>Corrigé</summary>

a) $(-3)^2 = 9$ et $(-0{,}5)^2 = 0{,}25$.

b) $\dfrac{1}{4} = 0{,}25$ et $\dfrac{1}{-0{,}2} = -5$.

c) $\sqrt{49} = 7$ (car $7 \geq 0$ et $7^2 = 49$) et $\sqrt{0{,}09} = 0{,}3$ (car $0{,}3^2 = 0{,}09$).

d) $(-2)^3 = -8$ et $0{,}1^3 = 0{,}001$.

</details>

### Exercice 2 · ★☆☆☆☆ — Reconnaître et déterminer une fonction affine

1. Parmi les fonctions suivantes, lesquelles sont affines ? Donner alors $m$ et $p$. $f(x) = 3 - 2x$ ; $g(x) = x^2 + 1$ ; $h(x) = \dfrac{x}{4}$ ; $k(x) = \dfrac{4}{x}$ ; $\ell(x) = 7$.
2. Déterminer la fonction affine $u$ telle que $u(-2) = 7$ et $u(3) = -3$.

<details><summary>Corrigé</summary>

1. $f$ est affine avec $m = -2$, $p = 3$. $h$ est affine (linéaire) avec $m = \dfrac{1}{4}$, $p = 0$. $\ell$ est affine (constante) avec $m = 0$, $p = 7$. $g$ (terme en $x^2$) et $k$ ($x$ au dénominateur) ne sont pas affines.
2. $m = \dfrac{-3 - 7}{3 - (-2)} = \dfrac{-10}{5} = -2$, puis $u(3) = -2 \times 3 + p = -3$ donne $p = 3$. Donc $u(x) = -2x + 3$. Vérification : $u(-2) = 4 + 3 = 7$.

</details>

### Exercice 3 · ★★☆☆☆ — Comparer sans calculer

Comparer, en justifiant à l'aide du sens de variation d'une fonction de référence :

- a) $2{,}3^2$ et $2{,}31^2$
- b) $(-1{,}5)^2$ et $(-1{,}4)^2$
- c) $\dfrac{1}{-3}$ et $\dfrac{1}{-2}$
- d) $\sqrt{7}$ et $\sqrt{7{,}1}$
- e) $(-2{,}2)^3$ et $(-2{,}1)^3$

<details><summary>Corrigé</summary>

a) $0 \leq 2{,}3 < 2{,}31$ et la fonction carré est croissante sur $[0\,;+\infty[$ : $2{,}3^2 < 2{,}31^2$.

b) $-1{,}5 < -1{,}4 \leq 0$ et la fonction carré est décroissante sur $]-\infty\,;0]$ : $(-1{,}5)^2 > (-1{,}4)^2$ (en effet $2{,}25 > 1{,}96$).

c) $-3 < -2 < 0$ et la fonction inverse est décroissante sur $]-\infty\,;0[$ : $\dfrac{1}{-3} > \dfrac{1}{-2}$ (en effet $-0{,}33... > -0{,}5$).

d) $7 < 7{,}1$ et la fonction racine carrée est croissante : $\sqrt{7} < \sqrt{7{,}1}$.

e) $-2{,}2 < -2{,}1$ et la fonction cube est croissante sur $\mathbb{R}$ : $(-2{,}2)^3 < (-2{,}1)^3$.

</details>

### Exercice 4 · ★★☆☆☆ — Équations avec la fonction carré

Résoudre dans $\mathbb{R}$ :

- a) $x^2 = 16$
- b) $x^2 = 7$
- c) $x^2 = -4$
- d) $x^2 = 0$
- e) $(x - 1)^2 = 9$

<details><summary>Corrigé</summary>

a) $16 > 0$ : $S = \{-4\,;4\}$.

b) $S = \{-\sqrt{7}\,;\sqrt{7}\}$.

c) Un carré est toujours positif : $S = \varnothing$.

d) $S = \{0\}$.

e) $x - 1 = 3$ ou $x - 1 = -3$, donc $x = 4$ ou $x = -2$ : $S = \{-2\,;4\}$.

</details>

### Exercice 5 · ★★☆☆☆ — Équations avec inverse, racine carrée et cube

Résoudre dans $\mathbb{R}$ :

- a) $\dfrac{1}{x} = 4$
- b) $\dfrac{1}{x} = -2$
- c) $\dfrac{1}{x} = 0$
- d) $\sqrt{x} = 5$
- e) $\sqrt{x} = -1$
- f) $x^3 = 27$
- g) $x^3 = -8$

<details><summary>Corrigé</summary>

a) $x = \dfrac{1}{4}$ : $S = \left\{\dfrac{1}{4}\right\}$.

b) $x = -\dfrac{1}{2}$ : $S = \left\{-\dfrac{1}{2}\right\}$.

c) Un inverse n'est jamais nul : $S = \varnothing$.

d) $5 \geq 0$, donc $x = 5^2 = 25$ : $S = \{25\}$.

e) Une racine carrée est positive : $S = \varnothing$.

f) $3^3 = 27$ et la solution est unique : $S = \{3\}$.

g) $(-2)^3 = -8$ : $S = \{-2\}$.

</details>

### Exercice 6 · ★★★☆☆ — Inéquations avec la fonction carré

Résoudre graphiquement puis algébriquement :

- a) $x^2 < 9$
- b) $x^2 \geq 5$
- c) $x^2 > -1$
- d) $x^2 \leq 0$

<details><summary>Corrigé</summary>

On trace la parabole $y = x^2$ et la droite horizontale $y = k$.

a) La parabole est sous la droite $y = 9$ entre ses points d'abscisses $-3$ et $3$ : $S = ]-3\,;3[$.

b) La parabole est au-dessus de (ou sur) la droite $y = 5$ pour $x \leq -\sqrt{5}$ ou $x \geq \sqrt{5}$ : $S = ]-\infty\,;-\sqrt{5}]\cup[\sqrt{5}\,;+\infty[$.

c) Un carré est toujours positif, donc strictement supérieur à $-1$ : $S = \mathbb{R}$.

d) Un carré est positif ; il est nul seulement en $0$ : $S = \{0\}$.

</details>

### Exercice 7 · ★★★☆☆ — Inéquations avec inverse, racine carrée et cube

Résoudre :

- a) $\dfrac{1}{x} \geq -1$
- b) $\sqrt{x} \leq 3$
- c) $x^3 > 8$
- d) $\sqrt{x} > 2$

<details><summary>Corrigé</summary>

a) Si $x > 0$, $\dfrac{1}{x} > 0 \geq -1$ : toujours vrai. Si $x < 0$, la fonction inverse est décroissante sur $]-\infty\,;0[$ et $\dfrac{1}{-1} = -1$ : $\dfrac{1}{x} \geq -1 \iff x \leq -1$. Donc $S = ]-\infty\,;-1]\cup]0\,;+\infty[$.

b) $x \geq 0$ (ensemble de définition) et, la fonction racine carrée étant croissante, $\sqrt{x} \leq 3 = \sqrt{9} \iff x \leq 9$. $S = [0\,;9]$.

c) La fonction cube est croissante sur $\mathbb{R}$ et $2^3 = 8$ : $S = ]2\,;+\infty[$.

d) $\sqrt{x} > 2 = \sqrt{4} \iff x > 4$ : $S = ]4\,;+\infty[$.

</details>

### Exercice 8 · ★★★☆☆ — Encadrements

1. On sait que $1 \leq x \leq 4$. Encadrer $\sqrt{x}$, $\dfrac{1}{x}$ et $x^2$.
2. On sait que $-2 \leq x \leq -\dfrac{1}{2}$. Encadrer $\dfrac{1}{x}$ et $x^3$.
3. On sait que $-3 \leq x \leq 2$. Encadrer $x^2$.

<details><summary>Corrigé</summary>

1. Racine carrée croissante : $1 \leq \sqrt{x} \leq 2$. Inverse décroissante sur $]0\,;+\infty[$ : $\dfrac{1}{4} \leq \dfrac{1}{x} \leq 1$. Carré croissant sur $[0\,;+\infty[$ : $1 \leq x^2 \leq 16$.
2. Inverse décroissante sur $]-\infty\,;0[$ : $\dfrac{1}{-1/2} \leq \dfrac{1}{x} \leq \dfrac{1}{-2}$, soit $-2 \leq \dfrac{1}{x} \leq -\dfrac{1}{2}$. Cube croissante : $-8 \leq x^3 \leq -\dfrac{1}{8}$.
3. Piège : la fonction carré n'est pas monotone sur $[-3\,;2]$. Sur $[-3\,;0]$, $x^2$ décroît de $9$ à $0$ ; sur $[0\,;2]$, il croît de $0$ à $4$. Donc $0 \leq x^2 \leq 9$ (et non $4 \leq x^2 \leq 9$).

</details>

### Exercice 9 · ★★★☆☆ — Droite passant par deux points

La droite $(d)$ représente une fonction affine $f$ et passe par $A(-2\,;5)$ et $B(4\,;-1)$.

1. Déterminer $f(x)$.
2. Résoudre $f(x) = 0$, puis $f(x) \geq 0$.
3. Le point $C(10\,;-7)$ appartient-il à $(d)$ ?

<details><summary>Corrigé</summary>

1. $m = \dfrac{-1 - 5}{4 - (-2)} = \dfrac{-6}{6} = -1$ ; $f(4) = -4 + p = -1$ donne $p = 3$. Donc $f(x) = -x + 3$.
2. $-x + 3 = 0 \iff x = 3$. $-x + 3 \geq 0 \iff x \leq 3$ : $S = ]-\infty\,;3]$ (la droite descend et coupe l'axe des abscisses en $3$).
3. $f(10) = -10 + 3 = -7$ : oui, $C \in (d)$.

</details>

### Exercice 10 · ★★★★☆ — Comparer x, √x et 1/x

1. Pour $x > 0$, factoriser $\dfrac{1}{x} - x$ sous la forme $\dfrac{(1 - x)(1 + x)}{x}$. En déduire la position relative de l'hyperbole $y = \dfrac{1}{x}$ et de la droite $y = x$ sur $]0\,;+\infty[$.
2. Pour $x \geq 0$, vérifier que $\sqrt{x} - x = \sqrt{x}\left(1 - \sqrt{x}\right)$. En déduire la position relative des courbes de $x \mapsto \sqrt{x}$ et $x \mapsto x$.
3. Ranger $0{,}25$, $\sqrt{0{,}25}$ et $\dfrac{1}{0{,}25}$ dans l'ordre croissant.

<details><summary>Corrigé</summary>

1. $\dfrac{1}{x} - x = \dfrac{1 - x^2}{x} = \dfrac{(1 - x)(1 + x)}{x}$. Pour $x > 0$, $1 + x > 0$ et $x > 0$, donc le signe est celui de $1 - x$ : positif sur $]0\,;1]$, négatif sur $[1\,;+\infty[$. L'hyperbole est au-dessus de la droite sur $]0\,;1[$, en dessous sur $]1\,;+\infty[$ ; elles se coupent en $(1\,;1)$.
2. $\sqrt{x}\left(1 - \sqrt{x}\right) = \sqrt{x} - \left(\sqrt{x}\right)^2 = \sqrt{x} - x$. Comme $\sqrt{x} \geq 0$, le signe est celui de $1 - \sqrt{x}$, positif si $\sqrt{x} \leq 1$, c'est-à-dire $x \leq 1$. Donc $\sqrt{x} \geq x$ sur $[0\,;1]$ et $\sqrt{x} \leq x$ sur $[1\,;+\infty[$.
3. $0{,}25 \in ]0\,;1[$ : d'après 1 et 2, $0{,}25 < \sqrt{0{,}25} = 0{,}5$ et $0{,}25 < \dfrac{1}{0{,}25} = 4$. Ordre : $0{,}25 < 0{,}5 < 4$.

</details>

### Exercice 11 · ★★★★☆ — Position relative de y = x, y = x², y = x³

1. Démontrer que pour tout $x \geq 0$, $x^2 - x$ et $x^3 - x^2$ sont du signe de $x - 1$.
2. En déduire, sans calculatrice, l'ordre des nombres $0{,}9$ ; $0{,}9^2$ ; $0{,}9^3$, puis celui de $1{,}1$ ; $1{,}1^2$ ; $1{,}1^3$.
3. Pour $x \leq 0$, comparer $x^2$ et $x^3$.

<details><summary>Corrigé</summary>

1. $x^2 - x = x(x - 1)$ avec $x \geq 0$ ; $x^3 - x^2 = x^2(x - 1)$ avec $x^2 \geq 0$. Dans les deux cas, le premier facteur est positif, donc le produit a le signe de $x - 1$.
2. $0{,}9 \in [0\,;1]$ : $0{,}9^3 \leq 0{,}9^2 \leq 0{,}9$, soit $0{,}729 < 0{,}81 < 0{,}9$. $1{,}1 \geq 1$ : $1{,}1 < 1{,}1^2 < 1{,}1^3$, soit $1{,}1 < 1{,}21 < 1{,}331$.
3. Si $x \leq 0$, $x^3$ est du signe de $x$, donc $x^3 \leq 0$, tandis que $x^2 \geq 0$. Donc $x^3 \leq x^2$ (égalité seulement pour $x = 0$).

</details>

### Exercice 12 · ★★★★★ — Cube, droite et inverse

1. Vérifier que $x^3 - x = x(x - 1)(x + 1)$.
2. À l'aide d'un tableau de signes, résoudre $x^3 \leq x$ dans $\mathbb{R}$.
3. Interpréter graphiquement le résultat avec la courbe de la fonction cube et la droite $y = x$.
4. En déduire les réels $x > 0$ tels que $x^2 \leq \dfrac{1}{x}$.

<details><summary>Corrigé</summary>

1. $x(x - 1)(x + 1) = x(x^2 - 1) = x^3 - x$.
2. Les facteurs $x + 1$, $x$, $x - 1$ s'annulent en $-1$, $0$, $1$.

| $x$ | $-\infty$ | | $-1$ | | $0$ | | $1$ | | $+\infty$ |
|---|---|---|---|---|---|---|---|---|---|
| $x + 1$ | | $-$ | $0$ | $+$ | | $+$ | | $+$ | |
| $x$ | | $-$ | | $-$ | $0$ | $+$ | | $+$ | |
| $x - 1$ | | $-$ | | $-$ | | $-$ | $0$ | $+$ | |
| $x^3 - x$ | | $-$ | $0$ | $+$ | $0$ | $-$ | $0$ | $+$ | |

$x^3 \leq x \iff x^3 - x \leq 0$ : $S = ]-\infty\,;-1]\cup[0\,;1]$.

3. La courbe de la fonction cube est en dessous de (ou sur) la droite $y = x$ sur $]-\infty\,;-1]$ et sur $[0\,;1]$ ; elles se coupent aux points $(-1\,;-1)$, $(0\,;0)$, $(1\,;1)$.
4. Pour $x > 0$, en multipliant par $x > 0$ : $x^2 \leq \dfrac{1}{x} \iff x^3 \leq 1 \iff x \leq 1$ (fonction cube croissante, $1^3 = 1$). Donc $x \in ]0\,;1]$.

</details>

# Automatismes

Répondre de tête, puis vérifier.

1. Image de $-4$ par la fonction carré ? <details><summary>Réponse</summary>$16$</details>
2. Image de $0{,}5$ par la fonction inverse ? <details><summary>Réponse</summary>$2$</details>
3. $\sqrt{0{,}25}$ ? <details><summary>Réponse</summary>$0{,}5$</details>
4. $(-3)^3$ ? <details><summary>Réponse</summary>$-27$</details>
5. Antécédents de $9$ par la fonction carré ? <details><summary>Réponse</summary>$-3$ et $3$</details>
6. Antécédent de $-0{,}25$ par la fonction inverse ? <details><summary>Réponse</summary>$-4$</details>
7. Ensemble de définition de la fonction racine carrée ? <details><summary>Réponse</summary>$[0\,;+\infty[$</details>
8. Ensemble de définition de la fonction inverse ? <details><summary>Réponse</summary>$]-\infty\,;0[\,\cup\,]0\,;+\infty[$</details>
9. Comparer $0{,}3^2$ et $0{,}3$ ? <details><summary>Réponse</summary>$0{,}3^2 = 0{,}09 < 0{,}3$ (car $0{,}3 \in [0\,;1]$)</details>
10. Solutions de $x^2 < 4$ ? <details><summary>Réponse</summary>$]-2\,;2[$</details>
11. Solution de $\sqrt{x} = 4$ ? <details><summary>Réponse</summary>$16$</details>
12. Coefficient directeur et ordonnée à l'origine de $f(x) = 3 - 2x$ ? <details><summary>Réponse</summary>$m = -2$, $p = 3$</details>
13. Solution de $x^3 = 1000$ ? <details><summary>Réponse</summary>$10$</details>
14. Le point $(2\,;8)$ est-il sur la courbe de la fonction cube ? <details><summary>Réponse</summary>Oui, car $2^3 = 8$</details>
15. Signe de $\dfrac{1}{x}$ pour $x < 0$ ? <details><summary>Réponse</summary>Strictement négatif</details>
16. Comparer $\dfrac{1}{5}$ et $\dfrac{1}{6}$ ? <details><summary>Réponse</summary>$\dfrac{1}{5} > \dfrac{1}{6}$ (inverse décroissante sur $]0\,;+\infty[$)</details>

# Fiches méthodes

## Comparer deux images par une fonction de référence

1. Repérer la fonction de référence $f$ en jeu et les deux nombres $a$ et $b$.
2. Vérifier que $a$ et $b$ sont dans un même intervalle où $f$ est monotone (attention au signe pour carré et inverse).
3. Si $f$ est croissante sur cet intervalle, l'ordre est conservé ; si elle est décroissante, il est inversé.
4. Sinon, calculer les images ou raisonner autrement (signe, valeurs).

> **Exemple.** $-0{,}7 < -0{,}6 < 0$ et la fonction inverse est décroissante sur $]-\infty\,;0[$, donc $\dfrac{1}{-0{,}7} > \dfrac{1}{-0{,}6}$.

## Résoudre x² = k ou x² < k

1. Si $k < 0$ : $x^2 = k$ n'a pas de solution, $x^2 < k$ non plus, $x^2 > k$ est vraie pour tout $x$.
2. Si $k = 0$ : $x^2 = 0 \iff x = 0$.
3. Si $k > 0$ : $x^2 = k \iff x = \pm\sqrt{k}$ ; $x^2 < k \iff x \in ]-\sqrt{k}\,;\sqrt{k}[$ ; $x^2 > k$ à l'extérieur.
4. Contrôler sur la parabole avec la droite $y = k$.

> **Exemple.** $x^2 \leq 3$ : $S = [-\sqrt{3}\,;\sqrt{3}]$.

## Résoudre une équation ou inéquation avec inverse, racine carrée ou cube

1. Repérer l'ensemble de définition ($x \neq 0$ pour l'inverse, $x \geq 0$ pour la racine carrée).
2. Pour l'inverse, séparer les cas $x < 0$ et $x > 0$ (signe de $\frac{1}{x}$).
3. Utiliser la monotonie : écrire $k$ comme une image ($k = \sqrt{k^2}$, $k = \frac{1}{1/k}$, $k = (\sqrt[3]{k})^3$) puis comparer les antécédents.
4. Écrire l'ensemble des solutions en vérifiant les bornes et les valeurs interdites.

> **Exemple.** $\sqrt{x} < 1{,}5$ : $x \geq 0$ et $x < 1{,}5^2 = 2{,}25$, donc $S = [0\,;2{,}25[$.

## Étudier la position relative de deux courbes

1. Former la différence $f(x) - g(x)$.
2. La factoriser.
3. Étudier son signe (facteurs de signe connu, tableau de signes).
4. Conclure : $\mathcal{C}_f$ est au-dessus de $\mathcal{C}_g$ là où $f(x) - g(x) > 0$ ; les points communs correspondent à $f(x) - g(x) = 0$.

> **Exemple.** $x^2 - x = x(x - 1)$ : la parabole est sous la droite $y = x$ sur $]0\,;1[$ et au-dessus ailleurs.
