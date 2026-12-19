# Cours

## 1. Ensembles et cardinal

Le **cardinal** d'un ensemble fini $E$, noté $\text{Card}(E)$, est son nombre d'éléments.

**Principe additif.** Si $A$ et $B$ sont **disjoints** ($A \cap B = \varnothing$) : $\text{Card}(A \cup B) = \text{Card}(A) + \text{Card}(B)$. Plus généralement, le cardinal d'une réunion d'ensembles deux à deux disjoints est la somme des cardinaux.

**Complémentaire.** $\text{Card}(\overline{A}) = \text{Card}(E) - \text{Card}(A)$ : utile pour compter « au moins un ».

## 2. Produit cartésien, $k$-uplets

Le **produit cartésien** $A \times B$ est l'ensemble des **couples** $(a, b)$ avec $a \in A$, $b \in B$. On définit de même les triplets, et les **$k$-uplets** (ou $k$-listes) : l'**ordre compte** et les **répétitions** sont permises.

**Principe multiplicatif.** $\text{Card}(A \times B) = \text{Card}(A) \times \text{Card}(B)$.

**Propriété.** Le nombre de $k$-uplets d'un ensemble à $n$ éléments est $n^k$.

> **Exemple.** Un code à $4$ chiffres : $10^4 = 10\,000$ codes possibles.

**Parties d'un ensemble.** Un ensemble à $n$ éléments possède $2^n$ parties : choisir une partie revient à décider, pour chaque élément, s'il est dedans ($1$) ou non ($0$), c'est-à-dire à choisir un $n$-uplet de $\{0\,;1\}$ (un mot binaire de longueur $n$, un chemin dans un arbre, une issue de $n$ épreuves de Bernoulli).

## 3. Arrangements et permutations

Un **$k$-uplet d'éléments distincts** (arrangement) : l'ordre compte, **pas de répétition**. Leur nombre est

$$n \times (n - 1) \times \dots \times (n - k + 1) = \frac{n!}{(n - k)!}$$

où $n! = 1 \times 2 \times \dots \times n$ (factorielle), avec la convention $0! = 1$.

Une **permutation** d'un ensemble à $n$ éléments est un $n$-uplet d'éléments distincts : il y en a $n!$.

> **Exemples.** Podium (or, argent, bronze) parmi $8$ coureurs : $8 \times 7 \times 6 = 336$. Anagrammes du mot MATHS (lettres distinctes) : $5! = 120$.

## 4. Combinaisons

Une **combinaison** de $k$ éléments parmi $n$ est une **partie** à $k$ éléments : l'**ordre ne compte pas**, pas de répétition. Leur nombre est noté $\dbinom{n}{k}$ (« $k$ parmi $n$ ») :

$$\binom{n}{k} = \frac{n(n - 1)\cdots(n - k + 1)}{k!} = \frac{n!}{k!\,(n - k)!}$$

(Chaque partie à $k$ éléments donne $k!$ arrangements, d'où la division par $k!$.)

**Cas particuliers.** $\dbinom{n}{0} = 1$, $\dbinom{n}{1} = n$, $\dbinom{n}{2} = \dfrac{n(n - 1)}{2}$.

> **Exemple.** Choisir un comité de $3$ personnes parmi $10$ : $\dbinom{10}{3} = \dfrac{10 \times 9 \times 8}{6} = 120$. Mains de $5$ cartes dans un jeu de $32$ : $\dbinom{32}{5} = 201\,376$.

## 5. Propriétés des coefficients binomiaux

- **Symétrie** : $\dbinom{n}{k} = \dbinom{n}{n - k}$ (choisir les $k$ éléments pris revient à choisir les $n - k$ laissés).
- **Relation de Pascal** : $\dbinom{n}{k} = \dbinom{n - 1}{k - 1} + \dbinom{n - 1}{k}$ pour $1 \leq k \leq n - 1$.
- **Somme** : $\displaystyle\sum_{k=0}^{n} \binom{n}{k} = 2^n$.

*Démonstration de la somme.* On compte les parties d'un ensemble à $n$ éléments de deux façons : il y en a $2^n$ ; en les classant selon leur nombre $k$ d'éléments, il y en a $\sum_k \binom{n}{k}$.

*Démonstration combinatoire de Pascal.* On fixe un élément $a$. Les parties à $k$ éléments qui contiennent $a$ sont $\binom{n-1}{k-1}$ (on choisit les $k - 1$ autres) ; celles qui ne le contiennent pas sont $\binom{n-1}{k}$.

**Triangle de Pascal** (ligne $n$, colonne $k$) :

| $n$ \ $k$ | 0 | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|---|
| 0 | 1 | | | | | |
| 1 | 1 | 1 | | | | |
| 2 | 1 | 2 | 1 | | | |
| 3 | 1 | 3 | 3 | 1 | | |
| 4 | 1 | 4 | 6 | 4 | 1 | |
| 5 | 1 | 5 | 10 | 10 | 5 | 1 |

```python
def ligne_pascal(n):
    ligne = [1]
    for _ in range(n):
        ligne = [1] + [ligne[i] + ligne[i + 1] for i in range(len(ligne) - 1)] + [1]
    return ligne

print(ligne_pascal(6))   # [1, 6, 15, 20, 15, 6, 1]
```

# Exercices

### Exercice 1 · ★☆☆☆☆

Un restaurant propose $3$ entrées, $4$ plats et $2$ desserts.

1. Combien de menus « entrée + plat + dessert » différents peut-on composer ?
2. Un client ne prend qu'**une** chose en plus de son plat : une entrée **ou** un dessert. Combien de choix a-t-il pour ce complément ?

<details><summary>Corrigé</summary>

1. Principe multiplicatif : $3 \times 4 \times 2 = 24$ menus.
2. Principe additif (ensembles disjoints) : $3 + 2 = 5$ choix.

</details>

### Exercice 2 · ★★☆☆☆

Un code de cadenas est formé de $4$ chiffres de $0$ à $9$.

1. Combien y a-t-il de codes ?
2. Combien de codes ont leurs $4$ chiffres distincts ?
3. Combien de codes comportent au moins deux chiffres identiques ?

<details><summary>Corrigé</summary>

1. $4$-uplets de $\{0, \dots, 9\}$ : $10^4 = 10\,000$.
2. Arrangements : $10 \times 9 \times 8 \times 7 = 5040$.
3. Complémentaire : $10\,000 - 5040 = 4960$.

</details>

### Exercice 3 · ★★☆☆☆

Une classe compte $12$ filles et $10$ garçons. On choisit une délégation de $4$ élèves.

1. Combien de délégations sont possibles ?
2. Combien comportent exactement $2$ filles et $2$ garçons ?
3. Combien comportent au moins une fille ?

<details><summary>Corrigé</summary>

1. $\dbinom{22}{4} = 7315$.
2. $\dbinom{12}{2} \times \dbinom{10}{2} = 66 \times 45 = 2970$.
3. On retire les délégations sans fille : $7315 - \dbinom{10}{4} = 7315 - 210 = 7105$.

</details>

### Exercice 4 · ★★★☆☆

1. Démontrer par le calcul la relation de Pascal : $\dbinom{n - 1}{k - 1} + \dbinom{n - 1}{k} = \dbinom{n}{k}$ pour $1 \leq k \leq n - 1$.
2. En déduire la ligne $n = 6$ du triangle de Pascal à partir de la ligne $n = 5$.

<details><summary>Corrigé</summary>

1. $\dbinom{n - 1}{k - 1} + \dbinom{n - 1}{k} = \dfrac{(n - 1)!}{(k - 1)!\,(n - k)!} + \dfrac{(n - 1)!}{k!\,(n - 1 - k)!}$. Au dénominateur commun $k!\,(n - k)!$ : $\dfrac{(n - 1)!\,k + (n - 1)!\,(n - k)}{k!\,(n - k)!} = \dfrac{(n - 1)!\,n}{k!\,(n - k)!} = \dbinom{n}{k}$.
2. Ligne $5$ : $1, 5, 10, 10, 5, 1$. On additionne deux voisins : ligne $6$ : $1, 6, 15, 20, 15, 6, 1$.

</details>

### Exercice 5 · ★★★★☆

Sur un quadrillage, on va du point $(0\,;0)$ au point $(5\,;3)$ par des pas d'une unité vers la droite (D) ou vers le haut (H).

1. Combien de chemins différents existe-t-il ?
2. Combien passent par le point $(2\,;1)$ ?

<details><summary>Corrigé</summary>

1. Un chemin est un mot de $8$ lettres contenant $5$ D et $3$ H ; il est déterminé par la place des $3$ H : $\dbinom{8}{3} = 56$.
2. De $(0\,;0)$ à $(2\,;1)$ : $\dbinom{3}{1} = 3$ chemins ; de $(2\,;1)$ à $(5\,;3)$ : $\dbinom{5}{2} = 10$ chemins. Principe multiplicatif : $30$ chemins.

</details>

### Exercice 6 · ★★★★★

1. Combien de parties de $\{1, 2, \dots, 10\}$ comportent au moins $2$ éléments ?
2. On tire une main de $5$ cartes dans un jeu de $32$ cartes (qui contient $4$ as).
   - Combien de mains contiennent exactement $2$ as ?
   - Combien de mains contiennent au moins un as ?
   - En déduire la probabilité d'avoir au moins un as (arrondie à $10^{-3}$).

<details><summary>Corrigé</summary>

1. Il y a $2^{10} = 1024$ parties ; on retire la partie vide et les $10$ singletons : $1024 - 1 - 10 = 1013$.
2. Il y a $\dbinom{32}{5} = 201\,376$ mains.
   - $2$ as parmi $4$ et $3$ cartes parmi les $28$ autres : $\dbinom{4}{2}\dbinom{28}{3} = 6 \times 3276 = 19\,656$.
   - Complémentaire (aucun as) : $201\,376 - \dbinom{28}{5} = 201\,376 - 98\,280 = 103\,096$.
   - Équiprobabilité : $p = \dfrac{103\,096}{201\,376} \approx 0{,}512$.

</details>

# Automatismes

Répondre de tête, puis vérifier.

1. $5!$ <details><summary>Réponse</summary>$120$</details>
2. $0!$ <details><summary>Réponse</summary>$1$</details>
3. $\dfrac{7!}{5!}$ <details><summary>Réponse</summary>$42$</details>
4. $\dbinom{5}{2}$ <details><summary>Réponse</summary>$10$</details>
5. $\dbinom{10}{8}$ <details><summary>Réponse</summary>$\dbinom{10}{2} = 45$</details>
6. $\dbinom{n}{2}$ en fonction de $n$ <details><summary>Réponse</summary>$\dfrac{n(n - 1)}{2}$</details>
7. Nombre de parties d'un ensemble à $5$ éléments <details><summary>Réponse</summary>$32$</details>
8. Nombre de mots de $3$ lettres sur l'alphabet $\{a, b\}$ <details><summary>Réponse</summary>$2^3 = 8$</details>
9. Résultats possibles en lançant $3$ dés distincts <details><summary>Réponse</summary>$6^3 = 216$</details>
10. Tiercé dans l'ordre parmi $5$ chevaux <details><summary>Réponse</summary>$5 \times 4 \times 3 = 60$</details>
11. Poignées de main échangées entre $6$ personnes <details><summary>Réponse</summary>$\dbinom{6}{2} = 15$</details>
12. Ordre compte, répétitions permises : quel objet ? <details><summary>Réponse</summary>Un $k$-uplet : $n^k$ possibilités</details>

# Fiches méthodes

## Choisir le bon modèle de dénombrement

Se poser deux questions : **l'ordre compte-t-il ?** **Les répétitions sont-elles possibles ?**

| | Répétitions permises | Pas de répétition |
|---|---|---|
| Ordre compte | $k$-uplets : $n^k$ | arrangements : $\dfrac{n!}{(n - k)!}$ |
| Ordre ne compte pas | (hors programme) | combinaisons : $\dbinom{n}{k}$ |

Cas particulier : ranger **tous** les $n$ éléments → permutations, $n!$.

## Compter « au moins un »

Compter le **complémentaire** (« aucun ») puis le retrancher au total : $\text{Card}(\overline{A}) = \text{Card}(E) - \text{Card}(A)$.

## Compter en plusieurs étapes

- Choix successifs indépendants (« et ») : on **multiplie** (principe multiplicatif, ou arbre).
- Cas qui s'excluent (« ou ») : on **additionne** (principe additif).
- Exemple : « exactement $2$ filles et $2$ garçons » $= \dbinom{12}{2} \times \dbinom{10}{2}$.

## Calculer un coefficient binomial à la main

Écrire $\dbinom{n}{k} = \dfrac{n(n - 1)\cdots(n - k + 1)}{k!}$ ($k$ facteurs en haut), utiliser la symétrie si $k > \frac{n}{2}$, et simplifier avant de multiplier.
