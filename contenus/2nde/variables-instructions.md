# Cours

## 1. Variables et types

**Définition.** Une **variable informatique** est un nom associé à une case de la mémoire, qui contient une **valeur**. Cette valeur peut changer au cours de l'exécution du programme.

Chaque valeur a un **type**. En Seconde, on utilise quatre types :

- **entier** (`int`) : $-3$, $0$, $2026$ ;
- **flottant** (`float`), nombre à virgule écrit avec un point en Python : `3.5`, `-0.25`, `2.0` ;
- **booléen** (`bool`) : `True` (vrai) ou `False` (faux), résultat d'une comparaison ;
- **chaîne de caractères** (`str`), texte entre guillemets : `"Bonjour"`, `"12"`.

La fonction `type` donne le type d'une valeur.

```python
print(type(7))        # <class 'int'>
print(type(7.0))      # <class 'float'>
print(type(7 > 3))    # <class 'bool'>
print(type("7"))      # <class 'str'>
```

> **Exemple.** `"12"` est une chaîne et non un nombre : `"12" + "3"` donne `"123"` (concaténation), alors que `12 + 3` donne `15`. Pour convertir : `int("12")` vaut `12`, `float("2.5")` vaut `2.5`, `str(15)` vaut `"15"`.

**Opérations utiles.** `+`, `-`, `*`, `/` (division décimale, le résultat est toujours un flottant), `**` (puissance), `//` (quotient de la division euclidienne), `%` (reste de la division euclidienne).

> **Exemple.** `17 // 5` vaut `3`, `17 % 5` vaut `2` (car $17 = 5 \times 3 + 2$), `2 ** 10` vaut `1024` et `6 / 3` vaut `2.0`.

**Comparaisons** (résultat booléen) : `==` (égal), `!=` (différent), `<`, `<=`, `>`, `>=`. Les booléens se combinent avec `and`, `or`, `not`.

## 2. Affectation

**Définition.** L'**affectation** donne une valeur à une variable. En langage naturel on écrit $a \leftarrow 5$ ; en Python, `a = 5`.

L'expression à droite est **d'abord calculée**, puis le résultat est rangé dans la variable de gauche. Ainsi `x = x + 1` augmente $x$ de $1$ : ce n'est pas une équation.

> **Exemple.** Après `x = 4`, puis `x = 3 * x - 2`, la variable `x` contient $3 \times 4 - 2 = 10$.

**Écrire une formule combinant des variables.** On traduit la formule mathématique en respectant les priorités et en écrivant toutes les multiplications.

> **Exemple.** L'aire d'un trapèze $\dfrac{(B + b) \times h}{2}$ s'écrit `aire = (B + b) * h / 2`. Avec `B = 7`, `b = 3`, `h = 4`, on obtient `20.0`.

## 3. Séquence d'instructions

**Définition.** Une **séquence** est une suite d'instructions exécutées **l'une après l'autre**, dans l'ordre où elles sont écrites. L'ordre compte.

Pour suivre un programme, on fait un **tableau de suivi** des variables, une ligne par instruction.

> **Exemple : échanger deux variables.**
>
> | Instruction | `a` | `b` | `c` |
> |---|---|---|---|
> | `a = 2` | 2 | | |
> | `b = 9` | 2 | 9 | |
> | `c = a` | 2 | 9 | 2 |
> | `a = b` | 9 | 9 | 2 |
> | `b = c` | 9 | 2 | 2 |
>
> Sans la variable auxiliaire `c`, `a = b` puis `b = a` donnerait `a = 9` et `b = 9` : la valeur $2$ serait perdue. (Python permet aussi `a, b = b, a`.)

## 4. Instruction conditionnelle

**Définition.** Une **instruction conditionnelle** exécute un bloc d'instructions seulement si une **condition** (un booléen) est vraie.

| Langage naturel | Python |
|---|---|
| Si condition alors … Sinon … Fin Si | `if condition:` … `else:` … |

Les instructions du bloc sont **indentées** (décalées de 4 espaces) ; le `:` en fin de ligne est obligatoire. `elif` (« sinon si ») permet d'enchaîner plusieurs cas.

```python
note = 13.5
if note >= 16:
    mention = "Très bien"
elif note >= 14:
    mention = "Bien"
elif note >= 12:
    mention = "Assez bien"
else:
    mention = "Aucune"
print(mention)        # Assez bien
```

> **Exemple : parité.** Un entier `n` est pair si et seulement si `n % 2 == 0`.

## 5. Boucle bornée (for)

**Définition.** Une **boucle bornée** répète un bloc d'instructions un **nombre de fois connu à l'avance**.

| Langage naturel | Python |
|---|---|
| Pour $k$ allant de $0$ à $n - 1$ … Fin Pour | `for k in range(n):` |

`range(n)` parcourt $0, 1, \dots, n - 1$ ($n$ valeurs) ; `range(a, b)` parcourt $a, a + 1, \dots, b - 1$ ; `range(a, b, p)` avance de $p$ en $p$.

```python
S = 0
for k in range(1, 101):
    S = S + k
print(S)              # 5050
```

> **Exemple.** Ce programme calcule $1 + 2 + \dots + 100 = 5050$. La variable `S` est un **accumulateur** : on l'initialise à $0$ avant la boucle.

## 6. Boucle non bornée (while)

**Définition.** Une **boucle non bornée** répète un bloc **tant qu'une condition est vraie** ; on ne sait pas à l'avance combien de fois.

| Langage naturel | Python |
|---|---|
| Tant que condition … Fin Tant que | `while condition:` |

Il faut que la condition finisse par devenir fausse, sinon le programme ne s'arrête jamais (**boucle infinie**).

```python
capital = 1000
annees = 0
while capital < 2000:
    capital = capital * 1.05
    annees = annees + 1
print(annees)         # 15
```

> **Exemple.** Un capital de $1000$ € placé à $5\,\%$ par an double au bout de $15$ ans : $1000 \times 1{,}05^{14} \approx 1979{,}93 < 2000$ et $1000 \times 1{,}05^{15} \approx 2078{,}93 \geq 2000$.

**Choisir sa boucle.** Nombre de répétitions connu : `for`. Arrêt dépendant d'une condition (seuil, test) : `while`.

## 7. Algorithme : seuil et compteur

Le BO demande de lire, comprendre, modifier et compléter des programmes plus complexes. Voici un programme qui combine boucle et conditionnelle pour compter les diviseurs d'un entier.

```python
n = 36
nb = 0
for d in range(1, n + 1):
    if n % d == 0:
        nb = nb + 1
print(nb)             # 9
```

Les diviseurs de $36$ sont $1, 2, 3, 4, 6, 9, 12, 18, 36$ : il y en a $9$. En remplaçant la dernière ligne par `print(nb == 2)`, on obtient un **test de primalité** (un nombre premier a exactement deux diviseurs).

# Exercices

### Exercice 1 · ★☆☆☆☆ — Types de variables

Donner le type de chaque valeur : a) `-8` ; b) `3.0` ; c) `"3"` ; d) `5 == 5.0` ; e) `7 / 7` ; f) `7 // 2`.

<details><summary>Corrigé</summary>

a) entier (`int`) ; b) flottant (`float`) ; c) chaîne de caractères (`str`) ; d) booléen (`bool`), qui vaut `True` ; e) flottant : `/` donne toujours un flottant, ici `1.0` ; f) entier : `7 // 2` vaut `3`.

</details>

### Exercice 2 · ★☆☆☆☆ — Suivre des affectations

Quelles sont les valeurs de `a` et `b` à la fin ?

```python
a = 5
b = 2 * a + 1
a = b - a
b = a * b
```

<details><summary>Corrigé</summary>

| Instruction | `a` | `b` |
|---|---|---|
| `a = 5` | 5 | |
| `b = 2 * a + 1` | 5 | 11 |
| `a = b - a` | 6 | 11 |
| `b = a * b` | 6 | 66 |

À la fin, `a` vaut $6$ et `b` vaut $66$.

</details>

### Exercice 3 · ★★☆☆☆ — Traduire une formule

Écrire en Python les affectations suivantes (les variables `x`, `r`, `a`, `b` contiennent déjà des nombres).

1. $y \leftarrow 3x^2 - 5x + 1$
2. $V \leftarrow \dfrac{4}{3}\pi r^3$ (utiliser `from math import pi`)
3. $m \leftarrow \dfrac{a + b}{2}$
4. Calculer $y$ pour $x = -2$.

<details><summary>Corrigé</summary>

1. `y = 3 * x**2 - 5 * x + 1` (le signe `*` est obligatoire).
2. `V = 4 / 3 * pi * r**3`.
3. `m = (a + b) / 2` : les parenthèses sont indispensables, sinon on calcule $a + \dfrac{b}{2}$.
4. $3 \times (-2)^2 - 5 \times (-2) + 1 = 12 + 10 + 1 = 23$. Attention : en Python, `x**2` avec `x = -2` donne bien `4`, mais `-2**2` écrit directement donne `-4`.

</details>

### Exercice 4 · ★★☆☆☆ — Conditionnelle et valeur absolue

1. Écrire un programme qui, pour un nombre `x`, affecte à `v` la valeur absolue de `x` sans utiliser `abs`.
2. Écrire un programme qui affiche `"pair"` ou `"impair"` selon l'entier `n`.

<details><summary>Corrigé</summary>

```python
x = -7.5
if x >= 0:
    v = x
else:
    v = -x
print(v)              # 7.5

n = 13
if n % 2 == 0:
    print("pair")
else:
    print("impair")   # impair
```

</details>

### Exercice 5 · ★★☆☆☆ — Compter les tours d'une boucle

Combien de fois le mot `"tour"` est-il affiché par chaque boucle ?

a) `for i in range(10):` ; b) `for i in range(3, 10):` ; c) `for i in range(0, 10, 2):` ; d) `for i in range(10, 3):`

<details><summary>Corrigé</summary>

a) $i$ prend les valeurs $0$ à $9$ : $10$ fois.
b) $3$ à $9$ : $10 - 3 = 7$ fois.
c) $0, 2, 4, 6, 8$ : $5$ fois.
d) $10 > 3$ : `range(10, 3)` est vide, $0$ fois.

</details>

### Exercice 6 · ★★☆☆☆ — Sommes avec une boucle for

1. Écrire un programme qui calcule $1^2 + 2^2 + \dots + 20^2$.
2. Écrire un programme qui calcule le produit $1 \times 2 \times \dots \times 10$.

<details><summary>Corrigé</summary>

```python
S = 0
for k in range(1, 21):
    S = S + k**2
print(S)              # 2870

P = 1
for k in range(1, 11):
    P = P * k
print(P)              # 3628800
```

Pour un produit, l'accumulateur s'initialise à $1$ et non à $0$. On trouve $2870$ (formule $\dfrac{20 \times 21 \times 41}{6} = 2870$) et $3\,628\,800$.

</details>

### Exercice 7 · ★★★☆☆ — Programme de calcul

Voici un programme.

```python
x = 4
y = x + 3
y = y * x
y = y - x**2
print(y)
```

1. Qu'affiche-t-il ?
2. Exprimer la valeur affichée en fonction de la valeur initiale $x$.
3. Quelle valeur de départ faut-il choisir pour afficher $45$ ?

<details><summary>Corrigé</summary>

1. $y = 7$, puis $7 \times 4 = 28$, puis $28 - 16 = 12$. Il affiche `12`.
2. $y = (x + 3)x - x^2 = x^2 + 3x - x^2 = 3x$.
3. $3x = 45 \iff x = 15$.

</details>

### Exercice 8 · ★★★☆☆ — Boucle while et seuil

Une population de bactéries compte $500$ individus et augmente de $20\,\%$ par heure.

1. Compléter le programme pour qu'il affiche le nombre d'heures au bout duquel la population dépasse $10\,000$.

```python
P = 500
h = 0
while ...:
    P = ...
    h = ...
print(h)
```

2. Quel nombre affiche-t-il ?

<details><summary>Corrigé</summary>

```python
P = 500
h = 0
while P <= 10000:
    P = P * 1.2
    h = h + 1
print(h)              # 17
```

On trouve $17$ heures : $500 \times 1{,}2^{16} \approx 9\,244{,}2 \leq 10\,000$ et $500 \times 1{,}2^{17} \approx 11\,093{,}1 > 10\,000$.

</details>

### Exercice 9 · ★★★☆☆ — Du langage naturel à Python

Traduire en Python, puis donner la valeur finale de $u$.

```text
u ← 2
Pour k allant de 1 à 5
    u ← 2u − 1
Fin Pour
```

<details><summary>Corrigé</summary>

```python
u = 2
for k in range(1, 6):
    u = 2 * u - 1
print(u)              # 33
```

$u$ prend successivement les valeurs $3, 5, 9, 17, 33$. Valeur finale : $33$.

</details>

### Exercice 10 · ★★★★☆ — Division euclidienne par soustractions

On considère le programme suivant, où `a` et `b` sont des entiers strictement positifs.

```python
a = 47
b = 6
q = 0
while a >= b:
    a = a - b
    q = q + 1
print(q, a)
```

1. Faire le tableau de suivi et donner l'affichage.
2. Que calcule ce programme ? Quelles instructions Python donnent directement ces résultats ?
3. Pourquoi la boucle s'arrête-t-elle toujours ?

<details><summary>Corrigé</summary>

1. `a` prend les valeurs $47, 41, 35, 29, 23, 17, 11, 5$ et `q` les valeurs $0, 1, \dots, 7$. Quand `a` vaut $5 < 6$, la boucle s'arrête. Affichage : `7 5`.
2. Il calcule le quotient et le reste de la division euclidienne de $47$ par $6$ : $47 = 6 \times 7 + 5$. Directement : `47 // 6` et `47 % 6`.
3. Comme $b > 0$, `a` diminue strictement à chaque tour tout en restant un entier : elle finit par devenir inférieure à $b$.

</details>

### Exercice 11 · ★★★★☆ — Corriger un programme

Ce programme doit afficher le plus petit entier $n$ tel que $1 + 2 + \dots + n > 1000$, mais il contient deux erreurs. Les trouver et les corriger.

```python
S = 0
n = 0
while S > 1000:
    S = S + n
n = n + 1
print(n)
```

<details><summary>Corrigé</summary>

- La condition doit être `S <= 1000` : on continue **tant que** le seuil n'est pas dépassé (sinon la boucle n'est jamais exécutée).
- L'instruction `n = n + 1` doit être indentée (dans la boucle), et placée **avant** `S = S + n` pour ajouter $1, 2, 3, \dots$

```python
S = 0
n = 0
while S <= 1000:
    n = n + 1
    S = S + n
print(n)              # 45
```

On obtient $45$ : $1 + \dots + 44 = 990 \leq 1000$ et $1 + \dots + 45 = 1035 > 1000$.

</details>

### Exercice 12 · ★★★★★ — Algorithme de Syracuse

On part d'un entier $n \geq 1$. Tant que $n \neq 1$ : si $n$ est pair, on le divise par $2$, sinon on le remplace par $3n + 1$.

1. Écrire la suite des valeurs obtenues en partant de $n = 6$.
2. Écrire un programme qui compte le nombre d'étapes nécessaires pour atteindre $1$ et l'afficher pour $n = 6$, puis $n = 27$.
3. Modifier le programme pour afficher aussi la plus grande valeur atteinte (l'« altitude maximale »).

<details><summary>Corrigé</summary>

1. $6 \to 3 \to 10 \to 5 \to 16 \to 8 \to 4 \to 2 \to 1$ : $8$ étapes.

2. et 3.

```python
n = 27
etapes = 0
maxi = n
while n != 1:
    if n % 2 == 0:
        n = n // 2
    else:
        n = 3 * n + 1
    etapes = etapes + 1
    if n > maxi:
        maxi = n
print(etapes, maxi)   # 111 9232
```

Pour $n = 6$ le programme affiche `8 16`, pour $n = 27$ il affiche `111 9232`. On utilise `n // 2` (et non `n / 2`) pour que `n` reste un entier. Personne n'a encore démontré que cette boucle s'arrête pour tout entier de départ (conjecture de Syracuse).

</details>

# Automatismes

Répondre de tête, puis vérifier.

1. Type de `4.0` ? <details><summary>Réponse</summary>flottant (`float`)</details>
2. Type de `"4"` ? <details><summary>Réponse</summary>chaîne de caractères (`str`)</details>
3. Valeur de `3 < 2` ? <details><summary>Réponse</summary>`False` (un booléen)</details>
4. Valeur de `23 // 4` et de `23 % 4` ? <details><summary>Réponse</summary>`5` et `3`, car $23 = 4 \times 5 + 3$</details>
5. Valeur de `2 ** 5` ? <details><summary>Réponse</summary>`32`</details>
6. Valeur de `9 / 3` ? <details><summary>Réponse</summary>`3.0` (un flottant)</details>
7. Résultat de `"ab" + "cd"` ? <details><summary>Réponse</summary>`"abcd"`</details>
8. `x = 3` puis `x = x * x + 1` : valeur de `x` ? <details><summary>Réponse</summary>`10`</details>
9. Combien de valeurs parcourt `range(5)` ? Lesquelles ? <details><summary>Réponse</summary>$5$ valeurs : $0, 1, 2, 3, 4$</details>
10. Dernière valeur prise par `k` dans `for k in range(2, 12, 3)` ? <details><summary>Réponse</summary>`11` (valeurs $2, 5, 8, 11$)</details>
11. Condition Python pour « $n$ est multiple de $7$ » ? <details><summary>Réponse</summary>`n % 7 == 0`</details>
12. Différence entre `=` et `==` ? <details><summary>Réponse</summary>`=` affecte une valeur, `==` teste l'égalité (résultat booléen)</details>
13. Boucle adaptée pour « répéter $50$ fois » ? Et pour « jusqu'à dépasser $100$ » ? <details><summary>Réponse</summary>`for` ; `while`</details>
14. `a = 1` puis `for i in range(4): a = 2 * a` : valeur de `a` ? <details><summary>Réponse</summary>`16`</details>
15. Valeur de `int("7") + 1` ? <details><summary>Réponse</summary>`8`</details>
16. Valeur de `(5 > 2) and (1 > 3)` ? <details><summary>Réponse</summary>`False`</details>

# Fiches méthodes

## Faire un tableau de suivi

1. Faire une colonne par variable et une ligne par instruction exécutée (une ligne par tour pour une boucle).
2. Pour une affectation, calculer d'abord le membre de droite avec les valeurs **actuelles**, puis écrire le résultat dans la colonne de la variable de gauche.
3. Recopier les valeurs inchangées.
4. Pour une boucle `while`, tester la condition avant chaque tour.

> **Exemple.** `x = 2`, `x = x + 3`, `x = x * x` : la colonne `x` contient $2$, $5$, $25$.

## Traduire du langage naturel en Python

1. $a \leftarrow \dots$ devient `a = ...` ; « Afficher » devient `print(...)`.
2. « Si … alors … sinon » devient `if ...:` / `else:` ; « Tant que » devient `while ...:`.
3. « Pour $k$ allant de $a$ à $b$ » devient `for k in range(a, b + 1):` (la borne de droite est exclue).
4. Mettre les `:` et indenter les blocs ; écrire toutes les multiplications avec `*`.

> **Exemple.** « Pour $k$ de $1$ à $10$ : $S \leftarrow S + k$ » devient `for k in range(1, 11):` puis, indenté, `S = S + k`.

## Programmer une recherche de seuil

1. Initialiser la grandeur étudiée et un compteur à $0$.
2. Écrire `while` suivi de la condition **contraire** de la condition d'arrêt (« tant que le seuil n'est pas atteint »).
3. Dans la boucle, mettre à jour la grandeur, puis augmenter le compteur de $1$.
4. Après la boucle, afficher le compteur ; contrôler en calculant les valeurs juste avant et juste après le seuil.

> **Exemple.** Plus petit $n$ tel que $2^n > 1000$ : `n = 0`, `while 2**n <= 1000: n = n + 1` ; on obtient $10$ car $2^9 = 512$ et $2^{10} = 1024$.

## Choisir le type d'une variable

1. Un compte, un rang, un nombre d'objets : **entier**.
2. Une mesure, une moyenne, un résultat de `/` : **flottant**.
3. Un texte, un nom, une réponse « oui »/« non » à afficher : **chaîne**.
4. Le résultat d'un test ou d'une comparaison : **booléen**.

> **Exemple.** Pour une moyenne de notes, la somme peut être un entier, mais `somme / nb` est un flottant.
