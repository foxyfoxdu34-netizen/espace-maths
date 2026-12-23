# Cours

Les programmes de cette page sont écrits comme des blocs de Scratch. Le décalage vers la droite montre les instructions placées **à l'intérieur** d'une boucle ou d'une condition.

## 1. Variables et affectations

**Définition.** Une **variable** est une boîte qui porte un nom et qui contient une valeur. Cette valeur peut changer pendant l'exécution du programme.

- `mettre x à 5` : la valeur $5$ **remplace** l'ancienne valeur de `x`.
- `ajouter 2 à x` : la nouvelle valeur de `x` est l'ancienne augmentée de $2$.
- `demander … et attendre` : la valeur saisie par l'utilisateur est stockée dans `réponse`.

```text
quand le drapeau vert est cliqué
demander "Choisis un nombre" et attendre
mettre x à réponse
mettre y à (x + 3)
mettre y à (y * 2)
dire y
```

> **Exemple.** Avec $4$ : `x` vaut $4$, `y` vaut $7$, puis $14$. Avec un nombre quelconque $x$, le programme affiche $2(x + 3) = 2x + 6$.

**Échanger deux variables.** Si on écrit `mettre a à b` puis `mettre b à a`, l'ancienne valeur de `a` est perdue. Il faut une troisième variable :

```text
mettre temp à a
mettre a à b
mettre b à temp
```

## 2. Conditions simples et composées

Une **condition** est une expression qui vaut **vrai** ou **faux** : `x > 10`, `x = 0`…

**Instruction conditionnelle.** Elle choisit les instructions à exécuter selon la valeur de la condition.

```text
si (note > 9) alors
    dire "Réussi"
sinon
    dire "À retravailler"
```

**Conditions composées.** On combine des conditions avec `et`, `ou`, `non`.

| Opérateur | Vrai quand… |
|---|---|
| `A et B` | les deux conditions sont vraies |
| `A ou B` | au moins une des deux est vraie |
| `non A` | `A` est fausse |

> **Exemple.** « L'âge est compris entre $12$ et $17$ ans (inclus) », pour un âge entier, s'écrit `(âge > 11) et (âge < 18)`.

> **Le reste d'une division.** L'opérateur `modulo` donne le reste de la division euclidienne. `(n modulo 3) = 0` signifie que $n$ est un multiple de $3$.

**Contraires utiles.** Le contraire de `A et B` est `(non A) ou (non B)`. Le contraire de `x > 5` est « $x$ est inférieur ou égal à $5$ ».

## 3. Boucles

**Boucle inconditionnelle.** On connaît à l'avance le nombre de répétitions.

```text
mettre somme à 0
mettre k à 1
répéter 5 fois
    ajouter k à somme
    ajouter 1 à k
dire somme
```

> **Exemple.** Ce programme calcule $1 + 2 + 3 + 4 + 5 = 15$.

**Boucle conditionnelle.** On ne connaît pas le nombre de répétitions, mais on sait **quand s'arrêter**. Le bloc `répéter jusqu'à ce que (condition)` recommence tant que la condition est fausse, et s'arrête dès qu'elle est vraie. La condition est testée **avant** chaque passage.

```text
mettre population à 1000
mettre années à 0
répéter jusqu'à ce que (population > 2000)
    mettre population à (population * 1.1)
    ajouter 1 à années
dire années
```

> **Exemple.** Une population de $1\,000$ individus augmente de $10\,\%$ par an. Le programme affiche $8$ : $1\,000 \times 1{,}1^7 \approx 1\,949$ et $1\,000 \times 1{,}1^8 \approx 2\,144$.

> **Attention.** Si la condition d'arrêt ne devient jamais vraie, le programme ne s'arrête pas : c'est une **boucle infinie**. Il faut toujours vérifier qu'une instruction de la boucle fait évoluer la condition.

## 4. Structurer un programme avec des blocs

Quand une suite d'instructions sert plusieurs fois, on lui donne un nom en créant un **bloc personnalisé** (« Mes blocs »). On peut lui donner des **paramètres**.

```text
définir carré (côté)
    répéter 4 fois
        avancer de (côté) pas
        tourner à droite de 90 degrés

quand le drapeau vert est cliqué
carré (50)
avancer de 80 pas
carré (30)
```

**Avantages.** Le programme est plus court, plus lisible, et une correction se fait à un seul endroit. On découpe ainsi un problème compliqué en **sous-problèmes** simples.

**Polygones réguliers.** Pour tracer un polygone régulier à $n$ côtés, le lutin fait un tour complet ($360°$) en $n$ virages : l'angle à tourner est $\dfrac{360}{n}$ degrés. Pour un triangle équilatéral, on tourne de $120°$, pas de $60°$.

## 5. Écrire un programme pour résoudre un problème

1. **Comprendre** : quelles sont les entrées ? quelle est la sortie ?
2. **Chercher** : résoudre un exemple à la main et noter les étapes.
3. **Écrire** : choisir les variables, leur valeur de départ, puis les boucles et conditions.
4. **Tester** : essayer plusieurs valeurs, dont des cas particuliers ($0$, un nombre négatif…).
5. **Corriger** si le résultat n'est pas celui attendu.

> **Exemple.** *Trouver le plus petit diviseur, supérieur à $1$, d'un entier $n$ supérieur ou égal à $2$.*

```text
demander "Entier supérieur ou égal à 2 ?" et attendre
mettre n à réponse
mettre d à 2
répéter jusqu'à ce que ((n modulo d) = 0)
    ajouter 1 à d
dire d
```

Avec $n = 35$ : $d$ prend les valeurs $2$, $3$, $4$, $5$ et s'arrête, car $35$ est divisible par $5$. Si le programme affiche $n$ lui-même, alors $n$ est un nombre premier.

# Exercices

### Exercice 1 · ★☆☆☆☆ — Suivre des affectations

```text
mettre a à 3
mettre b à 5
mettre a à (a + b)
mettre b à (a * 2)
ajouter -1 à a
```

Que valent `a` et `b` à la fin ?

<details><summary>Corrigé</summary>

| Instruction | `a` | `b` |
|---|---|---|
| `mettre a à 3` | $3$ | |
| `mettre b à 5` | $3$ | $5$ |
| `mettre a à (a + b)` | $8$ | $5$ |
| `mettre b à (a * 2)` | $8$ | $16$ |
| `ajouter -1 à a` | $7$ | $16$ |

À la fin, `a` vaut $7$ et `b` vaut $16$.

</details>

### Exercice 2 · ★☆☆☆☆ — Vrai ou faux

`x` vaut $6$ et `y` vaut $-2$. Donner la valeur (vrai ou faux) de chaque condition.

- a) `(x > 5) et (y > 0)`
- b) `(x > 5) ou (y > 0)`
- c) `non (x = 6)`
- d) `((x modulo 4) = 2) et (y < 0)`

<details><summary>Corrigé</summary>

a) Faux, car $y > 0$ est faux.

b) Vrai, car $x > 5$ est vrai.

c) Faux, car `x = 6` est vrai.

d) Vrai : $6 = 4 \times 1 + 2$, donc le reste est $2$, et $-2 < 0$.

</details>

### Exercice 3 · ★★☆☆☆ — Programme de calcul

```text
demander "Nombre ?" et attendre
mettre x à réponse
mettre r à (x - 4)
mettre r à (r * x)
mettre r à (r + 4)
dire r
```

1. Que dit le lutin si on saisit $5$ ? si on saisit $-1$ ?
2. Exprimer le résultat en fonction de $x$ et montrer que c'est toujours un carré.

<details><summary>Corrigé</summary>

1. Avec $5$ : $1$, puis $5$, puis $9$. Avec $-1$ : $-5$, puis $5$, puis $9$. Il dit $9$ dans les deux cas.
2. $(x - 4)x + 4 = x^2 - 4x + 4 = (x - 2)^2$.

</details>

### Exercice 4 · ★★☆☆☆ — Le prix des photos

Un site facture $0{,}15$ € la photo pour moins de $100$ photos et $0{,}10$ € la photo à partir de $100$ photos. Écrire un programme qui demande le nombre de photos et affiche le prix. Que donne-t-il pour $80$ et pour $120$ photos ?

<details><summary>Corrigé</summary>

```text
demander "Nombre de photos ?" et attendre
mettre n à réponse
si (n < 100) alors
    mettre prix à (n * 0.15)
sinon
    mettre prix à (n * 0.10)
dire prix
```

Pour $80$ photos : $80 \times 0{,}15 = 12$ €. Pour $120$ photos : $120 \times 0{,}1 = 12$ €.

</details>

### Exercice 5 · ★★☆☆☆ — Que calcule cette boucle ?

```text
mettre p à 1
répéter 6 fois
    mettre p à (p * 2)
dire p
```

1. Donner les valeurs successives de `p`.
2. Que calcule le programme si on remplace $6$ par un entier $n$ ?

<details><summary>Corrigé</summary>

1. $1$, puis $2$, $4$, $8$, $16$, $32$, $64$. Le lutin dit $64$.
2. Il calcule $2^n$.

</details>

### Exercice 6 · ★★★☆☆ — Tracer des polygones

1. Écrire un bloc `polygone (n) (côté)` qui trace un polygone régulier à $n$ côtés.
2. De quel angle tourne le lutin pour un hexagone ? un octogone ?
3. Quelle figure obtient-on avec `polygone (360) (1)` ?

<details><summary>Corrigé</summary>

1.

```text
définir polygone (n) (côté)
    répéter (n) fois
        avancer de (côté) pas
        tourner à droite de (360 / n) degrés
```

2. Hexagone : $360 \div 6 = 60°$. Octogone : $360 \div 8 = 45°$.
3. Un polygone à $360$ côtés de $1$ pas, qui ressemble beaucoup à un cercle de périmètre $360$ pas.

</details>

### Exercice 7 · ★★★☆☆ — Le jeu du nombre mystère

```text
mettre secret à (nombre aléatoire entre 1 et 100)
mettre essais à 0
mettre proposition à 0
répéter jusqu'à ce que (proposition = secret)
    demander "Ta proposition ?" et attendre
    mettre proposition à réponse
    ajouter 1 à essais
    si (proposition < secret) alors
        dire "Trop petit" pendant 2 secondes
    si (proposition > secret) alors
        dire "Trop grand" pendant 2 secondes
dire essais
```

1. Pourquoi utilise-t-on ici une boucle conditionnelle ?
2. Pourquoi met-on `proposition` à $0$ au début ?
3. Le nombre secret est $37$ et le joueur propose $50$, $25$, $37$. Que dit le lutin à chaque étape ?
4. Modifier la condition d'arrêt pour limiter le jeu à $8$ essais.

<details><summary>Corrigé</summary>

1. On ne sait pas à l'avance combien d'essais seront nécessaires.
2. Pour que la condition soit fausse au départ : le secret est au moins égal à $1$, donc la boucle démarre forcément.
3. $50$ : « Trop grand ». $25$ : « Trop petit ». $37$ : aucun de ces messages, la boucle s'arrête et le lutin dit $3$.
4. `répéter jusqu'à ce que ((proposition = secret) ou (essais = 8))`.

</details>

### Exercice 8 · ★★★☆☆ — Économiser

Nina a $150$ € et économise $35$ € par mois. Elle veut acheter un vélo à $480$ €.

1. Écrire un programme avec une boucle conditionnelle qui affiche le nombre de mois nécessaires.
2. Que va-t-il afficher ? Retrouver le résultat avec une inéquation.

<details><summary>Corrigé</summary>

1.

```text
mettre argent à 150
mettre mois à 0
répéter jusqu'à ce que (non (argent < 480))
    ajouter 35 à argent
    ajouter 1 à mois
dire mois
```

2. $150 + 35x \geq 480$ donne $35x \geq 330$, donc $x \geq \dfrac{330}{35} \approx 9{,}4$ : il faut $10$ mois. Vérification : après $9$ mois, elle a $465$ € ; après $10$ mois, $500$ €.

</details>

### Exercice 9 · ★★★★☆ — Trouver l'erreur

Ce programme devait compter les multiples de $7$ compris entre $1$ et $100$.

```text
mettre compteur à 0
mettre k à 1
répéter jusqu'à ce que (k > 100)
    si ((k modulo 7) = 0) alors
        ajouter 1 à compteur
        ajouter 1 à k
dire compteur
```

1. Que se passe-t-il quand on le lance ?
2. Le corriger.
3. Quel résultat doit-il afficher ?

<details><summary>Corrigé</summary>

1. `k` vaut $1$, qui n'est pas multiple de $7$ : rien n'est exécuté dans le `si`, donc `k` reste à $1$. La boucle est infinie.
2. Il faut sortir `ajouter 1 à k` du `si` :

```text
mettre compteur à 0
mettre k à 1
répéter jusqu'à ce que (k > 100)
    si ((k modulo 7) = 0) alors
        ajouter 1 à compteur
    ajouter 1 à k
dire compteur
```

3. $100 = 7 \times 14 + 2$ : il y a $14$ multiples de $7$.

</details>

### Exercice 10 · ★★★★☆ — Simuler des lancers de dé

1. Écrire un programme qui simule $1\,000$ lancers d'un dé équilibré à six faces et affiche la fréquence du $6$.
2. De quelle valeur le résultat doit-il être proche ? Obtient-on toujours la même chose ?
3. Modifier le programme pour qu'il affiche le nombre de lancers nécessaires pour obtenir un premier $6$.

<details><summary>Corrigé</summary>

1.

```text
mettre succès à 0
répéter 1000 fois
    mettre dé à (nombre aléatoire entre 1 et 6)
    si (dé = 6) alors
        ajouter 1 à succès
dire (succès / 1000)
```

2. De $\dfrac{1}{6} \approx 0{,}167$. Le résultat change d'une exécution à l'autre : les fréquences fluctuent.
3.

```text
mettre lancers à 0
mettre dé à 0
répéter jusqu'à ce que (dé = 6)
    mettre dé à (nombre aléatoire entre 1 et 6)
    ajouter 1 à lancers
dire lancers
```

</details>

### Exercice 11 · ★★★★★ — La suite de Syracuse

On part d'un entier strictement positif. S'il est pair, on le divise par $2$ ; s'il est impair, on le multiplie par $3$ et on ajoute $1$. On recommence jusqu'à obtenir $1$.

1. Écrire la liste obtenue en partant de $6$.
2. Écrire un programme qui demande l'entier de départ et affiche le nombre d'étapes nécessaires.
3. Que doit-il afficher pour $6$ ? pour $7$ ?

<details><summary>Corrigé</summary>

1. $6 \to 3 \to 10 \to 5 \to 16 \to 8 \to 4 \to 2 \to 1$.
2.

```text
demander "Entier de départ ?" et attendre
mettre n à réponse
mettre étapes à 0
répéter jusqu'à ce que (n = 1)
    si ((n modulo 2) = 0) alors
        mettre n à (n / 2)
    sinon
        mettre n à (3 * n + 1)
    ajouter 1 à étapes
dire étapes
```

3. Pour $6$ : $8$ étapes. Pour $7$ : $7$, $22$, $11$, $34$, $17$, $52$, $26$, $13$, $40$, $20$, $10$, $5$, $16$, $8$, $4$, $2$, $1$, soit $16$ étapes.

Personne n'a encore démontré que l'on arrive à $1$ pour tous les entiers de départ : c'est la conjecture de Syracuse.

</details>

# Automatismes

Répondre de tête, puis vérifier.

1. `mettre x à 4`, puis `ajouter 3 à x` : valeur de `x` <details><summary>Réponse</summary>$7$</details>
2. `mettre x à 4`, puis `mettre x à (x * x)` <details><summary>Réponse</summary>$16$</details>
3. Reste de $17$ dans la division par $5$ : `17 modulo 5` <details><summary>Réponse</summary>$2$</details>
4. Condition pour que `n` soit pair <details><summary>Réponse</summary>`(n modulo 2) = 0`</details>
5. `(3 > 2) et (1 > 5)` <details><summary>Réponse</summary>Faux</details>
6. `(3 > 2) ou (1 > 5)` <details><summary>Réponse</summary>Vrai</details>
7. Contraire de `x > 5` <details><summary>Réponse</summary>$x$ est inférieur ou égal à $5$.</details>
8. `x` vaut $0$ ; `répéter 10 fois : ajouter 2 à x` <details><summary>Réponse</summary>$20$</details>
9. Angle à tourner pour tracer un carré <details><summary>Réponse</summary>$90°$</details>
10. Angle à tourner pour un triangle équilatéral <details><summary>Réponse</summary>$120°$</details>
11. Angle à tourner pour un pentagone régulier <details><summary>Réponse</summary>$72°$</details>
12. Boucle à utiliser quand on ne connaît pas le nombre de répétitions <details><summary>Réponse</summary>La boucle conditionnelle (`répéter jusqu'à ce que`)</details>
13. Combien de variables pour échanger simplement `a` et `b` ? <details><summary>Réponse</summary>Trois : `a`, `b` et une variable temporaire</details>
14. Un lutin avance de $50$ et tourne de $60°$, $6$ fois : figure obtenue <details><summary>Réponse</summary>Un hexagone régulier</details>
15. Une boucle qui ne s'arrête jamais s'appelle… <details><summary>Réponse</summary>Une boucle infinie</details>

# Fiches méthodes

## Suivre un programme pas à pas dans un tableau

1. Faire une colonne par variable et une ligne par instruction exécutée.
2. À chaque affectation, écrire la **nouvelle** valeur et recopier les autres.
3. Pour une boucle, faire une ligne par passage et vérifier la condition d'arrêt.

**Exemple.** `x` vaut $1$ ; `répéter 3 fois : mettre x à (x * 3)` donne $3$, $9$, puis $27$.

## Écrire une condition composée

1. Traduire la phrase en conditions simples.
2. Relier avec `et` si toutes doivent être vraies, avec `ou` si une seule suffit.
3. Tester des valeurs, surtout aux **limites**.

**Exemple.** « Tarif réduit pour les moins de $12$ ans et les plus de $65$ ans » : `(âge < 12) ou (âge > 65)`. Un même âge ne peut pas vérifier les deux : avec `et`, la condition serait toujours fausse.

## Choisir la bonne boucle

1. Le nombre de répétitions est connu : `répéter … fois`.
2. On connaît seulement le critère d'arrêt : `répéter jusqu'à ce que (…)`.
3. Vérifier les valeurs de départ, et que la boucle fait évoluer la condition.

**Exemple.** « Calculer $3^8$ » : boucle `répéter 8 fois`. « Trouver la première puissance de $3$ supérieure à $1\,000$ » : boucle conditionnelle (on trouve $3^7 = 2\,187$).

## Tracer une figure régulière

1. Compter le nombre $n$ de côtés ou de motifs.
2. Répéter $n$ fois : tracer un côté (ou un motif), puis tourner de $\dfrac{360}{n}$ degrés.
3. Placer le motif dans un bloc personnalisé s'il est compliqué.

**Exemple.** Une rosace de $12$ carrés : répéter $12$ fois « carré (40), puis tourner de $30°$ ».
