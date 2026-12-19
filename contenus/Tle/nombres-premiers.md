# Cours

## 1. Définition

Un entier naturel $p$ est **premier** s'il a exactement deux diviseurs positifs : $1$ et lui-même. Ainsi $0$ et $1$ ne sont pas premiers ; $2$ est le seul nombre premier pair.

Les nombres premiers inférieurs à $50$ : $2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47$.

## 2. Reconnaître un nombre premier

**Propriété.** Tout entier $n \geq 2$ admet au moins un diviseur premier : son plus petit diviseur supérieur ou égal à $2$.

**Propriété.** Si $n \geq 2$ n'est divisible par **aucun nombre premier $p$ tel que $p^2 \leq n$**, alors $n$ est premier.

*Justification.* Si $n = ab$ avec $2 \leq a \leq b$, alors $a^2 \leq ab = n$ : $n$ aurait un diviseur (donc un diviseur premier) inférieur ou égal à $\sqrt{n}$.

> **Exemple.** $211$ : $\sqrt{211} \approx 14{,}5$ ; $211$ n'est divisible ni par $2$, $3$, $5$, $7$, $11$, ni $13$ : il est premier.

Le **crible d'Ératosthène** donne tous les nombres premiers jusqu'à $n$ (voir le chapitre *Notion de liste*).

## 3. Infinité des nombres premiers

**Théorème.** L'ensemble des nombres premiers est infini.

*Démonstration (par l'absurde).* Supposons qu'il n'y ait qu'un nombre fini de nombres premiers $p_1, \dots, p_k$, et posons $N = p_1 p_2 \cdots p_k + 1$. $N \geq 2$ a un diviseur premier $p_i$. Alors $p_i$ divise $N - p_1 \cdots p_k = 1$ : impossible.

## 4. Décomposition en facteurs premiers

**Théorème (admis pour l'unicité).** Tout entier $n \geq 2$ s'écrit de façon unique (à l'ordre près) comme produit de nombres premiers : $n = p_1^{\alpha_1} p_2^{\alpha_2} \cdots p_k^{\alpha_k}$.

> **Exemple.** $360 = 2^3 \times 3^2 \times 5$.

**Diviseurs.** Les diviseurs positifs de $n$ sont les $p_1^{\beta_1} \cdots p_k^{\beta_k}$ avec $0 \leq \beta_i \leq \alpha_i$. Leur nombre est $(\alpha_1 + 1)(\alpha_2 + 1)\cdots(\alpha_k + 1)$. Pour $360$ : $4 \times 3 \times 2 = 24$ diviseurs.

**PGCD.** On prend les facteurs premiers communs, chacun avec le **plus petit** exposant.

## 5. Petit théorème de Fermat

**Théorème.** Si $p$ est premier et si $a$ est un entier non divisible par $p$, alors $a^{p-1} \equiv 1\ [p]$.

**Forme équivalente** : pour tout entier $a$, $a^p \equiv a\ [p]$.

> **Exemple.** Reste de $2^{100}$ modulo $13$ : $2^{12} \equiv 1\ [13]$ et $100 = 12 \times 8 + 4$, donc $2^{100} \equiv 2^4 = 16 \equiv 3\ [13]$.

# Exercices

### Exercice 1 · ★☆☆☆☆

Les nombres $221$ et $211$ sont-ils premiers ?

<details><summary>Corrigé</summary>

$\sqrt{221} \approx 14{,}9$. On teste $2, 3, 5, 7, 11, 13$ : $221 = 13 \times 17$, il n'est pas premier.

$\sqrt{211} \approx 14{,}5$ : aucun des nombres $2, 3, 5, 7, 11, 13$ ne divise $211$, il est premier.

</details>

### Exercice 2 · ★★☆☆☆

Décomposer $1764$ en produit de facteurs premiers. Combien a-t-il de diviseurs positifs ? Est-ce un carré parfait ?

<details><summary>Corrigé</summary>

$1764 = 2 \times 882 = 2^2 \times 441 = 2^2 \times 3^2 \times 49 = 2^2 \times 3^2 \times 7^2$.

Nombre de diviseurs : $3 \times 3 \times 3 = 27$. Tous les exposants sont pairs : $1764 = (2 \times 3 \times 7)^2 = 42^2$.

</details>

### Exercice 3 · ★★☆☆☆

À l'aide des décompositions en facteurs premiers, calculer $\text{PGCD}(360, 756)$.

<details><summary>Corrigé</summary>

$360 = 2^3 \times 3^2 \times 5$ et $756 = 2^2 \times 3^3 \times 7$. Facteurs communs avec le plus petit exposant : $\text{PGCD} = 2^2 \times 3^2 = 36$.

</details>

### Exercice 4 · ★★★☆☆

1. Déterminer le reste de la division de $3^{2026}$ par $11$.
2. Montrer que pour tout entier $n$, $n^7 - n$ est divisible par $7$.

<details><summary>Corrigé</summary>

1. $11$ est premier et ne divise pas $3$ : $3^{10} \equiv 1\ [11]$. $2026 = 10 \times 202 + 6$, donc $3^{2026} \equiv 3^6 = 729\ [11]$. Or $729 = 11 \times 66 + 3$ : le reste est $3$.
2. $7$ est premier : d'après la forme $a^p \equiv a\ [p]$ du petit théorème de Fermat, $n^7 \equiv n\ [7]$, donc $7 \mid n^7 - n$.

</details>

### Exercice 5 · ★★★★☆

Soit $p$ un nombre premier supérieur ou égal à $5$. Montrer que $p^2 - 1$ est divisible par $24$.

<details><summary>Corrigé</summary>

$p^2 - 1 = (p - 1)(p + 1)$.

- $p$ est impair, donc $p - 1$ et $p + 1$ sont deux entiers pairs consécutifs : l'un d'eux est multiple de $4$, donc leur produit est divisible par $2 \times 4 = 8$.
- Parmi les trois entiers consécutifs $p - 1$, $p$, $p + 1$, l'un est multiple de $3$, et ce n'est pas $p$ (premier, différent de $3$) : $3$ divise $(p - 1)(p + 1)$.
- $8$ et $3$ sont premiers entre eux et divisent $p^2 - 1$ : par le corollaire de Gauss, $24 \mid p^2 - 1$.

</details>

### Exercice 6 · ★★★★★

*Nombres de Mersenne.* On note $M_n = 2^n - 1$.

1. Montrer que si $n = ab$ avec $a, b \geq 2$, alors $2^a - 1$ divise $M_n$ (on pourra utiliser $x^b - 1 = (x - 1)(x^{b-1} + \dots + x + 1)$).
2. En déduire que si $M_n$ est premier, alors $n$ est premier.
3. La réciproque est-elle vraie ? (On pourra calculer $M_{11}$ et tester sa divisibilité par $23$.)

<details><summary>Corrigé</summary>

1. Avec $x = 2^a$ : $M_n = (2^a)^b - 1 = (2^a - 1)\left(2^{a(b-1)} + \dots + 2^a + 1\right)$. Donc $2^a - 1$ divise $M_n$.
2. Contraposée : si $n \geq 2$ n'est pas premier, $n = ab$ avec $2 \leq a < n$, et $2^a - 1$ est un diviseur de $M_n$ tel que $1 < 2^a - 1 < M_n$ : $M_n$ n'est pas premier. (Et $M_1 = 1$ n'est pas premier.)
3. Non : $11$ est premier mais $M_{11} = 2047 = 23 \times 89$ n'est pas premier.

</details>

# Automatismes

Répondre de tête, puis vérifier.

1. $1$ est-il premier ? <details><summary>Réponse</summary>Non</details>
2. $91$ est-il premier ? <details><summary>Réponse</summary>Non, $91 = 7 \times 13$</details>
3. $97$ est-il premier ? <details><summary>Réponse</summary>Oui</details>
4. Décomposition de $72$ <details><summary>Réponse</summary>$2^3 \times 3^2$</details>
5. Décomposition de $100$ <details><summary>Réponse</summary>$2^2 \times 5^2$</details>
6. Nombre de diviseurs positifs de $2^3 \times 3^2$ <details><summary>Réponse</summary>$4 \times 3 = 12$</details>
7. Jusqu'où tester les diviseurs premiers de $143$ ? <details><summary>Réponse</summary>Jusqu'à $11$ ($143 = 11 \times 13$)</details>
8. $\text{PGCD}(2^3 \times 5,\ 2 \times 5^2 \times 7)$ <details><summary>Réponse</summary>$2 \times 5 = 10$</details>
9. $a^{12}$ modulo $13$ si $13 \nmid a$ <details><summary>Réponse</summary>$1$</details>
10. $5^{6}$ modulo $7$ <details><summary>Réponse</summary>$1$</details>
11. $n^5 - n$ est toujours divisible par… <details><summary>Réponse</summary>$5$ (Fermat)</details>
12. Nombre de nombres premiers inférieurs à $20$ <details><summary>Réponse</summary>$8$</details>

# Fiches méthodes

## Tester si un nombre est premier

1. Calculer $\sqrt{n}$.
2. Tester la divisibilité par les nombres premiers $2, 3, 5, 7, 11, \dots$ inférieurs ou égaux à $\sqrt{n}$ (critères de divisibilité pour $2$, $3$, $5$, $11$).
3. Aucun ne divise $n$ : $n$ est premier.

## Décomposer en facteurs premiers

Diviser successivement par $2$ tant que possible, puis par $3$, $5$, $7$… jusqu'à obtenir $1$. Écrire le résultat avec des puissances.

## Utiliser le petit théorème de Fermat

1. Vérifier que $p$ est **premier** et que $p$ ne divise pas $a$.
2. $a^{p-1} \equiv 1\ [p]$ : diviser l'exposant par $p - 1$ et ne garder que le reste.
3. Pour montrer « $p \mid a^p - a$ pour tout $a$ », utiliser la forme $a^p \equiv a\ [p]$.

## Montrer une divisibilité par un produit

Pour montrer que $24 \mid N$, montrer que $3 \mid N$ et $8 \mid N$, puis invoquer le corollaire de Gauss ($3$ et $8$ premiers entre eux).
