# Cours

## 1. Division euclidienne, multiples et diviseurs

**Définition.** Effectuer la **division euclidienne** d'un entier positif $a$ par un entier strictement positif $b$, c'est trouver les entiers $q$ (le quotient) et $r$ (le reste) tels que
$$a = b \times q + r \quad \text{avec} \quad 0 \leq r < b.$$

> **Exemple.** $137 = 12 \times 11 + 5$ et $5 < 12$ : le quotient de $137$ par $12$ est $11$ et le reste est $5$.

**Définition.** Si le reste est nul, c'est-à-dire si $a = b \times q$, on dit que $a$ est un **multiple** de $b$, que $b$ est un **diviseur** de $a$, ou que $a$ est **divisible** par $b$.

> **Exemple.** $91 = 7 \times 13$ : $91$ est un multiple de $7$ et de $13$ ; $7$ et $13$ sont des diviseurs de $91$.

**Nombres pairs et impairs.** Un nombre pair s'écrit $2n$ et un nombre impair s'écrit $2n + 1$, avec $n$ entier.

## 2. Critères de divisibilité

Un nombre entier est divisible :

- par $2$ si son chiffre des unités est $0$, $2$, $4$, $6$ ou $8$ ;
- par $5$ si son chiffre des unités est $0$ ou $5$ ;
- par $10$ si son chiffre des unités est $0$ ;
- par $3$ si la somme de ses chiffres est divisible par $3$ ;
- par $9$ si la somme de ses chiffres est divisible par $9$.

> **Exemple.** $4\,725$ : il se termine par $5$, donc il est divisible par $5$. La somme de ses chiffres est $4 + 7 + 2 + 5 = 18$, donc il est divisible par $3$ et par $9$. Il n'est pas divisible par $2$.

**Pourquoi le critère par $9$ fonctionne-t-il ?** Sur un nombre à trois chiffres $c$, $d$, $u$ : $100c + 10d + u = 99c + 9d + (c + d + u)$. Comme $99c + 9d$ est un multiple de $9$, le nombre est divisible par $9$ exactement lorsque $c + d + u$ l'est.

## 3. Nombres premiers

**Définition.** Un **nombre premier** est un entier positif qui a exactement **deux** diviseurs : $1$ et lui-même.

Les nombres premiers inférieurs à $30$ sont : $2$, $3$, $5$, $7$, $11$, $13$, $17$, $19$, $23$, $29$.

- $1$ n'est pas premier (il n'a qu'un seul diviseur).
- $2$ est le seul nombre premier pair.

**Tester si un nombre est premier.** On essaie de le diviser par les nombres premiers $2$, $3$, $5$, $7$… On peut s'arrêter dès que le carré du nombre testé dépasse le nombre étudié.

> **Exemple.** $97$ n'est divisible ni par $2$, ni par $3$, ni par $5$, ni par $7$. Comme $11^2 = 121 > 97$, on s'arrête : $97$ est premier.

## 4. Décomposition en facteurs premiers

**Propriété.** Tout entier supérieur ou égal à $2$ s'écrit comme un produit de facteurs premiers. Cette décomposition est unique, à l'ordre des facteurs près.

> **Exemple.** $360 = 2 \times 180 = 2 \times 2 \times 90 = 2 \times 2 \times 2 \times 45 = 2^3 \times 3^2 \times 5$.

On peut présenter le calcul en divisant par les nombres premiers dans l'ordre croissant :

| Nombre | Diviseur premier |
|---|---|
| $360$ | $2$ |
| $180$ | $2$ |
| $90$ | $2$ |
| $45$ | $3$ |
| $15$ | $3$ |
| $5$ | $5$ |
| $1$ | |

La décomposition donne accès à tous les diviseurs. Ceux de $12 = 2^2 \times 3$ sont $1$, $2$, $4$, $3$, $6$ et $12$.

## 5. Simplifier des fractions

En décomposant le numérateur et le dénominateur en facteurs premiers, on voit tous les facteurs communs : on obtient directement la fraction irréductible.

> **Exemple.** $\dfrac{252}{360} = \dfrac{2^2 \times 3^2 \times 7}{2^3 \times 3^2 \times 5} = \dfrac{7}{2 \times 5} = \dfrac{7}{10}$.

Pour additionner des fractions, le plus petit multiple commun des dénominateurs fournit le dénominateur le plus simple.

> **Exemple.** $\dfrac{1}{12} + \dfrac{1}{18}$ : $12 = 2^2 \times 3$ et $18 = 2 \times 3^2$, donc le plus petit multiple commun est $2^2 \times 3^2 = 36$, et $\dfrac{3}{36} + \dfrac{2}{36} = \dfrac{5}{36}$.

## 6. Problèmes de partage et d'engrenages

**Partager en lots identiques.** Si on veut répartir $a$ objets d'une sorte et $b$ objets d'une autre en lots tous identiques, sans reste, le nombre de lots doit diviser $a$ et $b$. Le plus grand nombre de lots possible est le **plus grand diviseur commun** : le produit des facteurs premiers communs, chacun pris avec le plus petit exposant.

> **Exemple.** $84 = 2^2 \times 3 \times 7$ et $60 = 2^2 \times 3 \times 5$ : le plus grand diviseur commun est $2^2 \times 3 = 12$.

**Retrouver une position ou une coïncidence.** Deux phénomènes périodiques se produisent ensemble à chaque multiple commun de leurs périodes. Le premier rendez-vous est donné par le **plus petit multiple commun** : on prend tous les facteurs premiers, chacun avec le plus grand exposant.

> **Exemple.** Deux roues dentées de $12$ et $18$ dents s'engrènent. Elles retrouvent leur position de départ quand le nombre de dents passées est un multiple commun de $12$ et $18$, la première fois après $36$ dents. La première a alors fait $3$ tours et la seconde $2$ tours.

# Exercices

### Exercice 1 · ★☆☆☆☆ — Critères

Parmi $135$, $248$, $630$, $1\,107$ et $2\,025$, quels nombres sont divisibles par $2$ ? par $3$ ? par $5$ ? par $9$ ?

<details><summary>Corrigé</summary>

- Par $2$ : $248$ et $630$.
- Par $5$ : $135$, $630$ et $2\,025$.
- Sommes des chiffres : $135 \to 9$ ; $248 \to 14$ ; $630 \to 9$ ; $1\,107 \to 9$ ; $2\,025 \to 9$.
- Par $3$ et par $9$ : $135$, $630$, $1\,107$ et $2\,025$.

</details>

### Exercice 2 · ★☆☆☆☆ — Division euclidienne

1. Effectuer la division euclidienne de $250$ par $17$.
2. Un professeur répartit $250$ feuilles en paquets de $17$. Combien de paquets complets obtient-il ? Combien de feuilles restent ?

<details><summary>Corrigé</summary>

1. $17 \times 14 = 238$ et $250 - 238 = 12$, donc $250 = 17 \times 14 + 12$ avec $12 < 17$.
2. Il obtient $14$ paquets complets et il reste $12$ feuilles.

</details>

### Exercice 3 · ★★☆☆☆ — Premier ou non ?

Les nombres suivants sont-ils premiers ? Justifier : $51$ ; $67$ ; $87$ ; $101$ ; $143$.

<details><summary>Corrigé</summary>

- $51 = 3 \times 17$ : non premier.
- $67$ : ni $2$, ni $3$, ni $5$, ni $7$ ne le divisent et $11^2 = 121 > 67$ : premier.
- $87 = 3 \times 29$ : non premier.
- $101$ : ni $2$, ni $3$, ni $5$, ni $7$ ne le divisent et $11^2 = 121 > 101$ : premier.
- $143 = 11 \times 13$ : non premier.

</details>

### Exercice 4 · ★★☆☆☆ — Décompositions

1. Décomposer en produit de facteurs premiers : $90$, $168$, $300$.
2. En déduire la forme irréductible de $\dfrac{90}{168}$ et de $\dfrac{168}{300}$.

<details><summary>Corrigé</summary>

1. $90 = 2 \times 3^2 \times 5$ ; $168 = 2^3 \times 3 \times 7$ ; $300 = 2^2 \times 3 \times 5^2$.
2. $\dfrac{90}{168} = \dfrac{2 \times 3^2 \times 5}{2^3 \times 3 \times 7} = \dfrac{3 \times 5}{2^2 \times 7} = \dfrac{15}{28}$ ; $\dfrac{168}{300} = \dfrac{2^3 \times 3 \times 7}{2^2 \times 3 \times 5^2} = \dfrac{14}{25}$.

</details>

### Exercice 5 · ★★☆☆☆ — Tous les diviseurs

1. Écrire la liste des diviseurs de $48$ et celle des diviseurs de $72$.
2. Quel est leur plus grand diviseur commun ?

<details><summary>Corrigé</summary>

1. Diviseurs de $48$ : $1, 2, 3, 4, 6, 8, 12, 16, 24, 48$. Diviseurs de $72$ : $1, 2, 3, 4, 6, 8, 9, 12, 18, 24, 36, 72$.
2. Le plus grand diviseur commun est $24$.

</details>

### Exercice 6 · ★★★☆☆ — Les ballotins

Un chocolatier a $126$ chocolats noirs et $90$ chocolats au lait. Il veut composer des ballotins tous identiques en utilisant tous les chocolats.

1. Peut-il composer $15$ ballotins ? $9$ ballotins ?
2. Quel est le plus grand nombre de ballotins possible ? Quelle est alors la composition de chacun ?

<details><summary>Corrigé</summary>

1. $126 = 15 \times 8 + 6$ : non, $15$ ne divise pas $126$. En revanche $126 = 9 \times 14$ et $90 = 9 \times 10$ : oui, avec $14$ noirs et $10$ au lait par ballotin.
2. $126 = 2 \times 3^2 \times 7$ et $90 = 2 \times 3^2 \times 5$. Le plus grand diviseur commun est $2 \times 3^2 = 18$ : il peut faire $18$ ballotins, contenant chacun $126 \div 18 = 7$ chocolats noirs et $90 \div 18 = 5$ chocolats au lait.

</details>

### Exercice 7 · ★★★☆☆ — Les bus

À $8$ h, un bus de la ligne A et un bus de la ligne B partent ensemble du terminus. Un bus de la ligne A part toutes les $15$ minutes, un bus de la ligne B toutes les $18$ minutes. À quelle heure deux bus partiront-ils de nouveau ensemble ?

<details><summary>Corrigé</summary>

$15 = 3 \times 5$ et $18 = 2 \times 3^2$ : le plus petit multiple commun est $2 \times 3^2 \times 5 = 90$. Ils repartiront ensemble $90$ minutes plus tard, à $9$ h $30$.

</details>

### Exercice 8 · ★★★☆☆ — L'engrenage

Une roue A de $40$ dents entraîne une roue B de $24$ dents.

1. Au bout de combien de tours de chaque roue retrouvent-elles pour la première fois leur position initiale ?
2. Pendant que A fait $60$ tours, combien de tours B fait-elle ?

<details><summary>Corrigé</summary>

1. $40 = 2^3 \times 5$ et $24 = 2^3 \times 3$ : le plus petit multiple commun est $2^3 \times 3 \times 5 = 120$. La roue A fait $120 \div 40 = 3$ tours et la roue B $120 \div 24 = 5$ tours.
2. $60 = 20 \times 3$, donc B fait $20 \times 5 = 100$ tours.

</details>

### Exercice 9 · ★★★★☆ — Démontrer avec la parité

1. Démontrer que la somme de deux nombres impairs est un nombre pair.
2. Démontrer que la somme de trois entiers consécutifs est un multiple de $3$.
3. La somme de quatre entiers consécutifs est-elle un multiple de $4$ ?

<details><summary>Corrigé</summary>

1. Deux nombres impairs s'écrivent $2n + 1$ et $2m + 1$. Leur somme est $2n + 2m + 2 = 2(n + m + 1)$ : c'est un nombre pair.
2. $n + (n + 1) + (n + 2) = 3n + 3 = 3(n + 1)$ : c'est un multiple de $3$.
3. Non : $1 + 2 + 3 + 4 = 10$, qui n'est pas un multiple de $4$. Un seul contre-exemple suffit.

</details>

### Exercice 10 · ★★★★☆ — Le carrelage

Un sol rectangulaire mesure $4{,}55$ m sur $3{,}85$ m. On veut le recouvrir de dalles carrées identiques, sans découpe, dont le côté est un nombre entier de centimètres, le plus grand possible.

1. Quel est le côté des dalles ?
2. Combien de dalles faut-il ?

<details><summary>Corrigé</summary>

1. En centimètres : $455 = 5 \times 7 \times 13$ et $385 = 5 \times 7 \times 11$. Le côté doit diviser $455$ et $385$ : le plus grand possible est $5 \times 7 = 35$ cm.
2. $455 \div 35 = 13$ et $385 \div 35 = 11$ : il faut $13 \times 11 = 143$ dalles.

</details>

### Exercice 11 · ★★★★★ — Le reste mystérieux

Un club compte entre $100$ et $200$ membres. Quand on les range par $6$, par $8$ ou par $10$, il reste toujours $1$ personne. Combien y a-t-il de membres ?

<details><summary>Corrigé</summary>

Notons $N$ le nombre de membres. Dans chaque cas le reste est $1$, donc $N - 1$ est divisible par $6$, par $8$ et par $10$ : c'est un multiple commun de ces trois nombres.

$6 = 2 \times 3$, $8 = 2^3$ et $10 = 2 \times 5$ : le plus petit multiple commun est $2^3 \times 3 \times 5 = 120$. Les multiples communs sont $120$, $240$, …

Comme $N$ est entre $100$ et $200$, $N - 1 = 120$ et $N = 121$. Vérification : $121 = 6 \times 20 + 1 = 8 \times 15 + 1 = 10 \times 12 + 1$.

</details>

# Automatismes

Répondre de tête, puis vérifier.

1. $735$ est-il divisible par $5$ ? <details><summary>Réponse</summary>Oui, il se termine par $5$.</details>
2. $412$ est-il divisible par $3$ ? <details><summary>Réponse</summary>Non : $4 + 1 + 2 = 7$.</details>
3. $981$ est-il divisible par $9$ ? <details><summary>Réponse</summary>Oui : $9 + 8 + 1 = 18$.</details>
4. Décomposer $60$ en facteurs premiers <details><summary>Réponse</summary>$2^2 \times 3 \times 5$</details>
5. Décomposer $45$ en facteurs premiers <details><summary>Réponse</summary>$3^2 \times 5$</details>
6. $39$ est-il premier ? <details><summary>Réponse</summary>Non : $39 = 3 \times 13$.</details>
7. Tous les diviseurs de $20$ <details><summary>Réponse</summary>$1, 2, 4, 5, 10, 20$</details>
8. Reste de la division de $50$ par $7$ <details><summary>Réponse</summary>$1$, car $50 = 7 \times 7 + 1$</details>
9. Simplifier $\dfrac{15}{35}$ <details><summary>Réponse</summary>$\dfrac{3}{7}$</details>
10. Simplifier $\dfrac{63}{14}$ <details><summary>Réponse</summary>$\dfrac{9}{2}$</details>
11. Un dénominateur commun à $\dfrac{1}{6}$ et $\dfrac{1}{9}$ <details><summary>Réponse</summary>$18$</details>
12. Le premier nombre premier après $31$ <details><summary>Réponse</summary>$37$</details>
13. Plus grand diviseur commun de $12$ et $18$ <details><summary>Réponse</summary>$6$</details>
14. Plus petit multiple commun de $4$ et $6$ <details><summary>Réponse</summary>$12$</details>
15. Écriture générale d'un nombre impair <details><summary>Réponse</summary>$2n + 1$ avec $n$ entier</details>

# Fiches méthodes

## Savoir si un nombre est premier

1. Tester les critères de divisibilité par $2$, $3$ et $5$.
2. Diviser ensuite par $7$, $11$, $13$…
3. S'arrêter dès que le carré du diviseur testé dépasse le nombre. Si aucune division ne tombe juste, le nombre est premier.

**Exemple.** $113$ n'est divisible ni par $2$, ni par $3$, ni par $5$, ni par $7$, et $11^2 = 121 > 113$ : $113$ est premier.

## Décomposer un nombre en facteurs premiers

1. Diviser par $2$ autant de fois que possible.
2. Continuer avec $3$, puis $5$, $7$, $11$… jusqu'à obtenir $1$.
3. Écrire le produit des diviseurs utilisés, avec des puissances.

**Exemple.** $140 \to 70 \to 35 \to 7 \to 1$ avec les diviseurs $2, 2, 5, 7$ : $140 = 2^2 \times 5 \times 7$.

## Trouver le plus grand diviseur commun

1. Décomposer les deux nombres en facteurs premiers.
2. Garder les facteurs **communs**, avec le plus **petit** exposant.
3. Faire le produit.

**Exemple.** $72 = 2^3 \times 3^2$ et $60 = 2^2 \times 3 \times 5$ : on garde $2^2 \times 3 = 12$.

## Trouver le plus petit multiple commun

1. Décomposer les deux nombres en facteurs premiers.
2. Garder **tous** les facteurs, avec le plus **grand** exposant.
3. Faire le produit. Pour de petits nombres, on peut aussi écrire la liste des multiples.

**Exemple.** $72 = 2^3 \times 3^2$ et $60 = 2^2 \times 3 \times 5$ : on garde $2^3 \times 3^2 \times 5 = 360$.
