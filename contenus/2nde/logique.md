# Cours

## 1. Ensembles et appartenance

**Définition.** Un **ensemble** est une collection d'objets appelés ses **éléments**. On note $x \in E$ (« $x$ appartient à $E$ ») si $x$ est un élément de $E$, et $x \notin E$ sinon. L'**ensemble vide**, qui n'a aucun élément, est noté $\varnothing$.

Un ensemble peut être décrit :

- **en extension**, en listant ses éléments entre accolades : $A = \{1\,;3\,;5\,;7\}$ ;
- **en compréhension**, par une propriété : $A = \{n \in \mathbb{N} \mid n \text{ impair et } n < 8\}$.

**Ensembles de nombres.** $\mathbb{N}$ (entiers naturels), $\mathbb{Z}$ (entiers relatifs), $\mathbb{D}$ (décimaux), $\mathbb{Q}$ (rationnels), $\mathbb{R}$ (réels).

**Intervalles.** Pour $a < b$ : $[a\,;b]$ est l'ensemble des réels $x$ tels que $a \leq x \leq b$ ; $]a\,;b[$ celui des $x$ tels que $a < x < b$ ; $[a\,;+\infty[$ celui des $x$ tels que $x \geq a$, etc. Du côté de $\pm\infty$, le crochet est toujours ouvert.

> **Exemple.** $-3 \in \mathbb{Z}$ mais $-3 \notin \mathbb{N}$ ; $\dfrac{1}{3} \in \mathbb{Q}$ mais $\dfrac{1}{3} \notin \mathbb{D}$ ; $\sqrt{2} \notin \mathbb{Q}$ ; $2 \in ]1\,;2]$ mais $1 \notin ]1\,;2]$.

**Couple.** Un **couple** $(a\,;b)$ est formé de deux objets **dans un ordre donné** : $(2\,;5) \neq (5\,;2)$, alors que $\{2\,;5\} = \{5\,;2\}$. Les coordonnées d'un point, ou les issues de deux lancers successifs, sont des couples.

## 2. Inclusion et sous-ensembles

**Définition.** On dit que $A$ est **inclus** dans $B$, ou que $A$ est un **sous-ensemble** (une **partie**) de $B$, et on note $A \subset B$, si **tout** élément de $A$ est aussi un élément de $B$.

**Propriété.** $\mathbb{N} \subset \mathbb{Z} \subset \mathbb{D} \subset \mathbb{Q} \subset \mathbb{R}$.

Attention à ne pas confondre : $\in$ relie un **élément** et un ensemble, $\subset$ relie **deux ensembles**. On écrit $3 \in \mathbb{N}$ et $\{3\} \subset \mathbb{N}$.

> **Exemple.** $[1\,;2] \subset [0\,;5[$. En revanche $[1\,;6] \not\subset [0\,;5[$ : le réel $5{,}5$ appartient au premier intervalle mais pas au second.

## 3. Intersection, réunion, complémentaire

Soit $A$ et $B$ deux parties d'un ensemble $E$.

**Définitions.**

- L'**intersection** $A \cap B$ (« $A$ inter $B$ ») est l'ensemble des éléments qui appartiennent à $A$ **et** à $B$.
- La **réunion** $A \cup B$ (« $A$ union $B$ ») est l'ensemble des éléments qui appartiennent à $A$ **ou** à $B$ (éventuellement aux deux).
- Le **complémentaire** de $A$ dans $E$, noté $\overline{A}$ ou $E \setminus A$, est l'ensemble des éléments de $E$ qui **n'appartiennent pas** à $A$.

Si $A \cap B = \varnothing$, on dit que $A$ et $B$ sont **disjoints**.

> **Exemple.** $E = \{1\,;2\,;\dots\,;10\}$, $A = \{2\,;4\,;6\,;8\,;10\}$ (pairs), $B = \{3\,;6\,;9\}$ (multiples de $3$). Alors $A \cap B = \{6\}$, $A \cup B = \{2\,;3\,;4\,;6\,;8\,;9\,;10\}$ et $\overline{A} = \{1\,;3\,;5\,;7\,;9\}$.

> **Exemple : intervalles.** $[-2\,;5] \cap [1\,;8[ = [1\,;5]$ et $[-2\,;5] \cup [1\,;8[ = [-2\,;8[$. Dans $\mathbb{R}$, le complémentaire de $[3\,;+\infty[$ est $]-\infty\,;3[$, et $\mathbb{R} \setminus \{0\} = ]-\infty\,;0[ \cup ]0\,;+\infty[$.

Une représentation par un **diagramme** (patates) ou sur une **droite graduée** (intervalles) aide à lire ces ensembles.

## 4. Propositions, « et », « ou », négation

**Définition.** Une **proposition** est un énoncé mathématique qui est soit **vrai**, soit **faux**. Elle peut contenir une **variable** : « $x^2 = 4$ » est vraie pour $x = 2$ et fausse pour $x = 3$.

- « $P$ **et** $Q$ » est vraie lorsque $P$ et $Q$ sont vraies toutes les deux.
- « $P$ **ou** $Q$ » est vraie lorsqu'au moins l'une des deux est vraie : en mathématiques, le « ou » est **inclusif**.

Le lien avec les ensembles : $x \in A \cap B$ signifie « $x \in A$ et $x \in B$ », et $x \in A \cup B$ signifie « $x \in A$ ou $x \in B$ ».

**Négation.** La **négation** de $P$, notée « non $P$ », est vraie quand $P$ est fausse et fausse quand $P$ est vraie.

**Propriété.**

- La négation de « $P$ et $Q$ » est « (non $P$) ou (non $Q$) ».
- La négation de « $P$ ou $Q$ » est « (non $P$) et (non $Q$) ».

> **Exemple.** La négation de « $x \geq 2$ » est « $x < 2$ ». La négation de « $x > 0$ et $x \leq 5$ » (c'est-à-dire $x \in ]0\,;5]$) est « $x \leq 0$ ou $x > 5$ ». La négation de « $n$ est pair ou $n$ est divisible par $3$ » est « $n$ est impair et $n$ n'est pas divisible par $3$ ».

## 5. Quantificateurs et contre-exemple

Une proposition avec variable peut être **quantifiée** :

- **universellement** : « **pour tout** réel $x$, $x^2 \geq 0$ » (vraie) ;
- **existentiellement** : « **il existe** un réel $x$ tel que $x^2 = 2$ » (vraie : $x = \sqrt{2}$ convient).

Pour démontrer une proposition « pour tout… », un exemple ne suffit pas : il faut une démonstration générale. Pour démontrer « il existe… », **un exemple suffit**.

**Contre-exemple.** Pour montrer qu'une proposition « pour tout $x$, $P(x)$ » est **fausse**, il suffit de trouver **une** valeur de $x$ pour laquelle $P(x)$ est fausse : c'est un **contre-exemple**.

> **Exemple.** « Pour tout réel $x$, $x^2 \geq x$ » est fausse : pour $x = \dfrac{1}{2}$, $x^2 = \dfrac{1}{4} < \dfrac{1}{2}$.

> **Exemple.** « Pour tout entier naturel $n$, $n^2 + n + 41$ est premier » est fausse : pour $n = 40$, $40^2 + 40 + 41 = 1681 = 41^2$. Elle est pourtant vraie pour $n = 0, 1, \dots, 39$ : de nombreux exemples ne prouvent rien.

## 6. Implication, réciproque, équivalence

**Définition.** L'**implication** « $P \Rightarrow Q$ » se lit « si $P$, alors $Q$ ». Elle signifie que **chaque fois** que $P$ est vraie, $Q$ est vraie aussi. Pour la démontrer, on suppose $P$ vraie et on en déduit $Q$.

**Réciproque.** La **réciproque** de « $P \Rightarrow Q$ » est « $Q \Rightarrow P$ ». Une implication vraie peut avoir une réciproque fausse.

> **Exemple.** « Si $x = 3$, alors $x^2 = 9$ » est vraie. Sa réciproque « si $x^2 = 9$, alors $x = 3$ » est fausse : contre-exemple $x = -3$.

**Équivalence.** Si $P \Rightarrow Q$ et $Q \Rightarrow P$ sont toutes deux vraies, on dit que $P$ et $Q$ sont **équivalentes** et on note $P \Leftrightarrow Q$ (« $P$ si et seulement si $Q$ »).

> **Exemple.** $2x + 1 = 7 \Leftrightarrow 2x = 6 \Leftrightarrow x = 3$. Le théorème de Pythagore et sa réciproque s'énoncent ensemble : un triangle $ABC$ est rectangle en $A$ **si et seulement si** $BC^2 = AB^2 + AC^2$.

**Contraposée.** La **contraposée** de « $P \Rightarrow Q$ » est « non $Q \Rightarrow$ non $P$ ». Une implication et sa contraposée sont **toujours** vraies ou fausses en même temps.

> **Exemple.** « Si $n$ est pair, alors $n^2$ est pair » a pour contraposée « si $n^2$ est impair, alors $n$ est impair » : elles sont vraies toutes les deux.

**Implication et inclusion.** « $x \in A \Rightarrow x \in B$ » pour tout $x$ signifie exactement $A \subset B$. Par exemple, « si $x \in [1\,;2]$, alors $x \in [0\,;5[$ ».

## 7. Raisonnements : disjonction des cas et absurde

**Disjonction des cas.** On sépare l'étude en plusieurs cas qui recouvrent toutes les possibilités, et on démontre la propriété dans chacun.

> **Exemple.** Pour tout entier $n$, $n(n + 1)$ est pair.
> - Si $n$ est pair, $n = 2k$ et $n(n + 1) = 2 \times k(n + 1)$ est pair.
> - Si $n$ est impair, $n + 1 = 2k$ est pair et $n(n + 1) = 2 \times nk$ est pair.
>
> Dans les deux cas, $n(n + 1)$ est pair.

**Raisonnement par l'absurde.** Pour démontrer $P$, on suppose que $P$ est **fausse** et on aboutit à une **contradiction** ; donc $P$ est vraie.

*Démonstration ($\sqrt{2}$ est irrationnel).* Supposons que $\sqrt{2} = \dfrac{p}{q}$ avec $p$, $q$ entiers naturels non nuls et la fraction **irréductible**. Alors $p^2 = 2q^2$, donc $p^2$ est pair, donc $p$ est pair (sinon $p^2$ serait impair) : $p = 2k$. Alors $4k^2 = 2q^2$, soit $q^2 = 2k^2$ : $q^2$ est pair, donc $q$ est pair. Ainsi $p$ et $q$ sont tous deux pairs, ce qui contredit le fait que $\dfrac{p}{q}$ est irréductible. Donc $\sqrt{2} \notin \mathbb{Q}$.

# Exercices

### Exercice 1 · ★☆☆☆☆ — Appartenance

Compléter par $\in$ ou $\notin$ : a) $-5 \ldots \mathbb{N}$ ; b) $0{,}25 \ldots \mathbb{D}$ ; c) $\dfrac{2}{7} \ldots \mathbb{D}$ ; d) $\sqrt{16} \ldots \mathbb{N}$ ; e) $\pi \ldots \mathbb{Q}$ ; f) $3 \ldots [3\,;4[$ ; g) $4 \ldots [3\,;4[$.

<details><summary>Corrigé</summary>

a) $-5 \notin \mathbb{N}$ ; b) $0{,}25 \in \mathbb{D}$ ; c) $\dfrac{2}{7} \notin \mathbb{D}$ (son écriture décimale $0{,}285714\ldots$ est illimitée) ; d) $\sqrt{16} = 4 \in \mathbb{N}$ ; e) $\pi \notin \mathbb{Q}$ ; f) $3 \in [3\,;4[$ ; g) $4 \notin [3\,;4[$.

</details>

### Exercice 2 · ★☆☆☆☆ — Réunion, intersection, complémentaire

On considère $E = \{0\,;1\,;2\,;\dots\,;12\}$, $A$ l'ensemble des multiples de $4$ de $E$ et $B$ l'ensemble des diviseurs de $12$ de $E$.

1. Écrire $A$ et $B$ en extension.
2. Déterminer $A \cap B$, $A \cup B$, $\overline{A}$ et $\overline{B}$.

<details><summary>Corrigé</summary>

1. $A = \{0\,;4\,;8\,;12\}$ et $B = \{1\,;2\,;3\,;4\,;6\,;12\}$ ($0$ n'est pas un diviseur de $12$).
2. $A \cap B = \{4\,;12\}$ ; $A \cup B = \{0\,;1\,;2\,;3\,;4\,;6\,;8\,;12\}$ ; $\overline{A} = \{1\,;2\,;3\,;5\,;6\,;7\,;9\,;10\,;11\}$ ; $\overline{B} = \{0\,;5\,;7\,;8\,;9\,;10\,;11\}$.

</details>

### Exercice 3 · ★★☆☆☆ — Intervalles

Écrire le plus simplement possible :

- a) $[-3\,;4] \cap [0\,;7]$
- b) $[-3\,;4] \cup [0\,;7]$
- c) $]-\infty\,;2] \cap ]2\,;+\infty[$
- d) $]-\infty\,;2] \cup [-1\,;+\infty[$
- e) le complémentaire de $]-1\,;3]$ dans $\mathbb{R}$

<details><summary>Corrigé</summary>

a) $[0\,;4]$ ; b) $[-3\,;7]$ ; c) $\varnothing$ ($2$ est dans le premier mais pas dans le second) ; d) $\mathbb{R}$ ; e) $]-\infty\,;-1] \cup ]3\,;+\infty[$.

</details>

### Exercice 4 · ★★☆☆☆ — Inclusion

Vrai ou faux ? Justifier.

1. $\{2\,;5\} \subset \mathbb{N}$
2. $\mathbb{Z} \subset \mathbb{N}$
3. $[0\,;1] \subset ]-1\,;1]$
4. $[2\,;3] \subset ]2\,;5]$
5. $\mathbb{D} \subset \mathbb{Q}$

<details><summary>Corrigé</summary>

1. Vrai : $2$ et $5$ sont des entiers naturels.
2. Faux : $-1 \in \mathbb{Z}$ mais $-1 \notin \mathbb{N}$.
3. Vrai : si $0 \leq x \leq 1$, alors $-1 < x \leq 1$.
4. Faux : $2 \in [2\,;3]$ mais $2 \notin ]2\,;5]$.
5. Vrai : un décimal s'écrit $\dfrac{a}{10^n}$ avec $a \in \mathbb{Z}$, c'est un quotient d'entiers.

</details>

### Exercice 5 · ★★☆☆☆ — Négations

Écrire la négation de chaque proposition.

1. « $x > 3$ »
2. « $-1 \leq x < 4$ »
3. « Le triangle est isocèle et rectangle. »
4. « $n$ est pair ou $n$ est supérieur à $10$. »
5. « $x \in A \cup B$ »

<details><summary>Corrigé</summary>

1. « $x \leq 3$ ».
2. « $x < -1$ ou $x \geq 4$ » (car « $-1 \leq x < 4$ » signifie « $x \geq -1$ et $x < 4$ »).
3. « Le triangle n'est pas isocèle ou il n'est pas rectangle. »
4. « $n$ est impair et $n \leq 10$. »
5. « $x \notin A$ et $x \notin B$ », c'est-à-dire $x \in \overline{A} \cap \overline{B}$.

</details>

### Exercice 6 · ★★★☆☆ — Contre-exemples

Montrer que chaque proposition est fausse à l'aide d'un contre-exemple.

1. « Pour tout réel $x$, $(x + 1)^2 = x^2 + 1$. »
2. « Pour tous réels $a$ et $b$, $\sqrt{a + b} = \sqrt{a} + \sqrt{b}$ » ($a$, $b$ positifs).
3. « Tout nombre premier est impair. »
4. « Si $a^2 > b^2$, alors $a > b$. »

<details><summary>Corrigé</summary>

1. Pour $x = 1$ : $(1 + 1)^2 = 4$ mais $1^2 + 1 = 2$.
2. Pour $a = 9$ et $b = 16$ : $\sqrt{25} = 5$ mais $\sqrt{9} + \sqrt{16} = 7$.
3. $2$ est premier et pair.
4. Pour $a = -5$ et $b = 1$ : $a^2 = 25 > 1 = b^2$, mais $a < b$.

</details>

### Exercice 7 · ★★★☆☆ — Réciproques

Pour chaque implication, dire si elle est vraie, écrire sa réciproque et dire si la réciproque est vraie. Conclure quand il y a équivalence.

1. « Si un quadrilatère est un carré, alors c'est un losange. »
2. « Si $x = 2$, alors $x^2 - 3x + 2 = 0$. »
3. « Si $x > 2$, alors $x^2 > 4$. »
4. « Si $2x - 5 = 3$, alors $x = 4$. »

<details><summary>Corrigé</summary>

1. Vraie. Réciproque : « si c'est un losange, alors c'est un carré » : fausse (un losange sans angle droit).
2. Vraie : $4 - 6 + 2 = 0$. Réciproque : « si $x^2 - 3x + 2 = 0$, alors $x = 2$ » : fausse, car $x = 1$ vérifie aussi $1 - 3 + 2 = 0$ (on a $x^2 - 3x + 2 = (x - 1)(x - 2)$).
3. Vraie : si $x > 2 > 0$, alors $x^2 > 4$ (la fonction carré est croissante sur $[0\,;+\infty[$). Réciproque : « si $x^2 > 4$, alors $x > 2$ » : fausse, contre-exemple $x = -3$.
4. Vraie, et la réciproque aussi : $2 \times 4 - 5 = 3$. Donc $2x - 5 = 3 \Leftrightarrow x = 4$.

</details>

### Exercice 8 · ★★★☆☆ — Le « ou » et les ensembles de solutions

1. Résoudre $(x - 2)(3x + 6) = 0$ en utilisant le mot « ou ».
2. Écrire sous forme d'intervalle ou de réunion d'intervalles l'ensemble des réels $x$ tels que : a) $x \geq -1$ et $x < 5$ ; b) $x < 0$ ou $x \geq 3$ ; c) $x > 2$ ou $x > 7$ ; d) $x > 2$ et $x > 7$.

<details><summary>Corrigé</summary>

1. Un produit est nul si et seulement si l'un au moins des facteurs est nul : $x - 2 = 0$ **ou** $3x + 6 = 0$, soit $x = 2$ ou $x = -2$. $S = \{-2\,;2\}$.
2. a) $[-1\,;5[$ ; b) $]-\infty\,;0[ \cup [3\,;+\infty[$ ; c) $]2\,;+\infty[$ (réunion) ; d) $]7\,;+\infty[$ (intersection).

</details>

### Exercice 9 · ★★★☆☆ — Pour tout, il existe

Dire si chaque proposition est vraie ou fausse, en justifiant.

1. « Pour tout réel $x$, $x^2 + 1 > 0$. »
2. « Il existe un réel $x$ tel que $x^2 = -1$. »
3. « Il existe un entier $n$ tel que $n^2 = 2n$. »
4. « Pour tout réel $x$, $\dfrac{1}{x} \leq 1$. »
5. « Pour tout entier $n$, il existe un entier $m$ tel que $m > n$. »

<details><summary>Corrigé</summary>

1. Vraie : $x^2 \geq 0$ donc $x^2 + 1 \geq 1 > 0$.
2. Fausse : un carré est toujours positif ou nul.
3. Vraie : $n = 2$ convient ($4 = 4$) ; $n = 0$ aussi.
4. Fausse : pour $x = \dfrac{1}{2}$, $\dfrac{1}{x} = 2 > 1$ (et pour $x = 0$, $\dfrac{1}{x}$ n'existe pas).
5. Vraie : $m = n + 1$ convient. L'ordre des quantificateurs compte : « il existe un entier $m$ tel que, pour tout entier $n$, $m > n$ » est fausse.

</details>

### Exercice 10 · ★★★★☆ — Contraposée et parité

1. Démontrer que si $n$ est impair, alors $n^2$ est impair.
2. Écrire la contraposée de cette implication. Que permet-elle de conclure ?
3. En déduire, par disjonction des cas, que $n$ et $n^2$ ont toujours la même parité.

<details><summary>Corrigé</summary>

1. Si $n = 2k + 1$, alors $n^2 = 4k^2 + 4k + 1 = 2(2k^2 + 2k) + 1$ est impair.
2. Contraposée : « si $n^2$ est pair, alors $n$ est pair ». Elle est vraie car l'implication l'est. C'est l'argument utilisé dans la démonstration de l'irrationalité de $\sqrt{2}$.
3. Si $n$ est pair, $n = 2k$ et $n^2 = 2 \times 2k^2$ est pair. Si $n$ est impair, $n^2$ est impair d'après 1. Dans les deux cas, $n$ et $n^2$ ont la même parité.

</details>

### Exercice 11 · ★★★★☆ — Disjonction des cas

1. Démontrer que pour tout entier $n$, $n^2 + n + 1$ est impair.
2. En étudiant les restes possibles de $n$ dans la division par $3$, démontrer que $n(n + 1)(n + 2)$ est toujours divisible par $3$.

<details><summary>Corrigé</summary>

1. $n^2 + n + 1 = n(n + 1) + 1$. Le produit de deux entiers consécutifs est pair (l'un des deux est pair, voir le cours) : $n(n + 1) = 2k$, donc $n^2 + n + 1 = 2k + 1$ est impair.
2. Trois cas : $n = 3k$, $n = 3k + 1$ ou $n = 3k + 2$.
   - Si $n = 3k$, le facteur $n$ est divisible par $3$.
   - Si $n = 3k + 1$, le facteur $n + 2 = 3k + 3 = 3(k + 1)$ est divisible par $3$.
   - Si $n = 3k + 2$, le facteur $n + 1 = 3k + 3 = 3(k + 1)$ est divisible par $3$.

   Dans tous les cas, l'un des facteurs est multiple de $3$, donc le produit aussi.

</details>

### Exercice 12 · ★★★★☆ — Raisonnement par l'absurde

1. Démontrer par l'absurde qu'il n'existe pas de plus grand entier naturel.
2. Démontrer par l'absurde que si $x$ est un réel non nul, alors $x + \dfrac{1}{x} \neq 0$.

<details><summary>Corrigé</summary>

1. Supposons qu'il existe un plus grand entier naturel $N$. Alors $N + 1$ est un entier naturel et $N + 1 > N$ : contradiction. Donc il n'existe pas de plus grand entier naturel.
2. Supposons $x + \dfrac{1}{x} = 0$ avec $x \neq 0$. En multipliant par $x$ : $x^2 + 1 = 0$, soit $x^2 = -1$, ce qui est impossible car un carré est positif. Donc $x + \dfrac{1}{x} \neq 0$.

</details>

### Exercice 13 · ★★★★★ — Ensembles, logique et absurde

Soit $A = \{x \in \mathbb{R} \mid x^2 \leq 4\}$ et $B = \{x \in \mathbb{R} \mid x \geq 1\}$.

1. Écrire $A$ sous forme d'intervalle, puis déterminer $A \cap B$, $A \cup B$ et $\overline{B}$ (complémentaire dans $\mathbb{R}$).
2. L'implication « $x \in B \Rightarrow x \in A$ » est-elle vraie ? Et sa réciproque ? Traduire en termes d'inclusion.
3. Démontrer par l'absurde que $\sqrt{2} + \sqrt{3}$ n'appartient pas à $A$.
4. Démontrer par l'absurde que $1 + \sqrt{2}$ est irrationnel (on admet que $\sqrt{2} \notin \mathbb{Q}$).

<details><summary>Corrigé</summary>

1. $x^2 \leq 4 \Leftrightarrow -2 \leq x \leq 2$, donc $A = [-2\,;2]$ et $B = [1\,;+\infty[$. Alors $A \cap B = [1\,;2]$, $A \cup B = [-2\,;+\infty[$ et $\overline{B} = ]-\infty\,;1[$.
2. Fausse : contre-exemple $x = 3$, qui est dans $B$ mais pas dans $A$. Réciproque « $x \in A \Rightarrow x \in B$ » : fausse, contre-exemple $x = 0$. Donc $B \not\subset A$ et $A \not\subset B$.
3. Supposons $\sqrt{2} + \sqrt{3} \in A$, c'est-à-dire $\left(\sqrt{2} + \sqrt{3}\right)^2 \leq 4$. Or $\left(\sqrt{2} + \sqrt{3}\right)^2 = 2 + 2\sqrt{6} + 3 = 5 + 2\sqrt{6}$, d'où $5 + 2\sqrt{6} \leq 4$, soit $2\sqrt{6} \leq -1$ : impossible car une racine carrée est positive. Donc $\sqrt{2} + \sqrt{3} \notin A$ (en fait $\sqrt{2} + \sqrt{3} \approx 3{,}146$).
4. Supposons $1 + \sqrt{2} = r$ avec $r \in \mathbb{Q}$. Alors $\sqrt{2} = r - 1$ ; or la différence de deux rationnels est un rationnel : $\sqrt{2}$ serait rationnel, ce qui contredit le résultat admis. Donc $1 + \sqrt{2} \notin \mathbb{Q}$.

</details>

# Automatismes

Répondre de tête, puis vérifier.

1. $\dfrac{3}{4}$ appartient-il à $\mathbb{D}$ ? <details><summary>Réponse</summary>Oui : $\dfrac{3}{4} = 0{,}75$</details>
2. $-2 \in \mathbb{N}$ ? <details><summary>Réponse</summary>Non : $-2 \in \mathbb{Z}$ mais $-2 \notin \mathbb{N}$</details>
3. $[1\,;3] \cap [2\,;5]$ ? <details><summary>Réponse</summary>$[2\,;3]$</details>
4. $[1\,;3] \cup [2\,;5]$ ? <details><summary>Réponse</summary>$[1\,;5]$</details>
5. $[0\,;1] \cap [2\,;3]$ ? <details><summary>Réponse</summary>$\varnothing$</details>
6. Complémentaire de $]-\infty\,;4]$ dans $\mathbb{R}$ ? <details><summary>Réponse</summary>$]4\,;+\infty[$</details>
7. $\{1\,;2\} \cup \{2\,;3\}$ ? <details><summary>Réponse</summary>$\{1\,;2\,;3\}$</details>
8. Écrire « $x$ est dans $[2\,;7[$ » avec des inégalités. <details><summary>Réponse</summary>$2 \leq x < 7$</details>
9. Négation de « $x \leq 5$ » ? <details><summary>Réponse</summary>« $x > 5$ »</details>
10. Négation de « $a = 0$ et $b = 0$ » ? <details><summary>Réponse</summary>« $a \neq 0$ ou $b \neq 0$ »</details>
11. Réciproque de « si $x = 2$, alors $x^2 = 4$ » ? Vraie ? <details><summary>Réponse</summary>« Si $x^2 = 4$, alors $x = 2$ » : fausse ($x = -2$)</details>
12. Contraposée de « si $n$ est multiple de $6$, alors $n$ est pair » ? <details><summary>Réponse</summary>« Si $n$ est impair, alors $n$ n'est pas multiple de $6$ »</details>
13. Un contre-exemple à « pour tout réel $x$, $x^2 > 0$ » ? <details><summary>Réponse</summary>$x = 0$</details>
14. Combien de contre-exemples faut-il pour prouver qu'une proposition « pour tout… » est fausse ? <details><summary>Réponse</summary>Un seul</details>
15. $(1\,;4)$ et $(4\,;1)$ sont-ils le même couple ? <details><summary>Réponse</summary>Non : dans un couple, l'ordre compte</details>
16. Vrai ou faux : « $x > 1$ ou $x < 3$ » est vraie pour tout réel $x$. <details><summary>Réponse</summary>Vrai : si $x \leq 1$, alors $x < 3$</details>

# Fiches méthodes

## Déterminer une intersection ou une réunion d'intervalles

1. Représenter les deux intervalles sur une même droite graduée, avec leurs crochets.
2. Intersection : garder la partie où les deux traits se superposent (« et »).
3. Réunion : garder tout ce qui est couvert par au moins un trait (« ou »).
4. Soigner les bornes : une borne est incluse dans l'intersection seulement si elle est incluse dans les deux intervalles, et dans la réunion si elle est incluse dans au moins l'un.

> **Exemple.** $]0\,;4] \cap [4\,;9] = \{4\}$ et $]0\,;4] \cup [4\,;9] = ]0\,;9]$.

## Écrire la négation d'une proposition

1. Repérer la structure : proposition simple, « et », « ou ».
2. Nier chaque morceau : $=$ devient $\neq$, $<$ devient $\geq$, $\leq$ devient $>$, « $\in$ » devient « $\notin$ ».
3. Échanger les connecteurs : « et » devient « ou », « ou » devient « et ».
4. Relire : exactement l'une des deux propositions doit être vraie.

> **Exemple.** Négation de « $x \geq 0$ et $x \neq 3$ » : « $x < 0$ ou $x = 3$ ».

## Montrer qu'une proposition est fausse

1. Identifier la proposition générale à réfuter (« pour tout… », « si…, alors… »).
2. Chercher une valeur où l'hypothèse est vraie mais la conclusion fausse : essayer $0$, $1$, des négatifs, des fractions entre $0$ et $1$.
3. Vérifier le contre-exemple par un calcul explicite.
4. Conclure : « la proposition est fausse, $x = \ldots$ est un contre-exemple ».

> **Exemple.** « Si $x < 1$, alors $x^2 < 1$ » : pour $x = -2$, on a $x < 1$ mais $x^2 = 4 \geq 1$. Fausse.

## Démontrer une implication et étudier sa réciproque

1. Pour $P \Rightarrow Q$ : supposer $P$ vraie et en déduire $Q$ par des calculs ou des propriétés du cours.
2. Écrire la réciproque $Q \Rightarrow P$ en échangeant hypothèse et conclusion.
3. Chercher un contre-exemple à la réciproque ; si on n'en trouve pas, tenter de la démontrer.
4. Si les deux sont vraies, conclure par une équivalence $P \Leftrightarrow Q$.

> **Exemple.** « Si $x = 5$, alors $x^2 = 25$ » est vraie ; sa réciproque est fausse ($x = -5$) ; en revanche, pour $x \geq 0$, $x^2 = 25 \Leftrightarrow x = 5$.

## Choisir un type de raisonnement

1. Proposition « il existe… » : exhiber un exemple.
2. Proposition « pour tout… » fausse : un contre-exemple.
3. Plusieurs situations possibles (pair/impair, signe de $x$, restes) : disjonction des cas.
4. Montrer qu'une chose est impossible ou n'existe pas : raisonnement par l'absurde, ou contraposée.

> **Exemple.** « $\sqrt{2}$ n'est pas rationnel » : raisonnement par l'absurde. « $n(n + 1)$ est pair » : disjonction des cas.
