# Cours

## 1. Puissances entières relatives

**Définition.** Pour $a$ réel et $n$ entier naturel non nul, $a^n = a \times a \times \dots \times a$ ($n$ facteurs). Pour $a \neq 0$ : $a^0 = 1$ et $a^{-n} = \dfrac{1}{a^n}$.

**Règles de calcul.** Pour $a$, $b$ non nuls et $m$, $n$ entiers relatifs :
$$a^m \times a^n = a^{m+n} \qquad \frac{a^m}{a^n} = a^{m-n} \qquad (a^m)^n = a^{mn} \qquad (ab)^n = a^n b^n \qquad \left(\frac{a}{b}\right)^n = \frac{a^n}{b^n}.$$

**Écriture scientifique.** Tout décimal non nul s'écrit $a \times 10^n$ avec $1 \leq |a| < 10$ et $n$ entier relatif.

> **Exemple.** $\dfrac{2^5 \times 2^{-3}}{2^4} = 2^{5 - 3 - 4} = 2^{-2} = \dfrac{1}{4}$ ; $0{,}00042 \times 5 \times 10^6 = 4{,}2 \times 10^{-4} \times 5 \times 10^6 = 21 \times 10^2 = 2{,}1 \times 10^3$.

## 2. Racines carrées

**Définition.** Pour $a \geq 0$, $\sqrt{a}$ est l'unique réel **positif** dont le carré vaut $a$. Ainsi $(\sqrt{a})^2 = a$.

**Propriété.** Pour tout réel $a$, $\sqrt{a^2} = |a|$.

> **Exemple.** $\sqrt{(-3)^2} = \sqrt{9} = 3 = |-3|$, et non $-3$.

**Propriété.** Quels que soient les réels positifs $a$ et $b$, $\sqrt{ab} = \sqrt{a}\sqrt{b}$ ; si de plus $b > 0$, $\sqrt{\dfrac{a}{b}} = \dfrac{\sqrt{a}}{\sqrt{b}}$.

*Démonstration.* Le nombre $\sqrt{a}\sqrt{b}$ est positif (produit de deux positifs) et $(\sqrt{a}\sqrt{b})^2 = (\sqrt{a})^2(\sqrt{b})^2 = ab$. C'est donc le réel positif dont le carré vaut $ab$ : $\sqrt{a}\sqrt{b} = \sqrt{ab}$.

**Propriété.** Si $a$ et $b$ sont des réels strictement positifs, $\sqrt{a + b} < \sqrt{a} + \sqrt{b}$.

*Démonstration.* Les deux membres sont positifs. On compare leurs carrés : $(\sqrt{a + b})^2 = a + b$ et $(\sqrt{a} + \sqrt{b})^2 = a + 2\sqrt{a}\sqrt{b} + b$. Comme $2\sqrt{a}\sqrt{b} > 0$, on a $(\sqrt{a + b})^2 < (\sqrt{a} + \sqrt{b})^2$. Or pour $x$, $y$ positifs, $y^2 - x^2 = (y - x)(y + x)$ avec $y + x > 0$, donc $x^2 < y^2$ entraîne $x < y$. D'où $\sqrt{a + b} < \sqrt{a} + \sqrt{b}$.

> **Exemple.** $\sqrt{9 + 16} = 5$ alors que $\sqrt{9} + \sqrt{16} = 7$. **Attention** : $\sqrt{a + b} \neq \sqrt{a} + \sqrt{b}$ en général.

> **Exemple.** $\sqrt{50} = \sqrt{25 \times 2} = 5\sqrt{2}$ ; $\dfrac{6}{\sqrt{3}} = \dfrac{6\sqrt{3}}{3} = 2\sqrt{3}$.

## 3. Identités remarquables

**Propriété.** Pour tous réels $a$ et $b$ :
$$(a + b)^2 = a^2 + 2ab + b^2 \qquad (a - b)^2 = a^2 - 2ab + b^2 \qquad (a - b)(a + b) = a^2 - b^2.$$

*Démonstration.* Par double distributivité : $(a + b)^2 = a^2 + ab + ba + b^2 = a^2 + 2ab + b^2$ ; de même pour les deux autres.

**Illustration géométrique.** Pour $a$, $b$ positifs, un carré de côté $a + b$ se découpe en un carré de côté $a$ (aire $a^2$), un carré de côté $b$ (aire $b^2$) et deux rectangles de dimensions $a$ et $b$ (aire $ab$ chacun). Son aire vaut donc $(a + b)^2 = a^2 + 2ab + b^2$.

Ces identités s'utilisent **dans les deux sens** : de gauche à droite pour **développer**, de droite à gauche pour **factoriser**.

> **Exemple.** Développer : $(3x - 2)^2 = 9x^2 - 12x + 4$. Factoriser : $x^2 - 10x + 25 = (x - 5)^2$ et $9x^2 - 4 = (3x - 2)(3x + 2)$.

> **Exemple (calcul mental).** $99^2 = (100 - 1)^2 = 10\,000 - 200 + 1 = 9\,801$ ; $51 \times 49 = (50 + 1)(50 - 1) = 2\,500 - 1 = 2\,499$.

**Choisir la forme adaptée.** La forme **développée réduite** sert à calculer une image en $0$, comparer des coefficients ; la forme **factorisée** sert à résoudre une équation $= 0$ ou étudier un signe.

## 4. Expressions fractionnaires

Pour additionner des quotients, on les réduit au **même dénominateur** ; on précise les **valeurs interdites** (qui annulent un dénominateur).

> **Exemple.** Pour $x \neq 0$ et $x \neq -1$ : $\dfrac{1}{x} + \dfrac{2}{x + 1} = \dfrac{x + 1}{x(x + 1)} + \dfrac{2x}{x(x + 1)} = \dfrac{3x + 1}{x(x + 1)}$.

**Exprimer une variable en fonction des autres.** On isole la variable en effectuant les mêmes opérations sur les deux membres.

> **Exemple.** $U = RI \iff I = \dfrac{U}{R}$ ($R \neq 0$) ; $V = \pi r^2 h \iff h = \dfrac{V}{\pi r^2}$ ; $S = \pi r^2 \iff r = \sqrt{\dfrac{S}{\pi}}$ (car $r > 0$) ; $2x + 5y = 10 \iff y = -\dfrac{2}{5}x + 2$.

## 5. Inégalités

**Propriétés.** Pour tous réels $a$, $b$, $c$, $d$ :

- si $a \leq b$, alors $a + c \leq b + c$ ;
- si $a \leq b$ et $c \leq d$, alors $a + c \leq b + d$ (**somme d'inégalités**) ;
- si $a \leq b$ et $k > 0$, alors $ka \leq kb$ (l'ordre est **conservé**) ;
- si $a \leq b$ et $k < 0$, alors $ka \geq kb$ (l'ordre est **inversé**).

Ces règles traduisent le sens de variation des fonctions affines $x \mapsto kx + c$ : croissante si $k > 0$, décroissante si $k < 0$.

> **Exemple.** Si $2 \leq x \leq 5$, alors $-10 \leq -2x \leq -4$ et $-9 \leq 1 - 2x \leq -3$.

**Comparer deux nombres.** Pour comparer $A$ et $B$, on étudie le **signe de $A - B$** ; si $A$ et $B$ sont strictement positifs, on peut aussi comparer **le quotient $\dfrac{A}{B}$ à $1$**.

> **Exemple.** Pour tout réel $x$, $x^2 + 1 - 2x = (x - 1)^2 \geq 0$, donc $x^2 + 1 \geq 2x$.

## 6. Équations et inéquations

**Définition.** **Résoudre** une équation (ou une inéquation) d'inconnue $x$, c'est déterminer l'**ensemble $S$ de ses solutions**, c'est-à-dire de tous les réels qui la vérifient.

**Équation du premier degré.** $ax + b = 0$ avec $a \neq 0$ a pour unique solution $-\dfrac{b}{a}$.

**Équation produit nul.** Un produit est nul si et seulement si l'un de ses facteurs est nul : $A \times B = 0 \iff A = 0$ ou $B = 0$.

> **Exemple.** $x^2 = 9x \iff x^2 - 9x = 0 \iff x(x - 9) = 0 \iff x = 0$ ou $x = 9$ : $S = \{0\,;9\}$.

**Inéquation du premier degré.** On isole $x$ avec les règles du paragraphe 5, en **changeant le sens** de l'inégalité quand on multiplie ou divise par un nombre négatif. L'ensemble des solutions est un intervalle.

> **Exemple.** $-3x + 4 \geq 10 \iff -3x \geq 6 \iff x \leq -2$ : $S = ]-\infty\,;-2]$.

## 7. Algorithme : première puissance dépassant un seuil

Pour $q > 1$, la suite des puissances $q^n$ finit par dépasser tout seuil $M$ ; pour $0 < q < 1$, elle finit par passer sous tout seuil $m > 0$.

```python
def premiere_puissance_au_dessus(q, M):
    """Plus petit n tel que q**n > M (q > 1)"""
    n = 0
    p = 1
    while p <= M:
        p = p * q
        n = n + 1
    return n

def premiere_puissance_en_dessous(q, m):
    """Plus petit n tel que q**n < m (0 < q < 1, m > 0)"""
    n = 0
    p = 1
    while p >= m:
        p = p * q
        n = n + 1
    return n

print(premiere_puissance_au_dessus(1.05, 2))    # 15
print(premiere_puissance_en_dessous(0.9, 0.5))  # 7
```

> **Exemple.** Un capital placé à $5\,\%$ par an est multiplié par $1{,}05$ chaque année : il double pour la première fois au bout de $15$ ans ($1{,}05^{14} \approx 1{,}98$ et $1{,}05^{15} \approx 2{,}08$).

# Exercices

### Exercice 1 · ★☆☆☆☆ — Puissances

Écrire sous la forme d'un entier, d'une fraction ou d'une puissance de $10$.

- a) $2^5 \times 2^{-3}$
- b) $\dfrac{(3^2)^3}{3^4}$
- c) $\dfrac{10^{-2} \times 10^5}{10^4}$
- d) $(-2)^3 \times (-2)^{-1}$
- e) $5^{-2}$

Puis donner l'écriture scientifique de $0{,}00042 \times 5 \times 10^6$.

<details><summary>Corrigé</summary>

a) $2^{5 - 3} = 2^2 = 4$.

b) $\dfrac{3^6}{3^4} = 3^2 = 9$.

c) $10^{-2 + 5 - 4} = 10^{-1}$.

d) $(-2)^{3 - 1} = (-2)^2 = 4$.

e) $\dfrac{1}{5^2} = \dfrac{1}{25}$.

$0{,}00042 \times 5 \times 10^6 = 4{,}2 \times 5 \times 10^{-4} \times 10^6 = 21 \times 10^2 = 2{,}1 \times 10^3$.

</details>

### Exercice 2 · ★☆☆☆☆ — Développer

Développer et réduire.

- a) $(x + 5)^2$
- b) $(3x - 2)^2$
- c) $(2x - 7)(2x + 7)$
- d) $(x - 1)(x + 4) - (x + 2)^2$

<details><summary>Corrigé</summary>

a) $x^2 + 10x + 25$.

b) $9x^2 - 12x + 4$.

c) $(2x)^2 - 7^2 = 4x^2 - 49$.

d) $(x^2 + 3x - 4) - (x^2 + 4x + 4) = -x - 8$.

</details>

### Exercice 3 · ★★☆☆☆ — Factoriser

Factoriser.

- a) $x^2 - 10x + 25$
- b) $9x^2 - 4$
- c) $4x^2 + 12x + 9$
- d) $(x + 1)^2 - 16$
- e) $(2x + 1)(x - 3) - (2x + 1)(5x + 2)$

<details><summary>Corrigé</summary>

a) $(x - 5)^2$.

b) $(3x)^2 - 2^2 = (3x - 2)(3x + 2)$.

c) $(2x)^2 + 2 \times 2x \times 3 + 3^2 = (2x + 3)^2$.

d) $(x + 1)^2 - 4^2 = (x + 1 - 4)(x + 1 + 4) = (x - 3)(x + 5)$.

e) Facteur commun $2x + 1$ : $(2x + 1)\left[(x - 3) - (5x + 2)\right] = (2x + 1)(-4x - 5)$.

</details>

### Exercice 4 · ★★☆☆☆ — Racines carrées

Simplifier.

- a) $\sqrt{50}$
- b) $\sqrt{12} + \sqrt{27}$
- c) $\sqrt{18} \times \sqrt{8}$
- d) $(\sqrt{5} - 1)(\sqrt{5} + 1)$
- e) $(2 + \sqrt{3})^2$
- f) $\dfrac{6}{\sqrt{3}}$
- g) $\sqrt{(-4)^2}$

<details><summary>Corrigé</summary>

a) $\sqrt{25 \times 2} = 5\sqrt{2}$.

b) $2\sqrt{3} + 3\sqrt{3} = 5\sqrt{3}$.

c) $\sqrt{144} = 12$.

d) $(\sqrt{5})^2 - 1^2 = 5 - 1 = 4$.

e) $4 + 4\sqrt{3} + 3 = 7 + 4\sqrt{3}$.

f) $\dfrac{6\sqrt{3}}{\sqrt{3} \times \sqrt{3}} = \dfrac{6\sqrt{3}}{3} = 2\sqrt{3}$.

g) $|-4| = 4$.

</details>

### Exercice 5 · ★★☆☆☆ — Formules

Exprimer la variable demandée en fonction des autres (toutes les grandeurs sont strictement positives, sauf $x$ et $y$).

- a) $U = RI$ : exprimer $I$.
- b) $d = vt$ : exprimer $t$.
- c) $S = \pi r^2$ : exprimer $r$.
- d) $V = abc$ : exprimer $c$.
- e) $V = \pi r^2 h$ : exprimer $h$, puis $r$.
- f) $3x + 2y = 12$ : exprimer $y$ en fonction de $x$.

<details><summary>Corrigé</summary>

a) $I = \dfrac{U}{R}$.

b) $t = \dfrac{d}{v}$.

c) $r^2 = \dfrac{S}{\pi}$ et $r > 0$ donc $r = \sqrt{\dfrac{S}{\pi}}$.

d) $c = \dfrac{V}{ab}$.

e) $h = \dfrac{V}{\pi r^2}$ ; $r^2 = \dfrac{V}{\pi h}$ donc $r = \sqrt{\dfrac{V}{\pi h}}$.

f) $2y = 12 - 3x$, donc $y = 6 - \dfrac{3}{2}x = -1{,}5x + 6$.

</details>

### Exercice 6 · ★★★☆☆ — Expressions fractionnaires

Écrire sous forme d'un seul quotient, en précisant les valeurs interdites.

- a) $A = \dfrac{1}{x} + \dfrac{2}{x + 1}$
- b) $B = 3 - \dfrac{2}{x - 1}$
- c) $C = \dfrac{1}{x - 2} - \dfrac{1}{x + 2}$

<details><summary>Corrigé</summary>

a) $x \neq 0$ et $x \neq -1$ : $A = \dfrac{(x + 1) + 2x}{x(x + 1)} = \dfrac{3x + 1}{x(x + 1)}$.

b) $x \neq 1$ : $B = \dfrac{3(x - 1) - 2}{x - 1} = \dfrac{3x - 5}{x - 1}$.

c) $x \neq 2$ et $x \neq -2$ : $C = \dfrac{(x + 2) - (x - 2)}{(x - 2)(x + 2)} = \dfrac{4}{x^2 - 4}$.

</details>

### Exercice 7 · ★★★☆☆ — Équations

Résoudre dans $\mathbb{R}$.

- a) $3x - 7 = 5x + 1$
- b) $\dfrac{x + 3}{2} - \dfrac{2x - 1}{3} = 1$
- c) $(2x - 1)(x + 4) = 0$
- d) $x^2 = 9x$
- e) $(x - 2)^2 = 25$

<details><summary>Corrigé</summary>

a) $3x - 5x = 1 + 7 \iff -2x = 8 \iff x = -4$. $S = \{-4\}$.

b) On multiplie par $6$ : $3(x + 3) - 2(2x - 1) = 6 \iff 3x + 9 - 4x + 2 = 6 \iff -x = -5 \iff x = 5$. $S = \{5\}$.

c) Produit nul : $2x - 1 = 0$ ou $x + 4 = 0$. $S = \left\{-4\,;\dfrac{1}{2}\right\}$.

d) $x(x - 9) = 0$. $S = \{0\,;9\}$.

e) $(x - 2)^2 - 5^2 = 0 \iff (x - 7)(x + 3) = 0$. $S = \{-3\,;7\}$.

</details>

### Exercice 8 · ★★★☆☆ — Inéquations

Résoudre et donner l'ensemble des solutions sous forme d'intervalle.

- a) $2x - 5 < 7$
- b) $-3x + 4 \geq 10$
- c) $\dfrac{x}{2} - 1 > \dfrac{2x + 1}{3}$
- d) $5(x - 1) \leq 2x + 7$

<details><summary>Corrigé</summary>

a) $2x < 12 \iff x < 6$. $S = ]-\infty\,;6[$.

b) $-3x \geq 6 \iff x \leq -2$ (division par $-3 < 0$ : on change le sens). $S = ]-\infty\,;-2]$.

c) On multiplie par $6 > 0$ : $3x - 6 > 4x + 2 \iff -x > 8 \iff x < -8$. $S = ]-\infty\,;-8[$.

d) $5x - 5 \leq 2x + 7 \iff 3x \leq 12 \iff x \leq 4$. $S = ]-\infty\,;4]$.

</details>

### Exercice 9 · ★★★☆☆ — Encadrements

On sait que $2 \leq x \leq 5$ et $-1 \leq y \leq 3$. Encadrer $x + y$, $-2x$, $3x - 1$ et $x - y$.

<details><summary>Corrigé</summary>

- Somme d'inégalités : $2 + (-1) \leq x + y \leq 5 + 3$, soit $1 \leq x + y \leq 8$.
- On multiplie par $-2 < 0$ : $-10 \leq -2x \leq -4$.
- $6 \leq 3x \leq 15$ puis $5 \leq 3x - 1 \leq 14$.
- $-3 \leq -y \leq 1$ (multiplication par $-1$), puis $2 - 3 \leq x - y \leq 5 + 1$, soit $-1 \leq x - y \leq 6$.

</details>

### Exercice 10 · ★★★★☆ — Choisir la bonne forme

Soit $f(x) = (x - 3)^2 - 16$ pour tout réel $x$.

1. Développer et réduire $f(x)$, puis factoriser $f(x)$.
2. En choisissant la forme la plus adaptée, résoudre : a) $f(x) = 0$ ; b) $f(x) = -7$ ; c) $f(x) = -16$.
3. Calculer $f(3 + \sqrt{2})$ et $f(0)$.

<details><summary>Corrigé</summary>

1. $f(x) = x^2 - 6x + 9 - 16 = x^2 - 6x - 7$. Avec $a^2 - b^2$ : $f(x) = (x - 3 - 4)(x - 3 + 4) = (x - 7)(x + 1)$.
2. a) Forme factorisée : $(x - 7)(x + 1) = 0$, $S = \{-1\,;7\}$.
   b) Forme développée : $x^2 - 6x - 7 = -7 \iff x(x - 6) = 0$, $S = \{0\,;6\}$.
   c) Forme initiale : $(x - 3)^2 = 0$, $S = \{3\}$.
3. Forme initiale : $f(3 + \sqrt{2}) = (\sqrt{2})^2 - 16 = -14$. Forme développée : $f(0) = -7$.

</details>

### Exercice 11 · ★★★★☆ — Abonnement

Une piscine propose deux tarifs : tarif A, $8$ euros la séance ; tarif B, un abonnement annuel de $30$ euros puis $5$ euros la séance.

1. Exprimer le coût annuel $A(n)$ et $B(n)$ pour $n$ séances.
2. Modéliser par une inéquation, puis déterminer à partir de combien de séances le tarif B est strictement plus avantageux.

<details><summary>Corrigé</summary>

1. $A(n) = 8n$ et $B(n) = 30 + 5n$.
2. On résout $30 + 5n < 8n \iff 30 < 3n \iff n > 10$. Le tarif B est strictement plus avantageux à partir de $11$ séances. Contrôle : pour $n = 10$, les deux coûtent $80$ euros ; pour $n = 11$, $A = 88$ et $B = 85$.

</details>

### Exercice 12 · ★★★★☆ — Comparer

1. Comparer $\sqrt{3} + \sqrt{5}$ et $\sqrt{2} + \sqrt{6}$ en comparant leurs carrés.
2. Comparer $2^{30}$ et $3^{20}$ à l'aide d'un quotient.
3. Pour $x$ réel, comparer $(x + 1)^2$ et $x^2 + 1$ selon les valeurs de $x$.

<details><summary>Corrigé</summary>

1. $(\sqrt{3} + \sqrt{5})^2 = 8 + 2\sqrt{15}$ et $(\sqrt{2} + \sqrt{6})^2 = 8 + 2\sqrt{12}$. Comme $15 > 12$, $\sqrt{15} > \sqrt{12}$. Les deux nombres étant positifs, $\sqrt{3} + \sqrt{5} > \sqrt{2} + \sqrt{6}$.
2. $2^{30} = (2^3)^{10} = 8^{10}$ et $3^{20} = (3^2)^{10} = 9^{10}$. Le quotient $\dfrac{2^{30}}{3^{20}} = \left(\dfrac{8}{9}\right)^{10} < 1$ (produit de nombres positifs inférieurs à $1$), et les deux nombres sont positifs, donc $2^{30} < 3^{20}$.
3. $(x + 1)^2 - (x^2 + 1) = 2x$. Si $x > 0$, $(x + 1)^2 > x^2 + 1$ ; si $x = 0$, égalité ; si $x < 0$, $(x + 1)^2 < x^2 + 1$.

</details>

### Exercice 13 · ★★★★★ — Moyennes arithmétique et géométrique

Soient $a$ et $b$ deux réels strictement positifs.

1. Montrer que $\dfrac{a + b}{2} - \sqrt{ab} = \dfrac{(\sqrt{a} - \sqrt{b})^2}{2}$.
2. En déduire que $\sqrt{ab} \leq \dfrac{a + b}{2}$, avec égalité si et seulement si $a = b$.
3. Application : montrer que pour tout $x > 0$, $x + \dfrac{1}{x} \geq 2$.
4. Application : parmi les rectangles de périmètre $40$ cm, lequel a la plus grande aire ?

<details><summary>Corrigé</summary>

1. $(\sqrt{a} - \sqrt{b})^2 = a - 2\sqrt{a}\sqrt{b} + b = a + b - 2\sqrt{ab}$. En divisant par $2$ : $\dfrac{a + b}{2} - \sqrt{ab}$.
2. Un carré est positif, donc la différence est positive : $\sqrt{ab} \leq \dfrac{a + b}{2}$. Il y a égalité si et seulement si $\sqrt{a} - \sqrt{b} = 0$, soit $\sqrt{a} = \sqrt{b}$, soit $a = b$ (en élevant au carré).
3. Avec $a = x$ et $b = \dfrac{1}{x}$ : $\sqrt{x \times \dfrac{1}{x}} = 1 \leq \dfrac{x + \frac{1}{x}}{2}$, donc $x + \dfrac{1}{x} \geq 2$.
4. Si les côtés sont $a$ et $b$, alors $2(a + b) = 40$, donc $a + b = 20$. L'aire vaut $ab = (\sqrt{ab})^2 \leq \left(\dfrac{a + b}{2}\right)^2 = 100$, avec égalité si et seulement si $a = b = 10$. Le carré de côté $10$ cm a la plus grande aire : $100$ cm².

</details>

# Automatismes

Répondre de tête, puis vérifier.

1. $2^{-3}$ <details><summary>Réponse</summary>$\dfrac{1}{8} = 0{,}125$</details>
2. $10^3 \times 10^{-5}$ <details><summary>Réponse</summary>$10^{-2}$</details>
3. Développer $(x + 3)^2$ <details><summary>Réponse</summary>$x^2 + 6x + 9$</details>
4. Développer $(2x - 1)^2$ <details><summary>Réponse</summary>$4x^2 - 4x + 1$</details>
5. Factoriser $x^2 - 25$ <details><summary>Réponse</summary>$(x - 5)(x + 5)$</details>
6. Simplifier $\sqrt{72}$ <details><summary>Réponse</summary>$6\sqrt{2}$</details>
7. $\sqrt{(-3)^2}$ <details><summary>Réponse</summary>$3$</details>
8. $\sqrt{9} + \sqrt{16}$ et $\sqrt{9 + 16}$ <details><summary>Réponse</summary>$7$ et $5$ : ils sont différents.</details>
9. $d = vt$ : exprimer $v$ <details><summary>Réponse</summary>$v = \dfrac{d}{t}$</details>
10. $\dfrac{1}{x} + \dfrac{1}{3}$ en un seul quotient <details><summary>Réponse</summary>$\dfrac{x + 3}{3x}$ ($x \neq 0$)</details>
11. Résoudre $-2x > 6$ <details><summary>Réponse</summary>$x < -3$, $S = ]-\infty\,;-3[$</details>
12. Solutions de $(x - 1)(x + 5) = 0$ <details><summary>Réponse</summary>$1$ et $-5$</details>
13. $99^2$ avec une identité <details><summary>Réponse</summary>$(100 - 1)^2 = 9\,801$</details>
14. $51 \times 49$ <details><summary>Réponse</summary>$50^2 - 1 = 2\,499$</details>
15. Si $3 \leq x \leq 4$, encadrer $-x$ <details><summary>Réponse</summary>$-4 \leq -x \leq -3$</details>
16. Écriture scientifique de $0{,}00305$ <details><summary>Réponse</summary>$3{,}05 \times 10^{-3}$</details>

# Fiches méthodes

## Développer ou factoriser avec les identités

1. Repérer la structure : somme ou différence au carré, produit $(a - b)(a + b)$, ou trois termes dont deux carrés.
2. Identifier précisément $a$ et $b$ (par exemple $9x^2 = (3x)^2$).
3. Pour factoriser $a^2 + 2ab + b^2$, vérifier le double produit $2ab$ ; pour $a^2 - b^2$, écrire $(a - b)(a + b)$.
4. Contrôler en redéveloppant.

**Exemple.** $25x^2 - 30x + 9 = (5x)^2 - 2 \times 5x \times 3 + 3^2 = (5x - 3)^2$.

## Simplifier une racine carrée

1. Décomposer le nombre sous la racine en produit faisant apparaître le plus grand carré parfait possible.
2. Utiliser $\sqrt{a^2 b} = a\sqrt{b}$ pour $a \geq 0$.
3. Regrouper les termes en $\sqrt{b}$ ; supprimer une racine au dénominateur en multipliant par $\sqrt{b}$ en haut et en bas.

**Exemple.** $\sqrt{75} - \sqrt{12} = 5\sqrt{3} - 2\sqrt{3} = 3\sqrt{3}$.

## Résoudre une inéquation du premier degré

1. Développer, puis regrouper les termes en $x$ d'un côté et les constantes de l'autre.
2. Diviser par le coefficient de $x$ : si ce coefficient est **négatif**, **changer le sens** de l'inégalité.
3. Écrire l'ensemble des solutions sous forme d'intervalle, en soignant les crochets.

**Exemple.** $4 - 5x \leq 19 \iff -5x \leq 15 \iff x \geq -3$ : $S = [-3\,;+\infty[$.

## Comparer deux nombres

1. Calculer la différence $A - B$ et la factoriser ou la mettre sous forme d'un carré.
2. Étudier son signe : $A - B \geq 0 \iff A \geq B$.
3. Si $A$ et $B$ sont strictement positifs, on peut comparer $\dfrac{A}{B}$ à $1$, ou comparer leurs carrés.

**Exemple.** $\dfrac{7}{9}$ et $\dfrac{4}{5}$ : $\dfrac{7}{9} - \dfrac{4}{5} = \dfrac{35 - 36}{45} = -\dfrac{1}{45} < 0$, donc $\dfrac{7}{9} < \dfrac{4}{5}$.

## Isoler une variable dans une formule

1. Repérer les opérations appliquées à la variable cherchée.
2. Les « défaire » dans l'ordre inverse, en appliquant la même opération aux deux membres.
3. Pour une variable au carré, prendre la racine carrée en tenant compte du signe (longueur positive).

**Exemple.** $E = \dfrac{1}{2}mv^2$ avec $v > 0$ : $v^2 = \dfrac{2E}{m}$, donc $v = \sqrt{\dfrac{2E}{m}}$.
