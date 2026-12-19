# Cours

## 1. Définitions

Une **matrice** de taille $n \times p$ est un tableau de nombres réels à $n$ lignes et $p$ colonnes. Le coefficient de la ligne $i$ et de la colonne $j$ est noté $a_{ij}$.

- **Matrice carrée** d'ordre $n$ : $n$ lignes et $n$ colonnes.
- **Matrice ligne** ($1 \times p$), **matrice colonne** ($n \times 1$).
- **Matrice identité** $I_n$ : carrée, avec des $1$ sur la diagonale et des $0$ ailleurs.
- Deux matrices sont **égales** si elles ont la même taille et les mêmes coefficients.

## 2. Opérations

- **Somme** (même taille) : on additionne coefficient par coefficient.
- **Produit par un réel** $k$ : on multiplie chaque coefficient par $k$.
- **Produit** $AB$ (si le nombre de colonnes de $A$ est égal au nombre de lignes de $B$) : le coefficient $(i, j)$ de $AB$ est le produit de la **ligne $i$ de $A$** par la **colonne $j$ de $B$** : $\displaystyle\sum_k a_{ik}b_{kj}$.

> **Exemple.** $A = \begin{pmatrix} 1 & 2 \\ 3 & 4 \end{pmatrix}$, $B = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$ : $AB = \begin{pmatrix} 2 & 1 \\ 4 & 3 \end{pmatrix}$ et $BA = \begin{pmatrix} 3 & 4 \\ 1 & 2 \end{pmatrix}$.

**Attention** : en général $AB \neq BA$ (le produit n'est **pas commutatif**). En revanche il est associatif, distributif sur l'addition, et $AI_n = I_nA = A$.

**Puissances** d'une matrice carrée : $A^0 = I_n$, $A^{k+1} = A^k \times A$. Pour une matrice **diagonale**, il suffit d'élever chaque coefficient diagonal à la puissance $k$.

## 3. Inverse d'une matrice carrée

$A$ est **inversible** s'il existe une matrice $B$ telle que $AB = BA = I_n$ ; on note $B = A^{-1}$.

**Cas $2 \times 2$.** $A = \begin{pmatrix} a & b \\ c & d \end{pmatrix}$ est inversible si et seulement si $ad - bc \neq 0$, et alors

$$A^{-1} = \frac{1}{ad - bc}\begin{pmatrix} d & -b \\ -c & a \end{pmatrix}$$

> **Exemple.** Pour $A = \begin{pmatrix} 1 & 2 \\ 3 & 4 \end{pmatrix}$, $ad - bc = -2$ et $A^{-1} = \begin{pmatrix} -2 & 1 \\ 1{,}5 & -0{,}5 \end{pmatrix}$.

Pour une matrice d'ordre $3$, on calcule l'inverse à la calculatrice (ou on le vérifie en montrant $AB = I_3$).

## 4. Représentations matricielles

**Système linéaire.** Le système $\begin{cases} 2x + y = 5 \\ x - y = 1 \end{cases}$ s'écrit $AX = B$ avec $A = \begin{pmatrix} 2 & 1 \\ 1 & -1 \end{pmatrix}$, $X = \begin{pmatrix} x \\ y \end{pmatrix}$, $B = \begin{pmatrix} 5 \\ 1 \end{pmatrix}$. Si $A$ est inversible, la solution unique est $X = A^{-1}B$ (ici $x = 2$, $y = 1$).

**Transformations du plan.** L'image du point $M(x\,;y)$ s'obtient en multipliant une matrice par la colonne $\begin{pmatrix} x \\ y \end{pmatrix}$ :
- rotation de centre $O$ et d'angle $\theta$ : $R_\theta = \begin{pmatrix} \cos\theta & -\sin\theta \\ \sin\theta & \cos\theta \end{pmatrix}$ ;
- symétrie par rapport à l'axe des abscisses : $\begin{pmatrix} 1 & 0 \\ 0 & -1 \end{pmatrix}$ ; homothétie de rapport $k$ : $kI_2$.

**Graphes** : matrice d'adjacence (voir *Graphes*). **Suites** : voir *Suites de matrices*.

# Exercices

### Exercice 1 · ★☆☆☆☆

On pose $A = \begin{pmatrix} 2 & -1 \\ 0 & 3 \end{pmatrix}$ et $B = \begin{pmatrix} 1 & 4 \\ -2 & 1 \end{pmatrix}$. Calculer $A + B$ et $3A - B$.

<details><summary>Corrigé</summary>

$A + B = \begin{pmatrix} 3 & 3 \\ -2 & 4 \end{pmatrix}$ et $3A - B = \begin{pmatrix} 6 - 1 & -3 - 4 \\ 0 + 2 & 9 - 1 \end{pmatrix} = \begin{pmatrix} 5 & -7 \\ 2 & 8 \end{pmatrix}$.

</details>

### Exercice 2 · ★★☆☆☆

Avec les matrices de l'exercice 1, calculer $AB$, $BA$ et $A^2$.

<details><summary>Corrigé</summary>

$AB = \begin{pmatrix} 2 + 2 & 8 - 1 \\ -6 & 3 \end{pmatrix} = \begin{pmatrix} 4 & 7 \\ -6 & 3 \end{pmatrix}$ ; $BA = \begin{pmatrix} 2 & -1 + 12 \\ -4 & 2 + 3 \end{pmatrix} = \begin{pmatrix} 2 & 11 \\ -4 & 5 \end{pmatrix}$.

$A^2 = \begin{pmatrix} 4 & -2 - 3 \\ 0 & 9 \end{pmatrix} = \begin{pmatrix} 4 & -5 \\ 0 & 9 \end{pmatrix}$. On constate que $AB \neq BA$.

</details>

### Exercice 3 · ★★☆☆☆

Montrer que $C = \begin{pmatrix} 3 & 1 \\ 5 & 2 \end{pmatrix}$ est inversible et calculer $C^{-1}$. Vérifier le résultat.

<details><summary>Corrigé</summary>

$ad - bc = 6 - 5 = 1 \neq 0$ : $C$ est inversible et $C^{-1} = \begin{pmatrix} 2 & -1 \\ -5 & 3 \end{pmatrix}$.

Vérification : $CC^{-1} = \begin{pmatrix} 6 - 5 & -3 + 3 \\ 10 - 10 & -5 + 6 \end{pmatrix} = I_2$.

</details>

### Exercice 4 · ★★★☆☆

Résoudre le système $\begin{cases} 3x + y = 7 \\ 5x + 2y = 12 \end{cases}$ à l'aide de l'exercice 3.

<details><summary>Corrigé</summary>

Le système s'écrit $CX = \begin{pmatrix} 7 \\ 12 \end{pmatrix}$, donc $X = C^{-1}\begin{pmatrix} 7 \\ 12 \end{pmatrix} = \begin{pmatrix} 14 - 12 \\ -35 + 36 \end{pmatrix} = \begin{pmatrix} 2 \\ 1 \end{pmatrix}$.

Solution : $x = 2$, $y = 1$ (vérification : $6 + 1 = 7$ et $10 + 2 = 12$).

</details>

### Exercice 5 · ★★★★☆

*Interpolation.* On cherche une fonction $f(x) = ax^2 + bx + c$ telle que $f(1) = 2$, $f(2) = 3$ et $f(3) = 6$.

1. Écrire le problème sous la forme $MX = Y$ avec $X = \begin{pmatrix} a \\ b \\ c \end{pmatrix}$.
2. On admet que $M^{-1} = \dfrac{1}{2}\begin{pmatrix} 1 & -2 & 1 \\ -5 & 8 & -3 \\ 6 & -6 & 2 \end{pmatrix}$. En déduire $f$.

<details><summary>Corrigé</summary>

1. $\begin{cases} a + b + c = 2 \\ 4a + 2b + c = 3 \\ 9a + 3b + c = 6 \end{cases}$, soit $M = \begin{pmatrix} 1 & 1 & 1 \\ 4 & 2 & 1 \\ 9 & 3 & 1 \end{pmatrix}$ et $Y = \begin{pmatrix} 2 \\ 3 \\ 6 \end{pmatrix}$.
2. $X = M^{-1}Y = \dfrac{1}{2}\begin{pmatrix} 2 - 6 + 6 \\ -10 + 24 - 18 \\ 12 - 18 + 12 \end{pmatrix} = \begin{pmatrix} 1 \\ -2 \\ 3 \end{pmatrix}$. Donc $f(x) = x^2 - 2x + 3$ (on vérifie $f(1) = 2$, $f(2) = 3$, $f(3) = 6$).

</details>

### Exercice 6 · ★★★★★

Pour tout réel $\theta$, on note $R_\theta = \begin{pmatrix} \cos\theta & -\sin\theta \\ \sin\theta & \cos\theta \end{pmatrix}$.

1. Déterminer l'image du point $M(2\,;1)$ par la rotation de centre $O$ et d'angle $\frac{\pi}{2}$.
2. Montrer que $R_a R_b = R_{a+b}$ pour tous réels $a$, $b$.
3. En déduire $\left(R_{\pi/3}\right)^6$ et l'inverse de $R_\theta$.

<details><summary>Corrigé</summary>

1. $R_{\pi/2} = \begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}$ et $R_{\pi/2}\begin{pmatrix} 2 \\ 1 \end{pmatrix} = \begin{pmatrix} -1 \\ 2 \end{pmatrix}$ : l'image est $M'(-1\,;2)$.
2. $R_aR_b = \begin{pmatrix} \cos a\cos b - \sin a\sin b & -(\cos a\sin b + \sin a\cos b) \\ \sin a\cos b + \cos a\sin b & \cos a\cos b - \sin a\sin b \end{pmatrix} = R_{a+b}$ par les formules d'addition.
3. Par récurrence, $(R_{\pi/3})^6 = R_{2\pi} = I_2$. Et $R_\theta R_{-\theta} = R_0 = I_2$ : $R_\theta^{-1} = R_{-\theta}$.

</details>

# Automatismes

Répondre de tête, puis vérifier.

1. Taille d'une matrice à $2$ lignes et $3$ colonnes <details><summary>Réponse</summary>$2 \times 3$</details>
2. Taille de $AB$ si $A$ est $2 \times 3$ et $B$ est $3 \times 4$ <details><summary>Réponse</summary>$2 \times 4$</details>
3. $\begin{pmatrix} 1 & 2 \end{pmatrix}\begin{pmatrix} 3 \\ 4 \end{pmatrix}$ <details><summary>Réponse</summary>$(11)$</details>
4. $\begin{pmatrix} 1 & 0 \\ 0 & 2 \end{pmatrix}^3$ <details><summary>Réponse</summary>$\begin{pmatrix} 1 & 0 \\ 0 & 8 \end{pmatrix}$</details>
5. $AI_2$ <details><summary>Réponse</summary>$A$</details>
6. $\begin{pmatrix} 2 & 1 \\ 4 & 2 \end{pmatrix}$ est-elle inversible ? <details><summary>Réponse</summary>Non : $ad - bc = 0$</details>
7. Inverse de $\begin{pmatrix} 2 & 0 \\ 0 & 5 \end{pmatrix}$ <details><summary>Réponse</summary>$\begin{pmatrix} 0{,}5 & 0 \\ 0 & 0{,}2 \end{pmatrix}$</details>
8. $\begin{pmatrix} 1 & 2 \\ 3 & 4 \end{pmatrix}\begin{pmatrix} 1 \\ 1 \end{pmatrix}$ <details><summary>Réponse</summary>$\begin{pmatrix} 3 \\ 7 \end{pmatrix}$</details>
9. A-t-on toujours $AB = BA$ ? <details><summary>Réponse</summary>Non</details>
10. $(AB)^{-1}$ en fonction de $A^{-1}$ et $B^{-1}$ <details><summary>Réponse</summary>$B^{-1}A^{-1}$</details>
11. Matrice de la symétrie par rapport à l'axe des ordonnées <details><summary>Réponse</summary>$\begin{pmatrix} -1 & 0 \\ 0 & 1 \end{pmatrix}$</details>
12. $2I_2 - \begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$ <details><summary>Réponse</summary>$\begin{pmatrix} 1 & -1 \\ 0 & 1 \end{pmatrix}$</details>

# Fiches méthodes

## Calculer un produit de matrices

1. Vérifier la compatibilité des tailles : $(n \times p) \times (p \times q) = (n \times q)$.
2. Pour chaque coefficient $(i, j)$ : ligne $i$ de la première « fois » colonne $j$ de la seconde (somme des produits terme à terme).
3. Ne jamais intervertir l'ordre des facteurs.

## Inverser une matrice $2 \times 2$

1. Calculer $ad - bc$ : s'il est nul, la matrice n'est pas inversible.
2. Échanger $a$ et $d$, changer le signe de $b$ et $c$, diviser par $ad - bc$.
3. Vérifier que le produit donne $I_2$.

## Résoudre un système linéaire avec des matrices

1. Écrire $AX = B$ (coefficients des inconnues dans $A$, seconds membres dans $B$).
2. Vérifier que $A$ est inversible (ou utiliser l'inverse donné).
3. Calculer $X = A^{-1}B$ — et non $BA^{-1}$.

## Montrer qu'une matrice est l'inverse d'une autre

Calculer le produit et montrer qu'il est égal à la matrice identité.
