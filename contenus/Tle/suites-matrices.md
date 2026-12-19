# Cours

## 1. Suites de matrices colonnes $U_{n+1} = AU_n$

On considère deux suites $(a_n)$ et $(b_n)$ liées par $\begin{cases} a_{n+1} = \alpha a_n + \beta b_n \\ b_{n+1} = \gamma a_n + \delta b_n \end{cases}$. En posant $U_n = \begin{pmatrix} a_n \\ b_n \end{pmatrix}$ et $A = \begin{pmatrix} \alpha & \beta \\ \gamma & \delta \end{pmatrix}$, on a $U_{n+1} = AU_n$.

**Propriété.** Pour tout $n \in \mathbb{N}$, $U_n = A^nU_0$.

*Démonstration (récurrence).* $U_0 = A^0U_0 = I U_0$. Si $U_n = A^nU_0$, alors $U_{n+1} = AU_n = A \cdot A^nU_0 = A^{n+1}U_0$.

> **Exemple (Fibonacci).** $F_0 = 0$, $F_1 = 1$, $F_{n+2} = F_{n+1} + F_n$. Avec $X_n = \begin{pmatrix} F_{n+1} \\ F_n \end{pmatrix}$ et $A = \begin{pmatrix} 1 & 1 \\ 1 & 0 \end{pmatrix}$ : $X_{n+1} = AX_n$, donc $X_n = A^nX_0$. Une récurrence d'ordre $2$ devient une récurrence d'ordre $1$ sur des matrices.

## 2. Calculer $A^n$

- **Matrice diagonale** : $D = \begin{pmatrix} \lambda & 0 \\ 0 & \mu \end{pmatrix}$ donne $D^n = \begin{pmatrix} \lambda^n & 0 \\ 0 & \mu^n \end{pmatrix}$.
- **Diagonalisation** (la matrice $P$ est donnée par l'énoncé) : si $A = PDP^{-1}$ avec $D$ diagonale, alors $A^n = PD^nP^{-1}$, car dans $(PDP^{-1})(PDP^{-1})\cdots$ les produits $P^{-1}P$ se simplifient.
- **Conjecture puis récurrence** : calculer $A^2$, $A^3$, deviner la forme de $A^n$ et la démontrer.

## 3. Suites $U_{n+1} = AU_n + C$

On cherche une **matrice colonne constante** $S$ telle que $S = AS + C$. Si $I - A$ est inversible, $S = (I - A)^{-1}C$.

On pose alors $V_n = U_n - S$ : $V_{n+1} = AU_n + C - (AS + C) = AV_n$, donc $V_n = A^nV_0$ et

$$U_n = A^n(U_0 - S) + S$$

Si tous les coefficients de $A^n$ tendent vers $0$, alors $(U_n)$ **converge** vers $S$.

> **Exemple.** $A = \begin{pmatrix} 0{,}6 & 0{,}2 \\ 0{,}1 & 0{,}7 \end{pmatrix}$ et $C = \begin{pmatrix} 2 \\ 3 \end{pmatrix}$. $I - A = \begin{pmatrix} 0{,}4 & -0{,}2 \\ -0{,}1 & 0{,}3 \end{pmatrix}$, de déterminant $0{,}1$, et $(I - A)^{-1} = \begin{pmatrix} 3 & 2 \\ 1 & 4 \end{pmatrix}$. Donc $S = \begin{pmatrix} 12 \\ 14 \end{pmatrix}$ ; on vérifie $AS + C = \begin{pmatrix} 7{,}2 + 2{,}8 + 2 \\ 1{,}2 + 9{,}8 + 3 \end{pmatrix} = S$.

# Exercices

### Exercice 1 · ★☆☆☆☆

On pose $A = \begin{pmatrix} 2 & 0 \\ 0 & 0{,}5 \end{pmatrix}$, $U_0 = \begin{pmatrix} 1 \\ 8 \end{pmatrix}$ et $U_{n+1} = AU_n$. Exprimer $U_n$ en fonction de $n$.

<details><summary>Corrigé</summary>

$A$ est diagonale : $A^n = \begin{pmatrix} 2^n & 0 \\ 0 & 0{,}5^n \end{pmatrix}$, donc $U_n = A^nU_0 = \begin{pmatrix} 2^n \\ 8 \times 0{,}5^n \end{pmatrix}$.

</details>

### Exercice 2 · ★★☆☆☆

On pose $A = \begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$.

1. Calculer $A^2$ et $A^3$. Conjecturer l'expression de $A^n$.
2. Démontrer cette conjecture par récurrence.

<details><summary>Corrigé</summary>

1. $A^2 = \begin{pmatrix} 1 & 2 \\ 0 & 1 \end{pmatrix}$, $A^3 = \begin{pmatrix} 1 & 3 \\ 0 & 1 \end{pmatrix}$. Conjecture : $A^n = \begin{pmatrix} 1 & n \\ 0 & 1 \end{pmatrix}$.
2. Vrai pour $n = 0$ ($I_2$). Si $A^n = \begin{pmatrix} 1 & n \\ 0 & 1 \end{pmatrix}$, alors $A^{n+1} = A^nA = \begin{pmatrix} 1 & 1 + n \\ 0 & 1 \end{pmatrix}$. La propriété est héréditaire, donc vraie pour tout $n$.

</details>

### Exercice 3 · ★★☆☆☆

Avec les notations de l'exemple de Fibonacci, on donne $A^5 = \begin{pmatrix} 8 & 5 \\ 5 & 3 \end{pmatrix}$. En déduire $F_5$ et $F_6$.

<details><summary>Corrigé</summary>

$X_0 = \begin{pmatrix} F_1 \\ F_0 \end{pmatrix} = \begin{pmatrix} 1 \\ 0 \end{pmatrix}$, donc $X_5 = A^5X_0 = \begin{pmatrix} 8 \\ 5 \end{pmatrix} = \begin{pmatrix} F_6 \\ F_5 \end{pmatrix}$ : $F_5 = 5$ et $F_6 = 8$.

</details>

### Exercice 4 · ★★★☆☆

On pose $A = \begin{pmatrix} 0{,}6 & 0{,}2 \\ 0{,}1 & 0{,}7 \end{pmatrix}$, $P = \begin{pmatrix} 1 & 2 \\ 1 & -1 \end{pmatrix}$ et $D = \begin{pmatrix} 0{,}8 & 0 \\ 0 & 0{,}5 \end{pmatrix}$.

1. Calculer $P^{-1}$ et vérifier que $A = PDP^{-1}$.
2. En déduire que $A^n = \dfrac{1}{3}\begin{pmatrix} 0{,}8^n + 2 \times 0{,}5^n & 2 \times 0{,}8^n - 2 \times 0{,}5^n \\ 0{,}8^n - 0{,}5^n & 2 \times 0{,}8^n + 0{,}5^n \end{pmatrix}$.
3. Quelle est la limite de chaque coefficient de $A^n$ ?

<details><summary>Corrigé</summary>

1. $ad - bc = -3$, donc $P^{-1} = -\dfrac{1}{3}\begin{pmatrix} -1 & -2 \\ -1 & 1 \end{pmatrix} = \dfrac{1}{3}\begin{pmatrix} 1 & 2 \\ 1 & -1 \end{pmatrix}$.

   $PD = \begin{pmatrix} 0{,}8 & 1 \\ 0{,}8 & -0{,}5 \end{pmatrix}$ et $PDP^{-1} = \dfrac{1}{3}\begin{pmatrix} 1{,}8 & 0{,}6 \\ 0{,}3 & 2{,}1 \end{pmatrix} = A$.
2. $A^n = PD^nP^{-1}$ avec $D^n = \begin{pmatrix} 0{,}8^n & 0 \\ 0 & 0{,}5^n \end{pmatrix}$ : $PD^n = \begin{pmatrix} 0{,}8^n & 2 \times 0{,}5^n \\ 0{,}8^n & -0{,}5^n \end{pmatrix}$, puis on multiplie par $P^{-1}$ pour obtenir la formule.
3. $0{,}8^n \to 0$ et $0{,}5^n \to 0$ : tous les coefficients tendent vers $0$.

</details>

### Exercice 5 · ★★★★☆

Deux populations (en milliers d'individus) évoluent selon $\begin{cases} a_{n+1} = 0{,}6\,a_n + 0{,}2\,b_n + 2 \\ b_{n+1} = 0{,}1\,a_n + 0{,}7\,b_n + 3 \end{cases}$ avec $a_0 = b_0 = 0$.

1. Écrire la relation sous la forme $U_{n+1} = AU_n + C$ et calculer $U_1$, $U_2$.
2. Déterminer la matrice colonne $S$ telle que $S = AS + C$.
3. Exprimer $U_n$ en fonction de $A^n$ et $S$, puis déterminer la limite de $(U_n)$ à l'aide de l'exercice 4.

<details><summary>Corrigé</summary>

1. $A$ est celle de l'exercice 4 et $C = \begin{pmatrix} 2 \\ 3 \end{pmatrix}$. $U_1 = C = \begin{pmatrix} 2 \\ 3 \end{pmatrix}$ et $U_2 = AU_1 + C = \begin{pmatrix} 1{,}8 + 2 \\ 2{,}3 + 3 \end{pmatrix} = \begin{pmatrix} 3{,}8 \\ 5{,}3 \end{pmatrix}$.
2. $S = (I - A)^{-1}C = \begin{pmatrix} 12 \\ 14 \end{pmatrix}$ (voir l'exemple du cours).
3. $U_n = A^n(U_0 - S) + S = S - A^nS$. Comme les coefficients de $A^n$ tendent vers $0$, $U_n \to S$ : les populations se stabilisent vers $12\,000$ et $14\,000$ individus.

</details>

### Exercice 6 · ★★★★★

La suite $(u_n)$ est définie par $u_0 = 0$, $u_1 = 1$ et $u_{n+2} = u_{n+1} + 2u_n$.

1. On pose $X_n = \begin{pmatrix} u_{n+1} \\ u_n \end{pmatrix}$. Déterminer $A$ telle que $X_{n+1} = AX_n$.
2. On pose $P = \begin{pmatrix} 2 & -1 \\ 1 & 1 \end{pmatrix}$. Calculer $P^{-1}$ et vérifier que $P^{-1}AP = \begin{pmatrix} 2 & 0 \\ 0 & -1 \end{pmatrix} = D$.
3. En déduire $A^n$, puis que $u_n = \dfrac{2^n - (-1)^n}{3}$. Vérifier pour $n = 5$.

<details><summary>Corrigé</summary>

1. $u_{n+2} = 1 \times u_{n+1} + 2 \times u_n$ et $u_{n+1} = 1 \times u_{n+1} + 0 \times u_n$ : $A = \begin{pmatrix} 1 & 2 \\ 1 & 0 \end{pmatrix}$.
2. $ad - bc = 3$ : $P^{-1} = \dfrac{1}{3}\begin{pmatrix} 1 & 1 \\ -1 & 2 \end{pmatrix}$. $AP = \begin{pmatrix} 4 & 1 \\ 2 & -1 \end{pmatrix}$ et $P^{-1}(AP) = \dfrac{1}{3}\begin{pmatrix} 6 & 0 \\ 0 & -3 \end{pmatrix} = D$.
3. $A = PDP^{-1}$ donc $A^n = PD^nP^{-1} = \dfrac{1}{3}\begin{pmatrix} 2^{n+1} + (-1)^n & 2^{n+1} - 2(-1)^n \\ 2^n - (-1)^n & 2^n + 2(-1)^n \end{pmatrix}$.

   $X_n = A^nX_0$ avec $X_0 = \begin{pmatrix} 1 \\ 0 \end{pmatrix}$ : la seconde ligne donne $u_n = \dfrac{2^n - (-1)^n}{3}$.

   Pour $n = 5$ : $\dfrac{32 + 1}{3} = 11$, et la suite vaut $0, 1, 1, 3, 5, 11$.

</details>

# Automatismes

Répondre de tête, puis vérifier.

1. $U_{n+1} = AU_n$ : expression de $U_n$ <details><summary>Réponse</summary>$A^nU_0$</details>
2. $\begin{pmatrix} 3 & 0 \\ 0 & -1 \end{pmatrix}^n$ <details><summary>Réponse</summary>$\begin{pmatrix} 3^n & 0 \\ 0 & (-1)^n \end{pmatrix}$</details>
3. $A = PDP^{-1}$ : expression de $A^n$ <details><summary>Réponse</summary>$PD^nP^{-1}$</details>
4. $\begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}^{10}$ <details><summary>Réponse</summary>$\begin{pmatrix} 1 & 10 \\ 0 & 1 \end{pmatrix}$</details>
5. $\begin{pmatrix} 0{,}5 & 0 \\ 0 & 0{,}2 \end{pmatrix}^n$ quand $n \to +\infty$ <details><summary>Réponse</summary>La matrice nulle</details>
6. Équation vérifiée par l'état stable $S$ de $U_{n+1} = AU_n + C$ <details><summary>Réponse</summary>$S = AS + C$</details>
7. Expression de $S$ si $I - A$ est inversible <details><summary>Réponse</summary>$(I - A)^{-1}C$</details>
8. Suite vérifiée par $V_n = U_n - S$ <details><summary>Réponse</summary>$V_{n+1} = AV_n$</details>
9. Matrice $A$ pour $u_{n+2} = 3u_{n+1} - u_n$ avec $X_n = \begin{pmatrix} u_{n+1} \\ u_n \end{pmatrix}$ <details><summary>Réponse</summary>$\begin{pmatrix} 3 & -1 \\ 1 & 0 \end{pmatrix}$</details>
10. $a_{n+1} = 2a_n + b_n$, $b_{n+1} = a_n - b_n$ : matrice $A$ <details><summary>Réponse</summary>$\begin{pmatrix} 2 & 1 \\ 1 & -1 \end{pmatrix}$</details>
11. $D = \begin{pmatrix} 1 & 0 \\ 0 & 0{,}5 \end{pmatrix}$ : limite de $D^n$ <details><summary>Réponse</summary>$\begin{pmatrix} 1 & 0 \\ 0 & 0 \end{pmatrix}$</details>
12. $F_7$ (Fibonacci, $F_0 = 0$, $F_1 = 1$) <details><summary>Réponse</summary>$13$</details>

# Fiches méthodes

## Traduire un système de récurrences en matrices

1. Écrire $U_n$ (colonne des termes au rang $n$).
2. Les coefficients de $a_n$, $b_n$ dans chaque ligne forment les lignes de $A$ ; les constantes forment $C$.
3. Pour une récurrence d'ordre $2$, prendre $X_n = \begin{pmatrix} u_{n+1} \\ u_n \end{pmatrix}$ ; la seconde ligne de $A$ est $(1\ \ 0)$.

## Calculer $A^n$ avec $P$ donnée

1. Calculer $P^{-1}$ et vérifier $P^{-1}AP = D$ diagonale (ou $A = PDP^{-1}$).
2. $D^n$ : puissances des coefficients diagonaux.
3. $A^n = PD^nP^{-1}$ : faire les deux produits avec soin.

## Étudier $U_{n+1} = AU_n + C$

1. Trouver $S$ avec $S = AS + C$ (système, ou $(I - A)^{-1}C$).
2. Montrer que $V_n = U_n - S$ vérifie $V_{n+1} = AV_n$.
3. Conclure : $U_n = A^n(U_0 - S) + S$, puis étudier la limite de $A^n$.
