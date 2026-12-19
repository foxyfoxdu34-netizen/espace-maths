# Cours

## 1. Divisibilité dans $\mathbb{Z}$

Soient $a$ et $b$ deux entiers relatifs. On dit que $a$ **divise** $b$ (noté $a \mid b$), ou que $b$ est un **multiple** de $a$, s'il existe un entier $k$ tel que $b = ka$.

**Propriétés.**
- Si $a \mid b$ et $b \mid c$, alors $a \mid c$ (transitivité).
- Si $a \mid b$ et $a \mid c$, alors $a$ divise toute **combinaison linéaire** $bu + cv$ ($u$, $v$ entiers).
- Si $a \mid b$ avec $b \neq 0$, alors $|a| \leq |b|$ : un entier non nul a un nombre fini de diviseurs.

> **Exemple.** Si $d$ divise $n + 1$ et $2n + 5$, alors $d$ divise $(2n + 5) - 2(n + 1) = 3$.

## 2. Division euclidienne

**Théorème.** Pour tout $a \in \mathbb{Z}$ et tout $b \in \mathbb{N}^*$, il existe un **unique** couple d'entiers $(q, r)$ tel que $a = bq + r$ et $0 \leq r < b$. $q$ est le **quotient**, $r$ le **reste**.

> **Exemples.** $247 = 13 \times 19 + 0$. $-40 = 7 \times (-6) + 2$ (le reste doit être positif : $-40 = 7 \times (-5) - 5$ ne convient pas).

## 3. Congruences

Soit $n \geq 2$. On dit que $a$ est **congru à $b$ modulo $n$**, noté $a \equiv b\ [n]$, si $n$ divise $a - b$. De façon équivalente, $a$ et $b$ ont le **même reste** dans la division par $n$.

En particulier, tout entier est congru à son reste modulo $n$, et $a \equiv 0\ [n] \iff n \mid a$.

**Compatibilité avec les opérations.** Si $a \equiv b\ [n]$ et $c \equiv d\ [n]$, alors $a + c \equiv b + d\ [n]$, $ac \equiv bd\ [n]$, et $a^k \equiv b^k\ [n]$ pour tout $k \in \mathbb{N}$.

**Attention** : on ne peut pas « diviser » une congruence en général ($2 \times 3 \equiv 2 \times 0\ [6]$ mais $3 \not\equiv 0\ [6]$).

> **Exemple.** Reste de $2^{10}$ modulo $7$ : $2^3 = 8 \equiv 1\ [7]$, donc $2^{10} = (2^3)^3 \times 2 \equiv 1^3 \times 2 = 2\ [7]$.

## 4. Tableaux de congruences

Pour étudier une expression en $n$ modulo $p$, on examine les $p$ restes possibles de $n$.

> **Exemple.** Carrés modulo $7$ : $n \equiv 0, 1, 2, 3, 4, 5, 6$ donne $n^2 \equiv 0, 1, 4, 2, 2, 4, 1\ [7]$. Un carré n'est jamais congru à $3$, $5$ ou $6$ modulo $7$.

## 5. Résoudre $ax \equiv b\ [n]$

Si l'on trouve un entier $a'$ tel que $aa' \equiv 1\ [n]$ (un **inverse** de $a$ modulo $n$), alors $ax \equiv b\ [n] \iff x \equiv a'b\ [n]$ (on multiplie par $a'$ dans les deux sens).

> **Exemple.** $4 \times 2 = 8 \equiv 1\ [7]$ : $2$ est un inverse de $4$ modulo $7$. Donc $4x \equiv 3\ [7] \iff x \equiv 6\ [7]$.

# Exercices

### Exercice 1 · ★☆☆☆☆

1. Donner la liste des diviseurs positifs de $36$.
2. Effectuer la division euclidienne de $247$ par $13$, puis de $-40$ par $7$.

<details><summary>Corrigé</summary>

1. $1, 2, 3, 4, 6, 9, 12, 18, 36$.
2. $247 = 13 \times 19 + 0$ ; $-40 = 7 \times (-6) + 2$.

</details>

### Exercice 2 · ★★☆☆☆

Déterminer le reste de la division euclidienne de $5^{100}$ par $3$, puis de $3^{2026}$ par $7$.

<details><summary>Corrigé</summary>

$5 \equiv -1\ [3]$ donc $5^{100} \equiv (-1)^{100} = 1\ [3]$ : le reste est $1$.

$3^1 \equiv 3$, $3^2 \equiv 2$, $3^3 \equiv 6$, $3^4 \equiv 4$, $3^5 \equiv 5$, $3^6 \equiv 1\ [7]$. Or $2026 = 6 \times 337 + 4$, donc $3^{2026} = (3^6)^{337} \times 3^4 \equiv 4\ [7]$ : le reste est $4$.

</details>

### Exercice 3 · ★★☆☆☆

Déterminer les entiers relatifs $n \neq -3$ tels que $n + 3$ divise $2n + 11$.

<details><summary>Corrigé</summary>

$2n + 11 = 2(n + 3) + 5$. Si $n + 3 \mid 2n + 11$, alors $n + 3$ divise $(2n + 11) - 2(n + 3) = 5$. Réciproquement, si $n + 3 \mid 5$, alors $n + 3$ divise $2(n + 3) + 5$.

Donc $n + 3 \in \{-5, -1, 1, 5\}$, c'est-à-dire $n \in \{-8, -4, -2, 2\}$.

</details>

### Exercice 4 · ★★★☆☆

*Critère de divisibilité par $11$.*

1. Montrer que $10 \equiv -1\ [11]$, puis que $10^k \equiv (-1)^k\ [11]$.
2. Soit $N = \overline{a_m \dots a_1 a_0} = \sum a_k 10^k$ écrit en base dix. Montrer que $N \equiv a_0 - a_1 + a_2 - \dots\ [11]$.
3. $918\,082$ est-il divisible par $11$ ?

<details><summary>Corrigé</summary>

1. $10 - (-1) = 11$ est divisible par $11$. Par compatibilité avec les puissances, $10^k \equiv (-1)^k\ [11]$.
2. Par compatibilité avec la somme et le produit, $N = \sum a_k 10^k \equiv \sum a_k(-1)^k\ [11]$.
3. En partant des unités : $2 - 8 + 0 - 8 + 1 - 9 = -22 \equiv 0\ [11]$. Oui ($918\,082 = 11 \times 83\,462$).

</details>

### Exercice 5 · ★★★★☆

1. Résoudre $4x \equiv 3\ [7]$.
2. Résoudre $6x \equiv 4\ [10]$.
3. Montrer que l'équation $x^2 \equiv 3\ [7]$ n'a pas de solution.

<details><summary>Corrigé</summary>

1. $2$ est un inverse de $4$ modulo $7$ : $x \equiv 2 \times 3 = 6\ [7]$. Solutions : $x = 6 + 7k$, $k \in \mathbb{Z}$.
2. $10 \mid 6x - 4 \iff 5 \mid 3x - 2 \iff 3x \equiv 2\ [5]$. Comme $3 \times 2 = 6 \equiv 1\ [5]$, on obtient $x \equiv 4\ [5]$ : $x = 4 + 5k$.
3. Les carrés modulo $7$ ne prennent que les valeurs $0$, $1$, $2$, $4$ (tableau du cours) : jamais $3$.

</details>

### Exercice 6 · ★★★★★

*Chiffrement affine.* On numérote les lettres de A $= 0$ à Z $= 25$. On code une lettre de rang $x$ par la lettre de rang $y$, où $y$ est le reste de $3x + 5$ modulo $26$.

1. Coder le mot MATHS.
2. Vérifier que $9$ est un inverse de $3$ modulo $26$, puis exprimer $x$ en fonction de $y$ modulo $26$.
3. Décoder le mot PFKAH.

<details><summary>Corrigé</summary>

1. M $= 12$ : $41 \equiv 15$, P. A $= 0$ : $5$, F. T $= 19$ : $62 \equiv 10$, K. H $= 7$ : $26 \equiv 0$, A. S $= 18$ : $59 \equiv 7$, H. Mot codé : **PFKAH**.
2. $3 \times 9 = 27 \equiv 1\ [26]$. Alors $y \equiv 3x + 5 \iff y - 5 \equiv 3x \iff 9(y - 5) \equiv x\ [26]$.
3. P $= 15$ : $9 \times 10 = 90 \equiv 12$, M ; F $= 5$ : $0$, A ; K $= 10$ : $45 \equiv 19$, T ; A $= 0$ : $-45 \equiv 7$, H ; H $= 7$ : $18$, S. On retrouve **MATHS**.

</details>

# Automatismes

Répondre de tête, puis vérifier.

1. Reste de $100$ dans la division par $7$ <details><summary>Réponse</summary>$2$</details>
2. Reste de $-13$ dans la division par $5$ <details><summary>Réponse</summary>$2$ ($-13 = 5 \times (-3) + 2$)</details>
3. $17 \equiv\ ?\ [5]$ (reste) <details><summary>Réponse</summary>$2$</details>
4. $10 \equiv\ ?\ [9]$ <details><summary>Réponse</summary>$1$</details>
5. $2^5$ modulo $31$ <details><summary>Réponse</summary>$1$</details>
6. $(-1)^{51}$ modulo $4$ (reste) <details><summary>Réponse</summary>$3$</details>
7. Nombre de diviseurs positifs de $12$ <details><summary>Réponse</summary>$6$</details>
8. Inverse de $3$ modulo $7$ <details><summary>Réponse</summary>$5$ ($15 \equiv 1$)</details>
9. Si $d \mid 15$ et $d \mid 21$, que divise $d$ ? <details><summary>Réponse</summary>$21 - 15 = 6$, puis $15 - 2 \times 6 = 3$</details>
10. $a \equiv 3\ [5]$ : reste de $a^2$ modulo $5$ <details><summary>Réponse</summary>$4$</details>
11. Restes possibles d'un carré modulo $4$ <details><summary>Réponse</summary>$0$ et $1$</details>
12. $123\,456$ est-il divisible par $3$ ? <details><summary>Réponse</summary>Oui, somme des chiffres $21$</details>

# Fiches méthodes

## Trouver le reste d'une grande puissance

1. Calculer les premières puissances modulo $n$ jusqu'à trouver $a^p \equiv 1$ (ou $\equiv -1$).
2. Écrire la division euclidienne de l'exposant par $p$ : $N = pq + r$.
3. Conclure : $a^N = (a^p)^q \times a^r \equiv a^r\ [n]$.

## Montrer une divisibilité

- Écrire l'expression comme combinaison linéaire de multiples connus.
- Ou raisonner par congruences : montrer que l'expression est $\equiv 0\ [n]$.
- Ou dresser un **tableau des restes** quand $n$ intervient (on teste chaque reste possible).

## Résoudre « $n + a$ divise $bn + c$ »

Écrire $bn + c = b(n + a) + (c - ab)$ : $n + a$ doit diviser la constante $c - ab$. Lister les diviseurs (positifs **et** négatifs), puis en déduire $n$.

## Résoudre $ax \equiv b\ [n]$

1. Chercher un inverse $a'$ de $a$ modulo $n$ (essais ou Bézout).
2. Multiplier : $x \equiv a'b\ [n]$.
3. Si $a$ et $n$ ont un diviseur commun $d$ qui divise aussi $b$, simplifier d'abord : $ax \equiv b\ [n] \iff \frac{a}{d}x \equiv \frac{b}{d}\ \left[\frac{n}{d}\right]$.
