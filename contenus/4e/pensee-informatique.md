# Cours

Les programmes de cette page sont écrits comme des blocs de Scratch. Le décalage vers la droite montre les instructions placées **à l'intérieur** d'une boucle ou d'une condition.

## 1. Rappels : séquence et boucle

**Séquence.** Les instructions sont exécutées dans l'ordre, de haut en bas.

**Entrée et sortie.** Le bloc `demander … et attendre` reçoit une donnée saisie au clavier : elle est stockée dans `réponse`. Le bloc `dire` affiche un résultat.

**Boucle « répéter … fois ».** Elle répète un nombre précis de fois les instructions placées à l'intérieur.

<div class="ent-figure" style="margin:10px 0;max-width:100%;overflow-x:auto"><div style="display:inline-block;max-width:100%;font-size:.95rem;line-height:1.35"><div style="margin:2px 0 2px 0px;padding:5px 12px;border-radius:7px;width:fit-content;color:#fff;background:#8a6400">quand le drapeau vert est cliqué</div><div style="margin:2px 0 2px 0px;padding:5px 12px;border-radius:7px;width:fit-content;color:#fff;background:#1f7350">stylo en position d'écriture</div><div style="margin:2px 0 2px 0px;padding:5px 12px;border-radius:7px;width:fit-content;color:#fff;background:#8a5a00">répéter 4 fois</div><div style="margin:2px 0 2px 26px;padding:5px 12px;border-radius:7px;width:fit-content;color:#fff;background:#27489b">avancer de 60 pas</div><div style="margin:2px 0 2px 26px;padding:5px 12px;border-radius:7px;width:fit-content;color:#fff;background:#27489b">tourner à droite de 90 degrés</div></div></div>

*Ce programme trace un carré de côté $60$ pas.*

## 2. Variables

**Définition.** Une **variable** est une boîte qui porte un nom et qui contient une valeur. Cette valeur peut changer pendant l'exécution du programme.

- `mettre x à 5` : la valeur $5$ **remplace** l'ancienne valeur de `x`.
- `ajouter 2 à x` : la nouvelle valeur de `x` est l'ancienne augmentée de $2$.

```text
quand le drapeau vert est cliqué
mettre x à 5
ajouter 2 à x
mettre x à (x * 3)
dire x
```

> **Exemple.** `x` vaut $5$, puis $7$, puis $21$. Le lutin dit $21$.

> **Attention.** Dans `mettre x à (x * 3)`, le programme calcule d'abord `x * 3` avec l'ancienne valeur, puis range le résultat dans `x`.

**Garder une réponse.** `réponse` change à chaque question posée. Pour ne pas perdre une valeur, on la range dans une variable : `mettre largeur à réponse`.

## 3. Une variable dans une boucle

**Compteur.** Une variable qui augmente de $1$ à chaque tour compte les tours.

**Accumulateur.** Une variable à laquelle on ajoute une quantité à chaque tour calcule un total.

```text
mettre total à 0
répéter 3 fois
    demander "Prix de l'article ?" et attendre
    ajouter réponse à total
dire total
```

> **Exemple.** Avec les prix $12$, $5$ et $8$, `total` vaut $0$, puis $12$, $17$ et $25$. Le lutin dit $25$.

**Donner une valeur de départ** à une variable avant la boucle s'appelle **initialiser** la variable. Si on l'oublie, elle garde la valeur de l'exécution précédente.

## 4. Conditions

Une **condition** est une expression qui est soit **vraie**, soit **fausse**. On compare avec `=`, `<` ou `>`.

> **Exemple.** Si `x` vaut $8$ : `x > 5` est vraie, `x = 10` est fausse, `x < 8` est fausse.

**Le reste d'une division.** `(n modulo 2) = 0` est vraie quand le reste de la division euclidienne de $n$ par $2$ est $0$, c'est-à-dire quand $n$ est **pair**.

## 5. Instructions conditionnelles

**Si … alors.** Les instructions placées à l'intérieur sont exécutées seulement si la condition est vraie.

**Si … alors … sinon.** Le programme exécute l'un des deux blocs d'instructions, jamais les deux.

```text
demander "Quel est ton âge ?" et attendre
si (réponse < 12) alors
    mettre prix à 6
sinon
    mettre prix à 9
dire prix
```

> **Exemple.** Pour $11$ ans, le lutin dit $6$. Pour $12$ ans, `12 < 12` est fausse : il dit $9$.

> **Attention.** Il faut toujours tester la valeur **limite** (ici $12$).

## 6. Écrire et modifier un programme

**Écrire.**

1. Quelles sont les entrées ? Quelle est la sortie ?
2. De quelles variables a-t-on besoin ? Quelles sont leurs valeurs de départ ?
3. Quel calcul faut-il faire ? Faut-il une condition ? une boucle ?
4. Tester avec plusieurs valeurs.

**Modifier.** On repère l'instruction responsable du comportement à changer, on ne modifie qu'une chose à la fois, puis on teste.

> **Exemple.** Le programme du carré devient un programme d'hexagone régulier : `répéter 6 fois` et `tourner de 60 degrés`, car $360 \div 6 = 60$.

# Exercices

### Exercice 1 · ★☆☆☆☆ — Suivre des affectations

```text
mettre a à 4
ajouter 3 à a
mettre b à (a * 2)
ajouter -5 à b
```

Que valent `a` et `b` à la fin ?

<details><summary>Corrigé</summary>

| Instruction | `a` | `b` |
|---|---|---|
| `mettre a à 4` | $4$ | |
| `ajouter 3 à a` | $7$ | |
| `mettre b à (a * 2)` | $7$ | $14$ |
| `ajouter -5 à b` | $7$ | $9$ |

À la fin, `a` vaut $7$ et `b` vaut $9$.

</details>

### Exercice 2 · ★☆☆☆☆ — Vrai ou faux

`x` vaut $6$ et `y` vaut $-1$. Chaque condition est-elle vraie ou fausse ?

- a) `x > 6`
- b) `y < 0`
- c) `(x + y) = 5`
- d) `(x modulo 4) = 2`

<details><summary>Corrigé</summary>

a) Fausse ($6$ n'est pas strictement supérieur à $6$).

b) Vraie.

c) Vraie : $6 + (-1) = 5$.

d) Vraie : $6 = 4 \times 1 + 2$, le reste est $2$.

</details>

### Exercice 3 · ★★☆☆☆ — Un programme de calcul

```text
demander "Nombre ?" et attendre
mettre x à réponse
mettre y à (x + 5)
mettre y à (y * 2)
mettre y à (y - x)
dire y
```

1. Que dit le lutin si on saisit $3$ ? si on saisit $-4$ ?
2. Exprimer le résultat en fonction de $x$.

<details><summary>Corrigé</summary>

1. Avec $3$ : $8$, $16$, puis $13$. Avec $-4$ : $1$, $2$, puis $6$.
2. $2(x + 5) - x = 2x + 10 - x = x + 10$.

</details>

### Exercice 4 · ★★☆☆☆ — Que fait la boucle ?

```text
mettre n à 1
répéter 5 fois
    mettre n à (n * 2)
dire n
```

1. Que dit le lutin ?
2. Écrire ce résultat avec une puissance.
3. Que dit-il si on place `dire n` à l'intérieur de la boucle ?

<details><summary>Corrigé</summary>

1. `n` vaut $1$, puis $2$, $4$, $8$, $16$, $32$. Il dit $32$.
2. $2^5$.
3. Il dit successivement $2$, $4$, $8$, $16$ et $32$.

</details>

### Exercice 5 · ★★☆☆☆ — Pair ou impair

Écrire un programme qui demande un nombre entier et dit « pair » ou « impair ».

<details><summary>Corrigé</summary>

```text
demander "Nombre entier ?" et attendre
si ((réponse modulo 2) = 0) alors
    dire "pair"
sinon
    dire "impair"
```

</details>

### Exercice 6 · ★★★☆☆ — Corriger un programme

Ce programme doit calculer la moyenne de trois notes. Il ne marche pas. Trouver les deux erreurs.

```text
répéter 3 fois
    mettre somme à 0
    demander "Note ?" et attendre
    ajouter réponse à somme
dire (somme / 2)
```

<details><summary>Corrigé</summary>

Première erreur : `mettre somme à 0` est dans la boucle, donc `somme` est remise à zéro à chaque tour. Il faut placer cette instruction avant la boucle.

Seconde erreur : il y a trois notes, il faut diviser par $3$.

```text
mettre somme à 0
répéter 3 fois
    demander "Note ?" et attendre
    ajouter réponse à somme
dire (somme / 3)
```

</details>

### Exercice 7 · ★★★☆☆ — Frais de livraison

Un site offre la livraison si le montant de la commande dépasse $50$ €. Sinon, elle coûte $4{,}90$ €.

1. Écrire un programme qui demande le montant et dit le total à payer.
2. Que dit-il pour $62$ € ? pour $50$ € ?

<details><summary>Corrigé</summary>

1.

```text
demander "Montant ?" et attendre
mettre montant à réponse
si (montant > 50) alors
    dire montant
sinon
    dire (montant + 4.9)
```

2. Pour $62$ € : $62$. Pour $50$ €, le montant ne dépasse pas $50$ : $54{,}90$ €.

</details>

### Exercice 8 · ★★★☆☆ — Modifier un tracé

```text
stylo en position d'écriture
répéter 3 fois
    avancer de 80 pas
    tourner à droite de 120 degrés
```

1. Quelle figure ce programme trace-t-il ?
2. Le modifier pour tracer un pentagone régulier de côté $50$ pas.
3. Utiliser une variable `n` pour que l'utilisateur choisisse le nombre de côtés.

<details><summary>Corrigé</summary>

1. Un triangle équilatéral de côté $80$ pas.
2. `répéter 5 fois`, `avancer de 50 pas`, `tourner à droite de 72 degrés`, car $360 \div 5 = 72$.
3.

```text
demander "Nombre de côtés ?" et attendre
mettre n à réponse
stylo en position d'écriture
répéter n fois
    avancer de 50 pas
    tourner à droite de (360 / n) degrés
```

</details>

### Exercice 9 · ★★★★☆ — L'escalier

Écrire un programme qui trace un escalier de $6$ marches. La première marche a une largeur de $10$ pas et chaque marche est plus large de $5$ pas que la précédente. Toutes les marches ont une hauteur de $10$ pas. Le lutin est orienté vers la droite au départ.

Quelle est la largeur de la dernière marche ?

<details><summary>Corrigé</summary>

```text
stylo en position d'écriture
mettre largeur à 10
répéter 6 fois
    avancer de largeur pas
    tourner à gauche de 90 degrés
    avancer de 10 pas
    tourner à droite de 90 degrés
    ajouter 5 à largeur
```

La première marche mesure $10$ et on ajoute $5$ cinq fois : la sixième mesure $10 + 5 \times 5 = 35$ pas.

</details>

### Exercice 10 · ★★★★☆ — Compter les réussites

On lance un dé $100$ fois et on veut compter le nombre de $6$ obtenus.

1. De quelle variable a-t-on besoin ? Quelle est sa valeur de départ ?
2. Écrire le programme, qui affiche la **fréquence** des $6$.
3. Le programme affichera-t-il toujours la même valeur ?

<details><summary>Corrigé</summary>

1. Une variable `compteur`, initialisée à $0$.
2.

```text
mettre compteur à 0
répéter 100 fois
    si (nombre aléatoire entre 1 et 6) = 6 alors
        ajouter 1 à compteur
dire (compteur / 100)
```

3. Non : les lancers sont aléatoires. La fréquence change à chaque exécution, autour de $\dfrac{1}{6} \approx 0{,}17$.

</details>

### Exercice 11 · ★★★★★ — Le plus grand de trois nombres

1. Écrire un programme qui demande deux nombres et dit le plus grand.
2. Le compléter pour qu'il en demande trois.
3. Comment faire, avec une boucle, pour traiter $20$ nombres ?

<details><summary>Corrigé</summary>

1. On garde le plus grand nombre rencontré dans une variable `max`.

```text
demander "Nombre ?" et attendre
mettre max à réponse
demander "Nombre ?" et attendre
si (réponse > max) alors
    mettre max à réponse
dire max
```

2. On recopie, avant `dire max`, les trois instructions `demander`, `si` et `mettre max à réponse`.
3. Le premier nombre initialise `max`, puis on répète $19$ fois :

```text
demander "Nombre ?" et attendre
mettre max à réponse
répéter 19 fois
    demander "Nombre ?" et attendre
    si (réponse > max) alors
        mettre max à réponse
dire max
```

</details>

# Automatismes

Répondre de tête, puis vérifier.

1. `x` vaut $3$. On exécute `ajouter 4 à x`. Valeur de `x` ? <details><summary>Réponse</summary>$7$</details>
2. `x` vaut $3$. On exécute `mettre x à 4`. Valeur de `x` ? <details><summary>Réponse</summary>$4$</details>
3. `x` vaut $5$. On exécute `mettre x à (x * x)`. Valeur de `x` ? <details><summary>Réponse</summary>$25$</details>
4. `x` part de $0$ et on répète $10$ fois `ajouter 3 à x` <details><summary>Réponse</summary>$30$</details>
5. `x` vaut $7$ : la condition `x > 7` est… <details><summary>Réponse</summary>Fausse</details>
6. $17$ modulo $5$ <details><summary>Réponse</summary>$2$</details>
7. $24$ modulo $6$ <details><summary>Réponse</summary>$0$</details>
8. Condition pour que `n` soit pair <details><summary>Réponse</summary>`(n modulo 2) = 0`</details>
9. Angle à tourner pour un carré <details><summary>Réponse</summary>$90°$</details>
10. Angle à tourner pour un triangle équilatéral <details><summary>Réponse</summary>$120°$</details>
11. Bloc qui reçoit une valeur saisie au clavier <details><summary>Réponse</summary>`demander … et attendre`</details>
12. Où est rangée la valeur saisie ? <details><summary>Réponse</summary>Dans `réponse`</details>
13. Dans « si … alors … sinon », combien de blocs sont exécutés ? <details><summary>Réponse</summary>Un seul</details>
14. Initialiser une variable, c'est… <details><summary>Réponse</summary>lui donner une valeur de départ</details>
15. `si (x < 10)` avec `x` égal à $10$ : exécute-t-on le « alors » ? <details><summary>Réponse</summary>Non</details>

# Fiches méthodes

## Suivre un programme pas à pas

1. Faire un tableau avec une colonne par variable.
2. Écrire une ligne par instruction exécutée. Dans une boucle, refaire toutes les lignes à chaque tour.
3. Lire la valeur demandée dans la dernière ligne.

**Exemple.** `mettre x à 2`, puis répéter $3$ fois `mettre x à (x + 4)` : $2$, $6$, $10$, $14$.

## Écrire une instruction conditionnelle

1. Écrire la phrase en français : « si … alors … sinon … ».
2. Traduire la condition avec `<`, `>` ou `=`.
3. Vérifier la valeur limite : « à partir de $18$ ans », pour un âge entier, s'écrit `âge > 17`.

## Utiliser un compteur ou un total

1. Avant la boucle : `mettre compteur à 0`.
2. Dans la boucle : `ajouter 1 à compteur`, ou `ajouter (quantité) à total`.
3. Après la boucle : `dire compteur`.

**Exemple.** Somme des entiers de $1$ à $4$ : `total` prend les valeurs $0$, $1$, $3$, $6$, $10$.

## Modifier un programme

1. Exécuter le programme et décrire ce qu'il fait.
2. Repérer l'instruction à changer : valeur de départ, nombre de tours, condition ou calcul.
3. Ne changer qu'une chose, puis tester.

**Exemple.** Pour compter de $5$ en $5$ au lieu de $1$ en $1$, on remplace `ajouter 1 à n` par `ajouter 5 à n`.
