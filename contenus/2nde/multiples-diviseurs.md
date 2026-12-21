# Cours

## 1. Entiers naturels et entiers relatifs

On note $\mathbb{N}$ l'ensemble des **entiers naturels** $0$, $1$, $2$, $3$… et $\mathbb{Z}$ l'ensemble des **entiers relatifs** $\dots, -3, -2, -1, 0, 1, 2, 3, \dots$ On a $\mathbb{N} \subset \mathbb{Z}$.

> **Exemple.** $-4 \in \mathbb{Z}$ mais $-4 \notin \mathbb{N}$ ; $\dfrac{18}{6} = 3 \in \mathbb{N}$ ; $\dfrac{7}{2} \notin \mathbb{Z}$.

## 2. Multiples et diviseurs

**Définition.** Soient $a$ et $b$ deux entiers relatifs. On dit que $a$ est un **multiple** de $b$ s'il existe un entier relatif $k$ tel que $a = k \times b$. On dit alors aussi que $b$ est un **diviseur** de $a$, ou que $b$ **divise** $a$ (pour $b \neq 0$).

> **Exemple.** $91 = 7 \times 13$ : $91$ est un multiple de $7$ et de $13$ ; $7$ et $13$ sont des diviseurs de $91$. $-45 = (-3) \times 15$ est un multiple de $15$. $0 = 0 \times b$ est multiple de tout entier.

**Critères de divisibilité (rappels).** Un entier est divisible par $2$ si son chiffre des unités est pair ; par $5$ s'il se termine par $0$ ou $5$ ; par $10$ s'il se termine par $0$ ; par $3$ (resp. $9$) si la somme de ses chiffres est divisible par $3$ (resp. $9$).

**Propriété.** Pour une valeur numérique de $a$, la somme de deux multiples de $a$ est un multiple de $a$.

*Démonstration.* Soient $m$ et $n$ deux multiples de $a$ : il existe des entiers $k$ et $k'$ tels que $m = ka$ et $n = k'a$. Alors $m + n = ka + k'a = (k + k')a$, et $k + k'$ est un entier. Donc $m + n$ est un multiple de $a$.

> **Exemple.** $35$ et $56$ sont multiples de $7$ ; $35 + 56 = 91 = 7 \times (5 + 8)$ aussi. De même, la différence de deux multiples de $a$ est un multiple de $a$.

## 3. Nombres pairs et impairs

**Définition.** Un entier $n$ est **pair** s'il est multiple de $2$, c'est-à-dire s'il s'écrit $n = 2k$ avec $k$ entier. Il est **impair** sinon ; il s'écrit alors $n = 2k + 1$ avec $k$ entier.

**Propriété.** Le carré d'un nombre impair est impair.

*Démonstration.* Soit $n$ un entier impair : $n = 2k + 1$ avec $k$ entier. Alors
$$n^2 = (2k + 1)^2 = 4k^2 + 4k + 1 = 2(2k^2 + 2k) + 1,$$
et $2k^2 + 2k$ est un entier. Donc $n^2$ est impair.

**Conséquence.** Si $n^2$ est pair, alors $n$ est pair (sinon $n$ serait impair et $n^2$ aussi). Ce résultat sert à démontrer que $\sqrt{2}$ est irrationnel.

> **Exemple.** La somme de deux impairs est paire : $(2k + 1) + (2k' + 1) = 2(k + k' + 1)$.

## 4. Nombres premiers

**Définition.** Un entier naturel est **premier** s'il admet exactement deux diviseurs positifs : $1$ et lui-même. Ainsi $1$ n'est pas premier.

Les nombres premiers inférieurs à $50$ sont : $2$, $3$, $5$, $7$, $11$, $13$, $17$, $19$, $23$, $29$, $31$, $37$, $41$, $43$, $47$.

**Test de primalité.** Pour savoir si $n \geq 2$ est premier, il suffit de tester sa divisibilité par les entiers $d$ tels que $2 \leq d$ et $d^2 \leq n$ : si $n = d \times d'$ avec $2 \leq d \leq d'$, alors $d^2 \leq n$.

> **Exemple.** $97$ : $\sqrt{97} \approx 9{,}8$ ; $97$ n'est divisible ni par $2$, ni par $3$, ni par $5$, ni par $7$ : il est premier. En revanche $91 = 7 \times 13$ n'est pas premier.

**Décomposition.** Tout entier $n \geq 2$ s'écrit comme produit de nombres premiers, de façon unique à l'ordre près.

> **Exemple.** $360 = 2^3 \times 3^2 \times 5$ ; $84 = 2^2 \times 3 \times 7$.

## 5. Fractions irréductibles

**Définition.** Une fraction $\dfrac{a}{b}$ est **irréductible** lorsque $a$ et $b$ n'ont pas d'autre diviseur positif commun que $1$. On présente toujours un résultat fractionnaire sous forme irréductible.

Pour simplifier, on divise numérateur et dénominateur par leurs facteurs premiers communs (ou directement par leur plus grand diviseur commun).

> **Exemple.** $\dfrac{84}{126} = \dfrac{2^2 \times 3 \times 7}{2 \times 3^2 \times 7} = \dfrac{2}{3}$.

> **Exemple.** $\dfrac{5}{6} + \dfrac{7}{15} = \dfrac{25}{30} + \dfrac{14}{30} = \dfrac{39}{30} = \dfrac{13}{10}$ (dénominateur commun : $30$, plus petit multiple commun de $6$ et $15$).

## 6. Algorithme : multiples et nombres premiers

```python
def est_multiple(a, b):
    """a est-il multiple de b ? (b non nul)"""
    return a % b == 0

def plus_grand_multiple(a, b):
    """Plus grand multiple de a inférieur ou égal à b (a > 0, b >= 0)"""
    m = 0
    while m + a <= b:
        m = m + a
    return m

def est_premier(n):
    if n < 2:
        return False
    d = 2
    while d * d <= n:
        if n % d == 0:
            return False
        d = d + 1
    return True

print(est_multiple(91, 7))            # True
print(plus_grand_multiple(7, 100))    # 98
print([n for n in range(50) if est_premier(n)])
```

L'opérateur `%` donne le reste de la division euclidienne : `a % b == 0` signifie que $a$ est multiple de $b$.

# Exercices

### Exercice 1 · ★☆☆☆☆ — Vrai ou faux

Justifier chaque réponse.

- a) $91$ est un multiple de $7$.
- b) $6$ est un diviseur de $84$.
- c) $-45$ est un multiple de $15$.
- d) $0$ est un multiple de $13$.
- e) $1\,001$ est divisible par $11$.
- f) $2\,024$ est divisible par $3$.

<details><summary>Corrigé</summary>

a) Vrai : $91 = 7 \times 13$.

b) Vrai : $84 = 6 \times 14$.

c) Vrai : $-45 = 15 \times (-3)$.

d) Vrai : $0 = 13 \times 0$.

e) Vrai : $1\,001 = 11 \times 91$.

f) Faux : la somme des chiffres $2 + 0 + 2 + 4 = 8$ n'est pas divisible par $3$.

</details>

### Exercice 2 · ★☆☆☆☆ — Lister des diviseurs

Donner la liste des diviseurs positifs de $36$, puis de $60$. Quels sont leurs diviseurs communs ?

<details><summary>Corrigé</summary>

On cherche les produits par paires : $36 = 1 \times 36 = 2 \times 18 = 3 \times 12 = 4 \times 9 = 6 \times 6$.

- Diviseurs de $36$ : $1, 2, 3, 4, 6, 9, 12, 18, 36$ (neuf diviseurs).
- Diviseurs de $60$ : $1, 2, 3, 4, 5, 6, 10, 12, 15, 20, 30, 60$ (douze diviseurs).
- Diviseurs communs : $1, 2, 3, 4, 6, 12$ ; le plus grand est $12$.

</details>

### Exercice 3 · ★★☆☆☆ — Premier ou pas ?

Les nombres suivants sont-ils premiers ? $91$ ; $97$ ; $119$ ; $127$ ; $221$.

<details><summary>Corrigé</summary>

On teste les diviseurs premiers $d$ avec $d^2 \leq n$.

- $91 = 7 \times 13$ : non premier.
- $97$ : on teste $2, 3, 5, 7$ ($11^2 = 121 > 97$) ; aucun ne divise : premier.
- $119 = 7 \times 17$ : non premier.
- $127$ : on teste $2, 3, 5, 7, 11$ ($13^2 = 169 > 127$) ; aucun ne divise : premier.
- $221 = 13 \times 17$ : non premier (il fallait aller jusqu'à $13$).

</details>

### Exercice 4 · ★★☆☆☆ — Décomposer et simplifier

1. Décomposer en produit de facteurs premiers : $180$, $252$, $360$.
2. Rendre irréductibles $\dfrac{180}{252}$ et $\dfrac{252}{360}$.

<details><summary>Corrigé</summary>

1. $180 = 2^2 \times 3^2 \times 5$ ; $252 = 2^2 \times 3^2 \times 7$ ; $360 = 2^3 \times 3^2 \times 5$.
2. $\dfrac{180}{252} = \dfrac{2^2 \times 3^2 \times 5}{2^2 \times 3^2 \times 7} = \dfrac{5}{7}$ ; $\dfrac{252}{360} = \dfrac{2^2 \times 3^2 \times 7}{2^3 \times 3^2 \times 5} = \dfrac{7}{10}$.

</details>

### Exercice 5 · ★★☆☆☆ — Calculs de fractions

Calculer et donner le résultat sous forme irréductible.

- a) $A = \dfrac{5}{6} + \dfrac{7}{15}$
- b) $B = \dfrac{7}{12} - \dfrac{5}{18}$
- c) $C = \dfrac{14}{15} \times \dfrac{25}{21}$
- d) $D = \dfrac{9}{10} \div \dfrac{27}{4}$

<details><summary>Corrigé</summary>

a) Dénominateur commun $30$ : $A = \dfrac{25}{30} + \dfrac{14}{30} = \dfrac{39}{30} = \dfrac{13}{10}$.

b) Dénominateur commun $36$ : $B = \dfrac{21}{36} - \dfrac{10}{36} = \dfrac{11}{36}$.

c) On simplifie avant de multiplier : $C = \dfrac{2 \times 7 \times 5 \times 5}{3 \times 5 \times 3 \times 7} = \dfrac{10}{9}$.

d) $D = \dfrac{9}{10} \times \dfrac{4}{27} = \dfrac{9 \times 2 \times 2}{2 \times 5 \times 9 \times 3} = \dfrac{2}{15}$.

</details>

### Exercice 6 · ★★★☆☆ — Parité

Soient $n$ et $m$ des entiers. Démontrer que :

1. la somme de deux nombres impairs est paire ;
2. le produit de deux nombres impairs est impair ;
3. $n(n + 1)$ est toujours pair.

<details><summary>Corrigé</summary>

1. $(2k + 1) + (2k' + 1) = 2k + 2k' + 2 = 2(k + k' + 1)$ : pair.
2. $(2k + 1)(2k' + 1) = 4kk' + 2k + 2k' + 1 = 2(2kk' + k + k') + 1$ : impair.
3. Si $n$ est pair, $n = 2k$ et $n(n + 1) = 2k(n + 1)$ est pair. Si $n$ est impair, $n + 1$ est pair : $n + 1 = 2k$ et $n(n + 1) = 2kn$ est pair. Dans tous les cas, $n(n + 1)$ est pair.

</details>

### Exercice 7 · ★★★☆☆ — Entiers consécutifs

1. Montrer que la somme de trois entiers consécutifs est un multiple de $3$.
2. La somme de quatre entiers consécutifs est-elle toujours un multiple de $4$ ?

<details><summary>Corrigé</summary>

1. Trois entiers consécutifs s'écrivent $n - 1$, $n$, $n + 1$. Leur somme vaut $3n$ : multiple de $3$.
2. $n + (n + 1) + (n + 2) + (n + 3) = 4n + 6 = 4(n + 1) + 2$ : le reste de la division par $4$ vaut $2$, ce n'est **jamais** un multiple de $4$. Par exemple $1 + 2 + 3 + 4 = 10$.

</details>

### Exercice 8 · ★★★☆☆ — Lire un algorithme

On considère la fonction Python suivante.

```python
def mystere(a, b):
    m = 0
    while m + a <= b:
        m = m + a
    return m
```

1. Que renvoie `mystere(7, 100)` ? Et `mystere(12, 60)` ?
2. Que fait cette fonction en général ?
3. Écrire une fonction `reste(a, b)` qui renvoie $b - $ `mystere(a, b)`. Que calcule-t-elle ?

<details><summary>Corrigé</summary>

1. `mystere(7, 100)` ajoute $7$ tant que cela ne dépasse pas $100$ : elle renvoie $98 = 7 \times 14$. `mystere(12, 60)` renvoie $60 = 12 \times 5$.
2. Elle renvoie le plus grand multiple de $a$ inférieur ou égal à $b$ (pour $a > 0$ et $b \geq 0$).
3. `reste(7, 100)` vaut $100 - 98 = 2$ : c'est le reste de la division euclidienne de $b$ par $a$ (égal à `b % a`).

```python
def reste(a, b):
    return b - mystere(a, b)
```

</details>

### Exercice 9 · ★★★☆☆ — Carrelage

On veut recouvrir un panneau rectangulaire de $84$ cm sur $60$ cm par des carreaux carrés identiques, sans découpe, dont le côté est un nombre entier de centimètres le plus grand possible.

1. Quel est le côté des carreaux ?
2. Combien de carreaux faut-il ?

<details><summary>Corrigé</summary>

1. Le côté doit diviser $84$ et $60$. $84 = 2^2 \times 3 \times 7$ et $60 = 2^2 \times 3 \times 5$ : le plus grand diviseur commun est $2^2 \times 3 = 12$. Côté : $12$ cm.
2. $84 \div 12 = 7$ et $60 \div 12 = 5$ : il faut $7 \times 5 = 35$ carreaux.

</details>

### Exercice 10 · ★★★★☆ — Deux phares

Un phare émet un éclat toutes les $18$ secondes, un autre toutes les $24$ secondes. Ils émettent un éclat en même temps à minuit.

1. Au bout de combien de temps émettront-ils à nouveau un éclat simultanément ?
2. Combien de fois émettent-ils un éclat simultanément entre minuit et minuit dix (minuit inclus, minuit dix inclus) ?

<details><summary>Corrigé</summary>

1. On cherche le plus petit multiple commun non nul de $18 = 2 \times 3^2$ et $24 = 2^3 \times 3$ : c'est $2^3 \times 3^2 = 72$. Au bout de $72$ secondes.
2. Dix minutes font $600$ s. Les éclats simultanés ont lieu aux instants $72k$ avec $0 \leq 72k \leq 600$, soit $k \leq 8{,}33$ : $k \in \{0, 1, \dots, 8\}$, donc $9$ fois.

</details>

### Exercice 11 · ★★★★☆ — Carrés d'impairs consécutifs

1. Montrer que la différence des carrés de deux nombres impairs consécutifs est un multiple de $8$.
2. Montrer que le carré d'un nombre pair est un multiple de $4$.
3. En déduire que si $n^2$ est pair, alors $n^2$ est multiple de $4$.

<details><summary>Corrigé</summary>

1. Deux impairs consécutifs : $2k + 1$ et $2k + 3$. Alors $(2k + 3)^2 - (2k + 1)^2 = (4k^2 + 12k + 9) - (4k^2 + 4k + 1) = 8k + 8 = 8(k + 1)$ : multiple de $8$. Exemple : $7^2 - 5^2 = 24 = 8 \times 3$.
2. $(2k)^2 = 4k^2$ : multiple de $4$.
3. Si $n^2$ est pair, $n$ ne peut pas être impair (son carré serait impair) : $n$ est pair, donc $n^2$ est multiple de $4$ d'après 2.

</details>

### Exercice 12 · ★★★★★ — n³ − n est multiple de 6

Soit $n$ un entier naturel.

1. Factoriser $n^3 - n$ et l'écrire comme produit de trois entiers consécutifs.
2. Montrer que $n^3 - n$ est pair.
3. Montrer que $n^3 - n$ est multiple de $3$ (on pourra étudier les cas $n = 3k$, $n = 3k + 1$, $n = 3k + 2$).
4. En déduire que $n^3 - n$ est multiple de $6$. Vérifier pour $n = 5$.

<details><summary>Corrigé</summary>

1. $n^3 - n = n(n^2 - 1) = (n - 1)n(n + 1)$.
2. Parmi $n$ et $n + 1$, l'un est pair, donc $n(n + 1)$ est pair, et le produit $(n - 1) \times n(n + 1)$ aussi.
3. Si $n = 3k$, le facteur $n$ est multiple de $3$. Si $n = 3k + 1$, alors $n - 1 = 3k$. Si $n = 3k + 2$, alors $n + 1 = 3k + 3 = 3(k + 1)$. Dans tous les cas, un des trois facteurs est multiple de $3$, donc le produit aussi.
4. $n^3 - n = 2a$ avec $a$ entier, et $3$ divise $2a$. Comme $3$ est premier et ne divise pas $2$, $3$ divise $a$ (décomposition en facteurs premiers) : $a = 3b$ et $n^3 - n = 6b$. Pour $n = 5$ : $125 - 5 = 120 = 6 \times 20$.

</details>

# Automatismes

Répondre de tête, puis vérifier.

1. $7$ divise-t-il $63$ ? <details><summary>Réponse</summary>Oui, $63 = 7 \times 9$.</details>
2. $2\,024$ est-il divisible par $3$ ? <details><summary>Réponse</summary>Non, $2 + 0 + 2 + 4 = 8$.</details>
3. Diviseurs positifs de $18$ <details><summary>Réponse</summary>$1, 2, 3, 6, 9, 18$</details>
4. $51$ est-il premier ? <details><summary>Réponse</summary>Non, $51 = 3 \times 17$.</details>
5. Plus petit nombre premier <details><summary>Réponse</summary>$2$ (le seul premier pair)</details>
6. Nombre de nombres premiers inférieurs à $20$ <details><summary>Réponse</summary>$8$ : $2, 3, 5, 7, 11, 13, 17, 19$</details>
7. Décomposer $72$ en facteurs premiers <details><summary>Réponse</summary>$2^3 \times 3^2$</details>
8. Rendre irréductible $\dfrac{42}{56}$ <details><summary>Réponse</summary>$\dfrac{3}{4}$</details>
9. Parité de $2n + 1$ pour $n$ entier <details><summary>Réponse</summary>Impair</details>
10. Développer $(2k + 1)^2$ <details><summary>Réponse</summary>$4k^2 + 4k + 1$</details>
11. Plus grand multiple de $7$ inférieur ou égal à $100$ <details><summary>Réponse</summary>$98$</details>
12. $-12$ est-il multiple de $4$ ? <details><summary>Réponse</summary>Oui, $-12 = 4 \times (-3)$.</details>
13. $\dfrac{1}{6} + \dfrac{1}{4}$ <details><summary>Réponse</summary>$\dfrac{2}{12} + \dfrac{3}{12} = \dfrac{5}{12}$</details>
14. Le produit d'un nombre pair par un entier est… <details><summary>Réponse</summary>Pair : $2k \times m = 2(km)$.</details>
15. Reste de la division de $100$ par $7$ <details><summary>Réponse</summary>$2$ ($100 = 7 \times 14 + 2$)</details>

# Fiches méthodes

## Prouver qu'un nombre est multiple d'un autre

1. Écrire les données avec la définition : « $m$ multiple de $a$ » devient $m = ka$ avec $k$ entier.
2. Calculer l'expression étudiée et mettre $a$ en facteur.
3. Vérifier que le facteur restant est un entier, puis conclure.

**Exemple.** $n + (n + 1) + (n + 2) = 3n + 3 = 3(n + 1)$ : multiple de $3$.

## Raisonner sur la parité

1. Écrire un pair $2k$ et un impair $2k + 1$ (deux nombres quelconques : $k$ et $k'$ différents).
2. Développer et réduire.
3. Mettre sous la forme $2 \times (\text{entier})$ ou $2 \times (\text{entier}) + 1$.

**Exemple.** $(2k + 1)^2 = 2(2k^2 + 2k) + 1$ est impair.

## Tester si un entier est premier

1. Écarter les cas $0$ et $1$ (non premiers).
2. Tester la divisibilité par $2, 3, 5, 7, 11, \dots$ (critères ou division).
3. S'arrêter dès que $d^2 > n$ : si aucun diviseur n'a été trouvé, $n$ est premier.

**Exemple.** $113$ : $2, 3, 5, 7$ ne divisent pas $113$ et $11^2 = 121 > 113$, donc $113$ est premier.

## Rendre une fraction irréductible

1. Décomposer numérateur et dénominateur en produits de facteurs premiers.
2. Barrer les facteurs communs.
3. Recalculer les produits restants ; vérifier qu'il ne reste aucun facteur commun.

**Exemple.** $\dfrac{150}{210} = \dfrac{2 \times 3 \times 5^2}{2 \times 3 \times 5 \times 7} = \dfrac{5}{7}$.
