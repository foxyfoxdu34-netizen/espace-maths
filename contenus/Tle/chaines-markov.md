# Cours

## 1. Chaîne de Markov

On observe un système qui, à chaque étape $n$, se trouve dans un **état** parmi un nombre fini (ici $2$ ou $3$). On note $X_n$ l'état à l'étape $n$. La suite $(X_n)$ est une **chaîne de Markov** si la probabilité de passer d'un état $i$ à un état $j$ **ne dépend que de l'état présent** $i$ (et non des étapes précédentes ni de $n$).

On note $p_{ij} = P_{X_n = i}(X_{n+1} = j)$ la **probabilité de transition** de $i$ vers $j$.

## 2. Matrice de transition et graphe

La **matrice de transition** est $P = (p_{ij})$ : la ligne $i$ donne les probabilités de partir de l'état $i$ vers chaque état. **La somme de chaque ligne vaut $1$.**

On représente la chaîne par un **graphe orienté pondéré** : un sommet par état, un arc de $i$ vers $j$ portant $p_{ij}$ (si $p_{ij} > 0$).

> **Exemple (météo).** Un jour ensoleillé (S) est suivi d'un jour ensoleillé avec la probabilité $0{,}8$ ; un jour pluvieux (R) est suivi d'un jour pluvieux avec la probabilité $0{,}6$. Ordre des états : S, R.
> $$P = \begin{pmatrix} 0{,}8 & 0{,}2 \\ 0{,}4 & 0{,}6 \end{pmatrix}$$
> Graphe : boucle sur S ($0{,}8$), arc S $\to$ R ($0{,}2$), arc R $\to$ S ($0{,}4$), boucle sur R ($0{,}6$).

## 3. Distribution après $n$ étapes

La **distribution** à l'étape $n$ est la matrice **ligne** $\pi_n$ des probabilités d'être dans chaque état : $\pi_n = \big(P(X_n = 1)\ \ P(X_n = 2)\ \ \dots\big)$. La somme de ses coefficients vaut $1$.

**Propriété.** $\pi_{n+1} = \pi_nP$, donc $\pi_n = \pi_0P^n$.

*Justification.* Formule des probabilités totales : $P(X_{n+1} = j) = \sum_i P(X_n = i)\,p_{ij}$, qui est le coefficient $j$ du produit $\pi_nP$.

**Propriété.** Le coefficient $(i, j)$ de $P^n$ est la probabilité de passer de l'état $i$ à l'état $j$ **en $n$ étapes**.

> **Exemple.** S'il fait beau aujourd'hui, $\pi_0 = (1\ \ 0)$, $\pi_1 = (0{,}8\ \ 0{,}2)$ et $\pi_2 = \pi_1P = (0{,}72\ \ 0{,}28)$.

## 4. Distribution invariante

Une distribution $\pi$ est **invariante** (ou stationnaire) si $\pi = \pi P$ : si le système suit cette distribution à une étape, il la suit à toutes les suivantes.

On la trouve en résolvant le système $\pi P = \pi$ avec la condition « somme des coefficients $= 1$ ».

> **Exemple.** Pour la météo, $\pi = (a\ \ b)$ : $a = 0{,}8a + 0{,}4b$ donne $0{,}2a = 0{,}4b$, soit $a = 2b$. Avec $a + b = 1$ : $\pi = \left(\dfrac{2}{3}\ \ \dfrac{1}{3}\right)$.

**Chaîne à deux états.** Si $P = \begin{pmatrix} 1 - p & p \\ q & 1 - q \end{pmatrix}$ avec $0 < p < 1$ et $0 < q < 1$, la distribution $\pi_n$ **converge**, quel que soit $\pi_0$, vers l'unique distribution invariante $\left(\dfrac{q}{p + q}\ \ \dfrac{p}{p + q}\right)$. À long terme, il fait beau $2$ jours sur $3$.

# Exercices

### Exercice 1 · ★☆☆☆☆

Chaque semaine, un client achète la marque A ou la marque B. S'il a acheté A, il rachète A la semaine suivante avec la probabilité $0{,}7$ ; s'il a acheté B, il rachète B avec la probabilité $0{,}6$.

Représenter la situation par un graphe pondéré et écrire la matrice de transition $P$ (ordre A, B).

<details><summary>Corrigé</summary>

Graphe : boucle sur A ($0{,}7$), A $\to$ B ($0{,}3$), B $\to$ A ($0{,}4$), boucle sur B ($0{,}6$).

$P = \begin{pmatrix} 0{,}7 & 0{,}3 \\ 0{,}4 & 0{,}6 \end{pmatrix}$ (chaque ligne a pour somme $1$).

</details>

### Exercice 2 · ★★☆☆☆

Avec la matrice de l'exercice 1, la première semaine la moitié des clients achète A : $\pi_0 = (0{,}5\ \ 0{,}5)$. Calculer $\pi_1$ et $\pi_2$.

<details><summary>Corrigé</summary>

$\pi_1 = \pi_0P = (0{,}35 + 0{,}2\ \ \ 0{,}15 + 0{,}3) = (0{,}55\ \ 0{,}45)$.

$\pi_2 = \pi_1P = (0{,}385 + 0{,}18\ \ \ 0{,}165 + 0{,}27) = (0{,}565\ \ 0{,}435)$.

</details>

### Exercice 3 · ★★☆☆☆

Déterminer la distribution invariante de la chaîne de l'exercice 1. Interpréter.

<details><summary>Corrigé</summary>

$\pi = (a\ \ b)$ avec $a = 0{,}7a + 0{,}4b$, soit $0{,}3a = 0{,}4b$, et $a + b = 1$. Donc $b = \dfrac{3}{4}a$, $\dfrac{7}{4}a = 1$ : $\pi = \left(\dfrac{4}{7}\ \ \dfrac{3}{7}\right)$.

À long terme, environ $57\,\%$ des achats sont de la marque A.

</details>

### Exercice 4 · ★★★☆☆

Une particule se déplace entre trois positions $1$, $2$, $3$ selon la matrice $P = \begin{pmatrix} 0{,}5 & 0{,}5 & 0 \\ 0{,}25 & 0{,}5 & 0{,}25 \\ 0 & 0{,}5 & 0{,}5 \end{pmatrix}$.

1. Dessiner le graphe pondéré associé.
2. Calculer $P^2$. Quelle est la probabilité de passer de la position $1$ à la position $3$ en deux étapes ?
3. Vérifier que $\pi = (0{,}25\ \ 0{,}5\ \ 0{,}25)$ est invariante.

<details><summary>Corrigé</summary>

1. Boucles de poids $0{,}5$ sur chaque sommet ; $1 \to 2$ ($0{,}5$), $2 \to 1$ ($0{,}25$), $2 \to 3$ ($0{,}25$), $3 \to 2$ ($0{,}5$).
2. $P^2 = \begin{pmatrix} 0{,}375 & 0{,}5 & 0{,}125 \\ 0{,}25 & 0{,}5 & 0{,}25 \\ 0{,}125 & 0{,}5 & 0{,}375 \end{pmatrix}$. La probabilité cherchée est $(P^2)_{13} = 0{,}125$ (chemin $1 \to 2 \to 3$ : $0{,}5 \times 0{,}25$).
3. $\pi P = (0{,}125 + 0{,}125\ \ \ 0{,}125 + 0{,}25 + 0{,}125\ \ \ 0{,}125 + 0{,}125) = (0{,}25\ \ 0{,}5\ \ 0{,}25) = \pi$.

</details>

### Exercice 5 · ★★★★☆

On considère une chaîne à deux états de matrice $P = \begin{pmatrix} 1 - p & p \\ q & 1 - q \end{pmatrix}$ avec $0 < p, q < 1$. On note $\pi_n = (a_n\ \ 1 - a_n)$.

1. Montrer que $a_{n+1} = (1 - p - q)\,a_n + q$.
2. Déterminer le réel $\ell$ tel que $\ell = (1 - p - q)\ell + q$, puis montrer que $(a_n - \ell)$ est géométrique.
3. En déduire que $(a_n)$ converge vers $\dfrac{q}{p + q}$.

<details><summary>Corrigé</summary>

1. $a_{n+1} = a_n(1 - p) + (1 - a_n)q = (1 - p - q)a_n + q$.
2. $\ell(p + q) = q$ donc $\ell = \dfrac{q}{p + q}$. Alors $a_{n+1} - \ell = (1 - p - q)(a_n - \ell)$ : géométrique de raison $1 - p - q$.
3. $0 < p + q < 2$ donc $-1 < 1 - p - q < 1$ : $(1 - p - q)^n \to 0$, et $a_n = \ell + (a_0 - \ell)(1 - p - q)^n \to \ell = \dfrac{q}{p + q}$.

</details>

### Exercice 6 · ★★★★★

Un pion se déplace sur les sommets $1$, $2$, $3$ d'un triangle : à chaque étape, il va sur l'un des deux autres sommets, avec la même probabilité. Il part du sommet $1$.

1. Écrire la matrice de transition $P$.
2. Calculer $P^2$ et $P^3$ (on donne $P^3 = \begin{pmatrix} 0{,}25 & 0{,}375 & 0{,}375 \\ 0{,}375 & 0{,}25 & 0{,}375 \\ 0{,}375 & 0{,}375 & 0{,}25 \end{pmatrix}$). Quelle est la probabilité d'être revenu au sommet $1$ après $2$ étapes ? après $3$ ?
3. Déterminer la distribution invariante.
4. *Démonstration.* En utilisant la formule des probabilités totales, montrer que $\pi_{n+1} = \pi_nP$, puis que $\pi_n = \pi_0P^n$.

<details><summary>Corrigé</summary>

1. $P = \begin{pmatrix} 0 & 0{,}5 & 0{,}5 \\ 0{,}5 & 0 & 0{,}5 \\ 0{,}5 & 0{,}5 & 0 \end{pmatrix}$.
2. $P^2 = \begin{pmatrix} 0{,}5 & 0{,}25 & 0{,}25 \\ 0{,}25 & 0{,}5 & 0{,}25 \\ 0{,}25 & 0{,}25 & 0{,}5 \end{pmatrix}$. Retour en $1$ : $0{,}5$ après $2$ étapes, $0{,}25$ après $3$ étapes.
3. Par symétrie, on teste $\pi = \left(\frac{1}{3}\ \ \frac{1}{3}\ \ \frac{1}{3}\right)$ : chaque coefficient de $\pi P$ vaut $\frac{1}{3}(0{,}5 + 0{,}5) = \frac{1}{3}$. Elle est invariante (et c'est la seule, ce qu'on peut vérifier en résolvant le système).
4. Les événements $\{X_n = i\}$ forment une partition : $P(X_{n+1} = j) = \sum_i P(X_n = i)\,P_{X_n = i}(X_{n+1} = j) = \sum_i (\pi_n)_i\,p_{ij}$, qui est le coefficient $j$ de $\pi_nP$. Par récurrence, $\pi_n = \pi_0P^n$ ($\pi_0 = \pi_0P^0$, et $\pi_{n+1} = \pi_nP = \pi_0P^{n+1}$).

</details>

# Automatismes

Répondre de tête, puis vérifier.

1. Somme des coefficients d'une ligne d'une matrice de transition <details><summary>Réponse</summary>$1$</details>
2. $P = \begin{pmatrix} 0{,}9 & ? \\ 0{,}3 & ? \end{pmatrix}$ : compléter <details><summary>Réponse</summary>$0{,}1$ et $0{,}7$</details>
3. Relation entre $\pi_{n+1}$ et $\pi_n$ <details><summary>Réponse</summary>$\pi_{n+1} = \pi_nP$</details>
4. $\pi_n$ en fonction de $\pi_0$ <details><summary>Réponse</summary>$\pi_0P^n$</details>
5. Que représente le coefficient $(2, 1)$ de $P^3$ ? <details><summary>Réponse</summary>La probabilité de passer de l'état $2$ à l'état $1$ en $3$ étapes</details>
6. $\pi_0 = (1\ \ 0)$ et $P = \begin{pmatrix} 0{,}6 & 0{,}4 \\ 0{,}2 & 0{,}8 \end{pmatrix}$ : $\pi_1$ <details><summary>Réponse</summary>$(0{,}6\ \ 0{,}4)$</details>
7. Équation d'une distribution invariante <details><summary>Réponse</summary>$\pi = \pi P$, coefficients de somme $1$</details>
8. Distribution invariante pour $p = q$ (deux états) <details><summary>Réponse</summary>$(0{,}5\ \ 0{,}5)$</details>
9. Distribution invariante pour $p = 0{,}2$, $q = 0{,}3$ <details><summary>Réponse</summary>$(0{,}6\ \ 0{,}4)$</details>
10. $\pi_n$ : matrice ligne ou colonne ? <details><summary>Réponse</summary>Ligne</details>
11. Probabilité de $1 \to 2 \to 1$ si $p_{12} = 0{,}3$ et $p_{21} = 0{,}5$ <details><summary>Réponse</summary>$0{,}15$</details>
12. La probabilité de transition dépend-elle des états passés ? <details><summary>Réponse</summary>Non, seulement de l'état présent</details>

# Fiches méthodes

## Modéliser par une chaîne de Markov

1. Identifier les **états** et fixer leur **ordre**.
2. Pour chaque état de départ, lire les probabilités d'aller vers chaque état : elles forment une **ligne** de $P$ (somme $1$).
3. Dessiner le graphe pondéré (arcs de $i$ vers $j$ avec le poids $p_{ij}$).

## Calculer une distribution à l'étape $n$

- Avec la calculatrice : $\pi_n = \pi_0P^n$ (la ligne $\pi_0$ est **à gauche**).
- À la main pour de petites valeurs : $\pi_{n+1} = \pi_nP$ étape par étape.
- Contrôle : la somme des coefficients de $\pi_n$ doit valoir $1$.

## Trouver une distribution invariante

1. Poser $\pi = (a\ \ b)$ ou $(a\ \ b\ \ c)$.
2. Écrire $\pi P = \pi$ : on obtient des équations (l'une est redondante).
3. Ajouter $a + b\ (+ c) = 1$ et résoudre.

## Étudier la limite avec deux états

Écrire $a_{n+1} = (1 - p - q)a_n + q$ : suite arithmético-géométrique. Chercher le point fixe, montrer que l'écart est géométrique, conclure avec $|1 - p - q| < 1$.
