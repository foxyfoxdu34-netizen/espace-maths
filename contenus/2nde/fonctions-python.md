# Cours

## 1. Définir une fonction

**Définition.** Une **fonction** (en programmation) est un bloc d'instructions auquel on donne un **nom**, qui reçoit des valeurs appelées **arguments** (ou paramètres) et qui **renvoie** un résultat.

```python
def f(x):
    return 3 * x**2 - 2

print(f(4))           # 46
```

- `def` introduit la définition, suivie du nom, des arguments entre parenthèses et de `:`.
- Le **corps** de la fonction est indenté.
- `return` **renvoie** la valeur calculée et **termine** l'exécution de la fonction : les instructions placées après un `return` exécuté ne sont pas lues.

Cette fonction informatique traduit la fonction mathématique $f : x \mapsto 3x^2 - 2$, et $f(4) = 3 \times 16 - 2 = 46$.

> **Exemple.** La définition seule n'affiche rien et ne calcule rien : il faut **appeler** la fonction, par exemple `f(4)`.

## 2. Appeler une fonction

**Définition.** **Appeler** une fonction, c'est l'utiliser en lui donnant des valeurs : `f(4)`, `f(-1.5)`, `f(a + 1)`… La valeur renvoyée peut être affichée, stockée dans une variable ou utilisée dans un calcul.

```python
y = f(1) + f(-1)
print(y)              # 2
```

**`return` ou `print` ?** `print` **affiche** une valeur à l'écran mais ne la transmet pas ; `return` **renvoie** une valeur réutilisable. Une fonction sans `return` renvoie la valeur spéciale `None`.

> **Exemple.** Avec `def g(x): print(2 * x)`, l'instruction `z = g(5)` affiche `10`, mais `z` vaut `None` : on ne peut pas calculer `z + 1`.

**Variables locales.** Les variables créées à l'intérieur d'une fonction (y compris ses arguments) n'existent que pendant l'appel : elles sont **locales**.

## 3. Fonctions à plusieurs arguments

Une fonction peut avoir plusieurs arguments, séparés par des virgules ; à l'appel, on les donne **dans le même ordre**.

```python
def aire_rectangle(longueur, largeur):
    return longueur * largeur

def moyenne_ponderee(note1, coef1, note2, coef2):
    return (note1 * coef1 + note2 * coef2) / (coef1 + coef2)

print(aire_rectangle(7, 3))              # 21
print(moyenne_ponderee(12, 2, 15, 1))    # 13.0
```

Une fonction peut aussi renvoyer un **booléen**, très utile dans un test.

```python
def est_pair(n):
    return n % 2 == 0

print(est_pair(14), est_pair(9))         # True False
```

> **Exemple.** `def appartient(x, y): return y == 2 * x + 1` teste si le point $(x\,;y)$ est sur la droite d'équation $y = 2x + 1$ : `appartient(3, 7)` vaut `True`.

## 4. Fonction dans une autre fonction

On peut **appeler une fonction à l'intérieur d'une autre** : on découpe un problème en petites fonctions simples.

```python
from math import sqrt

def distance(xA, yA, xB, yB):
    return sqrt((xB - xA)**2 + (yB - yA)**2)

def perimetre_triangle(xA, yA, xB, yB, xC, yC):
    return distance(xA, yA, xB, yB) + distance(xB, yB, xC, yC) + distance(xC, yC, xA, yA)

print(distance(1, 2, 4, 6))                    # 5.0
print(perimetre_triangle(0, 0, 3, 0, 3, 4))    # 12.0
```

Une fonction peut aussi contenir des boucles et des instructions conditionnelles.

```python
def somme_entiers(n):
    S = 0
    for k in range(1, n + 1):
        S = S + k
    return S

print(somme_entiers(10))   # 55
```

## 5. Fonction renvoyant un nombre aléatoire

Le module `random` fournit :

- `random()` : un flottant aléatoire de $[0\,;1[$ ;
- `randint(a, b)` : un entier aléatoire entre $a$ et $b$, **bornes comprises**.

```python
from random import random, randint

def de():
    return randint(1, 6)

def bernoulli(p):
    if random() < p:
        return 1
    else:
        return 0
```

`de()` simule un lancer de dé équilibré. `bernoulli(p)` simule une expérience à deux issues : elle renvoie $1$ (succès) avec probabilité $p$, $0$ (échec) sinon, car `random()` tombe dans $[0\,;p[$ avec probabilité $p$.

**Répétition d'expériences indépendantes.** En appelant plusieurs fois la fonction dans une boucle, on obtient une **série statistique**.

```python
def nb_succes(n, p):
    compteur = 0
    for i in range(n):
        compteur = compteur + bernoulli(p)
    return compteur

def frequence_six(n):
    nb = 0
    for i in range(n):
        if de() == 6:
            nb = nb + 1
    return nb / n
```

> **Exemple.** `nb_succes(100, 0.3)` renvoie le nombre de succès sur $100$ expériences de probabilité $0{,}3$ : un entier variable d'un appel à l'autre, souvent proche de $30$. `frequence_six(10000)` renvoie une fréquence proche de $\dfrac{1}{6} \approx 0{,}167$.

## 6. Algorithme : moyenne et écart type

Le BO demande de **lire et comprendre** une fonction renvoyant une moyenne ou un écart type, sans utiliser de liste. On calcule au fil de la boucle la somme des valeurs et la somme de leurs carrés, puis on utilise :

$$\bar{x} = \frac{x_1 + \dots + x_N}{N} \qquad \text{et} \qquad s = \sqrt{\frac{x_1^2 + \dots + x_N^2}{N} - \bar{x}^2}.$$

```python
from math import sqrt
from random import randint

def moyenne_des(N):
    S = 0
    for i in range(N):
        S = S + randint(1, 6)
    return S / N

def ecart_type_des(N):
    S = 0
    S2 = 0
    for i in range(N):
        x = randint(1, 6)
        S = S + x
        S2 = S2 + x**2
    m = S / N
    return sqrt(S2 / N - m**2)
```

Pour un grand nombre de lancers, `moyenne_des(N)` est proche de $3{,}5$ et `ecart_type_des(N)` proche de $\sqrt{\dfrac{91}{6} - 3{,}5^2} = \sqrt{\dfrac{35}{12}} \approx 1{,}71$.

> **Exemple.** La même méthode, appliquée aux valeurs non aléatoires $1, 2, \dots, N$ (avec une boucle `for k in range(1, N + 1)` et `x = k` au lieu de `x = randint(1, 6)`), donne pour $N = 4$ (valeurs $1, 2, 3, 4$) une moyenne de $2{,}5$ et un écart type $\sqrt{7{,}5 - 6{,}25} = \sqrt{1{,}25} \approx 1{,}118$.

# Exercices

### Exercice 1 · ★☆☆☆☆ — Lire une fonction

```python
def h(x):
    return 2 * x - 5
```

1. Que valent `h(4)`, `h(0)` et `h(-3)` ?
2. Quelle fonction mathématique cette fonction traduit-elle ?

<details><summary>Corrigé</summary>

1. `h(4)` $= 8 - 5 = 3$ ; `h(0)` $= -5$ ; `h(-3)` $= -6 - 5 = -11$.
2. La fonction affine $h : x \mapsto 2x - 5$.

</details>

### Exercice 2 · ★☆☆☆☆ — Écrire une fonction simple

Écrire une fonction `carre_plus_un` qui renvoie $x^2 + 1$, puis une fonction `perimetre_cercle` qui renvoie le périmètre d'un cercle de rayon $r$. Donner `carre_plus_un(3)`.

<details><summary>Corrigé</summary>

```python
from math import pi

def carre_plus_un(x):
    return x**2 + 1

def perimetre_cercle(r):
    return 2 * pi * r

print(carre_plus_un(3))        # 10
```

`carre_plus_un(3)` vaut $9 + 1 = 10$, et `perimetre_cercle(1)` vaut $2\pi \approx 6{,}283$.

</details>

### Exercice 3 · ★★☆☆☆ — Plusieurs arguments

1. Écrire une fonction `prix_ttc(prix_ht, taux)` qui renvoie le prix TTC, le taux étant donné en pourcentage.
2. Calculer `prix_ttc(50, 20)`.
3. Écrire une fonction `vitesse(d, t)` renvoyant la vitesse moyenne en km/h pour une distance $d$ en km et une durée $t$ en heures. Calculer `vitesse(150, 2.5)`.

<details><summary>Corrigé</summary>

```python
def prix_ttc(prix_ht, taux):
    return prix_ht * (1 + taux / 100)

def vitesse(d, t):
    return d / t

print(prix_ttc(50, 20))        # 60.0
print(vitesse(150, 2.5))       # 60.0
```

Augmenter de $20\,\%$ revient à multiplier par $1{,}2$ : $50 \times 1{,}2 = 60$. Et $\dfrac{150}{2{,}5} = 60$ km/h.

</details>

### Exercice 4 · ★★☆☆☆ — Return ou print

On considère les deux fonctions :

```python
def double_a(x):
    return 2 * x

def double_b(x):
    print(2 * x)
```

Que se passe-t-il avec `y = double_a(5) + 1` ? Et avec `y = double_b(5) + 1` ?

<details><summary>Corrigé</summary>

- `double_a(5)` renvoie `10`, donc `y` vaut `11` ; rien n'est affiché.
- `double_b(5)` affiche `10` mais renvoie `None` : l'addition `None + 1` provoque une erreur (`TypeError`).

Conclusion : pour réutiliser un résultat dans un calcul, il faut `return`.

</details>

### Exercice 5 · ★★☆☆☆ — Fonction renvoyant un booléen

1. Écrire une fonction `est_multiple(a, b)` qui renvoie `True` si $a$ est un multiple de $b$.
2. Écrire une fonction `dans_intervalle(x, a, b)` qui renvoie `True` si $x \in [a\,;b]$.
3. Que renvoient `est_multiple(91, 7)` et `dans_intervalle(3.5, -1, 3)` ?

<details><summary>Corrigé</summary>

```python
def est_multiple(a, b):
    return a % b == 0

def dans_intervalle(x, a, b):
    return a <= x and x <= b

print(est_multiple(91, 7))           # True
print(dans_intervalle(3.5, -1, 3))   # False
```

$91 = 7 \times 13$, donc `True` ; $3{,}5 > 3$, donc `False`. (Python accepte aussi `a <= x <= b`.)

</details>

### Exercice 6 · ★★★☆☆ — Maximum de deux, puis de trois nombres

1. Écrire une fonction `maxi2(a, b)` qui renvoie le plus grand des deux nombres, sans utiliser `max`.
2. En **appelant** `maxi2`, écrire une fonction `maxi3(a, b, c)`.
3. Que renvoie `maxi3(4, 11, -2)` ?

<details><summary>Corrigé</summary>

```python
def maxi2(a, b):
    if a >= b:
        return a
    else:
        return b

def maxi3(a, b, c):
    return maxi2(maxi2(a, b), c)

print(maxi3(4, 11, -2))        # 11
```

`maxi2(4, 11)` renvoie `11`, puis `maxi2(11, -2)` renvoie `11`.

</details>

### Exercice 7 · ★★★☆☆ — Fonction avec une boucle

1. Écrire une fonction `puissance(a, n)` qui renvoie $a^n$ ($n$ entier naturel) à l'aide d'une boucle, sans utiliser `**`.
2. Écrire une fonction `factorielle(n)` qui renvoie $1 \times 2 \times \dots \times n$.
3. Calculer `puissance(3, 4)` et `factorielle(6)`.

<details><summary>Corrigé</summary>

```python
def puissance(a, n):
    p = 1
    for i in range(n):
        p = p * a
    return p

def factorielle(n):
    f = 1
    for k in range(1, n + 1):
        f = f * k
    return f

print(puissance(3, 4), factorielle(6))   # 81 720
```

$3^4 = 81$ et $1 \times 2 \times 3 \times 4 \times 5 \times 6 = 720$. Pour $n = 0$, la boucle n'est pas exécutée et `puissance(a, 0)` renvoie bien $1$.

</details>

### Exercice 8 · ★★★☆☆ — Simuler une expérience aléatoire

Une urne contient $3$ boules rouges et $7$ boules vertes. On tire une boule au hasard.

1. Écrire une fonction `tirage()` qui renvoie `"R"` ou `"V"` avec les bonnes probabilités, en utilisant `randint`.
2. Écrire une fonction `freq_rouge(n)` qui effectue $n$ tirages avec remise et renvoie la fréquence de boules rouges. Vers quelle valeur cette fréquence doit-elle tendre ?

<details><summary>Corrigé</summary>

```python
from random import randint

def tirage():
    if randint(1, 10) <= 3:
        return "R"
    else:
        return "V"

def freq_rouge(n):
    nb = 0
    for i in range(n):
        if tirage() == "R":
            nb = nb + 1
    return nb / n
```

On numérote les boules de $1$ à $10$, les rouges portant les numéros $1$, $2$, $3$ : la probabilité de « rouge » est $\dfrac{3}{10}$. D'après la loi des grands nombres, pour $n$ grand, `freq_rouge(n)` est proche de $0{,}3$.

</details>

### Exercice 9 · ★★★☆☆ — Somme de deux dés

1. Écrire une fonction `somme_deux_des()` qui renvoie la somme des faces de deux dés équilibrés, en appelant deux fois une fonction `de()`.
2. Écrire une fonction `freq_sept(n)` qui renvoie la fréquence de la somme $7$ sur $n$ lancers.
3. Sachant que $6$ des $36$ issues équiprobables donnent $7$, de quelle valeur `freq_sept(100000)` est-elle proche ?

<details><summary>Corrigé</summary>

```python
from random import randint

def de():
    return randint(1, 6)

def somme_deux_des():
    return de() + de()

def freq_sept(n):
    nb = 0
    for i in range(n):
        if somme_deux_des() == 7:
            nb = nb + 1
    return nb / n
```

Les couples $(1,6), (2,5), (3,4), (4,3), (5,2), (6,1)$ donnent $7$ : probabilité $\dfrac{6}{36} = \dfrac{1}{6} \approx 0{,}167$. La fréquence observée sur $100\,000$ lancers en est très proche.

**Attention :** `2 * de()` n'est pas équivalent à `de() + de()` : il ne simule qu'un seul lancer et ne donne que des nombres pairs.

</details>

### Exercice 10 · ★★★★☆ — Comprendre une fonction statistique

On considère la fonction suivante.

```python
from math import sqrt

def mystere(N):
    S = 0
    S2 = 0
    for k in range(1, N + 1):
        x = 2 * k
        S = S + x
        S2 = S2 + x**2
    m = S / N
    return m, sqrt(S2 / N - m**2)
```

1. Quelles valeurs prend `x` pour `N = 3` ?
2. Calculer à la main ce que renvoie `mystere(3)`.
3. Que représentent les deux nombres renvoyés ?

<details><summary>Corrigé</summary>

1. `x` vaut $2$, $4$, $6$.
2. $S = 12$ et $S_2 = 4 + 16 + 36 = 56$. Donc $m = \dfrac{12}{3} = 4$ et $\sqrt{\dfrac{56}{3} - 16} = \sqrt{\dfrac{8}{3}} \approx 1{,}633$. La fonction renvoie `(4.0, 1.632993...)`.
3. La **moyenne** et l'**écart type** de la série $2, 4, \dots, 2N$. Vérification par la définition : $\dfrac{(2 - 4)^2 + 0^2 + (6 - 4)^2}{3} = \dfrac{8}{3}$.

</details>

### Exercice 11 · ★★★★☆ — Échantillons et fluctuation

On lance une pièce équilibrée $n = 100$ fois et on note la fréquence $f$ de « pile ».

1. Écrire une fonction `frequence_pile(n)` qui renvoie $f$.
2. Écrire une fonction `proportion_ok(N, n)` qui simule $N$ échantillons de taille $n$ et renvoie la proportion d'échantillons pour lesquels $|f - 0{,}5| \leq \dfrac{1}{\sqrt{n}}$.
3. Quelle valeur obtient-on environ pour `proportion_ok(1000, 100)` ?

<details><summary>Corrigé</summary>

```python
from math import sqrt
from random import randint

def frequence_pile(n):
    nb = 0
    for i in range(n):
        nb = nb + randint(0, 1)
    return nb / n

def proportion_ok(N, n):
    compteur = 0
    for j in range(N):
        f = frequence_pile(n)
        if abs(f - 0.5) <= 1 / sqrt(n):
            compteur = compteur + 1
    return compteur / N
```

Ici $\dfrac{1}{\sqrt{100}} = 0{,}1$ : on compte les échantillons dont la fréquence est dans $[0{,}4\,;0{,}6]$. On obtient une valeur proche de $0{,}96$ : dans environ $95\,\%$ des cas (ou un peu plus), l'écart est inférieur ou égal à $\dfrac{1}{\sqrt{n}}$.

</details>

### Exercice 12 · ★★★★★ — Marche aléatoire et temps d'attente

Un pion part de la position $0$ sur une droite graduée. À chaque étape, il avance de $1$ avec probabilité $\dfrac{1}{2}$, recule de $1$ sinon.

1. Écrire une fonction `pas()` qui renvoie $1$ ou $-1$ avec probabilité $\dfrac{1}{2}$ chacun.
2. Écrire une fonction `position(n)` qui renvoie la position du pion après $n$ étapes. Quelles valeurs peut-elle renvoyer pour $n = 4$ ?
3. Écrire une fonction `attente(a)` qui renvoie le nombre d'étapes nécessaires pour que le pion atteigne pour la première fois la position $a$ ou la position $-a$ ($a$ entier, $a \geq 1$).
4. Écrire une fonction `attente_moyenne(a, N)` qui renvoie la moyenne de $N$ appels à `attente(a)`. On admet que la valeur théorique est $a^2$ : que doit-on observer pour $a = 3$ ?

<details><summary>Corrigé</summary>

```python
from random import randint

def pas():
    if randint(0, 1) == 1:
        return 1
    else:
        return -1

def position(n):
    x = 0
    for i in range(n):
        x = x + pas()
    return x

def attente(a):
    x = 0
    t = 0
    while abs(x) < a:
        x = x + pas()
        t = t + 1
    return t

def attente_moyenne(a, N):
    S = 0
    for j in range(N):
        S = S + attente(a)
    return S / N
```

2. Après $4$ pas, si $k$ pas valent $+1$ et $4 - k$ valent $-1$, la position est $k - (4 - k) = 2k - 4$ avec $k \in \{0, \dots, 4\}$ : les valeurs possibles sont $-4, -2, 0, 2, 4$ (toujours paires).

3. On utilise une boucle `while` car on ne sait pas à l'avance combien d'étapes seront nécessaires ; la boucle s'arrête dès que $|x| = a$.

4. Pour $a = 3$ et $N$ grand (par exemple $N = 10\,000$), `attente_moyenne(3, N)` doit renvoyer une valeur proche de $9$. Cet exercice combine les trois capacités du BO : appel d'une fonction dans une autre, boucle non bornée et répétition d'expériences aléatoires.

</details>

# Automatismes

Répondre de tête, puis vérifier.

1. Mot-clé Python pour définir une fonction ? <details><summary>Réponse</summary>`def`</details>
2. `def f(x): return x**2 - 1` : valeur de `f(3)` ? <details><summary>Réponse</summary>`8`</details>
3. Même fonction : valeur de `f(-1)` ? <details><summary>Réponse</summary>`0`</details>
4. `def g(a, b): return a - 2 * b` : valeur de `g(10, 3)` ? <details><summary>Réponse</summary>`4`</details>
5. Même fonction : valeur de `g(3, 10)` ? <details><summary>Réponse</summary>`-17` : l'ordre des arguments compte</details>
6. Que renvoie une fonction sans `return` ? <details><summary>Réponse</summary>`None`</details>
7. Que se passe-t-il après l'exécution d'un `return` ? <details><summary>Réponse</summary>La fonction s'arrête immédiatement</details>
8. Valeurs possibles de `randint(1, 4)` ? <details><summary>Réponse</summary>$1$, $2$, $3$ ou $4$ (bornes comprises)</details>
9. Dans quel intervalle `random()` prend-il ses valeurs ? <details><summary>Réponse</summary>$[0\,;1[$</details>
10. Probabilité que `random() < 0.25` soit vrai ? <details><summary>Réponse</summary>$0{,}25$</details>
11. `def p(x): return x % 2 == 1` : type de la valeur renvoyée ? <details><summary>Réponse</summary>Booléen ; `p(7)` vaut `True`</details>
12. `def k(x): return 2 * x` et `def m(x): return k(x) + 1` : valeur de `m(5)` ? <details><summary>Réponse</summary>`11`</details>
13. Même définitions : valeur de `k(m(1))` ? <details><summary>Réponse</summary>`m(1)` $= 3$, donc `6`</details>
14. Instruction pour simuler un lancer de pièce codé $0$ ou $1$ ? <details><summary>Réponse</summary>`randint(0, 1)`</details>
15. Moyenne théorique d'un lancer de dé équilibré ? <details><summary>Réponse</summary>$3{,}5$</details>
16. Différence entre `print` et `return` ? <details><summary>Réponse</summary>`print` affiche, `return` renvoie une valeur réutilisable</details>

# Fiches méthodes

## Écrire une fonction

1. Choisir un nom explicite et lister les arguments nécessaires.
2. Écrire `def nom(arg1, arg2):` et indenter le corps.
3. Calculer le résultat (variables, boucles, tests) puis le renvoyer avec `return`.
4. Tester la fonction par un appel dont on connaît le résultat.

> **Exemple.** `def aire_triangle(b, h): return b * h / 2`, puis contrôle : `aire_triangle(6, 4)` doit valoir `12.0`.

## Calculer la valeur renvoyée par un appel

1. Remplacer chaque argument par la valeur donnée à l'appel, **dans l'ordre**.
2. Exécuter le corps de la fonction pas à pas (tableau de suivi si nécessaire).
3. S'arrêter au premier `return` exécuté : sa valeur est le résultat.
4. Si la fonction en appelle une autre, calculer d'abord l'appel intérieur.

> **Exemple.** `def f(x): return x + 3` et `def g(x): return 2 * f(x)` : `g(4)` $= 2 \times f(4) = 2 \times 7 = 14$.

## Simuler une expérience aléatoire

1. Coder les issues par des nombres : `randint(1, n)` pour $n$ issues équiprobables, `random() < p` pour un succès de probabilité $p$.
2. Écrire une fonction sans argument (ou avec $p$) qui renvoie le résultat d'**une** expérience.
3. Pour répéter $n$ fois, appeler cette fonction dans une boucle `for` et compter les succès.
4. Renvoyer l'effectif ou la fréquence (effectif divisé par $n$) et comparer à la probabilité théorique.

> **Exemple.** Fréquence de « face multiple de $3$ » : on compte les appels où `randint(1, 6) % 3 == 0` ; la fréquence doit approcher $\dfrac{2}{6} = \dfrac{1}{3}$.

## Calculer une moyenne et un écart type sans liste

1. Initialiser deux accumulateurs `S = 0` et `S2 = 0`.
2. Dans une boucle, obtenir chaque valeur `x`, puis faire `S = S + x` et `S2 = S2 + x**2`.
3. Après la boucle : `m = S / N`.
4. Écart type : `sqrt(S2 / N - m**2)` (importer `sqrt` depuis `math`).

> **Exemple.** Valeurs $1$, $3$, $5$ : $S = 9$, $S_2 = 35$, $m = 3$, écart type $\sqrt{\dfrac{35}{3} - 9} = \sqrt{\dfrac{8}{3}} \approx 1{,}633$.
