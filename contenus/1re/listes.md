# Cours

## 1. Qu'est-ce qu'une liste ?

**Définition.** En Python, une **liste** est une suite **ordonnée** de valeurs, écrite entre crochets et séparées par des virgules : `L = [5, 2, 8, 3]`.

- Chaque élément a une position appelée **indice**. **Les indices commencent à 0** : `L[0]` vaut `5`, `L[1]` vaut `2`, `L[3]` vaut `3`.
- `len(L)` donne la **longueur** de la liste (son nombre d'éléments) : ici `4`. Les indices vont donc de `0` à `len(L) - 1`.
- `L[-1]` désigne le **dernier** élément (ici `3`).
- `L[4]` provoque une erreur : l'indice `4` n'existe pas.

> **Exemple.** Avec `notes = [12, 15, 9]` : `notes[0]` vaut `12`, `notes[2]` vaut `9`, `len(notes)` vaut `3` et `notes[-1]` vaut `9`.

La liste vide s'écrit `[]` ; sa longueur est `0`.

## 2. Créer une liste

**En extension** : on écrit tous les éléments. `jours = ["lundi", "mardi", "mercredi"]`.

**Avec `range`** : `list(range(n))` donne les entiers de $0$ à $n - 1$ ; `list(range(a, b))` ceux de $a$ à $b - 1$ ; `list(range(a, b, p))` avec un pas $p$.

```python
print(list(range(5)))         # [0, 1, 2, 3, 4]
print(list(range(2, 7)))      # [2, 3, 4, 5, 6]
print(list(range(1, 12, 3)))  # [1, 4, 7, 10]
```

**Par ajouts successifs** : on part de la liste vide et on ajoute des éléments à la fin avec `append`.

```python
cubes = []
for k in range(1, 6):
    cubes.append(k ** 3)
print(cubes)   # [1, 8, 27, 64, 125]
```

**En compréhension** : on décrit les éléments par une formule, éventuellement filtrée par une condition.

```python
cubes = [k ** 3 for k in range(1, 6)]           # [1, 8, 27, 64, 125]
pairs = [k for k in range(15) if k % 2 == 0]    # [0, 2, 4, 6, 8, 10, 12, 14]
```

**Lien avec les ensembles.** `pairs` correspond à l'ensemble $\{k \in \{0\,;\dots\,;14\} \mid k \text{ pair}\}$. La condition après `if` est une proposition : on peut utiliser `and`, `or`, `not`.

> **Exemple.** `[k for k in range(1, 31) if k % 2 == 0 and k % 3 == 0]` vaut `[6, 12, 18, 24, 30]` : c'est l'intersection des pairs et des multiples de $3$.

## 3. Modifier une liste

| Instruction | Effet |
|---|---|
| `L[i] = x` | remplace l'élément d'indice `i` par `x` |
| `L.append(x)` | ajoute `x` à la fin |
| `L.pop()` | retire (et renvoie) le dernier élément |
| `del L[i]` | supprime l'élément d'indice `i` |
| `x in L` | vaut `True` si `x` est un élément de `L` |
| `sum(L)`, `max(L)`, `min(L)` | somme, maximum, minimum |

> **Exemple.** On part de `L = [5, 2, 8, 3]`. Après `L[1] = 7`, `L` vaut `[5, 7, 8, 3]` ; après `L.append(0)`, `[5, 7, 8, 3, 0]` ; après `del L[0]`, `[7, 8, 3, 0]` ; enfin `L.pop()` renvoie `0` et `L` vaut `[7, 8, 3]`.

## 4. Parcourir une liste

**Par les indices**, quand on a besoin de la position :

```python
L = [5, 2, 8, 3]
for i in range(len(L)):
    print(i, L[i])     # affiche 0 5, puis 1 2, puis 2 8, puis 3 3
```

**Par les éléments**, quand seule la valeur compte :

```python
L = [5, 2, 8, 3]
for x in L:
    print(2 * x)       # affiche 10, 4, 16, 6
```

## 5. Applications

**Termes d'une suite.** Pour une suite définie de façon explicite, la compréhension suffit : $u_n = n^2 - 2n$ donne `[n ** 2 - 2 * n for n in range(6)]`, soit `[0, -1, 0, 3, 8, 15]`. Pour une suite définie par récurrence, on ajoute les termes un par un.

```python
def termes(n):
    """Liste [u_0, ..., u_n] avec u_0 = 10 et u_(k+1) = 0,5 u_k + 3."""
    u = 10
    L = [u]
    for k in range(n):
        u = 0.5 * u + 3
        L.append(u)
    return L

print(termes(4))   # [10, 8.0, 7.0, 6.5, 6.25]
```

**Statistiques.** Moyenne et maximum d'une série, sans utiliser `sum` ni `max` :

```python
def moyenne(L):
    s = 0
    for x in L:
        s = s + x
    return s / len(L)

def maximum(L):
    m = L[0]
    for x in L:
        if x > m:
            m = x
    return m

serie = [14, 9, 11, 17, 8, 13]
print(moyenne(serie), maximum(serie))   # 12.0 17
```

**Simulation.** On simule $n$ lancers d'un dé et on stocke les résultats dans une liste, puis on calcule la fréquence d'apparition du $6$.

```python
from random import randint

def frequence_six(n):
    lancers = [randint(1, 6) for k in range(n)]
    nb = 0
    for x in lancers:
        if x == 6:
            nb = nb + 1
    return nb / n

print(frequence_six(10000))   # proche de 1/6, environ 0.167 (varie à chaque exécution)
```

Pour $n$ grand, la fréquence est en général proche de $\dfrac{1}{6} \approx 0{,}167$.

# Exercices

### Exercice 1 · ★☆☆☆☆

On définit `L = [3, 8, -1, 6, 2]`.

1. Que valent `L[0]`, `L[3]`, `L[-1]` et `len(L)` ?
2. On exécute `L[2] = 4` puis `L.append(10)`. Que vaut `L` ? Que vaut `len(L)` ?
3. Que vaut `sum(L)` à la fin ?

<details><summary>Corrigé</summary>

1. `L[0]` vaut `3`, `L[3]` vaut `6`, `L[-1]` vaut `2` et `len(L)` vaut `5`.
2. Après `L[2] = 4` : `[3, 8, 4, 6, 2]` ; après `L.append(10)` : `[3, 8, 4, 6, 2, 10]`, de longueur `6`.
3. `sum(L)` vaut $3 + 8 + 4 + 6 + 2 + 10 = 33$.

</details>

### Exercice 2 · ★★☆☆☆

1. Écrire en extension la liste `list(range(5, 30, 5))`.
2. Écrire en compréhension la liste des carrés des entiers impairs de $1$ à $11$, puis l'écrire en extension.
3. Écrire en compréhension la liste des entiers de $1$ à $50$ qui sont multiples de $4$ **ou** de $10$. Combien contient-elle d'éléments ?

<details><summary>Corrigé</summary>

1. `[5, 10, 15, 20, 25]` (on s'arrête avant $30$).
2. `[k ** 2 for k in range(1, 12, 2)]`, qui vaut `[1, 9, 25, 49, 81, 121]`.
3. `[k for k in range(1, 51) if k % 4 == 0 or k % 10 == 0]`. Il y a $12$ multiples de $4$ et $5$ multiples de $10$ entre $1$ et $50$, dont $2$ communs ($20$ et $40$) : la liste a $12 + 5 - 2 = 15$ éléments.

</details>

### Exercice 3 · ★★☆☆☆

Soit la suite définie par $u_n = n^2 - 3n$ pour $n \in \mathbb{N}$.

1. Écrire une instruction qui crée la liste `U` des termes $u_0$ à $u_7$, et donner son contenu.
2. Écrire une boucle qui parcourt `U` **par les indices** et affiche les indices $n$ tels que $u_n > 10$.

<details><summary>Corrigé</summary>

1. `U = [n ** 2 - 3 * n for n in range(8)]`, qui vaut `[0, -2, -2, 0, 4, 10, 18, 28]`.
2. On a besoin de la position $n$, donc on parcourt les indices :

```python
for n in range(len(U)):
    if U[n] > 10:
        print(n)    # affiche 6 puis 7
```

$u_5 = 10$ n'est pas strictement supérieur à $10$ : seuls $6$ et $7$ sont affichés.

</details>

### Exercice 4 · ★★★☆☆

Soit la suite définie par $u_0 = 4$ et $u_{n+1} = 2u_n - 3$.

1. Écrire une fonction `suite(n)` qui renvoie la liste $[u_0, u_1, \dots, u_n]$ par ajouts successifs. Que renvoie `suite(5)` ?
2. On pose $v_n = u_n - 3$. Calculer en compréhension la liste des $v_n$ à partir de la liste précédente. Quelle conjecture peut-on faire ?
3. Démontrer cette conjecture et en déduire $u_n$ en fonction de $n$.

<details><summary>Corrigé</summary>

1. 

```python
def suite(n):
    u = 4
    L = [u]
    for k in range(n):
        u = 2 * u - 3
        L.append(u)
    return L

print(suite(5))   # [4, 5, 7, 11, 19, 35]
```

2. `V = [u - 3 for u in suite(5)]` vaut `[1, 2, 4, 8, 16, 32]` : $(v_n)$ semble géométrique de raison $2$ et de premier terme $1$.
3. $v_{n+1} = u_{n+1} - 3 = 2u_n - 6 = 2(u_n - 3) = 2v_n$ : $(v_n)$ est géométrique de raison $2$ et $v_0 = 1$. Donc $v_n = 2^n$ et $u_n = 3 + 2^n$.

</details>

### Exercice 5 · ★★★☆☆

Voici les notes d'un groupe : `notes = [12, 8, 15, 9, 17, 11, 14, 6]`.

1. Écrire une fonction `moyenne(L)` sans utiliser `sum`, et calculer la moyenne du groupe.
2. Écrire une fonction `nb_admis(L)` qui renvoie le nombre de notes supérieures ou égales à $10$.

<details><summary>Corrigé</summary>

1. Voir la fonction `moyenne` du cours. La somme vaut $92$ et il y a $8$ notes : la moyenne est $\dfrac{92}{8} = 11{,}5$.
2. 

```python
def nb_admis(L):
    n = 0
    for x in L:
        if x >= 10:
            n = n + 1
    return n

print(nb_admis(notes))   # 5
```

Les notes $12$, $15$, $17$, $11$ et $14$ sont admises.

</details>

### Exercice 6 · ★★★★☆

Une série statistique est donnée par la liste de ses valeurs et la liste de ses effectifs :
`valeurs = [0, 1, 2, 3, 4]` et `effectifs = [3, 7, 5, 4, 1]` (nombre d'enfants par famille).

1. Écrire une fonction `moyenne_ponderee(V, E)` qui renvoie $\dfrac{\sum n_i x_i}{\sum n_i}$ en parcourant les listes **par les indices**. Calculer la moyenne.
2. Écrire une fonction `cumules(E)` qui renvoie la liste des effectifs cumulés croissants. Que renvoie `cumules(effectifs)` ?
3. En déduire la médiane de la série.

<details><summary>Corrigé</summary>

1. Les deux listes ont les mêmes indices, d'où un parcours par indice :

```python
def moyenne_ponderee(V, E):
    s = 0
    for i in range(len(V)):
        s = s + E[i] * V[i]
    return s / sum(E)

print(moyenne_ponderee(valeurs, effectifs))   # 1.65
```

En effet $\dfrac{0 + 7 + 10 + 12 + 4}{20} = \dfrac{33}{20} = 1{,}65$.

2. 

```python
def cumules(E):
    C = []
    total = 0
    for n in E:
        total = total + n
        C.append(total)
    return C

print(cumules(effectifs))   # [3, 10, 15, 19, 20]
```

3. L'effectif total est $20$ : la médiane est la moyenne des $10^\text{e}$ et $11^\text{e}$ valeurs. D'après les effectifs cumulés, la $10^\text{e}$ valeur est $1$ et la $11^\text{e}$ est $2$ : la médiane vaut $1{,}5$.

</details>

### Exercice 7 · ★★★★★

On lance deux dés équilibrés et on note la somme obtenue.

1. Écrire une fonction `sommes(n)` qui renvoie la liste des sommes obtenues lors de $n$ lancers simulés.
2. Écrire une fonction `effectifs(S)` qui renvoie une liste `C` de longueur $13$ telle que `C[s]` soit le nombre de fois où la somme `s` apparaît dans `S`.
3. On exécute `C = effectifs(sommes(36000))`. Vers quelle valeur `C[7]` devrait-il être proche ? Et `C[2]` ? Justifier par un calcul de probabilité.

<details><summary>Corrigé</summary>

1. et 2.

```python
from random import randint

def sommes(n):
    return [randint(1, 6) + randint(1, 6) for k in range(n)]

def effectifs(S):
    C = [0] * 13          # indices 0 à 12
    for s in S:
        C[s] = C[s] + 1   # l'indice est la somme elle-même
    return C

print(effectifs([7, 2, 7, 12, 5]))   # [0, 0, 1, 0, 0, 1, 0, 2, 0, 0, 0, 0, 1]
```

Les cases `0` et `1` restent à `0` : elles servent à ce que l'indice soit égal à la somme.

3. Les $36$ couples de résultats sont équiprobables. La somme $7$ est obtenue par $6$ couples : $(1\,;6)$, $(2\,;5)$, $(3\,;4)$, $(4\,;3)$, $(5\,;2)$, $(6\,;1)$, donc $P(S = 7) = \dfrac{6}{36} = \dfrac{1}{6}$. Sur $36\,000$ lancers, `C[7]` devrait être proche de $36\,000 \times \dfrac{1}{6} = 6\,000$. La somme $2$ n'est obtenue que par $(1\,;1)$ : `C[2]` devrait être proche de $36\,000 \times \dfrac{1}{36} = 1\,000$. Les valeurs exactes varient d'une exécution à l'autre.

</details>

# Automatismes

Répondre de tête, puis vérifier.

1. `len([4, 0, 4])` <details><summary>Réponse</summary>`3`</details>
2. `[6, 7, 8][0]` <details><summary>Réponse</summary>`6`</details>
3. `[6, 7, 8][-1]` <details><summary>Réponse</summary>`8`</details>
4. `list(range(3, 7))` <details><summary>Réponse</summary>`[3, 4, 5, 6]`</details>
5. `list(range(0, 10, 4))` <details><summary>Réponse</summary>`[0, 4, 8]`</details>
6. `[2 * k + 1 for k in range(4)]` <details><summary>Réponse</summary>`[1, 3, 5, 7]`</details>
7. `[k for k in range(10) if k % 5 == 0]` <details><summary>Réponse</summary>`[0, 5]`</details>
8. Après `L = [1, 2]` puis `L.append(3)`, que vaut `L` ? <details><summary>Réponse</summary>`[1, 2, 3]`</details>
9. Après `L = [1, 2, 3]` puis `L[1] = 0`, que vaut `L` ? <details><summary>Réponse</summary>`[1, 0, 3]`</details>
10. Indice du dernier élément d'une liste de longueur $10$ ? <details><summary>Réponse</summary>`9`</details>
11. `[0] * 4` <details><summary>Réponse</summary>`[0, 0, 0, 0]`</details>
12. `max([3, -5, 9, 2]) - min([3, -5, 9, 2])` (étendue) <details><summary>Réponse</summary>`14`</details>

# Fiches méthodes

## Choisir comment créer une liste

1. Peu d'éléments, connus à l'avance → **en extension** : `[2, 3, 5, 7]`.
2. Entiers régulièrement espacés → `list(range(a, b, p))` (attention : `b` est **exclu**).
3. Chaque élément se calcule directement à partir de son rang (avec éventuellement une condition) → **en compréhension** : `[f(k) for k in range(n) if condition]`.
4. Chaque élément dépend du précédent, ou le nombre d'éléments n'est pas connu d'avance → **par ajouts successifs** : `L = []` puis `L.append(…)` dans une boucle.

## Stocker les termes d'une suite récurrente

1. Initialiser la variable `u` avec le premier terme et la liste `L = [u]`.
2. Faire une boucle `for k in range(n):` qui calcule le terme suivant `u = …` à partir de l'ancien.
3. Ajouter chaque nouveau terme avec `L.append(u)` ; la liste finale contient $n + 1$ termes, de $u_0$ à $u_n$.
4. Observer la liste pour **conjecturer** (sens de variation, limite, nature de la suite), puis démontrer.

## Calculer un indicateur statistique

1. Initialiser un accumulateur : `s = 0` pour une somme, `n = 0` pour un compteur, `m = L[0]` pour un maximum.
2. Parcourir la liste **par les éléments** (`for x in L`) ou **par les indices** si l'on doit associer deux listes (valeurs et effectifs).
3. Mettre à jour l'accumulateur à chaque tour (`s = s + x`, `if x > m: m = x`…).
4. Conclure après la boucle : moyenne `s / len(L)`, ou `s / sum(E)` pour une moyenne pondérée.

## Simuler une expérience aléatoire

1. Importer la fonction : `from random import randint` (ou `random` pour un réel de $[0\,;1[$).
2. Simuler **une** expérience par une expression (`randint(1, 6)`, `random() < p`…).
3. Créer la liste de $n$ résultats en compréhension : `[expérience for k in range(n)]`.
4. Compter les issues favorables par un parcours, diviser par $n$ et comparer la fréquence obtenue à la probabilité théorique.
