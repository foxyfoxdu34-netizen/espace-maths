# Cours

## 1. Qu'est-ce qu'une liste ?

En Python, une **liste** est une suite **ordonnée** d'éléments, écrite entre crochets : `L = [4, 7, 1, 9]`.

- Les éléments sont **numérotés à partir de 0** : `L[0]` vaut `4`, `L[3]` vaut `9`.
- `L[-1]` est le **dernier** élément, `L[-2]` l'avant-dernier.
- `len(L)` donne la **longueur** (nombre d'éléments) : ici `4`. Les indices vont donc de `0` à `len(L) - 1`.
- Une liste est **modifiable** : `L[2] = 5` remplace le troisième élément.

> **Exemple.** Avec `L = [4, 7, 1, 9]` : `L[0]` vaut `4`, `L[-1]` vaut `9`, `L[1:3]` (tranche des indices 1 et 2) vaut `[7, 1]`.

## 2. Créer une liste

**En extension** : on écrit tous les éléments. `premiers = [2, 3, 5, 7]`.

**Par ajouts successifs** : on part d'une liste vide et on ajoute avec `append`.

```python
carres = []
for k in range(1, 6):
    carres.append(k ** 2)
# carres vaut [1, 4, 9, 16, 25]
```

**En compréhension** : on décrit les éléments, comme un ensemble défini par une propriété.

```python
carres = [k ** 2 for k in range(1, 6)]             # [1, 4, 9, 16, 25]
multiples3 = [k for k in range(20) if k % 3 == 0]
# multiples3 vaut [0, 3, 6, 9, 12, 15, 18]
```

Le lien avec les ensembles : `[k ** 2 for k in range(1, 6)]` correspond à $\{k^2 \mid k \in \{1, 2, 3, 4, 5\}\}$, et la condition `if` joue le rôle de la propriété qui définit l'ensemble.

**Rappel** : `range(n)` donne les entiers de $0$ à $n - 1$ ; `range(a, b)` ceux de $a$ à $b - 1$ ; `range(a, b, p)` avec un pas $p$.

## 3. Manipuler les éléments

| Instruction | Effet |
|---|---|
| `L.append(x)` | ajoute `x` à la fin |
| `L.insert(i, x)` | insère `x` à l'indice `i` |
| `L.pop()` | retire et renvoie le dernier élément |
| `L.pop(i)` | retire et renvoie l'élément d'indice `i` |
| `L.remove(x)` | retire la première occurrence de `x` |
| `del L[i]` | supprime l'élément d'indice `i` |
| `x in L` | `True` si `x` est dans la liste |
| `L1 + L2` | concaténation (nouvelle liste) |
| `[0] * n` | liste de `n` zéros |
| `sum(L)`, `min(L)`, `max(L)` | somme, minimum, maximum |
| `sorted(L)` | nouvelle liste triée |

> **Exemple.** `L = [4, 7, 1, 9]`, puis `L.append(5)` donne `[4, 7, 1, 9, 5]` ; `L.insert(1, 0)` donne `[4, 0, 7, 1, 9, 5]` ; `L.pop()` renvoie `5` ; `L.remove(1)` donne `[4, 0, 7, 9]`.

## 4. Parcourir une liste

**Par les indices** (quand on a besoin de la position) :

```python
for i in range(len(L)):
    print(i, L[i])
```

**Par les éléments** (plus simple quand la position est inutile) :

```python
for x in L:
    print(x)
```

## 5. Listes et mathématiques

Les listes servent à stocker les **termes d'une suite**, les **valeurs d'une fonction**, les **résultats d'une simulation**, puis à les exploiter (somme, moyenne, maximum, fréquences).

```python
def termes(n):              # u(0) = 2 et u(k+1) = 0,5 u(k) + 3
    u = 2
    T = [u]
    for k in range(n):
        u = 0.5 * u + 3
        T.append(u)
    return T

print(termes(4))            # [2, 4.0, 5.0, 5.5, 5.75]
```

# Exercices

### Exercice 1 · ★☆☆☆☆

On exécute `L = [4, 7, 1, 9]`. Que valent `L[0]`, `L[-1]`, `len(L)` et `L[1:3]` ?

Puis on exécute `L.append(5)` et `L[0] = 6`. Que contient `L` ?

<details><summary>Corrigé</summary>

`L[0]` vaut `4`, `L[-1]` vaut `9`, `len(L)` vaut `4`, `L[1:3]` vaut `[7, 1]`.

Ensuite `L` vaut `[6, 7, 1, 9, 5]`.

</details>

### Exercice 2 · ★★☆☆☆

1. Écrire en compréhension la liste des $10$ premiers termes ($n$ de $0$ à $9$) de la suite définie par $u_n = 3n + 2$.
2. Écrire en compréhension la liste des entiers de $1$ à $100$ multiples de $7$. Combien contient-elle d'éléments ?

<details><summary>Corrigé</summary>

1. `[3 * n + 2 for n in range(10)]`, qui vaut `[2, 5, 8, 11, 14, 17, 20, 23, 26, 29]`.
2. `[k for k in range(1, 101) if k % 7 == 0]`. Elle contient `14` éléments (de $7$ à $98 = 7 \times 14$).

</details>

### Exercice 3 · ★★☆☆☆

Écrire une fonction `moyenne(L)` qui renvoie la moyenne des nombres de la liste `L`, **sans utiliser** `sum`. Tester avec les notes `[12, 15, 9, 14]`.

<details><summary>Corrigé</summary>

```python
def moyenne(L):
    s = 0
    for x in L:
        s = s + x
    return s / len(L)

print(moyenne([12, 15, 9, 14]))   # 12.5
```

</details>

### Exercice 4 · ★★★☆☆

La suite $(u_n)$ est définie par $u_0 = 2$ et $u_{n+1} = 0{,}5\,u_n + 3$.

1. Écrire une fonction `termes(n)` qui renvoie la liste $[u_0, u_1, \dots, u_n]$.
2. Que renvoie `termes(4)` ? Quelle conjecture peut-on faire sur la limite de la suite ?
3. Démontrer que la suite $(v_n)$ définie par $v_n = u_n - 6$ est géométrique et conclure.

<details><summary>Corrigé</summary>

1. Voir la fonction `termes` du cours.
2. `[2, 4.0, 5.0, 5.5, 5.75]` : la suite semble croissante et tendre vers $6$.
3. $v_{n+1} = u_{n+1} - 6 = 0{,}5\,u_n - 3 = 0{,}5(u_n - 6) = 0{,}5\,v_n$ : $(v_n)$ est géométrique de raison $0{,}5$ et de premier terme $v_0 = -4$.

   Donc $u_n = 6 - 4 \times 0{,}5^n$, et comme $0{,}5^n \to 0$, $\displaystyle\lim_{n \to +\infty} u_n = 6$.

</details>

### Exercice 5 · ★★★★☆

1. Écrire une fonction `maximum(L)` qui renvoie le plus grand élément de `L` **et** son premier indice, sans utiliser `max`.
2. Écrire une fonction `sans_doublons(L)` qui renvoie une nouvelle liste contenant les éléments de `L` sans répétition, dans l'ordre de première apparition.

<details><summary>Corrigé</summary>

1. On garde en mémoire le plus grand élément rencontré et sa position :

   ```python
   def maximum(L):
       m, im = L[0], 0
       for i in range(1, len(L)):
           if L[i] > m:
               m, im = L[i], i
       return m, im

   print(maximum([3, 8, 2, 8, 5]))   # (8, 1)
   ```

2. On n'ajoute un élément que s'il n'est pas déjà présent :

   ```python
   def sans_doublons(L):
       R = []
       for x in L:
           if x not in R:
               R.append(x)
       return R

   print(sans_doublons([3, 1, 3, 2, 1]))   # [3, 1, 2]
   ```

</details>

### Exercice 6 · ★★★★★

*Crible d'Ératosthène.* Pour trouver les nombres premiers jusqu'à $n$, on part de la liste des entiers de $2$ à $n$ ; on garde $2$ et on raye ses multiples, puis on garde le premier nombre non rayé ($3$) et on raye ses multiples, etc.

Écrire une fonction `premiers(n)` qui utilise une liste de booléens `est_premier` de longueur $n + 1$ (où `est_premier[k]` indique si $k$ n'a pas été rayé), et renvoie la liste des nombres premiers inférieurs ou égaux à $n$. Combien y en a-t-il jusqu'à $50$ ?

<details><summary>Corrigé</summary>

```python
def premiers(n):
    est_premier = [True] * (n + 1)
    est_premier[0] = est_premier[1] = False
    for k in range(2, n + 1):
        if est_premier[k]:
            for m in range(2 * k, n + 1, k):   # multiples de k
                est_premier[m] = False
    return [k for k in range(n + 1) if est_premier[k]]

print(premiers(50))
# [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47]
```

Il y a $15$ nombres premiers inférieurs ou égaux à $50$.

</details>

# Automatismes

Donner le résultat de tête, puis vérifier.

1. `[x * 2 for x in [1, 2, 3]]` <details><summary>Réponse</summary>`[2, 4, 6]`</details>
2. `len([0] * 5)` <details><summary>Réponse</summary>`5`</details>
3. `list(range(2, 8, 2))` <details><summary>Réponse</summary>`[2, 4, 6]`</details>
4. `sorted([3, 1, 2])` <details><summary>Réponse</summary>`[1, 2, 3]`</details>
5. `[1, 2] + [3]` <details><summary>Réponse</summary>`[1, 2, 3]`</details>
6. `5 in [1, 5]` <details><summary>Réponse</summary>`True`</details>
7. `sum(range(5))` <details><summary>Réponse</summary>`10` ($0 + 1 + 2 + 3 + 4$)</details>
8. `[k for k in range(10) if k % 2 == 1]` <details><summary>Réponse</summary>`[1, 3, 5, 7, 9]`</details>
9. `[4, 5, 6][-2]` <details><summary>Réponse</summary>`5`</details>
10. `[7, 8, 9][1:]` <details><summary>Réponse</summary>`[8, 9]`</details>
11. Indice du dernier élément d'une liste de longueur $n$ <details><summary>Réponse</summary>$n - 1$ (ou `-1`)</details>
12. `L = [1, 2, 3]` puis `L.pop()` : valeur renvoyée et contenu de `L` <details><summary>Réponse</summary>`3`, et `L` vaut `[1, 2]`</details>

# Fiches méthodes

## Choisir comment créer une liste

- Peu d'éléments connus : **en extension**.
- Éléments calculés par une formule, avec éventuellement une condition : **en compréhension** `[f(k) for k in ... if ...]`.
- Chaque élément dépend du précédent (suite récurrente, simulation) : **par ajouts successifs** avec `append` dans une boucle.

## Accumuler une valeur en parcourant une liste

1. Initialiser l'accumulateur avant la boucle (`s = 0` pour une somme, `c = 0` pour un compteur, `m = L[0]` pour un maximum).
2. Parcourir la liste et mettre à jour l'accumulateur.
3. Renvoyer le résultat **après** la boucle.

## Éviter les erreurs classiques

- Les indices commencent à **0** : `L[len(L)]` provoque une erreur `IndexError`.
- `range(n)` s'arrête à $n - 1$.
- `L.append(x)` modifie `L` et **ne renvoie rien** : ne pas écrire `L = L.append(x)`.
- Ne pas supprimer d'éléments d'une liste pendant qu'on la parcourt : construire plutôt une nouvelle liste.
