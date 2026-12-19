# Cours

## 1. Vocabulaire

Un **graphe** (non orienté) est formé de **sommets** et d'**arêtes** reliant certains couples de sommets.

- L'**ordre** du graphe est son nombre de sommets.
- Deux sommets reliés par une arête sont **adjacents**.
- Le **degré** d'un sommet est le nombre d'arêtes qui en partent.
- Le **graphe complet** $K_n$ a $n$ sommets tous adjacents deux à deux : il a $\dbinom{n}{2} = \dfrac{n(n - 1)}{2}$ arêtes.

**Propriété (lemme des poignées de main).** La somme des degrés des sommets est égale au **double du nombre d'arêtes** (chaque arête compte pour ses deux extrémités). En particulier, le nombre de sommets de degré impair est pair.

> **Exemple.** Le graphe $G$ de sommets $A, B, C, D, E$ et d'arêtes $AB$, $AC$, $AD$, $BC$, $CD$, $DE$ est d'ordre $5$. Degrés : $A : 3$, $B : 2$, $C : 3$, $D : 3$, $E : 1$. Somme : $12 = 2 \times 6$ arêtes.

## 2. Chaînes, connexité

- Une **chaîne** est une suite de sommets dans laquelle deux sommets consécutifs sont adjacents. Sa **longueur** est son nombre d'arêtes.
- Une chaîne est **fermée** si ses extrémités coïncident ; un **cycle** est une chaîne fermée dont les arêtes sont distinctes.
- Un graphe est **connexe** si deux sommets quelconques peuvent être reliés par une chaîne.

> **Exemple.** Dans $G$, $A - C - D - E$ est une chaîne de longueur $3$ ; $A - B - C - A$ est un cycle. $G$ est connexe.

Dans un **graphe orienté**, les arêtes (appelées **arcs**) ont un sens ; on parle de **chemins** au lieu de chaînes.

## 3. Matrice d'adjacence

On numérote les sommets $1, \dots, n$. La **matrice d'adjacence** est la matrice carrée $M$ d'ordre $n$ dont le coefficient $m_{ij}$ vaut $1$ si les sommets $i$ et $j$ sont reliés, $0$ sinon. Pour un graphe non orienté, elle est **symétrique**.

> **Exemple.** Pour $G$ (ordre $A, B, C, D, E$) :
> $$M = \begin{pmatrix} 0 & 1 & 1 & 1 & 0 \\ 1 & 0 & 1 & 0 & 0 \\ 1 & 1 & 0 & 1 & 0 \\ 1 & 0 & 1 & 0 & 1 \\ 0 & 0 & 0 & 1 & 0 \end{pmatrix}$$

**Théorème.** Le coefficient $(i, j)$ de $M^k$ est le **nombre de chaînes** (ou de chemins) de longueur $k$ allant du sommet $i$ au sommet $j$.

*Démonstration (par récurrence).* Vrai pour $k = 1$. Si c'est vrai pour $k$, une chaîne de longueur $k + 1$ de $i$ à $j$ est une chaîne de longueur $k$ de $i$ à un sommet $\ell$ adjacent à $j$, suivie de l'arête $\ell j$. Leur nombre est $\sum_\ell (M^k)_{i\ell}\,m_{\ell j}$, qui est le coefficient $(i, j)$ de $M^k M = M^{k+1}$.

> **Exemple.** Pour $G$, $(M^2)_{AA} = 3$ (le degré de $A$ : aller-retour vers chaque voisin) et $(M^3)_{AE} = 1$ (la seule chaîne est $A - C - D - E$).

## 4. Chaîne eulérienne (complément)

Une chaîne **eulérienne** passe une fois et une seule par chaque arête. **Théorème d'Euler** : un graphe connexe admet une chaîne eulérienne si et seulement si le nombre de ses sommets de degré impair est $0$ ou $2$ (dans ce cas, la chaîne relie les deux sommets de degré impair).

# Exercices

### Exercice 1 · ★☆☆☆☆

Un graphe a pour sommets $1, 2, 3, 4$ et pour arêtes $12$, $13$, $14$, $23$.

1. Donner son ordre, le degré de chaque sommet et son nombre d'arêtes.
2. Est-il connexe ? Est-il complet ?

<details><summary>Corrigé</summary>

1. Ordre $4$. Degrés : $1 : 3$, $2 : 2$, $3 : 2$, $4 : 1$. Somme $8$, donc $4$ arêtes.
2. Connexe : chaque sommet est relié à $1$. Pas complet : $2$ et $4$ ne sont pas adjacents (il faudrait $6$ arêtes).

</details>

### Exercice 2 · ★★☆☆☆

1. Six équipes se rencontrent chacune une fois. Combien de matchs sont joués ?
2. Peut-on construire un graphe à $5$ sommets tous de degré $3$ ?

<details><summary>Corrigé</summary>

1. C'est le nombre d'arêtes de $K_6$ : $\dfrac{6 \times 5}{2} = 15$ matchs.
2. Non : la somme des degrés serait $15$, impaire, alors qu'elle doit être le double du nombre d'arêtes.

</details>

### Exercice 3 · ★★☆☆☆

Écrire la matrice d'adjacence du graphe de l'exercice 1 (ordre $1, 2, 3, 4$), et vérifier qu'elle est symétrique. Que vaut la somme des coefficients d'une ligne ?

<details><summary>Corrigé</summary>

$$M = \begin{pmatrix} 0 & 1 & 1 & 1 \\ 1 & 0 & 1 & 0 \\ 1 & 1 & 0 & 0 \\ 1 & 0 & 0 & 0 \end{pmatrix}$$

$m_{ij} = m_{ji}$ : elle est symétrique. La somme des coefficients de la ligne $i$ est le **degré** du sommet $i$.

</details>

### Exercice 4 · ★★★☆☆

On reprend le graphe $G$ du cours. On donne :

$$M^3 = \begin{pmatrix} 4 & 5 & 5 & 6 & 1 \\ 5 & 2 & 5 & 2 & 2 \\ 5 & 5 & 4 & 6 & 1 \\ 6 & 2 & 6 & 2 & 3 \\ 1 & 2 & 1 & 3 & 0 \end{pmatrix}$$

1. Combien y a-t-il de chaînes de longueur $3$ de $A$ à $D$ ? Les citer.
2. Combien y a-t-il de chaînes de longueur $3$ partant de $E$ et revenant en $E$ ? Expliquer.

<details><summary>Corrigé</summary>

1. $(M^3)_{AD} = 6$ : $A - B - A - D$, $A - C - A - D$, $A - D - A - D$, $A - D - C - D$, $A - D - E - D$, $A - B - C - D$.
2. $(M^3)_{EE} = 0$ : depuis $E$, on va forcément en $D$ ; il faudrait ensuite aller de $D$ à un voisin de $E$ en une étape, c'est-à-dire en $D$ lui-même : impossible.

</details>

### Exercice 5 · ★★★★☆

Quatre pages web $1, 2, 3, 4$ contiennent des liens : $1 \to 2$, $1 \to 3$, $2 \to 3$, $3 \to 1$, $3 \to 4$, $4 \to 1$.

1. Écrire la matrice d'adjacence $N$ de ce graphe orienté (le coefficient $(i, j)$ vaut $1$ s'il y a un lien de $i$ vers $j$).
2. Calculer $N^2$. Combien de chemins de longueur $2$ mènent de la page $1$ à la page $1$ ? de $2$ à $4$ ?

<details><summary>Corrigé</summary>

1. $N = \begin{pmatrix} 0 & 1 & 1 & 0 \\ 0 & 0 & 1 & 0 \\ 1 & 0 & 0 & 1 \\ 1 & 0 & 0 & 0 \end{pmatrix}$ (non symétrique : graphe orienté).
2. $N^2 = \begin{pmatrix} 1 & 0 & 1 & 1 \\ 1 & 0 & 0 & 1 \\ 1 & 1 & 1 & 0 \\ 0 & 1 & 1 & 0 \end{pmatrix}$.

   De $1$ à $1$ : $1$ chemin ($1 \to 3 \to 1$). De $2$ à $4$ : $1$ chemin ($2 \to 3 \to 4$).

</details>

### Exercice 6 · ★★★★★

1. Le graphe $G$ du cours admet-il une chaîne eulérienne ?
2. On ajoute l'arête $CE$. Montrer que le nouveau graphe admet une chaîne eulérienne, préciser ses extrémités et en donner une.

<details><summary>Corrigé</summary>

1. Les sommets $A$, $C$, $D$, $E$ sont de degré impair : il y en a $4$. D'après le théorème d'Euler, il n'y a pas de chaîne eulérienne.
2. Les degrés deviennent $A : 3$, $B : 2$, $C : 4$, $D : 3$, $E : 2$. Le graphe est connexe et a exactement deux sommets de degré impair, $A$ et $D$ : il existe une chaîne eulérienne de $A$ à $D$, par exemple $A - B - C - A - D - C - E - D$ (elle utilise les $7$ arêtes une seule fois).

</details>

# Automatismes

Répondre de tête, puis vérifier.

1. Nombre d'arêtes de $K_4$ <details><summary>Réponse</summary>$6$</details>
2. Nombre d'arêtes de $K_{10}$ <details><summary>Réponse</summary>$45$</details>
3. Somme des degrés d'un graphe à $7$ arêtes <details><summary>Réponse</summary>$14$</details>
4. Degré de chaque sommet de $K_n$ <details><summary>Réponse</summary>$n - 1$</details>
5. Longueur de la chaîne $A - B - C - B$ <details><summary>Réponse</summary>$3$</details>
6. Matrice d'adjacence d'un graphe non orienté : propriété ? <details><summary>Réponse</summary>Symétrique</details>
7. Coefficients diagonaux de la matrice d'adjacence (sans boucle) <details><summary>Réponse</summary>Tous nuls</details>
8. Que compte le coefficient $(i, j)$ de $M^4$ ? <details><summary>Réponse</summary>Les chaînes de longueur $4$ de $i$ à $j$</details>
9. Que vaut le coefficient $(i, i)$ de $M^2$ ? <details><summary>Réponse</summary>Le degré de $i$</details>
10. Un graphe peut-il avoir $3$ sommets de degré impair ? <details><summary>Réponse</summary>Non, leur nombre est pair</details>
11. Graphe connexe avec $0$ sommet de degré impair : chaîne eulérienne ? <details><summary>Réponse</summary>Oui, et même fermée</details>
12. Ordre d'un graphe dont la matrice d'adjacence est $6 \times 6$ <details><summary>Réponse</summary>$6$</details>

# Fiches méthodes

## Modéliser une situation par un graphe

1. Choisir ce que représentent les **sommets** (personnes, villes, pages…) et les **arêtes** (relation symétrique) ou **arcs** (relation orientée).
2. Faire un schéma, puis vérifier avec le lemme des poignées de main (somme des degrés $= 2 \times$ arêtes).

## Écrire la matrice d'adjacence

1. Fixer un **ordre** des sommets et l'indiquer.
2. Ligne $i$, colonne $j$ : $1$ si une arête (un arc de $i$ vers $j$) existe, $0$ sinon.
3. Contrôle : symétrique si le graphe est non orienté, somme d'une ligne $=$ degré.

## Compter des chaînes de longueur $k$

Calculer $M^k$ (calculatrice) et lire le coefficient $(i, j)$. Pour de petites longueurs, vérifier en listant les chaînes.

## Chercher une chaîne eulérienne

1. Vérifier que le graphe est connexe.
2. Compter les sommets de degré impair : $0$ (chaîne fermée possible), $2$ (chaîne entre ces deux sommets), sinon impossible.
3. Construire la chaîne en partant d'un sommet de degré impair et en évitant de s'isoler.
