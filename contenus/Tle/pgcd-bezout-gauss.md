# Cours

## 1. PGCD de deux entiers

Soient $a$ et $b$ deux entiers non tous les deux nuls. Le **PGCD** de $a$ et $b$, noté $\text{PGCD}(a, b)$, est le plus grand entier naturel qui divise à la fois $a$ et $b$.

- $\text{PGCD}(a, b) = \text{PGCD}(|a|, |b|)$ et $\text{PGCD}(a, 0) = |a|$.
- Si $b \mid a$, alors $\text{PGCD}(a, b) = |b|$.
- **Lemme d'Euclide** : si $a = bq + r$, alors $\text{PGCD}(a, b) = \text{PGCD}(b, r)$ (les diviseurs communs à $a$ et $b$ sont ceux communs à $b$ et $r$).

## 2. Algorithme d'Euclide

On effectue des divisions euclidiennes successives : on divise $a$ par $b$, puis $b$ par le reste, etc. Le **PGCD est le dernier reste non nul**.

> **Exemple.** $\text{PGCD}(252, 198)$ :
> $252 = 198 \times 1 + 54$ ; $198 = 54 \times 3 + 36$ ; $54 = 36 \times 1 + 18$ ; $36 = 18 \times 2 + 0$. Donc $\text{PGCD}(252, 198) = 18$.

```python
def pgcd(a, b):
    while b != 0:
        a, b = b, a % b
    return a
```

## 3. Entiers premiers entre eux, théorème de Bézout

$a$ et $b$ sont **premiers entre eux** si $\text{PGCD}(a, b) = 1$ (leurs seuls diviseurs communs sont $1$ et $-1$).

**Identité de Bézout.** Si $d = \text{PGCD}(a, b)$, il existe des entiers $u$ et $v$ tels que $au + bv = d$.

*Démonstration.* L'ensemble des entiers strictement positifs de la forme $au + bv$ est non vide ; il a un plus petit élément $m = au_0 + bv_0$. La division de $a$ par $m$ donne un reste $r = a - qm$, qui est encore de la forme $au + bv$ et vérifie $0 \leq r < m$ : par minimalité, $r = 0$, donc $m \mid a$. De même $m \mid b$, donc $m \leq d$. Or $d$ divise $a$ et $b$, donc $d \mid m$ et $d \leq m$. Ainsi $m = d$.

**Théorème de Bézout.** $a$ et $b$ sont premiers entre eux si et seulement s'il existe des entiers $u$, $v$ tels que $au + bv = 1$.

**Conséquence.** Tout diviseur commun à $a$ et $b$ divise leur PGCD.

> **Exemple (remonter l'algorithme d'Euclide).** $18 = 54 - 36 = 54 - (198 - 3 \times 54) = 4 \times 54 - 198 = 4(252 - 198) - 198 = 4 \times 252 - 5 \times 198$.

## 4. Théorème de Gauss

**Théorème.** Si $a$ divise $bc$ et si $a$ est premier avec $b$, alors $a$ divise $c$.

*Démonstration.* Par Bézout, $au + bv = 1$, donc $c = acu + bcv$. Or $a$ divise $acu$ et $bc$ : il divise la somme $c$.

**Corollaire.** Si $a$ et $b$ sont premiers entre eux et divisent tous deux $n$, alors $ab$ divise $n$.

## 5. Équations diophantiennes $ax + by = c$

On cherche les solutions **entières** $(x, y)$.

- Elle a des solutions si et seulement si $\text{PGCD}(a, b)$ divise $c$.
- **Méthode** (cas $a$, $b$ premiers entre eux) : trouver une solution particulière $(x_0, y_0)$, soustraire pour obtenir $a(x - x_0) = -b(y - y_0)$, puis appliquer Gauss. On obtient $x = x_0 + bk$, $y = y_0 - ak$, $k \in \mathbb{Z}$.

# Exercices

### Exercice 1 · ★☆☆☆☆

Calculer $\text{PGCD}(84, 120)$ avec l'algorithme d'Euclide.

<details><summary>Corrigé</summary>

$120 = 84 \times 1 + 36$ ; $84 = 36 \times 2 + 12$ ; $36 = 12 \times 3 + 0$. Donc $\text{PGCD}(84, 120) = 12$.

</details>

### Exercice 2 · ★★☆☆☆

Montrer que pour tout entier naturel $n$, les entiers $2n + 1$ et $3n + 2$ sont premiers entre eux.

<details><summary>Corrigé</summary>

$3(2n + 1) - 2(3n + 2) = 6n + 3 - 6n - 4 = -1$, donc $(2n + 1) \times (-3) + (3n + 2) \times 2 = 1$. D'après le théorème de Bézout, ils sont premiers entre eux.

</details>

### Exercice 3 · ★★☆☆☆

1. Déterminer un couple d'entiers $(u, v)$ tel que $17u + 5v = 1$.
2. En déduire un inverse de $5$ modulo $17$, puis résoudre $5x \equiv 3\ [17]$.

<details><summary>Corrigé</summary>

1. $17 = 5 \times 3 + 2$ ; $5 = 2 \times 2 + 1$. Donc $1 = 5 - 2 \times 2 = 5 - 2(17 - 3 \times 5) = 7 \times 5 - 2 \times 17$ : $(u, v) = (-2, 7)$.
2. $5 \times 7 = 1 + 2 \times 17 \equiv 1\ [17]$ : $7$ est un inverse de $5$. Alors $x \equiv 7 \times 3 = 21 \equiv 4\ [17]$.

</details>

### Exercice 4 · ★★★☆☆

Résoudre dans $\mathbb{Z}^2$ l'équation $7x + 4y = 3$.

<details><summary>Corrigé</summary>

$7 \times (-1) + 4 \times 2 = 1$, donc $(x_0, y_0) = (-3, 6)$ est une solution particulière.

Si $(x, y)$ est solution : $7(x + 3) + 4(y - 6) = 0$, soit $7(x + 3) = -4(y - 6)$. $4$ divise $7(x + 3)$ et est premier avec $7$ : par Gauss, $4 \mid x + 3$, donc $x = -3 + 4k$. Alors $y = 6 - 7k$.

Réciproquement, $7(-3 + 4k) + 4(6 - 7k) = 3$. Solutions : $(-3 + 4k\,;6 - 7k)$, $k \in \mathbb{Z}$.

</details>

### Exercice 5 · ★★★★☆

Un élève dépense exactement $100$ € en achetant des cahiers à $7$ € et des stylos à $4$ €. Combien a-t-il pu acheter de cahiers et de stylos ?

<details><summary>Corrigé</summary>

On résout $7x + 4y = 100$ avec $x, y \geq 0$. Comme $7 \times (-1) + 4 \times 2 = 1$, une solution particulière est $(-100, 200)$, et comme à l'exercice 4 : $x = -100 + 4k$, $y = 200 - 7k$.

$x \geq 0 \iff k \geq 25$ et $y \geq 0 \iff k \leq 28$. Donc $k \in \{25, 26, 27, 28\}$ : $(0\,;25)$, $(4\,;18)$, $(8\,;11)$, $(12\,;4)$.

</details>

### Exercice 6 · ★★★★★

1. Démontrer le corollaire du théorème de Gauss : si $a$ et $b$ sont premiers entre eux et divisent $n$, alors $ab \mid n$.
2. Déterminer les entiers naturels $n$ tels que $n \equiv 2\ [4]$ et $n \equiv 5\ [9]$.

<details><summary>Corrigé</summary>

1. $n = ak$. Alors $b \mid ak$ et $b$ est premier avec $a$ : par Gauss, $b \mid k$, donc $k = bk'$ et $n = abk'$.
2. $n = 2 + 4k$ et $2 + 4k \equiv 5\ [9] \iff 4k \equiv 3\ [9]$. Comme $4 \times 7 = 28 \equiv 1\ [9]$, $k \equiv 21 \equiv 3\ [9]$, soit $k = 3 + 9m$ et $n = 14 + 36m$.

   Réciproquement $14 + 36m$ convient. Solutions : $n \equiv 14\ [36]$, c'est-à-dire $14, 50, 86, \dots$ (cohérent avec le 1 : $4$ et $9$ premiers entre eux, $36 = 4 \times 9$).

</details>

# Automatismes

Répondre de tête, puis vérifier.

1. $\text{PGCD}(12, 18)$ <details><summary>Réponse</summary>$6$</details>
2. $\text{PGCD}(17, 51)$ <details><summary>Réponse</summary>$17$</details>
3. $\text{PGCD}(35, 24)$ <details><summary>Réponse</summary>$1$</details>
4. $\text{PGCD}(n, n + 1)$ <details><summary>Réponse</summary>$1$ (car $(n + 1) - n = 1$)</details>
5. $\text{PGCD}(0, 9)$ <details><summary>Réponse</summary>$9$</details>
6. Un couple $(u, v)$ avec $3u + 2v = 1$ <details><summary>Réponse</summary>$(1, -1)$</details>
7. $15x + 6y = 4$ a-t-elle des solutions entières ? <details><summary>Réponse</summary>Non : $\text{PGCD} = 3$ ne divise pas $4$</details>
8. $5 \mid 3n$ : que peut-on dire de $n$ ? <details><summary>Réponse</summary>$5 \mid n$ (Gauss)</details>
9. $2 \mid n$ et $3 \mid n$ : alors ? <details><summary>Réponse</summary>$6 \mid n$</details>
10. $4 \mid n$ et $6 \mid n$ : a-t-on $24 \mid n$ ? <details><summary>Réponse</summary>Non ($n = 12$) : $4$ et $6$ ne sont pas premiers entre eux</details>
11. Dernière étape de l'algorithme d'Euclide <details><summary>Réponse</summary>Le PGCD est le dernier reste non nul</details>
12. Inverse de $2$ modulo $9$ <details><summary>Réponse</summary>$5$</details>

# Fiches méthodes

## Calculer un PGCD et un couple de Bézout

1. Algorithme d'Euclide : diviser, puis diviser le diviseur par le reste, jusqu'à un reste nul.
2. Le PGCD est le **dernier reste non nul**.
3. Pour Bézout, **remonter** les égalités : exprimer chaque reste à partir des deux nombres précédents, en partant de l'avant-dernière ligne.

## Montrer que deux expressions sont premières entre elles

Trouver une combinaison linéaire qui vaut $1$ (ou $-1$) : éliminer $n$ en multipliant chaque expression par le coefficient de $n$ de l'autre.

## Résoudre $ax + by = c$

1. Vérifier que $\text{PGCD}(a, b)$ divise $c$ ; diviser par ce PGCD si besoin.
2. Trouver une solution particulière $(x_0, y_0)$ (évidente, ou par Bézout multipliée par $c$).
3. Soustraire : $a(x - x_0) = -b(y - y_0)$.
4. Gauss : $b \mid x - x_0$, d'où $x = x_0 + bk$, puis $y = y_0 - ak$.
5. Vérifier la réciproque et conclure.

## Utiliser le théorème de Gauss

Il faut **toujours** justifier que les nombres sont premiers entre eux avant d'appliquer Gauss ou son corollaire.
